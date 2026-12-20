# GitHub Actions 빌드 최적화와 Argo CD 배포·롤백

## 병렬 빌드에서 Gradle 의존성 공유

패키징과 모듈별 테스트를 병렬로 실행하면 여러 잡이 Maven Central에 같은 의존성을 요청합니다. 요청 제한(HTTP 429)으로 빌드가 실패하는 문제를 줄이기 위해 선행 잡에서 `resolveCiDependencies`로 의존성을 한 번만 내려받습니다. 후속 잡은 같은 워크플로 실행에서 만든 `gradle-modules` 아티팩트를 받아 Gradle을 `--offline`으로 실행합니다.

의존성을 받다가 HTTP 429가 발생하면 60~75초 후 한 번만 재시도합니다. 테스트 실패는 재시도하지 않습니다.

## GitHub Actions Cache와 Docker 레이어 캐시

Gradle 의존성은 `setup-gradle`, npm 패키지는 `setup-node`, 배포 설정 검사에 필요한 pip 패키지는 `setup-python`으로 캐시합니다. E2E 테스트에서는 `actions/cache`로 Playwright의 Chromium을 복원합니다. npm 캐시가 있어도 프론트엔드 테스트에서는 `npm ci`를 실행합니다.

Docker Buildx는 GitHub Actions 캐시(`type=gha`)에 백엔드와 프론트엔드 레이어를 따로 저장합니다. 프론트엔드는 의존성 설치 후에 커밋 SHA를 주입합니다. 소스만 바뀌고 설치 레이어의 캐시가 남아 있으면 해당 레이어를 재사용합니다. OS 보안 업데이트는 매번 실행합니다.

