# 임정규 Product Engineer 포트폴리오

회사와 개인 프로젝트에서 프론트엔드와 백엔드를 개발했습니다. 별정통신사 연계 분석·설계와 CI/CD 파이프라인에 취약점 검사를 통합한 경험을 소개합니다.

## 경력 프로젝트

-   **전송형 전자영장 시스템**에서 해양경찰 KICS의 통신사실확인자료 업무와 전자영장 연계를 담당했습니다. 별정통신사 연계는 2026년 12월 16일 추가 개통해 운영 중입니다. 연계 규약을 단독으로 분석하고 규약에 맞춰 DB 테이블을 설계했습니다. 요청 발송은 연계 시스템에서, 회신 처리는 배치 시스템에서 수행하도록 설계하고 회신 배치 담당 개발자에게 SFTP 수신 및 DB 갱신 규칙을 전달했습니다.
-   **차세대 군사법 정보 시스템**: 군사법원, 군검찰 및 군사경찰의 수용자 자료를 검증해 군교정 DB에 반영하는 배치를 개발했습니다. 통합 모니터링이 없는 폐쇄망에서 실행 이력, 서버 로그와 DB 상태를 대조하며 장애 원인을 좁히는 방법을 익혔습니다. CSRF 토큰 검증과 Presigned URL 기반 대용량 파일 업로드도 구현했습니다.

## 개인 프로젝트

-   **HappyGallery**에서 중복 결제와 중복 환불을 방지하고, 재고에 비관적 락을 걸어 초과 판매를 막았습니다. 알림은 Outbox에 저장하고 Worker가 비동기로 발송합니다. 결제는 주문 ID로 승인 여부를 확인하고, 환불은 결제 키로 취소 내역을 조회해 요청별 UUID와 금액을 대조합니다. 네이버, Toss, NHN 실제 계정 연동은 아직 확인하지 않았습니다.
-   [**포트폴리오 문서 검색(RAG)**](knowledge-api/README.md)은 공개 문서에서 답변의 근거를 찾습니다. 간접 프롬프트 인젝션에 대비해 문서 속 명령을 인용 자료로만 다루도록 시스템 프롬프트에 명시했습니다. 서버는 문단별 출처를 검사하고, 인용이 빠지거나 허용하지 않은 번호가 있으면 검색 결과만 반환합니다.
-   **공통 CI/CD**에서는 HappyGallery와 포트폴리오 검색 API가 빌드 환경 설정, Trivy 검사와 GHCR 게시 액션을 공유합니다. HappyGallery는 배포 후보를 검토하고 검색 API는 검증된 버전 PR을 자동 병합합니다. Argo CD는 공통 GitOps 저장소의 main에서 서비스별 경로를 k3s에 동기화합니다. [배포와 롤백 절차](public/docs/happygallery-delivery.md)

## 교육 프로젝트

-   **WebRTC/HLS 현장강의 보조 서비스**: 2023년 교육 프로젝트에서 WebRTC 실시간 화면과 RTP-HLS 변환 서버 및 다시보기 화면을 구현했습니다. 팀 시연 환경에서 HLS 재생 지연을 약 35초에서 약 17초로 약 51% 줄였습니다.

## 실행

Node.js 22를 사용합니다. 로컬 개발과 GitHub Actions는 `.nvmrc`를 기준으로 실행하고,
Netlify는 `netlify.toml`의 `NODE_VERSION`을 사용합니다.

```bash
npm install
npm run dev
```

```bash
npm test
npm run build
npm run preview
```

Vite 빌드 결과는 `build/`에 생성됩니다. Netlify는 배포 전에 전체 테스트와 빌드를
실행합니다. 빌드 후에는 프로젝트별 링크 미리보기 정보를 담은 정적 HTML과 404
페이지를 만듭니다. 상세·검색 경로의 HTML에는 Vite 매니페스트로 찾은 화면 청크와 CSS,
대표 캡처가 있는 상세의 첫 캡처를 미리 받는 태그를 넣고(`scripts/route-preload.mjs`),
매니페스트는 배포 파일에서 지웁니다.

공개 경로를 추가하거나 `noindex` 여부를 바꾼 뒤에는 `routeMeta`를 기준으로 sitemap을
갱신하고 검사합니다. 프로덕션 빌드는 추적 중인 sitemap을 자동으로 고치지 않고 현재
경로 목록과 같은지만 확인합니다.

```bash
npm run sitemap:generate
npm run sitemap:check
```

## 공개 문서 검색

