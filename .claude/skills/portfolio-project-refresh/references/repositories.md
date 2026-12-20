# 원본 찾기

현재 노출 대상과 링크는 `src/data/projectSummaries.js`와 `src/data/projects.js`에서 확인한다.

-   HappyGallery(`happygallery`)는 인접 저장소 `../happyGallery`가 있으면 원격과 프로젝트가 일치하는지 확인한다. 공개 링크는 방문자가 접근할 수 있는지 확인한다.
-   전자영장(`warrant`, 경로 `/projects/e-warrant`)과 군사법(`defense`)은 사용자 확인과 공개 가능한 경력 서술을 우선한다. 요청 범위의 회사 자료는 기여 사실 확인에만 쓴다. 내부 경로, 커밋 식별자, 소스, 로그, 고객 정보는 문서·캡처·검색 자료에 옮기지 않는다.
-   새 대상은 제공된 원본의 저장소와 브랜치를 확인한다. 프로젝트 이름만으로 공개 여부나 배포 상태를 정하지 않는다.