[CI 실행 기록](https://github.com/ljkhyeong/happyGallery/actions/runs/49687977607)에서 Gradle, npm, Chromium 캐시 복원을 확인했습니다. [이미지 빌드 로그](https://github.com/ljkhyeong/happyGallery/actions/runs/49687977607/job/153055029619)에는 프론트엔드 빌드 단계의 `RUN npm ci`가 `CACHED`로 표시됩니다.

## Renovate와 Trivy의 역할

Renovate가 올린 PR은 의존성별로 병합 기준을 다르게 적용합니다. 일반 Gradle·npm 라이브러리는 1.0 이상 정식 버전의 패치에 한해 필수 CI 통과 후 자동 병합합니다. Spring Boot와 Hibernate, Spring Data JPA, MyBatis는 패치도 직접 검토합니다.

MySQL·Redis·Prometheus·Alertmanager·Grafana는 컴포넌트별로 PR을 분리합니다. PR과 배포 전 검사에서 이미지 다이제스트 고정·갱신과 같은 마이너 버전 내 패치 업그레이드를 허용합니다. 단일 인스턴스가 재시작되므로 자동 병합은 00~04시, 이미지 교체 전 검사는 00~06시로 제한했습니다. 모두 한국 시간 기준입니다.

PR에서 Dependency Review로 변경된 의존성을 확인합니다. npm audit은 프론트엔드 의존성을, Trivy는 앱과 프론트엔드 컨테이너 이미지를 검사합니다. Trivy가 발견한 취약점에 대응하는 Renovate PR이 항상 생성되지는 않습니다. 정기 이미지 검사에서는 발견된 취약점과 검사 자체의 오류를 구분해 GitHub 이슈로 추적합니다.

## PR 검증과 배포 조건

PR은 대상 브랜치와, main은 마지막으로 GitOps에 반영한 커밋과 비교해 누적 변경을 검사합니다. 지정한 문서만 변경되면 빌드·E2E·이미지 검사·배포를 생략합니다. OpenAPI 명세 변경은 전체 검사 대상입니다.

-   백엔드는 모듈별 테스트와 OpenAPI 명세 검증을 실행합니다. 프론트엔드는 단위 테스트, 린트, Orval 생성 코드 검증과 빌드를 진행합니다. Playwright로 주요 사용자 흐름을 확인합니다.
-   Kubernetes 매니페스트와 CSP를 검증합니다. Trivy의 Kubernetes 설정 검사에서 나온 HIGH·CRITICAL 항목은 7일간 보고서로 보관하며, 해당 발견만으로 배포를 차단하지 않습니다.
-   앱과 프론트엔드 이미지에서 Trivy로 OS·라이브러리 취약점과 인증 정보 노출을 검사합니다. 두 이미지가 모두 통과해야 GHCR에 푸시할 수 있습니다.

## 검증한 이미지의 GitOps 배포

운영 이미지마다 CycloneDX 형식의 소프트웨어 구성 명세서(SBOM)를 만들어 90일간 보관합니다. 검사한 이미지는 GitHub Actions 아티팩트로 전달합니다. 전체 CI가 통과하고 배포가 활성화돼 있으면 같은 실행에서 보관한 이미지를 다시 빌드하지 않고 GHCR에 푸시합니다.

이미지 푸시와 GitOps 브랜치 갱신 직전에 main의 최신 커밋을 확인해 이전 빌드가 새 배포를 덮어쓰는 것을 막습니다. GitOps 브랜치에 이미지 digest를 기록하면 Argo CD가 k3s에 반영합니다. [롤링 배포 중 호환성 검사](./happygallery-rolling.md)에서는 이전 API와 Worker가 사용 중인 DB 컬럼을 먼저 삭제하지 않도록 합니다.

## 배포 전 백업과 실패 시 자동 롤백

매일 새벽 3시에 온라인 백업을 예약하고 배포와 겹치지 않도록 잠금을 설정했습니다. Argo CD의 PreSync 훅에서 최근 30분 이내에 생성한 Cloudflare R2 백업의 무결성을 확인하고 재사용합니다. 조건에 맞는 백업이 없으면 새로 백업합니다.

[자동 롤백](https://github.com/ljkhyeong/happyGallery/pull/231)은 운영 서버에 복구 서비스를 설치하고 활성화해야 동작합니다.

1. SyncFail 훅이 복구를 요청하면 Argo CD의 재시도 결과를 확인합니다. 재시도가 성공하거나 배포 대상이 바뀌면 롤백하지 않습니다.
2. 동기화 실패가 확정되면 직전 정상 배포와 실패한 배포의 매니페스트를 비교합니다. DB 마이그레이션, API 폐기 이력 또는 인프라 설정이 바뀌었으면 자동 복구를 중단합니다.
3. 앱 이미지 롤백이 가능하면 직전 정상 버전의 GitOps 설정을 새 커밋으로 올리고 Argo CD로 다시 동기화합니다. DB와 미디어 파일은 복원하지 않습니다.
4. Pod별 이미지와 준비 상태, 공개 경로의 HTTPS 응답을 확인한 뒤 배치 잠금을 해제합니다. 3분 안에 결제 확정·결제 만료·환불 복구 배치가 모두 성공하고 Argo CD에서 동기화와 리소스 상태가 정상으로 확인돼야 복구 완료 알림을 보냅니다.

## 정기 검사와 장애 대응

-   매일 03:30에 소스의 인증 정보 노출, npm 의존성, 빌드 후보 이미지와 GitOps에 선언한 앱·인프라 이미지를 검사합니다. npm audit 결과와 이미지 취약점은 별도 이슈로 추적합니다. GitOps에 지정한 이미지와 실제 Pod에서 실행 중인 이미지는 다를 수 있습니다.
-   발견 항목이 200개를 넘어도 이미지별 심각도와 건수를 집계합니다. 이슈에는 CRITICAL부터 최대 100개만 표시하고 전체 내역은 실행 보고서에 남깁니다. 검사 오류가 있으면 기존 취약점 이슈를 유지합니다.
-   매주 일요일 02:10에는 전체 CI와 Playwright 회귀 테스트를 실행합니다. 테스트 DB 덤프를 격리한 MySQL에 복원하고 테이블과 Flyway 이력을 확인합니다. 운영 백업의 복호화와 미디어 복구는 별도 훈련이 필요합니다.
-   매주 월요일 04:40에는 Lighthouse로 공개 페이지 품질을 점검합니다. 시간은 모두 한국 시간 기준입니다.

Prometheus로 Argo CD 동기화 실패, 상태 수집 누락과 배포 지연을 감시하고 Alertmanager로 경보를 전달하도록 구성했습니다.

[main 브랜치의 Production 실행 기록](https://github.com/ljkhyeong/happyGallery/actions/runs/50626404735)에서 백엔드 의존성 준비, 패키징과 테스트, 컨테이너 보안 검사, GHCR 푸시와 GitOps 브랜치 갱신까지 성공한 것을 확인했습니다. Argo CD의 운영 반영과 자동 롤백 실행 여부는 이 기록만으로 확인할 수 없습니다.

[업데이트 정책](https://github.com/ljkhyeong/happyGallery/blob/04460185f92e7f05a374e89634dd09a00634868e/deploy/k3s/dependency-updates.md) · [CI/CD 구성](https://github.com/ljkhyeong/happyGallery/blob/04460185f92e7f05a374e89634dd09a00634868e/deploy/k3s/cicd.md)
