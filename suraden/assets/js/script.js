document.addEventListener("DOMContentLoaded", () => {
    // 1. サイドバー開閉
    const sidebar = document.getElementById("sidebar");
    const overlay = document.getElementById("sidebarOverlay");
    const openBtn = document.getElementById("openSidebarBtn");
    const closeBtn = document.getElementById("closeSidebarBtn");
    const sidebarLinks = document.querySelectorAll(".sidebar-link");

    function openSidebar() {
        sidebar.classList.add("open");
        overlay.classList.add("open");
        sidebar.setAttribute("aria-hidden", "false");
    }

    function closeSidebar() {
        sidebar.classList.remove("open");
        overlay.classList.remove("open");
        sidebar.setAttribute("aria-hidden", "true");
    }

    openBtn.addEventListener("click", openSidebar);
    closeBtn.addEventListener("click", closeSidebar);
    overlay.addEventListener("click", closeSidebar);

    sidebarLinks.forEach((link) => {
        link.addEventListener("click", closeSidebar);
    });

    // 2. ダークモード切替
    const themeToggleBtn = document.getElementById("themeToggleBtn");
    themeToggleBtn.addEventListener("click", () => {
        document.body.classList.toggle("dark");
    });

    // 3. クーポン ワンクリックコピー
    const copyButtons = document.querySelectorAll(".copy-btn");
    const toast = document.getElementById("toast");
    let toastTimer;

    function showToast(message) {
        toast.textContent = message;
        toast.classList.add("show");
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
            toast.classList.remove("show");
        }, 2000);
    }

    copyButtons.forEach((btn) => {
        btn.addEventListener("click", async () => {
            const code = btn.dataset.code;
            try {
                await navigator.clipboard.writeText(code);
                const originalText = btn.textContent;
                btn.textContent = "コピー済";
                btn.classList.add("copied");
                showToast(`「${code}」をコピーしました`);

                setTimeout(() => {
                    btn.textContent = originalText;
                    btn.classList.remove("copied");
                }, 1500);
            } catch (err) {
                showToast("コピーに失敗しました");
            }
        });
    });

    // 4. 上から降りてくる検索パネル（複数タグ対応）
    const openSearchBtn = document.getElementById("openSearchBtn");
    const closeSearchBtn = document.getElementById("closeSearchBtn");
    const searchOverlay = document.getElementById("searchOverlay");
    const searchDrawer = document.getElementById("searchDrawer");
    const drawerSearchInput = document.getElementById("drawerSearchInput");
    const drawerTags = document.querySelectorAll("#drawerTags .tag-btn");
    const drawerAllTagBtn = document.querySelector('#drawerTags .tag-btn[data-tag="all"]');
    const drawerResultList = document.getElementById("drawerResultList");
    const drawerResultCount = document.getElementById("drawerResultCount");

    let selectedTags = []; // 複数選択されたタグを入れる配列
    let currentKeyword = "";

    // style.css のパスから自動で階層（"" / "../" / "../../"）を割り出す
    const styleLink = document.querySelector('link[href*="assets/css/style.css"]');
    const pathPrefix = styleLink ? styleLink.getAttribute("href").replace("assets/css/style.css", "") : "";

    function renderSearchResults() {
        if (!drawerResultList) return;
        const allArticles = window.ALL_ARTICLES || [];

        const filtered = allArticles.filter((item) => {
            // tags配列（古い tag:"..." 形式も念のためサポート）
            const itemTags = item.tags || (item.tag ? [item.tag] : []);

            // 選んだタグを「すべて」含んでいるか（未選択なら全件）
            const matchTag =
                selectedTags.length === 0 ||
                selectedTags.every((t) => itemTags.includes(t));

            // キーワードがタイトルまたはタグのいずれかに含まれるか
            const matchKw =
                currentKeyword === "" ||
                item.title.toLowerCase().includes(currentKeyword) ||
                itemTags.some((t) => t.toLowerCase().includes(currentKeyword));

            return matchTag && matchKw;
        });

        drawerResultCount.textContent = `${filtered.length}件`;
        drawerResultList.innerHTML = "";

        if (filtered.length === 0) {
            const empty = document.createElement("p");
            empty.className = "no-results";
            empty.textContent = "該当する記事が見つかりませんでした。";
            drawerResultList.appendChild(empty);
            return;
        }

        filtered.forEach((item) => {
            const itemTags = item.tags || (item.tag ? [item.tag] : []);

            const link = document.createElement("a");
            link.className = "article-card";
            link.href = pathPrefix + item.url;

            const meta = document.createElement("div");
            meta.className = "article-meta";

            // 複数タグを横に並べるコンテナ
            const tagsWrap = document.createElement("div");
            tagsWrap.className = "article-tags";

            itemTags.forEach((t) => {
                const tagEl = document.createElement("span");
                tagEl.className = "article-tag";
                tagEl.textContent = t;
                tagsWrap.appendChild(tagEl);
            });

            const date = document.createElement("span");
            date.className = "article-date";
            date.textContent = `更新：${item.date}`;

            const title = document.createElement("h3");
            title.className = "article-title";
            title.textContent = item.title;

            meta.appendChild(tagsWrap);
            meta.appendChild(date);
            link.appendChild(meta);
            link.appendChild(title);
            drawerResultList.appendChild(link);
        });
    }

    function openSearchDrawer() {
        searchDrawer.classList.add("open");
        searchOverlay.classList.add("open");
        searchDrawer.setAttribute("aria-hidden", "false");
        renderSearchResults();
        setTimeout(() => drawerSearchInput.focus(), 200);
    }

    function closeSearchDrawer() {
        searchDrawer.classList.remove("open");
        searchOverlay.classList.remove("open");
        searchDrawer.setAttribute("aria-hidden", "true");
    }

    if (openSearchBtn && searchDrawer) {
        openSearchBtn.addEventListener("click", openSearchDrawer);
        closeSearchBtn.addEventListener("click", closeSearchDrawer);
        searchOverlay.addEventListener("click", closeSearchDrawer);

        drawerSearchInput.addEventListener("input", (e) => {
            currentKeyword = e.target.value.trim().toLowerCase();
            renderSearchResults();
        });

        // 複数タグのトグル（ON/OFF）処理
        drawerTags.forEach((btn) => {
            btn.addEventListener("click", () => {
                const tag = btn.dataset.tag;

                if (tag === "all") {
                    // 「すべて」を押したら選択をリセット
                    selectedTags = [];
                    drawerTags.forEach((b) => b.classList.remove("active"));
                    btn.classList.add("active");
                } else {
                    if (drawerAllTagBtn) drawerAllTagBtn.classList.remove("active");

                    if (selectedTags.includes(tag)) {
                        // すでに選択中なら解除
                        selectedTags = selectedTags.filter((t) => t !== tag);
                        btn.classList.remove("active");
                    } else {
                        // 未選択なら追加
                        selectedTags.push(tag);
                        btn.classList.add("active");
                    }

                    // すべて解除されたら自動で「すべて」をアクティブに戻す
                    if (selectedTags.length === 0 && drawerAllTagBtn) {
                        drawerAllTagBtn.classList.add("active");
                    }
                }

                renderSearchResults();
            });
        });
    }

    // 5. コメント・掲示板機能（D1連携）
    const commentForm = document.getElementById("commentForm");
    const commentList = document.getElementById("commentList");
    const commentCount = document.getElementById("commentCount");
    const commentError = document.getElementById("commentError");
    const commentSubmitBtn = document.getElementById("commentSubmitBtn");

    if (commentForm && commentList) {
        // ページのURLから自動でIDを決める（例: /articles/slime-tier）
        const pageId = window.location.pathname.replace(/\.html$/, "") || "/";

        async function loadComments() {
            try {
                const res = await fetch(`/api/comments?page=${encodeURIComponent(pageId)}`);
                if (!res.ok) throw new Error();
                const data = await res.json();
                const comments = data.comments || [];

                commentCount.textContent = `${comments.length}件`;
                commentList.innerHTML = "";

                if (comments.length === 0) {
                    const empty = document.createElement("p");
                    empty.className = "comment-empty";
                    empty.textContent = "まだコメントはありません。最初のコメントを書いてみましょう！";
                    commentList.appendChild(empty);
                    return;
                }

                comments.forEach((c) => {
                    const item = document.createElement("div");
                    item.className = "comment-item";

                    const meta = document.createElement("div");
                    meta.className = "comment-meta";

                    const author = document.createElement("span");
                    author.className = "comment-author";
                    author.textContent = c.author; // ★必ずtextContentを使う（XSS対策）

                    const date = document.createElement("span");
                    date.textContent = c.created_at;

                    const text = document.createElement("p");
                    text.className = "comment-text";
                    text.textContent = c.body; // ★必ずtextContentを使う（XSS対策）

                    meta.appendChild(author);
                    meta.appendChild(date);
                    item.appendChild(meta);
                    item.appendChild(text);
                    commentList.appendChild(item);
                });
            } catch (err) {
                commentCount.textContent = "読込エラー";
            }
        }

        commentForm.addEventListener("submit", async (e) => {
            e.preventDefault();
            commentError.textContent = "";
            const author = document.getElementById("commentAuthor").value;
            const body = document.getElementById("commentBody").value;

            commentSubmitBtn.disabled = true;
            commentSubmitBtn.textContent = "送信中...";

            try {
                const res = await fetch("/api/comments", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ page_id: pageId, author, body }),
                });
                const result = await res.json();

                if (!res.ok) {
                    commentError.textContent = result.error || "投稿に失敗しました";
                } else {
                    document.getElementById("commentBody").value = "";
                    await loadComments();
                }
            } catch (err) {
                commentError.textContent = "通信エラーが発生しました";
            } finally {
                commentSubmitBtn.disabled = false;
                commentSubmitBtn.textContent = "投稿する";
            }
        });

        // ページを開いたらコメントを読み込む
        loadComments();
    }
});