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
-   새 프로젝트는 기존 항목과 테스트를 기준으로 요약과 상세의 ID를 맞춘다. `src/App.jsx`의 동적 경로, `src/data/routeMeta.js`, `projectOg.js`와 홈 노출을 확인한다.
-   캡처는 개인정보와 토큰이 없는 화면을 사용한다. 실제 크기와 대체 설명, 모의 응답 여부를 기록한다. 표지 교체 시 `npm run cover:variants`의 대상과 결과를 확인한다.
-   변경한 흐름도, 공개 검색 자료와 인쇄본만 후속 확인한다. 근거 문서를 남길 때는 [기록 양식](references/evidence-template.md)을 쓴다. 결과에는 근거, 반영 범위와 미확인 항목을 구분한다.
