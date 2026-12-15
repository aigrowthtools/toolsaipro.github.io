/* ═══════════════════════════════════════
   NAVBAR AUTO-LOADER v6.0 (Strict 5+5 Symmetrical System)
   Works on ALL system pages dynamically — Big Grid Layout Fixed.
═══════════════════════════════════════ */
(function injectNavbar() {

  var currentPath = window.location.pathname.split("/").pop() || "index.html";
  if (currentPath === "") currentPath = "index.html";

  function navClass(href) {
    var page = href.split("/").pop();
    return currentPath === page ? 'class="nl act"' : 'class="nl"';
  }

  /* ── Build Navbar HTML (Perfect 5+5 Balanced Layout) ── */
  var NAV_HTML = [
    '<nav id="mainNav">',
    '  <a class="logo" href="/">Tools<span>AI</span><em>Pro</em></a>',
    '  <div class="nav-links" id="desktopNav">',
    '    <a ' + navClass("index.html")    + ' href="/">Home</a>',
    '    <a ' + navClass("about.html")    + ' href="/about.html">About</a>',
    '    <a ' + navClass("tools-hub.html")+ ' href="/tools-hub.html">Tools Hub</a>',
    '    <div class="dropdown" id="guidesDropdown">',
    '      <button class="dropdown-toggle nl" id="guidesToggleBtn">',
    '        Guides <span class="dropdown-arrow">&#9662;</span>',
    '      </button>',
    '      <div class="dropdown-menu mega-menu">',
    '        <div class="menu-col">',
    '          <div class="menu-label">🛠️ Popular Tools</div>',
    '          <a class="dm-item" href="/id-card-merger.html"><span class="dm-icon">🪪</span>ID Card Merger</a>',
    '          <a class="dm-item" href="/pdf-merger.html"><span class="dm-icon">📄</span>Merge PDF</a>',
    '          <a class="dm-item" href="/pdf-compressor.html"><span class="dm-icon">🗜️</span>Compress PDF</a>',
    '          <a class="dm-item" href="/pdf-unlock.html"><span class="dm-icon">🔓</span>Unlock PDF</a>',
    '          <a class="dm-item" href="/pdf-password-protect.html"><span class="dm-icon">🔐</span>Protect PDF</a>',
    '        </div>',
    '        <div class="menu-col">',
    '          <div class="menu-label">📚 Expert Guides</div>',
    '          <a class="dm-item" href="/how-to-merge-id-card-online.html"><span class="dm-icon">🪪</span>ID Card Guide</a>',
    '          <a class="dm-item" href="/how-to-merge-pdf-online.html"><span class="dm-icon">📄</span>Merge PDF Guide</a>',
    '          <a class="dm-item" href="/how-to-unlock-pdf-online.html"><span class="dm-icon">🔓</span>Unlock PDF Guide</a>',
    '          <a class="dm-item" href="/how-to-calculate-emi.html"><span class="dm-icon">📊</span>EMI Loan Guide</a>',
    '          <a class="dm-item" href="/blog-percentage-calculator.html"><span class="dm-icon">🔢</span>Percentage Guide</a>',
    '      <a class="dm-item" href="/blog.html">All guides →</a>',
    '          <div class="dm-divider"></div>',
    '          <a class="dm-all" href="/tools-hub.html">View All Tools &nbsp;&#8594;</a>',
    '        </div>',
    '      </div>',
    '    </div>',
    '    <a ' + navClass("contact.html") + ' href="/contact.html">Contact</a>',
    '    <a ' + navClass("privacy.html") + ' href="/privacy.html">Privacy</a>',
    '  </div>',
    '  <button class="hamburger" id="hamburgerBtn" aria-label="Menu">',
    '    <span></span><span></span><span></span>',
    '  </button>',
    '</nav>'
  ].join("\n");

  /* ── Build Mobile Menu HTML (Balanced Accordion Match) ── */
  var MOBILE_HTML = [
    '<div class="mobile-menu" id="mobileMenu">',
    '  <a class="nl" href="/">&#127968; Home</a>',
    '  <a class="nl" href="/about.html">&#8505;&#65039; About</a>',
    '  <a class="nl" href="/tools-hub.html">&#128736;&#65039; Tools Hub</a>',
    '  ',
    '  <div class="mobile-accordion">',
    '    <div class="accordion-header" onclick="toggleAcc(this)">🛠️ POPULAR TOOLS <span class="acc-arrow">▼</span></div>',
    '    <div class="accordion-content">',
    '      <a class="dm-item" href="/id-card-merger.html"><span class="dm-icon">🪪</span>ID Card Merger</a>',
    '      <a class="dm-item" href="/pdf-merger.html"><span class="dm-icon">📄</span>Merge PDF</a>',
    '      <a class="dm-item" href="/pdf-compressor.html"><span class="dm-icon">🗜️</span>Compress PDF</a>',
    '      <a class="dm-item" href="/pdf-unlock.html"><span class="dm-icon">🔓</span>Unlock PDF</a>',
    '      <a class="dm-item" href="/pdf-password-protect.html"><span class="dm-icon">🔐</span>Protect PDF</a>',
    '    </div>',
    '  </div>',
    '  ',
    '  <div class="mobile-accordion">',
    '    <div class="accordion-header" onclick="toggleAcc(this)">📚 EXPERT GUIDES <span class="acc-arrow">▼</span></div>',
    '    <div class="accordion-content">',
    '      <a class="dm-item" href="/how-to-merge-id-card-online.html"><span class="dm-icon">🪪</span>ID Card Guide</a>',
    '      <a class="dm-item" href="/how-to-merge-pdf-online.html"><span class="dm-icon">📄</span>Merge PDF Guide</a>',
    '      <a class="dm-item" href="/how-to-unlock-pdf-online.html"><span class="dm-icon">🔓</span>Unlock PDF Guide</a>',
    '      <a class="dm-item" href="/how-to-calculate-emi.html"><span class="dm-icon">📊</span>EMI Loan Guide</a>',
    '      <a class="dm-item" href="/blog-percentage-calculator.html"><span class="dm-icon">🔢</span>Percentage Guide</a>',
    '      <a class="dm-item" href="/blog.html">All guides →</a>',
    '    </div>',
    '  </div>',
    '  ',
    '  <a class="nl" href="/contact.html">&#9993;&#65039; Contact</a>',
    '  <a class="nl" href="/privacy.html">&#128274; Privacy</a>',
    '</div>'
  ].join("\n");

  window.toggleAcc = function(el) {
    el.classList.toggle("active");
    var content = el.nextElementSibling;
    if (content.style.display === "flex") {
      content.style.display = "none";
    } else {
      content.style.display = "flex";
    }
  };

  var placeholder = document.getElementById("navbar-placeholder");
  var existingNav = document.querySelector("nav");

  if (placeholder) {
    placeholder.innerHTML = NAV_HTML + MOBILE_HTML;
  } else if (existingNav) {
    var wrapper = document.createElement("div");
    wrapper.innerHTML = NAV_HTML + MOBILE_HTML;
    existingNav.parentNode.insertBefore(wrapper, existingNav);
    existingNav.parentNode.removeChild(existingNav);
    var oldMobile = document.getElementById("mobileMenu");
    if (oldMobile && !wrapper.contains(oldMobile)) {
      oldMobile.parentNode.removeChild(oldMobile);
    }
  } else {
    var wrapper2 = document.createElement("div");
    wrapper2.innerHTML = NAV_HTML + MOBILE_HTML;
    document.body.insertBefore(wrapper2, document.body.firstChild);
  }

  if (!document.getElementById("navbar-auto-css")) {
    var style = document.createElement("style");
    style.id = "navbar-auto-css";
    style.textContent = [
      "/* Navbar Auto CSS Framework */",
      "#mainNav{position:sticky;top:0;z-index:200;background:rgba(13,13,20,0.97);backdrop-filter:blur(24px);border-bottom:1px solid #2a2a3a;display:flex;align-items:center;justify-content:space-between;padding:0 28px;height:64px;box-sizing:border-box;}",
      "#mainNav .logo{font-size:19px;font-weight:800;color:#fff;text-decoration:none;flex-shrink:0;}",
      "#mainNav .logo span{color:#6c63ff;}",
      "#mainNav .logo em{color:#ff6584;font-style:normal;}",
      "#mainNav .nav-links{display:flex;align-items:center;gap:3px;}",
      "#mainNav .nl{padding:5px 11px;border-radius:16px;font-size:11px;font-weight:600;color:#6b6b80;text-decoration:none;border:1px solid transparent;transition:all 0.2s;white-space:nowrap;}",
      "#mainNav .nl:hover{color:#f7971e;border-color:rgba(247,151,30,0.3);}",
      "#mainNav .nl.act{background:#f7971e;color:#fff;border-color:#f7971e;}",
      "#mainNav .dropdown{position:relative;}",
      "#mainNav .dropdown-toggle{padding:5px 11px;border-radius:16px;font-size:11px;font-weight:600;color:#6b6b80;background:none;border:1px solid transparent;cursor:pointer;transition:all 0.2s;display:flex;align-items:center;gap:4px;font-family:'Plus Jakarta Sans',sans-serif;}",
      "#mainNav .dropdown-toggle:hover,#mainNav .dropdown.open .dropdown-toggle{color:#a78bfa;border-color:rgba(167,139,250,0.3);}",
      "#mainNav .dropdown-arrow{font-size:9px;transition:transform 0.25s;display:inline-block;}",
      "#mainNav .dropdown.open .dropdown-arrow{transform:rotate(180deg);}",
      "#mainNav .mega-menu{display:none;position:absolute;top:calc(100% + 10px);right:0;width:440px;background:rgba(22,22,35,0.98);backdrop-filter:blur(20px);border:1px solid rgba(167,139,250,0.2);border-radius:16px;padding:20px;box-shadow:0 16px 48px rgba(0,0,0,0.45);gap:20px;z-index:300;}",
      "#mainNav .dropdown.open .mega-menu{display:flex;}",
      "#mainNav .menu-col{flex:1;display:flex;flex-direction:column;gap:5px;}",
      "#mainNav .menu-label{font-size:11px;font-weight:800;color:#a78bfa;margin-bottom:8px;text-transform:uppercase;letter-spacing:1px;}",
      "#mainNav .dm-item{display:flex;align-items:center;gap:10px;padding:8px 12px;border-radius:8px;text-decoration:none;color:#e8e8f0;font-size:12px;font-weight:600;transition:all 0.18s;}",
      "#mainNav .dm-item:hover{background:rgba(167,139,250,0.1);color:#fff;}",
      "#mainNav .dm-icon{font-size:14px;width:20px;text-align:center;}",
      "#mainNav .dm-divider{height:1px;background:#2a2a3a;margin:8px 0;}",
      "#mainNav .dm-all{display:block;text-align:center;padding:10px;background:linear-gradient(135deg,rgba(167,139,250,0.15),rgba(108,99,255,0.1));color:#a78bfa;font-size:11px;font-weight:700;text-decoration:none;border-radius:8px;transition:all 0.2s;}",
      "#mainNav .dm-all:hover{background:rgba(167,139,250,0.25);color:#fff;}",
      "#mainNav .hamburger{display:none;flex-direction:column;gap:5px;cursor:pointer;padding:6px;border:none;background:none;}",
      "#mainNav .hamburger span{display:block;width:22px;height:2px;background:#6b6b80;border-radius:2px;transition:all 0.3s;}",
      "#mainNav .hamburger.open span:nth-child(1){transform:translateY(7px) rotate(45deg);}",
      "#mainNav .hamburger.open span:nth-child(2){opacity:0;}",
      "#mainNav .hamburger.open span:nth-child(3){transform:translateY(-7px) rotate(-45deg);}",
      " ",
      "/* Mobile Menu & Accordion CSS */",
      "#mobileMenu{display:none;position:fixed;top:64px;left:0;right:0;background:rgba(13,13,20,0.98);backdrop-filter:blur(20px);border-bottom:1px solid #2a2a3a;padding:16px 20px 20px;z-index:199;flex-direction:column;gap:8px;max-height:calc(100vh - 64px);overflow-y:auto;}",
      "#mobileMenu.open{display:flex;}",
      "#mobileMenu .nl{padding:12px 16px;border-radius:10px;font-size:14px;font-weight:600;border:1px solid #2a2a3a;color:#e8e8f0;text-decoration:none;transition:all 0.2s;}",
      "#mobileMenu .nl:hover{background:rgba(247,151,30,0.08);color:#f7971e;}",
      "#mobileMenu .nl.act{background:#f7971e;color:#fff;border-color:#f7971e;}",
      ".mobile-accordion{border:1px solid #2a2a3a;border-radius:10px;overflow:hidden;}",
      ".accordion-header{padding:14px 16px;font-size:13px;font-weight:700;color:#a78bfa;cursor:pointer;display:flex;justify-content:space-between;align-items:center;background:rgba(167,139,250,0.05); transition:background 0.2s;}",
      ".accordion-header:hover{background:rgba(167,139,250,0.1);}",
      ".accordion-header .acc-arrow{font-size:10px;transition:transform 0.3s;}",
      ".accordion-header.active .acc-arrow{transform:rotate(180deg);}",
      ".accordion-content{display:none;flex-direction:column;gap:4px;padding:8px 16px 16px;background:rgba(0,0,0,0.2);}",
      ".accordion-content .dm-item{padding:10px 12px;border-radius:8px;font-size:13px;color:#e8e8f0;text-decoration:none;display:flex;align-items:center;gap:10px;transition:all 0.2s;}",
      ".accordion-content .dm-item:hover{background:rgba(247,151,30,0.1);color:#f7971e;}",
      " ",
      "@media(max-width:850px){",
      "  #mainNav{padding:0 16px;}",
      "  #mainNav .nav-links{display:none;}",
      "  #mainNav .hamburger{display:flex;}",
      "}"
    ].join("");
    document.head.appendChild(style);
  }

  var guidesBtn = document.getElementById("guidesToggleBtn");
  var guidesDd  = document.getElementById("guidesDropdown");
  if (guidesBtn && guidesDd) {
    guidesBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      guidesDd.classList.toggle("open");
    });
    document.addEventListener("click", function (e) {
      if (!guidesDd.contains(e.target)) {
        guidesDd.classList.remove("open");
      }
    });
  }

  var hamburger  = document.getElementById("hamburgerBtn");
  var mobileMenu = document.getElementById("mobileMenu");
  if (hamburger && mobileMenu) {
    hamburger.addEventListener("click", function () {
      mobileMenu.classList.toggle("open");
      hamburger.classList.toggle("open");
    });
  }

})();

