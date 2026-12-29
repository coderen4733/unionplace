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

  /* ---------- 현재 페이지 메뉴 표시 ----------
     - 메뉴 주소와 현재 주소가 같으면 aria-current="page"
     - <body data-section="products">처럼 페이지가 속한 메뉴를 적어 두면,
       같은 data-section 값을 가진 메뉴에 aria-current="true" (예: 제품 상세 페이지 → Products) */
  function markCurrentNav() {
    const current = normalizePath(window.location.pathname);
    const section = document.body.dataset.section;

    document.querySelectorAll(".site-nav__link").forEach(function (link) {
      if (normalizePath(link.pathname) === current) {
        link.setAttribute("aria-current", "page");
      } else if (section && link.dataset.section === section) {
        link.setAttribute("aria-current", "true");
      }
    });

    // 하위 메뉴: 페이지 단위 링크만 표시 (#앵커 링크는 같은 페이지의 섹션이라 제외)
    document.querySelectorAll(".site-nav__sublink").forEach(function (link) {
      if (!link.hash && normalizePath(link.pathname) === current) {
        link.setAttribute("aria-current", "page");
      }
    });
  }

  /* ---------- 제품 탭: 현재 제품 탭이 보이도록 가로 스크롤 (모바일) ---------- */
  function revealCurrentTab() {
    const current = document.querySelector('.product-tabs__link[aria-current="page"]');
    if (!current) return;

    const list = current.closest(".product-tabs__list");
    const item = current.parentElement;
    list.scrollLeft = item.offsetLeft - (list.clientWidth - item.offsetWidth) / 2;
  }

  function init() {
    initMobileNav();
    markCurrentNav();
    revealCurrentTab();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
