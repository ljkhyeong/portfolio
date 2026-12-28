# 공통 CI와 Argo CD 배포 경로 보완

[기존 점검](./project-progress-2026-12-28.md)에 사용한 HappyGallery와 포트폴리오의 리비전이 원격 main과 일치했다. 공통 액션과 GitOps, 인프라 저장소의 운영 설정도 대조했다.

## HappyGallery

-   앱과 예약의 Argo CD 등록 설정, 검색 등록 설정과 실제 Kustomize 렌더링을 대조했다. 공통 CI 실행, 예약만 바뀐 경우의 이미지 게시 생략과 서비스별 동기화를 도식에서 구분했다. 공용 모니터링은 인프라 저장소에서 수동으로 동기화한다.

## 포트폴리오 문서 검색

-   [검색 엔진 버전 PR](https://github.com/ljkhyeong/portfolio/pull/6)을 기준으로 검색 엔진 변경과 API·공개 문서 변경이 각각 어떤 검증을 거치는지 도식과 사례 04에 반영했다.
-   [검색 API 게시](https://github.com/ljkhyeong/portfolio/actions/runs/52145756140)와 [실행 번호 전달](https://github.com/ljkhyeong/portfolio/actions/runs/52146378259)을 저장된 릴리스 자료 및 운영 점검 기록과 대조했다. 게시 완료부터 Deployment의 Available 상태까지 208초는 한 번의 관측값이다. 평균 배포 시간과 서비스 중단 시간은 산출하지 않았다.
-   [후속 게시](https://github.com/ljkhyeong/portfolio/actions/runs/52151207293)에서 검색 엔진 버전 유지와 API 변경을 확인했다. 검색 배포의 두 단계 버전 PR, 이전 이벤트 처리와 누락 재확인 조건을 공개 문서에 반영했다. 이번 점검에서 클러스터 변경과 색인 동기화는 실행하지 않았다.
