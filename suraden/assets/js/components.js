// 全ページ共通パーツ（ヘッダー・検索パネル・サイドバー・カテゴリ・フッター）を一括管理
(function () {
    // style.css のパスから自動で階層（"" / "../" / "../../"）を割り出す
    const styleLink = document.querySelector('link[href*="assets/css/style.css"]');
    const p = styleLink ? styleLink.getAttribute("href").replace("assets/css/style.css", "") : "";

    const isHome = p === "";
    const homeHref = isHome ? "#" : `${p}index.html`;

    // トップページと記事ページでサイドバー先頭を切り替える
    const navFirstSection = isHome
        ? `
      <p class="nav-label">ページ内移動</p>
      <a href="#sec-coupon" class="sidebar-link">有効なクーポンコード</a>
      <a href="#sec-tools" class="sidebar-link">便利ツール</a>
    `
        : `
      <p class="nav-label">ホームへ移動</p>
      <a href="${p}index.html" class="sidebar-link">トップページ</a>
      <a href="${p}index.html#sec-coupon" class="sidebar-link">有効なクーポンコード</a>
      <a href="${p}index.html#sec-tools" class="sidebar-link">便利ツール</a>
    `;

    // 1. ページ上部（ヘッダー・検索パネル・サイドバー）
    const topEl = document.getElementById("site-top");
    if (topEl) {
        topEl.outerHTML = `
      <!-- 固定ヘッダー -->
      <header class="header">
        <div class="header-inner">
          <a href="${homeHref}" class="logo">スラ伝攻略Wiki</a>

          <button id="openSearchBtn" class="header-search-btn" aria-label="記事を検索">
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
            <span>記事を検索...</span>
          </button>

          <div class="header-actions">
            <button id="themeToggleBtn" class="header-btn" aria-label="テーマ切替" title="ダークモード切替">
              <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
              </svg>
            </button>
            <button id="openSidebarBtn" class="header-btn menu-btn" aria-label="メニューを開く">メニュー</button>
          </div>
        </div>
      </header>

      <!-- 上から降りてくる検索パネル（上3/4） -->
      <div id="searchOverlay" class="search-overlay"></div>
      <div id="searchDrawer" class="search-drawer" aria-hidden="true">
        <div class="search-drawer-inner">
          <div class="search-drawer-top">
            <div class="search-drawer-input-wrap">
              <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              </svg>
              <input type="text" id="drawerSearchInput" placeholder="キーワードを入力（例：編成、アリーナ）" />
            </div>
            <button id="closeSearchBtn" class="header-btn" aria-label="検索を閉じる">✕</button>
          </div>

          <div class="search-drawer-tags" id="drawerTags">
            <button class="tag-btn active" data-tag="all">すべて</button>
            <button class="tag-btn" data-tag="メイン">メイン</button>
            <button class="tag-btn" data-tag="無限の成長">無限の成長</button>
            <button class="tag-btn" data-tag="アリーナ">アリーナ</button>
            <button class="tag-btn" data-tag="宇宙侵攻">宇宙侵攻</button>
            <button class="tag-btn" data-tag="編成">編成</button>
            <button class="tag-btn" data-tag="スライム">スライム</button>
            <button class="tag-btn" data-tag="ツール">ツール</button>
            <button class="tag-btn" data-tag="占星術">占星術</button>
            <span id="drawerResultCount" class="drawer-count">0件</span>
          </div>

          <div id="drawerResultList" class="list-box drawer-result-list"></div>
        </div>
      </div>

      <!-- 右側サイドバー（ドロワー） -->
      <div id="sidebarOverlay" class="sidebar-overlay"></div>
      <aside id="sidebar" class="sidebar" aria-hidden="true">
        <div class="sidebar-header">
          <span class="sidebar-title">メニュー</span>
          <button id="closeSidebarBtn" class="header-btn" aria-label="閉じる">✕</button>
        </div>

        <nav class="sidebar-nav">
          ${navFirstSection}

          <p class="nav-label">カテゴリ</p>
          <a href="${p}articles/main/formation_list.html" class="sidebar-link">編成一覧</a>
          <a href="${p}articles/tools/tools_top.html" class="sidebar-link">便利ツール一覧</a>
          <a href="${p}articles/arena/arena_top.html" class="sidebar-link">アリーナ</a>
          <a href="${p}articles/space_invasion/space_invasion_top.html" class="sidebar-link">宇宙侵攻</a>
          <a href="${p}articles/endless_growth/endless_growth_top.html" class="sidebar-link">無限の成長</a>

          <p class="nav-label">おすすめ記事</p>
          <div id="sidebarArticleList"></div>

          <p class="nav-label">その他</p>
          <a href="${p}articles/board.html" class="sidebar-link">雑談・質問掲示板</a>
        </nav>
      </aside>
    `;
    }

    // 2. カテゴリグリッド
    const catEl = document.getElementById("site-category");
    if (catEl) {
        catEl.outerHTML = `
      <section id="sec-category" class="category-section">
        <div class="category-grid">
          <a href="${p}index.html" class="category-cell">トップ</a>
          <a href="${p}articles/main/formation_list.html" class="category-cell">編成一覧</a>
          <a href="${p}articles/tools/tools_top.html" class="category-cell">便利ツール一覧</a>
          <a href="${p}articles/arena/arena_top.html" class="category-cell">アリーナ</a>
          <a href="${p}articles/space_invasion/space_invasion_top.html" class="category-cell">宇宙侵攻</a>
          <a href="${p}articles/endless_growth/endless_growth_top.html" class="category-cell">無限の成長</a>
        </div>
      </section>
    `;
    }

    // 3. フッター＆トースト通知
    const footerEl = document.getElementById("site-footer");
    if (footerEl) {
        footerEl.outerHTML = `
      <footer class="footer">
        <p>スライム伝説攻略（非公式ファンサイト）</p>
      </footer>
      <div id="toast" class="toast">コピーしました</div>
    `;
    }
})();