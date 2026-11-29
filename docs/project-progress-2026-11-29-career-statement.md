# 경력기술서 작성 근거

## 범위와 기준

-   기준 포트폴리오: `fe5a755`. 시작 시 작업 트리 변경 없음.
-   사용자 요청: 제공한 경력기술서와 자기소개서, 현재 포트폴리오로 공개용 경력기술서를 완성하고 메인에 PDF 다운로드 버튼 추가.
-   회사 담당 업무는 사용자 설명과 `src/data/profile.js`, `projectSummaries.js`, `projects.js`, `warrantEvidence.js`를 기준으로 작성. 회사 코드나 내부 자료를 열지 않음.
-   공개 원문은 `src/data/careerStatement.js`. 재직과 프로젝트 기간, 프로필, 성능 조건은 기존 데이터를 참조. 비공개 초안은 `self-intro/drafts/048_경력기술서_실무_개인프로젝트_통합.txt`에 별도 보관하며 검색 자료에 추가하지 않음.

## 표현을 구체화한 내용

| 항목                        | 반영한 범위                                                                                                                                         |
| --------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| 회사 경력                   | 전자영장과 군사법 프로젝트를 나누고 담당 업무, 구현, 협업과 검증 조건을 기술                                                                        |
| 별정통신사 단독 수행과 리딩 | 본인의 규약 분석 및 요청 처리 개발과 다른 담당자의 회신 배치 구현을 구분                                                                            |
| 이중화 작업                 | `FOR UPDATE SKIP LOCKED`로 선점 상태를 저장하고 외부 호출 전 트랜잭션을 끝내는 구조로 설명. 외부 호출의 정확히 한 번 실행을 보장한다고 쓰지 않음    |
| 성능                        | 기존 사용자 제공 `100 RPS·300 TPS`, `1시간` 조건을 재사용. 이번 작업에서 부하를 다시 발생시키거나 운영 처리량으로 확대하지 않음                     |
| 개통 상태                   | 11월 27일은 기존 자료에서 예정일이므로 실제 개통 완료로 단정하지 않음                                                                               |
| 관측성                      | Request ID의 구조화 로그 기록과 비동기 MDC 및 Sentry 컨텍스트 전달. 다중 서버의 전체 분산 추적 완료로 확대하지 않음                                 |
| 장애 및 요청 보호           | Resilience4j CircuitBreaker와 Redis 처리율 제한을 구분. 두 기능을 모두 Resilience4j 기반 백프레셔라고 표현하지 않음                                 |
| 스키마 전환                 | 소셜 계정 분리 당시 새 테이블 이전, 기존 컬럼 유지 및 제거 과정을 기술. 현재 마이그레이션 파일에 이전 V45/V46이 유지된다고 쓰지 않음                |
| 배포                        | GitHub Actions, Gradle 캐시와 k3s 배포 자동화를 기술. Argo CD와 도커 레이어 재사용, 배포 시간 단축은 이번에 확인한 현행 구성으로 입증하지 못해 제외 |
| 보안                        | BATON 계정별 팀 접근 권한과 자료 소유권 검사. 임의 ID 조회 방지를 모든 보안 취약점 해결로 확대하지 않음                                             |

## 개인 프로젝트 근거

happyGallery 로컬 HEAD `8540d0fc31d9aa9bfa315e100a9d4a94876bcd0f`를 읽기만 했다. 로컬에 기록된 `origin/main`은 `14209421d726cbc6a81daab5c12096197803ca7b`이며 원격 최신 여부나 배포 상태를 새로 확인한 것은 아니다.

-   `adapter-in-web/.../RequestIdFilter.java`, `bootstrap/.../AsyncConfig.java`: 요청 식별자와 MDC 및 Sentry 컨텍스트 전달.
-   `adapter-out-external/.../payment/PaymentResilienceConfig.java`, `bootstrap/.../RateLimitPortConfig.java`, ADR-0017: 서킷브레이커와 Redis 처리율 제한.
-   ADR-0015, ADR-0025, ADR-0030: 관측성, 정상 종료, 타임아웃 계층.
-   ADR-0035: V45 데이터 이전과 기존 컬럼 유지, V46 제거 및 이후 기준선 재작성 기록.
-   `.github/workflows/ci.yml`: `gradle/actions/setup-gradle` 사용.
-   기존 포트폴리오의 happyGallery 배포, 결제 및 환불, Outbox, 재시도 설명과 BATON 권한 및 멱등성 설명을 재사용.

다른 저장소의 테스트를 재실행하거나 기존 테스트 기록을 이번 실행 결과로 쓰지 않았다. PDF 및 웹 기능 검증 결과와 실행 환경의 제약은 `output/validation/last-run.md`에 기록한다.

## 유지보수

-   메인 버튼: `HomeIntro.jsx`, 파일명과 라벨: `src/data/downloads.js`.
-   인쇄 화면: `/career/print`. 검색 엔진에는 `noindex`로 제공하며 공개 검색 코퍼스에 추가하지 않음.
-   `npm run pdf:generate:career`: 경력기술서 생성. `npm run pdf:generate`: 기존 포트폴리오 생성.
-   `npm run pdf:check`: 두 PDF의 원문 지문과 파일 무결성을 검사. 변경 후 생성하지 않은 PDF는 빌드에서 실패한다.
