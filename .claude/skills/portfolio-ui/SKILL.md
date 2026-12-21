---
name: portfolio-ui
description: 포트폴리오 React 화면 구성, CSS, 반응형 레이아웃이나 키보드 접근성을 수정한다. SVG 내부 배치 수정과 브라우저 점검만 하는 작업은 제외한다.
---

# 화면 구성과 스타일

1. `src/App.jsx`에서 렌더링 경로를 찾는다. 홈은 `src/component/Main.jsx`와 `src/css/Home.css`, 상세는 `src/component/project/ProjectCaseStudy.jsx`와 `src/css/CaseShowcase.css`부터 본다. 공통 제목은 `SectionHeading.jsx`와 `SectionHeading.css`, 탐색은 `PortfolioNavigation.jsx`와 `PortfolioNavigation.css`에서 사용처를 추적한다. 공통 스타일은 `PortfolioTheme.css`를 확인한다.
2. 경력, 담당 업무, 문제 해결과 검증 조건을 빠르게 읽을 수 있도록 제목과 여백으로 구분한다. `ProjectCaseStudy.jsx`의 `ProductVisual`은 현재 보이는 사례의 `screenshotId`만 갤러리에서 제외한다. 대표 목록과 `?case=` 단일 사례에서 이미지가 중복되거나 사라지지 않는지 확인한다. 비공개 주소는 클릭 가능한 링크로 만들지 않는다.
3. 한글은 단어 단위로 줄을 바꾸고 긴 URL과 코드의 넘침을 확인한다. 한글 라벨에는 넓은 자간과 고정폭 글꼴을 피한다. 좁은 화면에서 읽는 순서, 접힌 목록과 가로 스크롤 영역의 접근성을 유지한다.
4. 상세의 `main.case-showcase` 규칙과 기본 CSS가 충돌하면 브라우저 계산값과 선택자 우선순위를 확인한다. CSS를 제거하거나 로딩 순서를 바꿨다면 개발 화면과 빌드 결과를 비교한다.
5. `portfolio-visual-check`로 바뀐 요소와 반응형 경계 폭을 확인한다. Tab과 Shift+Tab으로 고정 메뉴에 초점이 가리지 않는지, 확대 창을 닫으면 초점이 복귀하는지 확인한다. 홈 변경은 `PortfolioPrintPage.jsx`가 공유하는 `<Main print />` 분기도 확인한다. 인쇄나 OG에 영향이 있으면 `portfolio-artifacts`로 해당 산출물을 점검한다.
