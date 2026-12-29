# Project Overview: UNIONPLACE Official Website

폐쇄망 환경의 고객사들을 대상으로 로컬 AI 제품 및 솔루션을 판매하는 **UNIONPLACE**의 공식 웹사이트 리뉴얼 프로젝트입니다.
별도의 빌드 도구나 프레임워크 없이 순수 정적 웹 기술(HTML5, CSS3, 최대한 Vanilla JS)로 구축하며, 테스트는 GitHub Pages를 통해 배포합니다. 추후 카페24나 AWS에 서버를 둘 예정이지만, 이는 개발이 완료되면 다시 논의할 예정입니다.
기존 회사 홈페이지는 (https://www.unionplace.co.kr) 이고, 현재 롤모델로 삼은 사이트는 (https://lomin.ai) 입니다.

이번 공식 웹사이트 리뉴얼의 목표는 검색엔진 최적화(SEO) 입니다. 
- 검색엔진 등록 및 수집 요청: 구글 서치 콘솔, 네이버 서치어드바이저 작업을 진행해야 합니다. (일단 홈페이지 완성 후 추가 작업 예정)
- HTML 기본 태그 최적화 (온페이지 SEO): `<head>`, `<title>`, `<meta name="description">`, `<h1>`~`<h3>` 구조화, `<img src="..." alt="이미지 설명">`에서 대체 텍스트 작성 등으로 검색 노출도를 끌어올립니다.
- 시멘틱 마크업 적용(의미론적 HTML 구성): `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>` 등 태그들을 적절하게 최적화하여 HTML 구성
- 모바일 최적화 (반응형 웹)
- HTTPS 보안 프로토콜 적용 확인 (HTTPS 적용 완료된 상태)
- 외부 채널 연결 및 콘텐츠 활성화: 공식 네이버 블로그, 기술 블로그(velog 등), 인스타그램 등 신뢰할 수 있는 외부 채널 링크 (반대로 각각의 채널에서 자사 홈페이지 URL 연결하는 작업도 홈페이지 완성 후 추가 작업 예정)

## Tech Stack & Hosting
- **Frontend:** HTML5, CSS3, 최대한 Vanilla JavaScript (ES6+)
- **Build Tool:** None (No `npm`, no bundler; deploy static files directly)
- **Hosting:** GitHub Pages 또는 Cafe24
- **Media Storage:** AWS S3 (대용량 배너, 제품 스크린샷 등 외부 호스팅) 또는 Cafe24
- **Blog:** 외부 네이버 블로그, Velog, Instagram 연결 (푸터 아이콘 링크로 제공)

## Directory Structure
```text
unionplace/
├── index.html          # 국문(KR) 메인. 한 페이지로 된 메뉴(business, aboutus, esg)는 루트에 배치
├── business.html
├── ...
├── products/           # 제품 페이지 묶음 → 주소: /products/, /products/docpro.html
│   ├── index.html      # 제품 목록 페이지
│   ├── docpro.html     # 제품 상세 페이지 ({제품명 소문자}.html)
│   └── ...
├── ...
├── en/                 # 영문(EN) 페이지: 루트의 국문 페이지와 "같은 파일명"으로 1:1 대응
│   ├── index.html
│   ├── products/
│   │   └── docpro.html
│   └── ...
├── css/                # 스타일시트 (국문/영문 공용)
├── js/                 # 바닐라 자바스크립트 로직 (국문/영문 공용)
└── assets/             # 로컬 정적 리소스 (국문/영문 공용)
    ├── images/         # 로고(unionplace-logo.png, unionplace-logo-dark.png), 파비콘, 소형 UI 아이콘 등 경량 이미지
    ├── fonts/          # 로컬 웹폰트 (.woff2)
    └── docs/           # 회사소개서, 브로슈어 등 다운로드 문서 (.pdf)
```

## 다국어 (KR/EN)
- **방식:** 국문 페이지는 루트(`/`), 영문 페이지는 `/en/` 하위 폴더에 별도 HTML로 작성합니다. (JS로 텍스트를 치환하는 방식은 사용하지 않음)
- **1:1 파일 대응:** 모든 국문 페이지는 `/en/`에 같은 파일명의 영문 페이지를 가져야 합니다. (예: `products/docpro.html` ↔ `en/products/docpro.html`) 헤더의 KR/EN 전환 버튼은 이 규칙을 이용해 현재 페이지의 대응 페이지로 이동합니다.
- **언어 선언:** 국문 페이지는 `<html lang="ko">`, 영문 페이지는 `<html lang="en">`으로 선언합니다.
- **SEO:** 각 페이지 `<head>`에 서로의 대응 페이지를 가리키는 `<link rel="alternate" hreflang="ko">`, `<link rel="alternate" hreflang="en">`을 넣습니다.
- **공용 리소스:** `css/`, `js/`, `assets/`는 국문/영문이 함께 사용하며, 언어별로 복제하지 않습니다.

## Coding & Path Conventions

### 1. 경로 규칙 (중요)
- **`/`로 시작하는 절대 경로 금지:** GitHub Pages는 사이트를 `/unionplace/` 같은 하위 경로로 서비스하므로 `/assets/...` 형태의 경로는 깨집니다. 항상 상대 경로를 사용합니다.
- **페이지 위치 기준 상대 경로:** 모든 경로(헤더·푸터 포함)는 그 페이지 파일의 위치를 기준으로 작성합니다.
  - 루트의 국문 페이지(`index.html`): `./css/base.css`, `./business.html`, `./products/docpro.html`
  - 국문 제품 페이지(`products/docpro.html`): `../css/base.css`, `../business.html`, `./whitesense.html`(같은 폴더의 다른 제품)
  - 영문 페이지(`en/business.html`): `../css/base.css`, `./esg.html`(같은 폴더의 영문 페이지), `../business.html`(국문 페이지)
  - 영문 제품 페이지(`en/products/docpro.html`): `../../css/base.css`, `../index.html` 대신 `../`(영문 메인)
- **폴더의 대표 페이지(`index.html`)는 폴더 주소로 링크합니다.** 주소에 `index.html`이 붙지 않게 하기 위함입니다. (검색엔진이 `/products/`와 `/products/index.html`을 다른 주소로 보지 않도록)
  - 올바른 예: 홈 `./` 또는 `../`, 제품 목록 `./products/`, 영문 메인 `./en/`
  - 잘못된 예: `./index.html`, `./products/index.html`
- **`.html` 확장자는 붙입니다.** (`./products/docpro.html`) 확장자 없는 주소는 호스팅에 따라 동작하지 않을 수 있음
- **파일 및 폴더 네이밍:** 모든 파일명과 폴더명은 소문자와 하이픈(`-`)만 사용합니다. (예: `company-brochure.pdf`)

### 2. 공통 헤더·푸터 (각 페이지에 직접 작성)
- **SEO를 위해 헤더와 푸터는 JS로 불러오지 않고, 모든 HTML 페이지에 직접 작성합니다.** (`fetch()`로 삽입하면 일부 검색로봇이 메뉴·푸터 링크와 회사 정보를 읽지 못함) 빌드 도구나 별도 컴포넌트 파일은 사용하지 않습니다.
- 헤더와 푸터는 `<!-- ===== HEADER START ... ===== -->` ~ `<!-- ===== HEADER END ===== -->`, `<!-- ===== FOOTER START ... ===== -->` ~ `<!-- ===== FOOTER END ===== -->` 주석으로 감쌉니다.
- 헤더나 푸터를 수정할 때는 **모든 페이지(국문·영문)에 같은 변경을 반영**합니다. 국문 페이지끼리, 영문 페이지끼리는 경로와 KR/EN 링크를 제외하고 내용이 같아야 합니다.
- 페이지마다 달라지는 부분:
  - 경로: 페이지가 있는 폴더 깊이에 따라 `./`, `../`, `../../`로 달라짐 (경로 규칙 참고)
  - KR/EN 전환 링크: 현재 페이지와 같은 위치의 국문/영문 페이지를 HTML에 직접 적고, 현재 언어 링크에 `aria-current="true"`를 붙입니다. (예: `products/docpro.html`의 EN 링크 → `../en/products/docpro.html`, `en/products/docpro.html`의 KR 링크 → `../../products/docpro.html`)
- 현재 페이지 메뉴 강조와 모바일 메뉴 열기/닫기는 `js/common.js`가 처리합니다.
  - 메뉴 주소와 현재 주소가 같으면 `aria-current="page"`
  - 하위 페이지는 `<body data-section="products">`처럼 속한 메뉴를 적습니다. 헤더 메뉴 링크의 `data-section` 값과 같으면 그 메뉴가 강조됩니다. (값: `home`, `products`, `business`, `aboutus`, `esg`)
- 로컬에서는 VS Code Live Server로 실행해 확인합니다.

### 3. 스타일 (CSS)
- `css/base.css`: 디자인 토큰(CSS 변수), 리셋, 공통 유틸리티(`.container`, `.btn` 등). 모든 페이지가 불러옵니다.
- `css/layout.css`: 헤더·푸터 등 공통 레이아웃. 모든 페이지가 불러옵니다.
- `css/{페이지명}.css`: 해당 페이지 전용 스타일 (예: `index.css`). 국문/영문이 같은 파일을 씁니다.
- `css/product.css`: 제품 상세 페이지(`products/*.html`) 공통 스타일.
- 폰트: Pretendard 서브셋(`assets/fonts/`, 400/600/700/800)을 `base.css`의 `@font-face`로 불러옵니다. 그 외 굵기는 쓰지 않습니다.
- 제품 구성도(SVG 도식)는 기존 홈페이지의 네이비 계열 색상을 유지하며, `base.css`의 `--color-diagram-*` 변수를 사용합니다.
- 색상, 폰트, 간격 등은 값을 직접 쓰지 않고 `base.css`의 CSS 변수(`var(--color-primary)` 등)를 사용합니다.
- 브랜드 색상은 로고에서 추출한 레드 `#E63A25`, 그레이 `#808284`입니다.
- 폭 규칙: 헤더·푸터는 화면 전체 폭(`.container.container--full`), 본문 콘텐츠는 최대 1200px(`.container`)을 씁니다. 좌우 여백은 모바일 20px / 태블릿 32px / 데스크톱 40px입니다. (lomin.ai 참고)
- 반응형 breakpoint: 모바일 ~767px / 태블릿 768px~1023px / 데스크톱 1024px~ (모바일 우선으로 작성하고 `min-width` 미디어쿼리로 확장)

### 4. 로고 사용
- 흰 배경(헤더 등): `assets/images/unionplace-logo.png`
- 어두운 배경(푸터 등): `assets/images/unionplace-logo-dark.png` (PLACE 글자가 흰색이라 흰 배경에서는 보이지 않음)

### 5. 임시값 (placeholder)
- 아직 확인되지 않은 정보(전화번호, 주소, 사업자등록번호, SNS 링크, 문구 등)는 `02-0000-0000`처럼 임시값으로 채우고, 바로 앞에 `<!-- TODO(placeholder): 설명 -->` 주석을 답니다.
- 실제 값을 넣을 때는 `TODO(placeholder)`로 검색해 모두 찾아 바꾸고, 해당 주석을 지웁니다.

### 6. 외부 리소스 및 보안
- **AWS S3 이미지:** 고해상도 또는 용량이 큰 이미지는 로컬 `assets/images/`에 추가하지 않고 AWS S3의 `https://` URL을 직접 참조합니다.
- **외부 링크:** 푸터의 네이버 블로그 등 새 탭(`target="_blank"`)으로 열리는 모든 외부 링크에는 반드시 `rel="noopener noreferrer"` 속성을 포함합니다.

### 7. UI/UX & SEO 가이드라인
- **반응형 웹:** 모바일, 태블릿, 데스크톱 화면을 모두 지원하는 반응형 레이아웃으로 작성합니다.
- **시맨틱 마크업:** 검색엔진 최적화(SEO)와 웹 접근성을 위해 `<header>`, `<nav>`, `<main>`, `<section>`, `<footer>` 등 시맨틱 태그를 우선 사용합니다.
- **외부 라이브러리 정책:** `npm` 설치나 빌드 도구가 필요한 패키지(React, Vite 등)는 사용하지 않습니다. Bootstrap이나 jQuery 등 경량 라이브러리가 필요할 경우 버전이 고정된 CDN(`<link>`, `<script>`)으로만 불러오며, `integrity`와 `crossorigin="anonymous"` 속성을 함께 명시합니다.


## Pages
각 페이지의 하위 섹션에는 아래의 고정된 앵커 ID를 붙입니다. (제품은 섹션이 아니라 페이지 단위) 푸터 사이트맵과 헤더 링크가 이 ID로 이동하므로, 바꿀 때는 링크도 함께 수정합니다. (국문/영문 동일)

페이지는 크게 `index.html`, `products/`, `business.html`, `aboutus.html`, `esg.html`로 나눠질 것 같습니다. 이는 개발하면서 변경될 수도 있고, 하나의 페이지가 여러개로 쪼개질 수도 있습니다. 헤더와 푸터는 `index.html`에서 만든 것을 다른 모든 페이지에 그대로 복사해 사용합니다. ("공통 헤더·푸터" 규칙 참고)

### 1. index.html
- 홈페이지에서 가장 처음에 보여지는 페이지입니다.
- 헤더의 회사 로고를 클릭해도 여기로 오게 됩니다.
- 공통 헤더와 푸터의 기준 페이지입니다. 다른 페이지는 여기의 헤더·푸터를 복사해 사용합니다.

### 2. products/ (제품 목록 + 제품 상세)
- `products/index.html`: 전체 제품을 한눈에 소개하는 목록 페이지입니다. 주소는 `/products/` (아직 미작성)
- 제품마다 상세 페이지를 따로 둡니다: `products/{제품명 소문자}.html` (예: `products/docpro.html` → 주소 `/products/docpro.html`, 영문은 `en/products/docpro.html`)
- 현재 제품: CodeSense, OmniSense, DataPro, DocPro, MultiSense, WhiteSense, CMP
  - TTSPro, MLSense는 현재 제외 (추후 복구 가능)
  - 작성 완료(국문): CodeSense, DataPro, DocPro, MultiSense, WhiteSense, CMP
  - OmniSense는 다른 개발자가 작업 중이라 보류 (작업 요청이 있을 때까지 만들지 않음)
  - DataPro는 PPT 자료 기준으로 작성했으며, 주요 특징과 서비스 아키텍처 사이에 "RAG 데이터 처리 과정"(5단계) 섹션이 추가로 있습니다. (DataPro의 핵심 기능을 먼저 보여주고, 전체 RAG 구조는 그다음에 보여주는 순서)
  - CMP는 PPT 자료와 기존 홈페이지 내용을 함께 사용했으며, 서비스 아키텍처와 하단 도입 문의 사이에 "서비스 제공 방식"(General / Custom Edition) 섹션이 추가로 있습니다. CMP 구성도는 이미지가 아닌 HTML 텍스트로 작성합니다. (모듈 이름이 검색엔진에 읽히도록)
  - CodeSense는 기존 홈페이지 내용 기준이며, 서비스 아키텍처 뒤에 IDE 플러그인 → 사용 흐름(4단계) → UniSense 관리자 시스템 → 구축 사례·제품소개서 다운로드 섹션이 추가로 있습니다. IDE 플러그인·사용 흐름은 기존 홈페이지 이미지(IDE 화면, IDE 로고, 단계 아이콘, 사용 흐름 화면)를 그대로 잘라 쓰고, 테두리·글자는 HTML로 작성합니다. 이미지와 관리자 화면 캡처는 `assets/images/products/codesense/`, 고객사 로고는 `assets/images/clients/`에 WebP로 둡니다. (aboutus.html 고객사 섹션에서도 재사용) 제품소개서 PDF는 수정 완료 후 `assets/docs/codesense-catalog.pdf`로 업로드 예정입니다.
- 제품 상세 페이지 구성: 상단 배너(`page-hero`) → 제품 탭(`product-tabs`, 전체 제품 목록) → 제품 소개 → 주요 특징 → 서비스 아키텍처 → 하단 도입 문의
- 제품 탭, 푸터 사이트맵의 제품 목록은 위 제품 목록과 순서가 같아야 합니다. 제품을 추가·삭제하면 모든 페이지의 제품 탭과 푸터를 함께 수정합니다.
- 하단 도입 문의 버튼은 `mailto:union_contact@unionplace.co.kr`로 연결합니다.
- 카드와 구성도 요소에는 은은한 마우스 오버 효과를 줍니다. (`product.css` 8번: 4px 이하 이동, 0.25초, 마우스 기기에서만, "동작 줄이기" 설정 시 움직임 없음) 클릭되지 않는 요소이므로 커서 모양은 바꾸지 않습니다.
- 내용(문구, SVG 도식)은 기존 홈페이지 소스(`My-Web-dev/products/product_*.html`)에서 가져옵니다.

### 3. business.html
- 자사 사업 영역을 소개하는 페이지입니다.
- 자사 사업 영역에는 AI Solutions, SI&SM, R&D가 있습니다.
- AI Solutions: 사업개요, 사업영역, 솔루션 적용사례 및 활용분야
- SI&SM: 사업개요, 사업영역, 구축사례(분야별/연도별)
- R&D: R&D개요, R&D영역, R&D개발제품
- 섹션 앵커 ID: `#ai-solutions`, `#si-sm`, `#rnd`

### 4. aboutus.html
- 자사 회사 소개를 하는 페이지입니다.
- 회사 소개에는 개요, 연혁, 인증 및 수상, 특허, 고객사 및 협력사, CONTACT가 있습니다.
- 섹션 앵커 ID: `#overview`, `#history`, `#awards`, `#patents`, `#clients`, `#contact` (헤더의 Contact Us 버튼은 `aboutus.html#contact`로 이동)

### 5. esg.html
- 자사의 ESG 경영을 소개하는 페이지입니다.
- 이 페이지에서는 CEO 인사말, 비전 및 목표, 윤리규범/정책, 제보하기가 있습니다.
- 섹션 앵커 ID: `#ceo-message`, `#vision`, `#ethics`, `#report`

### 6. 공통 헤더 (header)
- 모든 페이지에 직접 작성하는 공통 header 부분입니다.
- 좌측: 로고 (클릭 시 같은 언어의 메인으로 이동: 국문은 사이트 루트 `/`, 영문은 `/en/`)
- 우측: Products, Business, About Us, ESG 메뉴버튼, KR/EN 전환버튼(현재 페이지와 같은 파일명의 다른 언어 페이지로 이동), Contact Us 버튼
- 하위 메뉴: 데스크톱에서는 메뉴에 마우스를 올리거나 키보드로 포커스하면 아래로 드롭다운이 열립니다. 모바일·태블릿 메뉴 패널에서는 항상 펼쳐서(2열) 보여줍니다. 하위 메뉴 항목은 푸터 사이트맵과 같게 유지합니다.

### 7. 공통 푸터 (footer)
- 모든 페이지에 직접 작성하는 공통 footer 부분입니다.
- 좌측: 회사 간략 소개(로고, 주소, 전화번호, 팩스번호, 이메일 등)
- 우측: 각 메뉴와 상세메뉴를 한눈에 볼 수 있고, 클릭 시 바로 이동할 수 있는 버튼
- 하단: 네이버 블로그, Velog, 인스타그램 아이콘 배치(우측)
  - 공식 블로그(네이버): https://blog.naver.com/unionplace_ai
  - 기술 블로그(Velog): https://velog.io/@unionplace
  - 공식 SNS(Instagram): https://www.instagram.com/unionplace_official