/* ── TOOLS AUTO-LOADER CORE MODULE (Smart Slicing Symmetrical Engine) ── */
(function () {
  "use strict";
  function detectPage() {
    var path = window.location.pathname.replace(/\/$/, "");
    var file = path.split("/").pop() || "index.html";
    if (file === "" || file === "index.html") return "home";
    if (file === "tools-hub.html") return "hub";
    return "tool";
  }
  var PAGE = detectPage();

  function badgeHTML(type) {
    var map = { free: { cls: "badge-free", label: "Free" }, pro: { cls: "badge-pro", label: "Pro" }, new: { cls: "badge-new", label: "New" }, ai: { cls: "badge-ai", label: "AI" } };
    var b = map[type] || map.free;
    return '<span class="oft-badge ' + b.cls + '">' + b.label + '</span>';
  }

  function homeCard(tool, idx) {
    var c = idx + 1;
    return '<a class="tc c' + c + '" href="' + tool.link + '" data-name="' + tool.title.toLowerCase() + ' ' + tool.desc.toLowerCase() + '"><div class="tc-top"><div class="ti i' + c + '">' + tool.emoji + '</div><span class="arrow">↗</span></div><div class="tc-body"><div class="tt">' + tool.title + '</div><div class="td">' + tool.desc + '</div></div><div class="tc-foot">' + badgeHTML(tool.badge) + '</div></a>';
  }

  function catLabel(cat) {
    var labels = { pdf: "PDF Tool", img: "Image Tool", tool: "Utility", calc: "Calculator", hlth: "Health Tool", ai: "AI Tool", yt: "YouTube Tool" };
    return labels[cat] || "Tool";
  }

  function hubCard(tool) {
    var btnClass = "btn-" + (tool.cat === "pdf" ? "pdf" : tool.cat === "img" ? "img" : tool.cat === "tool" ? "tool" : tool.cat === "calc" ? "calc" : tool.cat === "hlth" ? "hlth" : tool.cat === "yt" ? "yt" : "ai");
    return '<div class="tool-card ' + tool.cat + '" data-cat="' + tool.cat + '" data-name="' + tool.title.toLowerCase() + ' ' + tool.desc.toLowerCase() + '"><div class="card-top"><div class="card-icon ic-' + tool.cat + '">' + tool.emoji + '</div><div class="card-meta"><div class="card-category" style="color:' + tool.color + ';">' + catLabel(tool.cat) + '</div><div class="card-name">' + tool.title + '</div></div><span class="card-badge badge-' + tool.badge + '">' + tool.badge.toUpperCase() + '</span></div><p class="card-desc">' + tool.descLong + '</p><a class="use-tool-btn ' + btnClass + '" href="' + tool.link + '">⚡ Use Tool &nbsp;→</a></div>';
  }

  /* ── 🚀 IMAGE 1 RENDERING LOGIC: Build Beautiful Big Vertical Blocks ── */
  function oftCard(tool) {
    var defaultIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>';
    var rawIcon = tool.icon || defaultIcon;
    var iconColoured = rawIcon.replace('stroke="currentColor"', 'stroke="' + tool.color + '"').replace('fill="currentColor"', 'fill="' + tool.color + '"');
    
    return [
      '<a class="oft-tool-card ' + tool.cat + '" href="' + tool.link + '">',
      '  <div class="oft-icon-wrap c-' + tool.cat + '">' + iconColoured + '</div>',
      '  <span class="oft-tool-name">' + tool.title + '</span>',
      '  <p class="oft-tool-desc-block">' + tool.desc + '</p>',
      '  <div class="oft-badge-wrap">' + badgeHTML(tool.badge) + '</div>',
      '</a>'
    ].join("\n");
  }

  function injectCards() {
    if (typeof TOOLS_DATA === "undefined") return;
    var tools = TOOLS_DATA.filter(function(t){ return t.status === "active"; });
    document.querySelectorAll("[data-total]").forEach(function(el) { el.textContent = tools.length; });
    document.querySelectorAll(".why-desc").forEach(function(el) {
      if (/All \d+ tools are completely free/.test(el.textContent)) {
        el.textContent = el.textContent.replace(/All \d+ tools are completely free/, "All " + tools.length + " tools are completely free");
      }
    });
    if (PAGE === "home" || PAGE === "hub") {
      var grid = document.getElementById("toolsGrid");
      if (!grid) return;
      var input = document.querySelector("#searchInp, #searchBar");
      var count = document.getElementById("toolCount");
      var empty = document.getElementById("noResults");
      var query = document.getElementById("searchQuery");
      var buttons = document.querySelectorAll("[data-category]");
      var category = "all";
      document.querySelectorAll("[data-total]").forEach(function(el) {
        el.textContent = tools.length;
      });

      function render() {
        var term = input ? input.value.trim() : "";
        var words = term.toLowerCase().split(/\s+/);
        var results = tools.filter(function(tool) {
          var text = (tool.title + " " + tool.desc).toLowerCase();
          return (category === "all" || tool.cat === category) &&
            words.every(function(word) { return text.includes(word); });
        });
        grid.innerHTML = results.map(PAGE === "home" ? homeCard : hubCard).join("");
        if (count) count.textContent = results.length + (results.length === 1 ? " tool" : " tools");
        if (query) query.textContent = term;
        if (empty) empty.style.display = results.length ? "none" : "block";
      }

      buttons.forEach(function(button) {
        button.setAttribute("aria-pressed", button.dataset.category === category);
        button.addEventListener("click", function() {
          category = button.dataset.category;
          buttons.forEach(function(item) {
            item.classList.toggle("active", item === button);
            item.setAttribute("aria-pressed", item === button);
          });
          render();
        });
      });
      if (input) {
        function submitSearch() {
          render();
          (count || grid).scrollIntoView({block: "center"});
        }
        input.addEventListener("input", render);
        input.addEventListener("keydown", function(event) {
          if (event.key === "Enter" && !event.isComposing) submitSearch();
        });
        var search = document.querySelector(".search-btn, button.search-icon");
        if (search) search.addEventListener("click", submitSearch);
      }
      render();
    }
    if (PAGE === "tool") {
      var oftGrid = document.getElementById("oftGrid");
      if (!oftGrid) return;
      var current = window.location.pathname;
      
      var filtered = tools.filter(function (t) { 
        return t.link !== current && !current.endsWith(t.link.replace("/", "")); 
      });

      var currentTool = tools.find(function(t) { return t.link === current; });
      var finalSelection = filtered.filter(function(t) { return currentTool && t.cat === currentTool.cat; }).concat(filtered.filter(function(t) { return !currentTool || t.cat !== currentTool.cat; })).slice(0, 6);
      document.querySelectorAll(".oft-sub").forEach(function(el) {
        el.textContent = "Explore " + tools.length + " free online tools. No signup required. PDF Unlock and Password Protect use server processing.";
      });
      document.querySelectorAll(".oft-view-all").forEach(function(el) {
        el.textContent = "View All " + tools.length + " Free Tools →";
      }); 
      oftGrid.innerHTML = finalSelection.map(oftCard).join("");
    }
  }

  function injectFooter() {
    if (typeof TOOLS_DATA === "undefined") return;
    var tools = TOOLS_DATA.filter(function(t){ return t.status === "active"; });
    var col1 = document.getElementById("footerCol1");
    var col2 = document.getElementById("footerCol2");
    if (!col1 && !col2) return;
    var half = Math.ceil(tools.length / 2);
    var left = tools.slice(0, half);
    var right = tools.slice(half);
    function linkHTML(t) { return '<a href="' + t.link + '"><span class="fl-icon">' + t.emoji + '</span> ' + t.title + '</a>'; }
    if (col1) col1.innerHTML = left.map(linkHTML).join("");
    if (col2) col2.innerHTML = right.map(linkHTML).join("");
  }

  function init() {
    injectCards();
    injectFooter();
    
    if (!document.getElementById("master-hub-css-injection")) {
      var style = document.createElement("style");
      style.id = "master-hub-css-injection";
      style.textContent = [
        ".use-tool-btn { display: flex; align-items: center; justify-content: center; width: 100%; padding: 12px; border-radius: 12px; font-size: 14px; font-weight: 700; text-decoration: none; color: #fff; transition: all 0.25s ease; margin-top: auto; border: none; cursor: pointer; box-sizing: border-box; }",
        ".btn-pdf { background: linear-gradient(135deg, #ff6584, #c0245e); } .btn-pdf:hover { box-shadow: 0 6px 20px rgba(255, 101, 132, 0.35); transform: translateY(-2px); }",
        ".btn-img { background: linear-gradient(135deg, #06b6d4, #0891b2); } .btn-img:hover { box-shadow: 0 6px 20px rgba(6, 182, 212, 0.35); transform: translateY(-2px); }",
        ".btn-calc { background: linear-gradient(135deg, #10b981, #059669); } .btn-calc:hover { box-shadow: 0 6px 20px rgba(16, 185, 129, 0.35); transform: translateY(-2px); }",
        ".btn-tool { background: linear-gradient(135deg, #6c63ff, #4f46e5); } .btn-tool:hover { box-shadow: 0 6px 20px rgba(108, 99, 255, 0.35); transform: translateY(-2px); }",
        ".btn-hlth { background: linear-gradient(135deg, #f7971e, #d97706); } .btn-hlth:hover { box-shadow: 0 6px 20px rgba(247, 151, 30, 0.35); transform: translateY(-2px); }",
        ".btn-ai { background: linear-gradient(135deg, #a78bfa, #7c3aed); } .btn-ai:hover { box-shadow: 0 6px 20px rgba(167, 139, 250, 0.35); transform: translateY(-2px); }",
        ".btn-yt { background: linear-gradient(135deg, #ff0000, #cc0000); } .btn-yt:hover { box-shadow: 0 6px 20px rgba(255, 0, 0, 0.35); transform: translateY(-2px); }",
        ".tool-card { display: flex; flex-direction: column; justify-content: space-between; height: 100%; }",
        " ",
        "/* 📊 MASTER INJECTION: PREMIUM BIG VERTICAL BLOCKS SYSTEM */",
        ".oft-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; margin: 20px 0; }",
        ".oft-tool-card { background: rgba(28,28,40,0.85); border: 1px solid #2a2a3a; border-radius: 16px; padding: 24px 16px; text-align: center; display: flex; flex-direction: column; align-items: center; justify-content: flex-start; text-decoration: none; position: relative; overflow: hidden; transition: all 0.25s ease; box-sizing: border-box; }",
        ".oft-tool-card:hover { transform: translateY(-4px); border-color: rgba(255,101,132,0.4); box-shadow: 0 12px 32px rgba(255,101,132,0.15); }",
        ".oft-icon-wrap { width: 52px; height: 52px; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 14px; transition: transform 0.25s; }",
        ".oft-icon-wrap.c-pdf { background: rgba(255,101,132,0.1); border: 1px solid rgba(255,101,132,0.2); }",
        ".oft-icon-wrap.c-img { background: rgba(6,182,212,0.1); border: 1px solid rgba(6,182,212,0.2); }",
        ".oft-icon-wrap.c-tool { background: rgba(108,99,255,0.1); border: 1px solid rgba(108,99,255,0.2); }",
        ".oft-icon-wrap.c-calc { background: rgba(16,185,129,0.1); border: 1px solid rgba(16,185,129,0.2); }",
        ".oft-icon-wrap svg { width: 24px; height: 24px; }",
        ".oft-tool-name { font-size: 15px; font-weight: 800; color: #fff; margin-bottom: 8px; line-height: 1.3; }",
        ".oft-tool-desc-block { font-size: 11px; color: #a0a0b4; line-height: 1.6; margin: 0 0 14px 0; padding: 0; text-align: center; }",
        ".oft-badge-wrap { margin-top: auto; display: block; }",
        ".oft-badge { display: inline-block; font-size: 9px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; padding: 4px 12px; border-radius: 20px; }",
        ".oft-badge.free, .oft-badge.badge-free { background: rgba(67,233,123,0.12); color: #43e97b; border: 1px solid rgba(67,233,123,0.22); }",
        ".oft-badge.new, .oft-badge.badge-new { background: rgba(247,151,30,0.12); color: #f7971e; border: 1px solid rgba(247,151,30,0.22); }",
        ".oft-badge.pro, .oft-badge.badge-pro { background: rgba(108,99,255,0.12); color: #8b83ff; border: 1px solid rgba(108,99,255,0.22); }",
        " ",
        "/* 📱 PERFECT STACKED SINGLE COLUMN RESPONSIVE GRID FOR MOBILE */",
        "@media (max-width: 768px) {",
        "  .oft-grid { grid-template-columns: 1fr !important; gap: 14px !important; }",
        "  .oft-tool-card { width: 100% !important; padding: 24px 18px !important; }",
        "}"
      ].join("\n");
      document.head.appendChild(style);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
