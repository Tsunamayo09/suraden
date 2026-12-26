document.addEventListener("DOMContentLoaded", () => {
    // 1. サイドバー開閉
    const sidebar = document.getElementById("sidebar");
    const overlay = document.getElementById("sidebarOverlay");
    const openBtn = document.getElementById("openSidebarBtn");
    const closeBtn = document.getElementById("closeSidebarBtn");
    const sidebarLinks = document.querySelectorAll(".sidebar-link");

    function openSidebar() {
        if (!sidebar || !overlay) return;
        sidebar.classList.add("open");
        overlay.classList.add("open");
        sidebar.setAttribute("aria-hidden", "false");
    }

    function closeSidebar() {
        if (!sidebar || !overlay) return;
        sidebar.classList.remove("open");
        overlay.classList.remove("open");
        sidebar.setAttribute("aria-hidden", "true");
    }

    if (openBtn && closeBtn && sidebar && overlay) {
        openBtn.addEventListener("click", openSidebar);
        closeBtn.addEventListener("click", closeSidebar);
        overlay.addEventListener("click", closeSidebar);

        sidebarLinks.forEach((link) => {
            link.addEventListener("click", closeSidebar);
        });
    }

    // 2. ダークモード切替（localStorageで維持）
    const themeToggleBtn = document.getElementById("themeToggleBtn");

    // ページを開いたとき、保存された設定が dark ならクラスを付ける
    if (localStorage.getItem("theme") === "dark") {
        document.documentElement.classList.add("dark");
        document.body.classList.add("dark");
    }

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener("click", () => {
            const isDark = !document.body.classList.contains("dark");
            document.documentElement.classList.toggle("dark", isDark);
            document.body.classList.toggle("dark", isDark);
            // 選んだ設定をブラウザに保存
            localStorage.setItem("theme", isDark ? "dark" : "light");
        });
    }

    // 3. クーポン ワンクリックコピー
    const copyButtons = document.querySelectorAll(".copy-btn[data-code]");
    const toast = document.getElementById("toast");
    let toastTimer;

    function showToast(message) {
        if (!toast) return;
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

    // 4. 記事データ（ALL_ARTICLES）の自動表示 & 検索パネル
    const openSearchBtn = document.getElementById("openSearchBtn");
    const closeSearchBtn = document.getElementById("closeSearchBtn");
    const searchOverlay = document.getElementById("searchOverlay");
    const searchDrawer = document.getElementById("searchDrawer");
    const drawerSearchInput = document.getElementById("drawerSearchInput");
    const drawerTags = document.querySelectorAll("#drawerTags .tag-btn");
    const drawerAllTagBtn = document.querySelector('#drawerTags .tag-btn[data-tag="all"]');
    const drawerResultList = document.getElementById("drawerResultList");
    const drawerResultCount = document.getElementById("drawerResultCount");

    let selectedTags = [];
    let currentKeyword = "";

    // style.css のパスから階層（"" / "../" / "../../" / "/"）を自動判定
    const styleLink = document.querySelector('link[href*="assets/css/style.css"]');
    const pathPrefix = styleLink ? styleLink.getAttribute("href").replace("assets/css/style.css", "") : "";
    const allArticles = window.ALL_ARTICLES || [];

    // 共通：記事カード1個分のHTML要素を作る関数
    function createArticleCard(item) {
        const itemTags = item.tags || (item.tag ? [item.tag] : []);
        const link = document.createElement("a");
        link.className = "article-card";
        link.href = pathPrefix + item.url;

        const meta = document.createElement("div");
        meta.className = "article-meta";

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
        return link;
    }

    // 4-A. トップページの「代表的な記事」を自動生成
    const homeArticleList = document.getElementById("articleList");
    if (homeArticleList) {
        homeArticleList.innerHTML = "";
        allArticles
            .filter((item) => item.featured)
            .forEach((item) => homeArticleList.appendChild(createArticleCard(item)));
    }

    // 4-B. 各記事下の「おすすめ記事」を自動生成（今開いている記事は除外）
    const recommendedList = document.getElementById("recommendedList");
    if (recommendedList) {
        const currentPath = window.location.pathname.replace(/\.html$/, "");
        recommendedList.innerHTML = "";
        allArticles
            .filter((item) => {
                if (!item.recommend) return false;
                const itemSlug = item.url.replace(/\.html$/, "");
                return !currentPath.endsWith(itemSlug); // 今見ている記事は出さない
            })
            .forEach((item) => recommendedList.appendChild(createArticleCard(item)));
    }

    // 4-C. サイドメニューの「おすすめ記事」を自動生成
    const sidebarArticleList = document.getElementById("sidebarArticleList");
    if (sidebarArticleList) {
        sidebarArticleList.innerHTML = "";
        allArticles
            .filter((item) => item.sidebar)
            .forEach((item) => {
                const a = document.createElement("a");
                a.className = "sidebar-link";
                a.href = pathPrefix + item.url;
                a.textContent = item.title;
                a.addEventListener("click", closeSidebar); // クリックしたら閉じる
                sidebarArticleList.appendChild(a);
            });
    }

    // 4-D. 上から降りてくる検索パネル
    function renderSearchResults() {
        if (!drawerResultList) return;

        const filtered = allArticles.filter((item) => {
            const itemTags = item.tags || (item.tag ? [item.tag] : []);
            const matchTag =
                selectedTags.length === 0 ||
                selectedTags.every((t) => itemTags.includes(t));
            const matchKw =
                currentKeyword === "" ||
                item.title.toLowerCase().includes(currentKeyword) ||
                itemTags.some((t) => t.toLowerCase().includes(currentKeyword));
            return matchTag && matchKw;
        });

        if (drawerResultCount) {
            drawerResultCount.textContent = `${filtered.length}件`;
        }
        drawerResultList.innerHTML = "";

        if (filtered.length === 0) {
            const empty = document.createElement("p");
            empty.className = "no-results";
            empty.textContent = "該当する記事が見つかりませんでした。";
            drawerResultList.appendChild(empty);
            return;
        }

        filtered.forEach((item) => {
            drawerResultList.appendChild(createArticleCard(item));
        });
    }

    function openSearchDrawer() {
        if (!searchDrawer || !searchOverlay) return;
        searchDrawer.classList.add("open");
        searchOverlay.classList.add("open");
        searchDrawer.setAttribute("aria-hidden", "false");
        renderSearchResults();
        if (drawerSearchInput) {
            setTimeout(() => drawerSearchInput.focus(), 200);
        }
    }

    function closeSearchDrawer() {
        if (!searchDrawer || !searchOverlay) return;
        searchDrawer.classList.remove("open");
        searchOverlay.classList.remove("open");
        searchDrawer.setAttribute("aria-hidden", "true");
    }

    if (openSearchBtn && closeSearchBtn && searchOverlay && searchDrawer) {
        openSearchBtn.addEventListener("click", openSearchDrawer);
        closeSearchBtn.addEventListener("click", closeSearchDrawer);
        searchOverlay.addEventListener("click", closeSearchDrawer);

        if (drawerSearchInput) {
            drawerSearchInput.addEventListener("input", (e) => {
                currentKeyword = e.target.value.trim().toLowerCase();
                renderSearchResults();
            });
        }

        drawerTags.forEach((btn) => {
            btn.addEventListener("click", () => {
                const tag = btn.dataset.tag;
                if (tag === "all") {
                    selectedTags = [];
                    drawerTags.forEach((b) => b.classList.remove("active"));
                    btn.classList.add("active");
                } else {
                    if (drawerAllTagBtn) drawerAllTagBtn.classList.remove("active");
                    if (selectedTags.includes(tag)) {
                        selectedTags = selectedTags.filter((t) => t !== tag);
                        btn.classList.remove("active");
                    } else {
                        selectedTags.push(tag);
                        btn.classList.add("active");
                    }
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
        // ページのURLから自動でIDを決める（/ と /index.html、末尾スラッシュを統一）
        let pageId = window.location.pathname.replace(/\.html$/, "");
        pageId = pageId.replace(/\/index$/, "");
        if (pageId.length > 1) pageId = pageId.replace(/\/+$/, "");
        if (!pageId) pageId = "/";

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