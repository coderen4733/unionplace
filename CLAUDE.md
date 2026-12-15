# Project Overview: UNIONPLACE Official Website

폐쇄망 환경의 고객사들을 대상으로 로컬 AI 제품 및 솔루션을 판매하는 **UNIONPLACE**의 공식 웹사이트 리뉴얼 프로젝트입니다.
별도의 빌드 도구나 프레임워크 없이 순수 정적 웹 기술(HTML5, CSS3, 최대한 Vanilla JS)로 구축하며, 테스트는 GitHub Pages를 통해 배포합니다. 추후 카페24나 AWS에 서버를 둘 예정이지만, 이는 개발이 완료되면 다시 논의할 예정입니다.
기존 회사 홈페이지는 (https://www.unionplace.co.kr) 이고, 현재 롤모델로 삼은 사이트는 (https://lomin.ai) 입니다.

## Tech Stack & Hosting
- **Frontend:** HTML5, CSS3, 최대한 Vanilla JavaScript (ES6+)
- **Build Tool:** None (No `npm`, no bundler; deploy static files directly)
- **Hosting:** GitHub Pages 또는 Cafe24
- **Media Storage:** AWS S3 (대용량 배너, 제품 스크린샷 등 외부 호스팅) 또는 Cafe24
- **Blog:** 외부 네이버 블로그, Velog, Instagram 연결 (푸터 아이콘 링크로 제공)

## Directory Structure
```text
unionplace/
├── index.html          # 메인 페이지 (실제 라우팅되는 HTML 페이지는 모두 루트에 배치)
├── components/         # 페이지에 동적으로 삽입되는 공통 UI 조각
│   ├── header.html
│   └── footer.html
├── css/                # 스타일시트
├── js/                 # 바닐라 자바스크립트 로직
└── assets/             # 로컬 정적 리소스
    ├── images/         # 로고(.svg), 파비콘, 소형 UI 아이콘 등 경량 이미지
    ├── fonts/          # 로컬 웹폰트 (.woff2)
    └── docs/           # 회사소개서, 브로슈어 등 다운로드 문서 (.pdf)
```

## Coding & Path Conventions

### 1. 경로 규칙 (중요)
- **루트 기준 상대 경로 사용:** `components/header.html` 및 `components/footer.html` 내부의 링크(`<a>`)와 이미지(`<img>`) 경로는 `components/` 폴더 기준이 아니라, **이를 불러오는 루트의 HTML 파일(`index.html` 등) 기준**으로 작성합니다.
  - 올바른 예: `./assets/images/logo.svg`, `./about.html`
  - 잘못된 예: `../assets/images/logo.svg`
- **파일 및 폴더 네이밍:** 모든 파일명과 폴더명은 소문자와 하이픈(`-`)만 사용합니다. (예: `company-brochure.pdf`)

### 2. 컴포넌트 관리 (`components/`)
- 헤더와 푸터는 `js/` 내 공통 스크립트에서 `fetch()` API를 사용해 비동기로 로드하고 지정된 컨테이너(`<header id="header">`, `<footer id="footer">`)에 삽입합니다.
- 로컬에서 `fetch()` 테스트 시 CORS 오류를 방지하기 위해 VS Code Live Server 등 로컬 웹 서버 환경에서 실행합니다.

### 3. 외부 리소스 및 보안
- **AWS S3 이미지:** 고해상도 또는 용량이 큰 이미지는 로컬 `assets/images/`에 추가하지 않고 AWS S3의 `https://` URL을 직접 참조합니다.
- **외부 링크:** 푸터의 네이버 블로그 등 새 탭(`target="_blank"`)으로 열리는 모든 외부 링크에는 반드시 `rel="noopener noreferrer"` 속성을 포함합니다.

### 4. UI/UX & SEO 가이드라인
- **반응형 웹:** 모바일, 태블릿, 데스크톱 화면을 모두 지원하는 반응형 레이아웃으로 작성합니다.
- **시맨틱 마크업:** 검색엔진 최적화(SEO)와 웹 접근성을 위해 `<header>`, `<nav>`, `<main>`, `<section>`, `<footer>` 등 시맨틱 태그를 우선 사용합니다.
- **외부 라이브러리 정책:** `npm` 설치나 빌드 도구가 필요한 패키지(React, Vite 등)는 사용하지 않습니다. Bootstrap이나 jQuery 등 경량 라이브러리가 필요할 경우 버전이 고정된 CDN(`<link>`, `<script>`)으로만 불러오며, `integrity`와 `crossorigin="anonymous"` 속성을 함께 명시합니다.


## Pages
페이지는 크게 `index.html`, `products.html`, `business.html`, `aboutus.html`, `esg.html`로 나눠질 것 같습니다. 이는 개발하면서 변경될 수도 있고, 하나의 페이지가 여러개로 쪼개질 수도 있습니다. `index.html`의 경우 처음 개발 때 여기에 header와 footer를 모두 만든 뒤 `header.html`, `footer.html`로 분리하여, 다른 페이지에서도 공통적으로 활용할 수 있도록 만듭니다.

### 1. index.html
- 홈페이지에서 가장 처음에 보여지는 페이지입니다.
- 헤더의 회사 로고를 클릭해도 여기로 오게 됩니다.
- 처음에 header와 footer를 여기에 만들고, 다른 페이지에서도 함께 쓰기 위해 `header.html`, `footer.html`로 분리합니다.

### 2. products.html
- 자사 제품 및 솔루션을 소개하는 페이지입니다.
- 자사 제품에는 CodeSense, OmniSense, DataPro, TTSPro, MLSense, CMP가 있습니다.

### 3. business.html
- 자사 사업 영역을 소개하는 페이지입니다.
- 자사 사업 영역에는 AI Solutions, SI&SM, R&D가 있습니다.
- AI Solutions: 사업개요, 사업영역, 솔루션 적용사례 및 활용분야
- SI&SM: 사업개요, 사업영역, 구축사례(분야별/연도별)
- R&D: R&D개요, R&D영역, R&D개발제품

### 4. aboutus.html
- 자사 회사 소개를 하는 페이지입니다.
- 회사 소개에는 개요, 연혁, 인증 및 수상, 특허, 고객사 및 협력사, CONTACT가 있습니다.

### 5. esg.html
- 자사의 ESG 경영을 소개하는 페이지입니다.
- 이 페이지에서는 CEO 인사말, 비전 및 목표, 윤리규범/정책, 제보하기가 있습니다.

### 6. header.html
- 모든 페이지에서 공통으로 사용할 header 부분입니다.
- 좌측: 로고 (클릭 시 `index.html`로 이동)
- 우측: Products, Business, About Us, ESG 메뉴버튼, KR/EN 전환버튼, Contact Us 버튼

### 7. footer.html
- 모든 페이지에서 공통으로 사용할 footer 부분입니다.
- 좌측: 회사 간략 소개(로고, 주소, 전화번호, 팩스번호, 이메일 등)
- 우측: 각 메뉴와 상세메뉴를 한눈에 볼 수 있고, 클릭 시 바로 이동할 수 있는 버튼
