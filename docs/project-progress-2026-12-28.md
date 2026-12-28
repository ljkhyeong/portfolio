# HappyGallery와 포트폴리오 검색의 공통 CI/CD

-   HappyGallery [7e1d897c 이후 변경](https://github.com/ljkhyeong/happyGallery/compare/7e1d897c...c28cd486)과 포트폴리오 [811e7c5](https://github.com/ljkhyeong/portfolio/commit/811e7c5)를 기준으로 공통 액션 호출부, 배포 후보 게시와 운영 설정을 대조했다.
-   [전체 CI](https://github.com/ljkhyeong/happyGallery/actions/runs/52041317689)와 [문서 변경 CI](https://github.com/ljkhyeong/happyGallery/actions/runs/52042436575)의 게시 여부를 구분했다. [검색 API 게시](https://github.com/ljkhyeong/portfolio/actions/runs/52151207293)와 운영 점검 기록에서 버전 PR 병합, 이미지 적용과 색인 확인을 구분했다.
-   공통 GitHub Actions와 서비스별 배포 PR, Argo CD 동기화 대상을 메인·상세·도식·경력기술서와 공개 검색 문서에 반영했다. 공용 모니터링은 별도로 수동 동기화한다.
-   [앱 전용 롤백 테스트](https://github.com/ljkhyeong/happyGallery/blob/c28cd486/deploy/k3s/scripts/python_tests/test_gitops_recovery.py) 15건이 임시 Git 저장소와 모의 응답으로 통과했다. 운영 장애 시 롤백 실행과 복구 시간은 확인하지 않았다.