`/search`에서는 프로젝트 개요, 구현 방법과 선택 이유, 문제 해결 방법과 공개한 대표 문서를 검색할 수
있습니다. 기본 설정은 API 키 없이 Elasticsearch의 단어 일치도 검색인 BM25만 실행합니다.
OpenAI 또는 Ollama 실행 설정에서는 BM25 결과와 의미 유사도를 계산한 벡터 검색 결과를
각 순위의 역수 점수로 합치는 RRF 방식으로 정렬합니다. 이 순위 결합 로직은 Java로
구현했습니다. AI 답변은 검색과 분리되어 있으며, 사용자가 요청할 때만 검색된 공개 문서를
대규모 언어 모델(LLM)에 전달합니다. 답변 생성이 중단되어도 검색 결과와 원문 링크는 그대로
유지됩니다.

검색 API 주소(`VITE_KNOWLEDGE_API_BASE_URL`)를 설정하지 않았거나 검색 API에 연결할 수 없으면(연결
실패, 404, 5xx, 시간 초과, 잘못된 응답) 화면은 같은 공개 자료
`public/knowledge/portfolio.json`을 받아 브라우저에서 검색합니다(`src/api/localKnowledgeSearch.js`).
서버와 같은 문단 분할과 필드 가중치의 BM25를 쓰고, 형태소 분석 대신 한글을 두 글자씩 나눠
비교합니다. 이때 AI 답변은 만들지 않습니다. 요청 제한(429)과 잘못된 요청(400)은 그대로 안내합니다.
`npm run knowledge:evaluate -- --local`은 같은 대표 질문으로 브라우저 검색을 평가합니다.

-   프론트엔드: 현재 React 및 Netlify 애플리케이션
-   검색 API: `knowledge-api/`의 별도 Spring Boot 애플리케이션
-   검색 저장소: Elasticsearch
-   운영 AI: OpenAI API
-   로컬 AI: Ollama 프로필

공개 검색 자료는 포트폴리오 데이터와 명시적으로 허용한 Markdown에서만 생성합니다.
빌드 중 외부 문서를 내려받지 않으며, 회사 비공개 자료와 Obsidian 원문은 포함하지
않습니다.

```bash
npm run knowledge:generate
cp .env.example .env.local
npm run dev
```

`VITE_KNOWLEDGE_API_BASE_URL`에는 로컬 또는 운영 Knowledge API 주소를 설정합니다. API
키는 브라우저 환경 변수에 넣지 않습니다. 공개 AI 답변의 자동 호출을 막을 때는
Cloudflare Turnstile 공개 사이트 키만 `VITE_KNOWLEDGE_TURNSTILE_SITE_KEY`에 설정합니다.
Elasticsearch, Spring Boot API, OpenAI 및 Ollama 프로필과 Turnstile 서버 검증 설정은
`knowledge-api/README.md`를 확인합니다.

## 글꼴

화면 글꼴은 Pretendard 1.3.9(SIL OFL 1.1)에서 사이트에 쓰는 글자만 남긴 서브셋
`public/fonts/portfolio-sans.woff2`입니다. Pretendard가 예약 글꼴 이름이라 수정본의 이름은
Portfolio Sans로 바꿨고, 라이선스 원문은 `public/fonts/LICENSE.txt`에 있습니다. 화면 문구에
새 글자가 생기면 빌드 전 검사(`npm run font:check`)가 실패합니다. 이때 원본 가변 글꼴과
fontTools를 준비해 서브셋을 다시 만듭니다.

```bash
python3 -m venv .venv-font
.venv-font/bin/pip install fonttools==4.66.1 brotli==1.2.0
npm run font:subset -- --source <PretendardVariable.woff2> --python .venv-font/bin/python
```

원본은 `https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/variable/woff2/PretendardVariable.woff2`
입니다. 서브셋을 다시 만들면 공유 이미지와 PDF도 다시 생성합니다.

## PDF

-   최신 파일: `public/임정규_포트폴리오.pdf`
-   React 인쇄 원본: `src/component/print/PortfolioPrintPage.jsx`
-   인쇄 스타일: `src/css/PortfolioPrint.css`
-   로컬 미리보기: `http://localhost:5173/portfolio/print`

```bash
npm run dev
npm run pdf:generate
npm run pdf:generate:edge
npm run pdf:generate:safari
npm run pdf:check
```

`pdf:generate`는 원본, PDF 파일과 생성 기록이 일치하면 브라우저 실행을 생략합니다.
갱신이 필요하면 임시 Vite 서버를 열고 Chrome으로 이미지 및 폰트가 모두 표시되는지와
A4 페이지 밖으로 내용이 넘치는지 검사한 뒤 배포용 기준 파일인
`public/임정규_포트폴리오.pdf`를 교체합니다. Edge 미리보기는
`output/pdf-preview/임정규_포트폴리오-edge.pdf`에 따로 저장합니다. 실행 파일을 자동으로
찾지 못하면 `PDF_BROWSER_PATH`, `CHROME_PATH` 또는 `EDGE_PATH`로 경로를 지정합니다.

