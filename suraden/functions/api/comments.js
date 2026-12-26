// コメント一覧を取得する（GET /api/comments?page=〇〇）
export async function onRequestGet(context) {
    try {
        const url = new URL(context.request.url);
        const pageId = normalizePageId(url.searchParams.get("page"));

        const { results } = await context.env.DB.prepare(
            "SELECT id, author, body, created_at FROM comments WHERE page_id = ? ORDER BY id DESC LIMIT 50"
        )
            .bind(pageId)
            .all();

        return new Response(JSON.stringify({ comments: results }), {
            status: 200,
            headers: { "Content-Type": "application/json" },
        });
    } catch (err) {
        return new Response(JSON.stringify({ error: "読み込みに失敗しました" }), {
            status: 500,
            headers: { "Content-Type": "application/json" },
        });
    }
}

// コメントを投稿する（POST /api/comments）
export async function onRequestPost(context) {
    try {
        const data = await context.request.json();
        const pageId = normalizePageId(data.page_id);
        const author = (data.author || "").trim() || "名無しのスライム";
        const body = (data.body || "").trim();

        // 文字数チェック（荒らし・空投稿防止）
        if (author.length > 20) {
            return new Response(JSON.stringify({ error: "名前は20文字以内にしてください" }), {
                status: 400,
                headers: { "Content-Type": "application/json" },
            });
        }
        if (!body || body.length > 300) {
            return new Response(JSON.stringify({ error: "コメントは1〜300文字で入力してください" }), {
                status: 400,
                headers: { "Content-Type": "application/json" },
            });
        }

        await context.env.DB.prepare(
            "INSERT INTO comments (page_id, author, body) VALUES (?, ?, ?)"
        )
            .bind(pageId, author, body)
            .run();

        return new Response(JSON.stringify({ success: true }), {
            status: 201,
            headers: { "Content-Type": "application/json" },
        });
    } catch (err) {
        return new Response(JSON.stringify({ error: "投稿に失敗しました" }), {
            status: 500,
            headers: { "Content-Type": "application/json" },
        });
    }
}

function normalizePageId(raw) {
    let pageId = (raw || "default").trim().replace(/\.html$/, "");
    pageId = pageId.replace(/\/index$/, "");
    if (pageId.length > 1) pageId = pageId.replace(/\/+$/, "");
    return pageId || "/";
}