/* =========================================================
   common.js: 모든 페이지 공통 스크립트
   - 헤더 모바일 메뉴 열기/닫기
   - 현재 페이지 메뉴 표시 (aria-current="page")

   ※ 헤더/푸터는 각 HTML 페이지에 직접 작성되어 있습니다.
     KR/EN 전환 링크도 페이지마다 HTML에 직접 적습니다. (검색엔진이 읽을 수 있도록)
   ========================================================= */
(function () {
  "use strict";

  const DESKTOP_QUERY = window.matchMedia("(min-width: 1024px)");

  /** "/a/index.html"과 "/a/"를 같은 주소로 취급하기 위해 정리 */
  function normalizePath(pathname) {
    return pathname.replace(/\/index\.html$/, "/");
  }

  /* ---------- 모바일 메뉴 ---------- */
  function initMobileNav() {
    const toggle = document.querySelector(".site-header__toggle");
    const nav = document.getElementById("site-nav");
    if (!toggle || !nav) return;

    const openLabel = toggle.getAttribute("aria-label");
    const closeLabel = toggle.dataset.closeLabel || openLabel;

    function setOpen(open) {
      document.body.classList.toggle("nav-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? closeLabel : openLabel);
    }

    toggle.addEventListener("click", function () {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });

    // ESC 키로 닫기
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && document.body.classList.contains("nav-open")) {
        setOpen(false);
        toggle.focus();
      }
    });

    // 메뉴 안의 링크를 누르면 닫기 (같은 페이지 앵커 이동 시)
    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) setOpen(false);
    });

    // 데스크톱 크기로 바뀌면 닫힌 상태로 초기화
    DESKTOP_QUERY.addEventListener("change", function (event) {
      if (event.matches) setOpen(false);
    });
  }

  /* ---------- 현재 페이지 메뉴 표시 ---------- */
  function markCurrentNav() {
    const current = normalizePath(window.location.pathname);

    document.querySelectorAll(".site-nav__link").forEach(function (link) {
      if (normalizePath(link.pathname) === current) {
        link.setAttribute("aria-current", "page");
      }
    });
  }

  function init() {
    initMobileNav();
    markCurrentNav();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