macOS에서는 `pdf:generate:safari`가 Safari와 같은 WebKit으로 인쇄 화면을 렌더링하고,
인쇄 창을 열지 않은 채 `output/pdf-preview/임정규_포트폴리오-safari.pdf`에 저장합니다.
Edge와 Safari 결과는 브라우저 호환성 확인용이며 배포용 PDF를 덮어쓰지 않습니다. Safari
명령은 Apple의 Swift, AppKit과 WebKit을 사용하므로 Windows, Linux와 Netlify에서는 실행하지
않습니다. PDF를 갱신한 뒤
`npm run build`를 실행하면 최신 파일이 `build/`에도 포함됩니다.
`pdf:check`는 인쇄에 사용하는 파일 내용으로 계산한 SHA-256 값과 PDF 파일 자체의
SHA-256 값을 생성 기록과 비교합니다. 이 검사는 프로덕션 빌드에서도 자동으로 실행됩니다.
브라우저나 외부 폰트가 바뀌어 다시 생성하려면 `npm run pdf:generate -- --force`를 사용합니다.
Edge와 Safari 미리보기에도 같은 생략 기준과 `--force` 옵션을 적용합니다.

인쇄본과 홈 웹 화면은 `src/data/profile.js`, `src/data/projectSummaries.js`를 함께 사용하고,
웹 프로젝트 상세는 `src/data/projects.js`의 근거와 문제 해결 내용을 추가로 사용합니다.
기존 `/portfolio-pdf/index.html` 주소는 배포 환경에서 최신 PDF로 이동합니다.

## 공유 이미지

홈 링크는 `public/og-cover.png`, 프로젝트 상세 링크는 `public/og/`의 개별 이미지를
사용합니다. 공유 이미지 문구와 경로는
`src/data/projectOg.js`, 카드 화면은 `src/component/share/ProjectOgPreview.jsx`에서 관리합니다.
변경 후 다음 명령으로 1200×630 이미지와 생성 기록을 함께 갱신합니다.

```bash
npm run og:generate
npm run og:check
```

`og:generate`는 홈 1개와 상세 3개 중 원본이 바뀌었거나 파일 또는 생성 기록이 없거나
손상된 항목만 생성합니다. 원본과 PNG의 SHA-256을 모두 확인하므로 파일이 존재한다는
이유만으로 생략하지 않습니다. 메인 전용 문구나 스타일 변경은 상세 이미지 재생성을 유발하지 않습니다.
브라우저나 외부 폰트 변경 등으로 전체를 다시 생성하려면 `npm run og:generate -- --force`를 사용합니다.
`og:check`는 전체 이미지의 크기, 파일 변경 여부와 원본 갱신 여부를 검사합니다.
이 검사는 프로덕션 빌드에서도 자동으로 실행됩니다. 개발 서버에서
`/og-preview.html?project=happygallery`처럼 확인할 수 있으며, 미리보기 HTML은 배포에 포함하지 않습니다.

변경별 검증 순서와 이전 세션의 반복 작업 개선 내용은 [에이전트 검증 절차](docs/agent-validation.md)를 참고합니다.

## 화면 디자인 기준

메인에는 경력 두 건과 개인 프로젝트인 HappyGallery와 포트폴리오 문서 검색(RAG)을 소개합니다. 기술과 교육 내역은 하단에 요약합니다. 상세의 대표 사례 외에도 문서 검색에서 개별 사례의 원문으로 이동할 수 있습니다.

메인 레이아웃은 `src/css/Home.css`, 상세 및 검색 화면의 공통 메뉴는 `src/component/PortfolioNavigation.jsx`와 `src/css/PortfolioNavigation.css`에서 관리합니다.

상세 전용 배치는 `src/css/CaseShowcase.css`에서 관리합니다. 대표 이미지를 상단과 본문으로
나눠 배치해도 확대 창에서는 전체 이미지를 순서대로 확인할 수 있습니다. 인쇄용 페이지는
`src/css/PortfolioPrint.css`에서 밝은 배경과 인쇄용 크기를 별도로 적용합니다.

상세페이지는 1440px 및 1920px 데스크톱 화면을 기준으로 확인합니다. 본문은 18px,
보조 설명과 메뉴 및 구성도 설명은 16px로 표시합니다.

배포: [ljkportfolio.netlify.app](https://ljkportfolio.netlify.app/)
