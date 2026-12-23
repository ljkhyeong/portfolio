# HappyGallery 배포와 서버 이전 준비

-   기준은 [공개 main 7e1d897c](https://github.com/ljkhyeong/happyGallery/commit/7e1d897c107feb3e86b137d41d9664e9a6f0900a)다. 이전 검토 기준 04460185 이후의 변경을 확인했다.
-   [PR #237](https://github.com/ljkhyeong/happyGallery/pull/237)의 문서 변경 판정과 [PR #238](https://github.com/ljkhyeong/happyGallery/pull/238)의 백업 예약 분리를 함께 확인했다. 마지막 GitOps 반영 이후 미배포 코드가 남은 경우를 구분했다.
-   [PR #233](https://github.com/ljkhyeong/happyGallery/pull/233)의 배포 전 백업, binlog 보관과 Trivy 패치 검사를 확인했다. 시점 복구 스크립트는 테스트 주문을 사용한다.
-   [호스트 설정 CI](https://github.com/ljkhyeong/happyGallery/actions/runs/51212872041)는 격리된 Ubuntu에서 성공했다. k3s 설치는 모의 실행했다. 실제 서버 이전, 운영 백업 복원, 자동 롤백 실행과 복구 시간은 확인하지 않았다.
-   상세 CI/CD, 문제 해결 22~25번, 기술 스택, 경력기술서와 검색 자료에 반영했다.
