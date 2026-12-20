# 포트폴리오 작업 지침

## 작업 기준

- 설명, 주석, 문서와 PR 리뷰는 한글로 작성하고 실무 용어로 짧고 명확하게 표현한다. 작업이 끝나면 변경을 분류해 `feat:`, `fix:`, `docs:` 등의 접두어와 한글 제목으로 커밋한다.
- 프로젝트의 역할, 수치와 성과는 현재 포트폴리오와 확인한 자료에 근거한다. 구현, 로컬 검증, 실제 운영 결과를 구분한다.
- 기존 코드와 `.prettierrc`를 따르고, 포맷 변경은 수정한 파일에 한정한다.

## 수정 위치

- 웹은 React와 Vite를 사용한다. 화면은 `src/component/`, 스타일은 `src/css/`, 경로는 `src/App.jsx`에서 관리한다.
- 프로필과 프로젝트 설명은 `src/data/`가 기준이다. 메인 요약과 상세 설명을 함께 확인하고, 같은 값을 화면별로 하드코딩하지 않는다.
- 프로젝트 상세는 `src/component/project/ProjectCaseStudy.jsx` 등 공용 컴포넌트를 우선 사용한다. 경로를 추가하면 `src/App.jsx`와 `src/data/routeMeta.js`를 함께 갱신한다.
- 검색 API는 `knowledge-api/`의 Spring Boot 애플리케이션이다. 실행과 검증은 `knowledge-api/README.md`를 따른다. 공개 검색 자료에 회사 비공개 자료나 자기소개서 초안을 포함하지 않는다.

## 실행과 검증

- Node 버전은 `.nvmrc`, 실행 명령은 `package.json`이 기준이다. 개발 서버는 `npm run dev`로 실행한다.
- 파일이나 하나의 변경 묶음을 작성한 직후 `npm run check:file -- <파일...>`로 해당 파일의 포맷, 대응 테스트와 Java 아키텍처 규칙을 확인한다.
- 작업 종료 직전에는 `npm run check:diff`로 추적·미추적 파일을 포함한 전체 변경을 검사한다. 제품 코드나 설정을 변경했으면 `npm run check:finish`로 전체 영향 범위의 테스트와 빌드까지 확인한다.
- `check:finish` 실행 중 산출물이 바뀌면 새 diff를 검토하고 같은 명령을 다시 실행한다. 실패한 검사를 생략하거나 성공으로 기록하지 않는다.
- 검증 범위와 완료 기준은 `docs/agent-validation.md`를 따른다. `output/validation/last-run.md`가 있으면 확인하고, 입력이 그대로인 성공 검증은 반복하지 않는다.
- 수정과 화면 확인을 마친 뒤 필요한 산출물을 갱신하고 최종 빌드를 실행한다. 빌드에 포함된 검사를 바로 전후로 중복 실행하지 않는다.
- 검증 후 명령, 확인한 변경, 결과와 미확인 항목을 `output/validation/last-run.md`에 갱신한다. 단순 문구나 문서 수정에는 별도 테스트를 만들지 않는다.

## 스킬과 글쓰기

- 스킬은 실제 작업 범위에 맞을 때 적용한다. 포트폴리오에 소개된 프로젝트 이름만으로 다른 저장소 전용 스킬을 적용하지 않는다.
- 요청의 주된 작업에 맞는 스킬을 아래 표에서 고른다. 구현·운영 사실이 바뀌면 근거부터 확인하고, 화면 점검이나 산출물 갱신은 해당 단계에서 필요한 스킬만 추가한다. 공통 검증은 위 순서를 따른다.
- Codex는 `.agents/skills/<이름>` 링크로 스킬을 찾는다. 지침과 표시 정보는 원본인 `.claude/skills/<이름>/SKILL.md`와 `agents/openai.yaml`에서 관리한다.

| 작업 | 이름 |
| --- | --- |
| 소개·경력·사례 문구 다듬기 | `portfolio-copy` |
| 원본과 대조해 구현·운영 상태 갱신, 프로젝트 추가 | `portfolio-project-refresh` |
| 화면 구성·반응형·접근성 수정 | `portfolio-ui` |
| React SVG 흐름도 작성·수정 | `portfolio-diagram` |
| 브라우저 캡처·화면 점검 (기존 `scripts/capture.mjs` 재사용) | `portfolio-visual-check` |
| PDF·OG·글꼴·사이트맵·검색 자료 생성 및 검사 | `portfolio-artifacts` |
| 공개 문서 선정·검색·RAG·색인·평가 | `portfolio-knowledge-search` |

- UI는 경력과 구현 내용을 빠르게 읽을 수 있게 구성한다. 디자인 스킬의 이미지, 모션과 레이아웃 권장안은 이 목적에 맞을 때 적용한다. 문구 수정에 전체 디자인 재설계 절차를 적용하지 않는다.
- 자기소개서나 지원 답변을 작성할 때는 `self-intro/00_workflow.txt`를 읽는다.
