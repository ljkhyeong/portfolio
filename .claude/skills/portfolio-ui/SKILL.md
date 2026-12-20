---
name: portfolio-ui
description: 포트폴리오의 React 화면 구성, CSS, 반응형 배치와 키보드 접근성을 수정한다. 캡처나 화면 점검만 필요하면 portfolio-visual-check를 사용한다.
---

# 화면 구성과 스타일

1. `src/App.jsx`에서 렌더링 경로를 찾는다. 홈은 `src/component/Main.jsx`와 `src/css/Home.css`, 상세는 `src/component/project/ProjectCaseStudy.jsx`와 `src/css/CaseShowcase.css`부터 본다. 공통 변경은 `PortfolioTheme.css`와 `PortfolioNavigation.jsx`의 다른 사용처를 확인한다.
2. 경력, 담당 업무, 문제 해결과 검증 조건을 빠르게 읽을 수 있도록 제목과 여백으로 구분한다. 사례와 연결한 화면을 갤러리에 중복 노출하지 않는다. 비공개 주소는 클릭 가능한 링크로 만들지 않는다.
3. 한글은 단어 단위로 줄을 바꾸고 긴 URL과 코드의 넘침을 확인한다. 한글 라벨에는 넓은 자간과 고정폭 글꼴을 피한다. 좁은 화면에서 읽는 순서, 접힌 목록과 가로 스크롤 영역의 접근성을 유지한다.
4. 상세의 `main.case-showcase` 규칙과 기본 CSS가 충돌하면 브라우저 계산값과 선택자 우선순위를 확인한다. CSS를 제거하거나 로딩 순서를 바꿨다면 개발 화면과 빌드 결과를 비교한다.
5. `portfolio-visual-check`로 바뀐 요소와 반응형 경계 폭을 확인한다. Tab과 Shift+Tab으로 고정 메뉴에 초점이 가리지 않는지, 확대 창을 닫으면 초점이 복귀하는지 확인한다. 공통 컴포넌트가 인쇄나 OG에 쓰이면 해당 산출물까지 확인한다.
