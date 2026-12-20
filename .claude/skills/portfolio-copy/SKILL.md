---
name: portfolio-copy
description: 포트폴리오 소개, 경력기술서, 사례, 도식 라벨과 메타 설명의 한국어 표현을 검토하거나 고친다. 구현·배포 사실이 바뀌면 portfolio-project-refresh에서 근거를 먼저 확인한다.
---

# 포트폴리오 문구

1. 검토만 요청하면 위치, 원문, 수정안과 이유를 제시한다. 반영 요청이면 지정 범위를 직접 고친다. 사용자가 확정한 문구는 다른 항목을 고치면서 바꾸지 않는다.
2. `src/data/`에서 원문을 찾는다. 홈은 `homeHero.js`, `profile.js`, `homeSkills.js`, 요약은 `projectSummaries.js`, 상세는 `projects.js`, `caseHighlights.js`, `featuredProblems.js`, 경력기술서는 `careerStatement.js`부터 확인한다. 같은 문자열이 없어도 해당 데이터를 사용하는 화면을 추적한다.
3. 개요는 담당 업무, 사례는 문제와 선택한 방법, 검증은 조건과 결과를 중심으로 쓴다. 비관적 락, Outbox, `FOR UPDATE SKIP LOCKED`처럼 판단에 필요한 용어는 유지하고 내부 상태값은 실제 동작으로 풀어 쓴다. 수치에는 측정 환경을 붙이고 모의 연동과 운영 결과를 구분한다. 표현이 애매할 때만 [판단 사례](references/rules.md)의 해당 절을 본다.
4. 바뀐 사실이 인쇄본, 검색, `routeMeta.js`, `projectOg.js`, README에도 나오는지 확인한다. 공개 문구 전수 점검은 `portfolio-visual-check`의 텍스트 수집과 원문 검색을 병행한다. 화면에 보이지 않는 메타 설명과 접힌 사례도 확인한다.
