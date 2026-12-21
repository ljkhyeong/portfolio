---
name: portfolio-project-refresh
description: 포트폴리오에 프로젝트를 추가하거나 원본 커밋과 검증 자료를 대조해 사례, 운영 상태, 소개용 캡처를 갱신한다. 원본 프로젝트 개발이나 표현만 고치는 작업은 제외한다.
---

# 프로젝트 현행화

## 근거 확인

1. [원본 찾기](references/repositories.md)에서 대상을 식별한다. `docs/project-progress-*.md` 중 해당 프로젝트를 마지막으로 다룬 기록에서 비교 기준을 찾는다. 원본은 읽기만 한다.
2. 로컬은 `git -C <경로> status --short --branch`, `git -C <경로> rev-parse HEAD`로 확인한다. 비교 가능한 기준이 있으면 `git -C <경로> log --oneline <기준>..<대상>`으로 후보를 좁히고 실제 변경, 테스트와 문서를 대조한다. 원격 최신 여부는 원격 브랜치에서 확인한다. 접근할 수 없으면 로컬 기준임을 밝힌다.
3. 팀 성과와 본인 기여, 구현과 테스트, 병합과 운영을 따로 판단한다. 사용자 확인으로 오픈 상태를 반영할 수 있다. 오픈 날짜나 운영 성과까지 추정하지 않는다. 근거가 충돌하면 확인 가능한 범위와 남은 차이를 보고한다.

## 반영

-   검토 요청이면 근거와 후보를 제시한다. 반영 요청이면 `src/data/projectSummaries.js`, `projects.js`, `caseHighlights.js`, `featuredProblems.js`, `careerStatement.js`에서 해당 항목을 추적한다. 전자영장 사례는 `warrantEvidence.js`도 본다.
-   새 프로젝트는 `projectSummaries.js`의 ID·경로와 `projects.js`의 상세 항목을 맞춘다. `App.jsx`는 요약 목록에서 경로를 만들고 `projectList`는 같은 순서로 상세 데이터를 찾는다. `routeMeta.js`의 공개 경로와 `projectOg.js`의 카드 경로도 맞춘다.
-   홈 경력은 `profile.js`의 `careers[0].projectIds`를, 개인 프로젝트는 `Projects.jsx`에서 지정한 항목을 표시한다. 홈 노출이 필요하면 해당 분기와 포트폴리오 인쇄본을 함께 확인한다.
-   사례 번호는 검색 원문 링크의 `case` 값이다. 기존 번호와 앞자리 0을 유지하고, 대표 노출을 바꿀 때는 `featuredProblemNumbers`와 `featuredProblems.js`의 `problemNumber`를 구분한다.
-   캡처는 개인정보와 토큰이 없는 화면을 사용한다. 실제 크기와 대체 설명, 모의 응답 여부를 기록한다. 표지는 `coverScreenshot`의 원본·잘라낼 영역을 확인한 뒤 `cwebp`가 설치된 환경에서 `npm run cover:variants`를 실행한다. 다른 프로젝트의 파생 이미지도 바뀌었는지 확인한다.
-   변경한 흐름도, 공개 검색 자료와 인쇄본만 후속 확인한다. 근거 문서를 남길 때는 [기록 양식](references/evidence-template.md)을 쓴다. 결과에는 근거, 반영 범위와 미확인 항목을 구분한다.
