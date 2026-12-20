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

    // 4. ヘッダー検索（ホーム・記事ページ両対応）
    const headerSearchInput = document.getElementById("headerSearchInput");
    const articleList = document.getElementById("articleList");
    const articles = document.querySelectorAll(".article-card");
    const articleCount = document.getElementById("articleCount");
    const noResultsMsg = document.getElementById("noResultsMsg");

    function filterArticles(keyword) {
        if (!articleList) return; // 記事ページでは実行しない
        let visibleCount = 0;
        const kw = keyword.trim().toLowerCase();

        articles.forEach((article) => {
            const title = article.querySelector(".article-title").textContent.toLowerCase();
            const tag = article.querySelector(".article-tag").textContent.toLowerCase();

            if (kw === "" || title.includes(kw) || tag.includes(kw)) {
                article.classList.remove("hidden");
                visibleCount++;
            } else {
                article.classList.add("hidden");
            }
        });

        articleCount.textContent = `${visibleCount}件表示`;
        noResultsMsg.classList.toggle("hidden", visibleCount > 0);
    }

    if (headerSearchInput) {
        // ホーム画面のとき：入力するたびに絞り込む
        if (articleList) {
            headerSearchInput.addEventListener("input", (e) => {
                filterArticles(e.target.value);
            });
        }

        // Enterキーを押したときの動き
        headerSearchInput.addEventListener("keydown", (e) => {
            if (e.key === "Enter") {
                if (articleList) {
                    document.getElementById("sec-articles").scrollIntoView({ behavior: "smooth" });
                } else {
                    // 記事ページならホームにキーワードを持って飛ぶ
                    const kw = encodeURIComponent(e.target.value.trim());
                    window.location.href = `../index.html?q=${kw}#sec-articles`;
                }
            }
        });
    }

    // URLに ?q=キーワード が付いてホームが開かれたら自動で絞り込む
    if (articleList) {
        const params = new URLSearchParams(window.location.search);
        const q = params.get("q");
        if (q) {
            headerSearchInput.value = q;
            filterArticles(q);
        }
    }
    function filterArticles(keyword) {
        let visibleCount = 0;
        const kw = keyword.trim().toLowerCase();

        articles.forEach((article) => {
            const title = article.querySelector(".article-title").textContent.toLowerCase();
            const tag = article.querySelector(".article-tag").textContent.toLowerCase();

            if (kw === "" || title.includes(kw) || tag.includes(kw)) {
                article.classList.remove("hidden");
                visibleCount++;
            } else {
                article.classList.add("hidden");
            }
        });

        articleCount.textContent = `${visibleCount}件表示`;
        noResultsMsg.classList.toggle("hidden", visibleCount > 0);
    }

    headerSearchInput.addEventListener("input", (e) => {
        filterArticles(e.target.value);
    });

    // 検索欄でEnterキーを押したら記事一覧までスクロール
    headerSearchInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
            document.getElementById("sec-articles").scrollIntoView({ behavior: "smooth" });
        }
    });
});