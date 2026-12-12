# HappyGallery 포트폴리오 검토 결과

2026년 12월 13일 기준. 포트폴리오 ca6d089와 [HappyGallery 공개 main 7379a366](https://github.com/ljkhyeong/happyGallery/tree/7379a366)을 대조했다. 공개 페이지와 원본 프로젝트에는 변경을 적용하지 않았다.

## 우선 고칠 내용

### 1. 결제 승인 조회와 환불 식별을 구분한다

홈, 상세의 대표 사례 02와 처리 순서, 경력기술서, README, 검색 평가 기준에 같은 표현이 반복된다. [TossPaymentsProvider](https://github.com/ljkhyeong/happyGallery/blob/7379a366/adapter-out-external/src/main/java/com/personal/happygallery/adapter/out/external/payment/TossPaymentsProvider.java#L167-L240)는 주문 ID로 승인을 조회한다. 환불 요청에는 UUID를 멱등 키로 보내고 취소 사유에도 넣는다. 결과가 불명확하면 결제 키로 취소 내역을 조회하고 해당 UUID를 포함한 취소 사유와 금액, 처리 상태, 거래 키를 확인한다. 환불 UUID 단독 조회로 설명하면 실제 API와 어긋난다.

> 결제사 응답이 끊기면 주문 ID로 승인 여부를 확인합니다. 환불은 결제 키로 취소 내역을 조회하고, 요청별 UUID와 금액을 대조해 중복 환불을 막습니다.

반영 대상은 src/data의 projectSummaries.js, featuredProblems.js, projects.js, careerStatement.js와 README.md, scripts/knowledge-evaluation-cases.json이다. 모의 결제사 검증 범위를 유지한다.

### 2. 현재 구현과 과거 실험을 검색에서 분리한다

사례 17·18과 public/docs/happygallery-resilience.md에는 11월 21일 로컬 ae438032 기준이라고 적혀 있다. 현재 체크아웃에서는 해당 커밋을 확인할 수 없다. 기록 자체는 보존하되 현재 구현을 설명하는 검색 대상에서는 제외하거나 아래 항목을 현행 코드로 다시 작성한다.

| 항목                                               | main에서 확인한 동작                                                                                                                                                                                                                                                                    |
| -------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 상품 24개, 후기 10개씩 교체                        | [상품 목록](https://github.com/ljkhyeong/happyGallery/blob/7379a366/frontend/src/pages/ProductListPage.tsx)은 필터 기반 목록을 받고 [후기](https://github.com/ljkhyeong/happyGallery/blob/7379a366/frontend/src/features/review/PublicReviewSection.tsx)는 더 보기로 페이지를 누적한다. |
| 서버 재시도 대기 시간에 50~100% 지터 적용          | NotificationOutboxTransactionService.nextAttemptAt은 시도 횟수에 따라 대기 시간을 두 배씩 늘린다. 이 경로에는 무작위 분산이 없다.                                                                                                                                                       |
| 브라우저 HTTP 상태별 재시도와 Retry-After 3초 제한 | [기본 조회 정책](https://github.com/ljkhyeong/happyGallery/blob/7379a366/frontend/src/shared/api/queryClient.ts)은 세션 변경 오류를 제외하고 한 번 재시도한다. 변경 요청의 기본 재시도는 꺼져 있다. 개별 요청은 별도 설정할 수 있다.                                                    |
| Prometheus 4GB 제한, 환불 10회·24시간 제한         | 공개 Prometheus 설정에서 7일 보존은 확인했다. 4GB 제한과 환불의 동일한 중단 조건은 현행 근거를 확보하기 전까지 과거 실험으로만 남긴다.                                                                                                                                                  |
| Sentry 브라우저 추적                               | [브라우저 설정](https://github.com/ljkhyeong/happyGallery/blob/7379a366/frontend/src/shared/lib/sentry.ts)은 현재도 존재한다. 과거 실험 문서에서 분리하고 실제 운영 수신 여부와 구분한다.                                                                                               |

### 3. 공개 문서와 검색 원문의 버전을 맞춘다

-   대표 문서 11건 중 로컬 2건과 GitHub 9건의 파일이 모두 존재한다. 외부 문서 중 제품 기준 스펙은 요약 정보만 검색한다. 나머지 8건의 저장된 본문을 비교하면 6건은 일치하고 ADR-0032와 ADR-0033은 다르다. 기존 고정 링크는 해당 시점의 근거로 유효하다.
-   두 문서에는 12월 추가된 실행 대기열 제어가 빠져 있다. 공개 범위를 검토한 뒤 docs/knowledge-document-snapshots.json의 본문과 고정 리비전을 함께 갱신해야 한다. 웹의 main 링크만 바꾸거나 검색 자료를 재생성하는 것으로는 갱신되지 않는다.
-   public/docs/agent-feedback.md와 사례 16의 Ruby 경로 및 테스트 16건은 과거 기록이다. 현재는 [Python 검사기](https://github.com/ljkhyeong/happyGallery/blob/7379a366/tools/agent_feedback.py)를 쓴다. 현재 테스트 파일의 test\_ 메서드 13개는 실행 통과 수가 아니다. 건수를 빼고 파일별 검사와 종료 전 전체 변경 검사만 검색에 남긴다.
-   원본 저장소도 [Worker 안내](https://github.com/ljkhyeong/happyGallery/blob/7379a366/deploy/k3s/worker.md)의 초기 비활성 설명 옆에 [현재 배포 설정](https://github.com/ljkhyeong/happyGallery/blob/7379a366/deploy/k3s/background-mode.json)이 활성임을 명시하면 좋다. HANDOFF의 #207·#208은 이미 병합됐고 운영 확인이 남았다.

## 추가할 가치가 높은 사례

| 우선순위와 위치            | 구체적인 내용                                                                                                                                                                                                                                         | 확인 근거                                                                                                                                                                                                           |
| -------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1 · 기존 알림 사례 확장    | Worker는 알림톡과 대체 SMS 대기 공간을 확보한 뒤 DB 작업을 선점한다. 한쪽이 포화되면 부분 예약을 반환하고 시도 횟수를 소모하지 않는다. 환불도 PG 실행 여력을 먼저 확인한다.                                                                           | ADR-0032·0033, [동시 예약·반환 테스트](https://github.com/ljkhyeong/happyGallery/blob/7379a366/application/src/test/java/com/personal/happygallery/adapter/out/external/resilience/DispatchBackpressureTest.java)   |
| 2 · 배포 도표 아래 한 문단 | 구버전과 신버전이 공존할 때 기존 컬럼을 먼저 지우지 않도록 확장·백필·축소를 분리했다. CI는 변경 파일과 순서를 검사하고 배포 전에는 Flyway 개별 이력과 실행 중인 버전을 확인한다. API 폐기는 승인한 삭제 항목의 해시와 전환 ID로 예외 범위를 한정한다. | ADR-0051·0052, [롤링 배포](https://github.com/ljkhyeong/happyGallery/blob/7379a366/deploy/k3s/rolling-deployments.md)                                                                                               |
| 3 · 운영 문제 해결 사례    | 배포 중 업무 배치를 멈출 때 미처리 작업 지표 갱신도 멈춰 경보가 발생했다. 조회 전용 지표 갱신을 업무 잠금에서 분리했다. 다음 배포에서 6종의 갱신과 경보 재발 여부를 확인하기 전까지 구현 결과로만 설명한다.                                           | [PR #208](https://github.com/ljkhyeong/happyGallery/pull/208), OperationalBacklogMetricsTest                                                                                                                        |
| 4 · 프론트엔드 담당 범위   | OpenAPI로 TypeScript 클라이언트를 생성하고 CI가 다시 생성해 저장소와의 차이를 검사한다. 화면 구현과 API 변경을 함께 관리한 근거다.                                                                                                                    | ADR-0038, [api:check](https://github.com/ljkhyeong/happyGallery/blob/7379a366/frontend/package.json), [CI](https://github.com/ljkhyeong/happyGallery/blob/7379a366/.github/workflows/ci.yml)                        |
| 5 · 검색용 보안 운영 문서  | Renovate의 업데이트 PR 생성 정책, npm audit과 Trivy 검사, 정기 검사 결과의 이슈 동기화를 구분한다. 앱 설치·자동 병합 성공은 별도 기록이 필요하다.                                                                                                     | [업데이트 운영](https://github.com/ljkhyeong/happyGallery/blob/7379a366/deploy/k3s/dependency-updates.md), [보안 검사](https://github.com/ljkhyeong/happyGallery/blob/7379a366/.github/workflows/security-scan.yml) |

## 화면 구성과 검증

-   메인과 PDF 분량은 유지한다. 동시성 사례에는 ConcurrentBookingUseCaseIT와 ConcurrentOrderUseCaseIT의 검증 조건인 ‘남은 자리 또는 재고가 1개일 때 동시 요청 중 1건만 성공’을 쓴다. 처리량으로 해석하지 않는다.
-   상세 상단의 대표 문서 4건은 결제, Outbox, 롤링 배포, CI/CD 순으로 권장한다. 제품 스펙·AI 검사·AWS 종료 기록 등은 접어서 제공한다. 기존 배포 도표는 유지한다. 운영 사례를 추가할 때는 별도 도표 대신 원인·수정·검증 상태를 세 문장으로 적는다.
-   [Production 실행](https://github.com/ljkhyeong/happyGallery/actions/runs/48945298770)의 게시 성공과 실제 클러스터 동기화는 구분한다. [PR #210](https://github.com/ljkhyeong/happyGallery/pull/210)은 검토 시점에 열려 있다. Chromium 캐시, Kubernetes 설정 검사 보고, 주간 DB 복원 테스트, Argo CD 경보를 적용 완료로 쓰지 않는다.
-   포트폴리오의 HappyGallery 검색 자료 31건은 개요 1건, 아키텍처 1건, 문제 해결 18건, 대표 문서 11건이다. 브라우저 검색으로 새 질문 7개를 점검했다. 상품 목록과 지터 질문은 각각 과거 사례 17·18이 1위였다. Flyway 질문은 AI 코드 검사, Renovate 질문은 아키텍처가 1위였다. 경보·Worker 질문은 관련 문서가 있어도 원인과 제어 방식이 빠지고, AI 검사 질문은 이전 설명을 반환했다. 새 평가에는 올바른 문서 순위와 해당 본문의 최신성 확인을 함께 넣는다.
-   이번 검토는 공개 main의 파일·설정·테스트 정의와 포트폴리오 원문 비교다. HappyGallery 테스트 재실행, 실서버 상태 확인, 운영 검색 색인 변경과 모델 답변 평가는 수행하지 않았다.
