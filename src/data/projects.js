import { projectSummaries, projectSummariesById } from "./projectSummaries"
import { warrantPerformance, warrantPerformanceSummary, warrantTelecom } from "./warrantEvidence"

const delivery = {
    variant: "delivery",
    title: "공통 GitHub Actions와 서비스별 Argo CD 배포",
    scope: "HappyGallery는 main에 병합할 때 마지막 배포 후보의 소스 커밋부터 변경 파일을 비교합니다. 이전 CI가 취소돼 후보에 포함되지 않은 코드가 있으면 이번에 문서만 바꿔도 전체 CI를 실행합니다.",
    paths: [
        [
            "지정한 문서만 변경",
            "호환성과 의존성 정책은 검사하고 앱 빌드, E2E 테스트, 이미지 검사와 배포를 생략합니다.",
        ],
        ["백업 예약만 변경", "설정값을 검증하고 배포 후보에서 백업 예약만 갱신합니다."],
        ["앱 코드 변경", "전체 CI를 실행합니다. OpenAPI 명세와 배포 스크립트 변경도 포함합니다."],
    ],
    summary:
        "HappyGallery와 포트폴리오 검색 API는 빌드 환경 설정, Trivy 검사와 이미지 게시 액션을 공유합니다. 서비스별 필수 검사를 통과하면 검사한 이미지를 다시 빌드하지 않고 GitHub Container Registry(GHCR)에 게시합니다.",
    noteLabel: "배포 단위",
    note: "앱, 백업 예약, 검색에 각각 Argo CD Application을 등록했습니다. 세 Application은 공통 GitOps 저장소의 main을 추적하고 각자 담당하는 경로의 변경만 k3s에 반영합니다.",
    promotion:
        "gitops-production 브랜치에 이미지 다이제스트와 배포 설정을 후보로 올립니다. GitOps PR에서 앱과 예약을 함께 검토하되, 예약만 바뀌면 앱을 다시 배포하지 않습니다.",
    search: "GitHub App이 전달한 실행 번호가 최신 main 실행과 일치하면 API와 Elasticsearch의 이미지 다이제스트를 대조합니다. GitHub Actions가 만든 PR에서 버전 파일 하나만 바뀌고 기준 커밋과 검증한 커밋이 그대로일 때만 자동 병합합니다. 검색은 Recreate 방식으로 교체하는 동안 잠시 중단될 수 있습니다.",
    isolation:
        "CI에는 클러스터 관리 권한을 주지 않고 Argo CD의 AppProject별로 소스 저장소와 대상 네임스페이스를 제한했습니다. 운영 설정이 Git과 달라지면 자동으로 복구하되, Git에서 제거한 리소스는 자동 삭제하지 않습니다.",
    monitoring:
        "Prometheus, Grafana, Alertmanager는 인프라 저장소에서 관리합니다. 두 서비스가 함께 쓰는 수집 설정과 경보 규칙은 운영자가 변경 내용을 확인한 뒤 전용 Application에서 수동으로 동기화합니다.",
    cache: "Maven Central의 요청 제한(HTTP 429)에 대응해 병렬 잡의 중복 다운로드를 줄였습니다. 선행 잡에서 Gradle 의존성을 한 번만 받아 아티팩트로 공유하고, 패키징과 모듈별 테스트는 Gradle의 --offline 옵션으로 실행합니다. npm 패키지와 Playwright의 Chromium은 GitHub Actions Cache로 재사용합니다.",
    cacheRun: "https://github.com/ljkhyeong/happyGallery/actions/runs/49687977607/job/153055029619",
    updates:
        "Renovate로 일반 라이브러리의 패치는 CI 통과 후 자동 병합하고, Spring Boot와 Hibernate 패치는 직접 검토하도록 설정했습니다. Gradle 설정이 바뀌면 main에서 의존성 정보를 GitHub Dependency Graph에 등록합니다. npm과 이미지 취약점은 별도 이슈로 관리합니다.",
    detail: "PR에서 Dependency Review로 의존성 변경을 확인합니다. npm audit과 Trivy 이미지 검사를 포함한 필수 검사에 실패하면 이미지를 푸시하지 않습니다. Kubernetes 설정의 HIGH·CRITICAL 항목은 보고서로 남깁니다.",
    release:
        "운영 이미지마다 CycloneDX 형식의 SBOM을 생성해 90일간 보관합니다. 이미지 푸시와 GitOps 갱신 직전에 main의 최신 커밋을 확인해 이전 빌드가 새 배포를 덮어쓰지 않도록 합니다.",
    regression:
        "PR에서는 Playwright로 핵심 시나리오를 검사합니다. 매주 전체 E2E 테스트 후 테스트 DB를 별도 MySQL에 복원해 테이블과 Flyway 이력을 검증합니다.",
    compatibility:
        "이전 버전의 API와 Worker가 모두 종료된 뒤에만 DROP COLUMN을 실행합니다. CI에서 SQL 변경 범위와 순서를 검사하고, 배포 직전에는 Flyway 적용 이력과 실행 중인 앱·배치 버전을 대조합니다.",
    backup: "일반 배포에서는 최근 30분 이내에 생성하고 검증한 Cloudflare R2 백업을 재사용합니다. DB 마이그레이션이 있거나 변경 이력을 확인할 수 없으면 새로 백업합니다. 백업이나 검증에 실패하면 배포를 중단합니다.",
    patch: "Trivy로 기존 이미지와 패치 후보를 비교합니다. 위험 항목이 줄고 차단 사유가 없으면 Renovate에 패치 PR 생성을 요청하고, 병합 전 위험 항목이 늘거나 신규 CRITICAL이 있으면 차단합니다. 패치로 해결하지 못한 CRITICAL은 마이너 버전 후보까지 비교해 직접 검토합니다.",
    host: "서버 이전에 대비해 Ansible로 Ubuntu에 필요한 패키지와 k3s, Argo CD, cert-manager를 설치하고 백업 서비스를 설정하도록 구성했습니다. OS 설치와 인증 정보 복원, DNS 전환은 별도로 진행합니다.",
    schedule:
        "백업 예약은 별도 Argo CD 애플리케이션으로 관리합니다. 최초 등록 후에는 앱을 다시 배포하지 않고 전체 백업 시각과 MySQL binlog 보관 주기를 변경할 수 있습니다. 앱을 롤백해도 최신 예약을 유지합니다.",
    hostTest:
        "격리된 Ubuntu 환경에서 설정을 반복 적용하고, 예약이 중복되거나 검증에 실패할 때 기존 설정을 보호하는 테스트를 통과했습니다. 실제 서버 이전은 별도 검증이 필요합니다.",
    pitr: "전체 백업 이후의 MySQL binlog를 기본 5분 간격으로 암호화해 R2에 보관하도록 구성했습니다. 전체 백업을 복원한 뒤 삭제 직전까지만 로그를 재생하는 테스트 스크립트를 작성했습니다.",
    corruption:
        "손상된 binlog 파일은 격리하고 서버에 남은 원본으로 복구를 시도합니다. 원본이 없거나 검증 결과가 다르면 복구를 중단합니다. 장애 발생과 정상화 시 알림을 보냅니다.",
    recovery:
        "SyncFail 훅이 복구를 요청하면 서버의 복구 서비스가 Argo CD의 재시도 결과를 확인합니다. 최종 실패한 배포에서 앱 이미지만 바뀌고 정상 이력이 확인되면 앱의 targetRevision만 직전 정상 커밋에 고정합니다. 백업 예약과 검색은 계속 main을 추적합니다.",
    evidence:
        "운영 점검에서 앱, 백업 예약, 검색, 공용 모니터링이 모두 Synced·Healthy 상태였습니다. 앱 자동 롤백은 임시 Git 저장소와 모의 응답으로 검증했습니다.",
}

const deliveryGroups = [
    {
        title: "공통 GitOps 저장소의 배포 기준",
        items: [
            {
                title: "HappyGallery · 배포 후보 검토",
                text: delivery.promotion,
                href: "https://github.com/ljkhyeong/happyGallery/blob/c28cd486/deploy/k3s/cicd.md#%EC%A4%91%EC%95%99-gitops-%EC%A0%84%ED%99%98-%EC%8B%9C-%ED%98%B8%EC%8A%A4%ED%8A%B8-%EC%84%A4%EC%A0%95",
                link: "배포 후보 검토와 앱 복구 절차",
            },
            {
                title: "포트폴리오 검색 · 버전 PR 자동 병합",
                text: delivery.search,
                href: "https://github.com/ljkhyeong/portfolio/actions/runs/52145756140",
                link: "검색 API 검증과 이미지 게시 결과",
            },
            { title: "서비스별 권한과 자동 동기화 범위", text: delivery.isolation },
            { title: "공용 모니터링 수동 동기화", text: delivery.monitoring },
        ],
        evidence: delivery.evidence,
    },
    {
        title: "HappyGallery 빌드와 롤링 배포",
        scope: delivery.scope,
        paths: delivery.paths,
        items: [
            {
                id: "project-cache",
                title: "병렬 잡 간 Gradle 의존성 공유",
                text: delivery.cache,
                href: delivery.cacheRun,
                link: "이미지 빌드 로그에서 npm ci 캐시 적중 확인",
            },
            {
                id: "project-compatibility",
                title: "롤링 배포와 DB 호환성",
                text: delivery.compatibility,
            },
        ],
    },
    {
        title: "DevSecOps · 취약점 검사와 패치",
        items: [
            { title: "보안 검사와 이미지 푸시 조건", text: delivery.detail },
            { title: "SBOM 생성과 배포 순서 관리", text: delivery.release },
            { id: "project-updates", title: "의존성 자동 병합 기준", text: delivery.updates },
            {
                title: "인프라 이미지 패치 전후 비교",
                text: delivery.patch,
                href: "https://github.com/ljkhyeong/happyGallery/pull/233",
                link: "인프라 패치 검증 코드",
            },
        ],
    },
    {
        title: "인프라 구축 자동화",
        items: [
            {
                title: "Ansible로 새 서버 초기 설정",
                text: delivery.host,
                href: "https://github.com/ljkhyeong/happyGallery/blob/7e1d897c/deploy/ansible/rebuild.md",
                link: "서버 이전 절차",
            },
            { title: "앱 배포와 백업 예약 분리", text: delivery.schedule },
        ],
        evidence: delivery.hostTest,
        href: "https://github.com/ljkhyeong/happyGallery/actions/runs/51212872041",
    },
    {
        title: "백업과 장애 복구",
        items: [
            { title: "DB 변경 전 신규 백업", text: delivery.backup },
            { title: "앱 이미지 자동 롤백", text: delivery.recovery },
            { title: "MySQL 시점 복구(PITR)", text: delivery.pitr },
            { title: "binlog 손상 감지와 복구", text: delivery.corruption },
        ],
        evidence: delivery.regression,
    },
]

const projects = [
    {
        ...projectSummariesById.happygallery,
        systemTitle: "대표 화면",
        systemNavLabel: "대표 화면",
        screenshotNote: "개발 환경에서 테스트 데이터와 모의 API 응답으로 촬영한 화면입니다.",
        screenshots: [
            projectSummariesById.happygallery.coverScreenshot,
            {
                id: "smartstore-reconciliation",
                src: "happygallery-smartstore-reconciliation.webp",
                label: "스마트스토어 대사",
                caption: "응답이 없던 발송 요청의 처리 결과를 네이버에서 조회",
                alt: "happyGallery 관리자 화면에서 응답이 없던 발송 요청의 운송장 번호를 네이버에 등록된 번호와 비교하는 모습",
                width: 1440,
                height: 960,
            },
            {
                id: "smartstore-mapping",
                src: "happygallery-smartstore-mapping.webp",
                label: "스마트스토어 상품 연결",
                caption: "자사몰 옵션 조합과 스마트스토어 옵션의 연결, 변경 이력",
                alt: "happyGallery 관리자 화면에서 자사몰 옵션 조합을 스마트스토어 옵션에 연결하고 변경 이력을 확인하는 모습",
                width: 1440,
                height: 1500,
            },
            {
                id: "classes",
                src: "happygallery-classes.webp",
                label: "클래스 목록",
                caption: "상황 필터, 가격, 소요 시간, 정원과 다음 수업",
                alt: "happyGallery 클래스 목록에서 상황 필터를 적용하고 수업 가격과 다음 수업 일정을 확인하는 모습",
                width: 1440,
                height: 960,
            },
            {
                id: "cart",
                src: "happygallery-cart.webp",
                label: "선택 구매와 결제수단",
                caption: "선택한 작품만 결제하고 나머지는 장바구니에 남기는 주문 화면",
                alt: "happyGallery 장바구니에서 세 작품 중 두 작품만 선택하고 수령 방법과 결제수단을 고르는 화면",
                width: 1440,
                height: 1200,
            },
        ],
        architecture: {
            label: "포트와 어댑터 구조",
            title: "업무 규칙을 HTTP, DB와 외부 연동 코드에서 분리했습니다.",
            description:
                "주문과 예약에 필요한 저장·결제 기능을 인터페이스로 정의했습니다. DB나 결제사 API의 세부 구현은 어댑터에 두고, 업무 코드가 어댑터를 직접 참조하지 않도록 Gradle과 ArchUnit으로 검사합니다.",
            tradeoff:
                "API와 Worker는 같은 이미지로 별도 실행합니다. API가 주문과 알림 요청을 저장하고, Worker가 알림 발송과 환불 복구를 맡습니다. 일부 JPA 매핑은 도메인 모듈에 유지했습니다.",
        },
        featuredProblemNumbers: ["02", "04", "03", "05", "20", "21", "19"],
        delivery: { ...delivery, groups: deliveryGroups },
        operations: {
            monitoring:
                "공용 Prometheus로 HappyGallery와 포트폴리오 검색 API의 지표를 수집합니다. Grafana에서 서비스별로 확인하고 Alertmanager로 경보를 보냅니다. 브라우저와 API 오류는 Sentry로 추적하도록 설정하되 요청 본문과 인증 헤더는 수집하지 않도록 했습니다.",
            title: "배포 중 미처리 작업 경보가 울린 이유",
            cause: "배포 중에는 업무 배치를 잠시 멈춥니다. 이때 미처리 작업 수를 집계하는 작업까지 멈춰, 실제 처리 지연이 없어도 지표가 갱신되지 않았다는 경보가 발생했습니다.",
            change: "업무 배치에는 배포 잠금을 유지하고, 조회 전용 지표 수집은 잠금과 관계없이 실행하도록 분리했습니다.",
            verification:
                "조회 실패 시 마지막 측정값이 유지되는지 테스트했습니다. 배포 중 지표 6종이 계속 갱신되는지와 경보 재발 여부는 운영 환경에서 추가 확인이 필요합니다.",
        },
        documents: [
            {
                type: "ADR",
                label: "결제 승인 실패 이력과 중복 처리 방지",
                href: "https://github.com/ljkhyeong/happyGallery/blob/main/docs/ADR/0033_결제_confirm_트랜잭션과_보상_경계/adr.md",
                note: "결제사 호출과 상태 저장을 분리하고 실패 이력, 멱등 키와 복구 기준을 정한 기록",
            },
            {
                type: "ADR",
                label: "미전송 알림 저장과 재처리",
                href: "https://github.com/ljkhyeong/happyGallery/blob/main/docs/ADR/0032_%EC%95%8C%EB%A6%BC_Outbox_%EC%A0%84%EB%8B%AC_%EB%B3%B4%EC%9E%A5/adr.md",
                note: "업무 데이터와 알림을 같은 트랜잭션에 저장하고, 커밋 후 미전송 알림을 재처리하는 방식을 정한 기록",
            },
            {
                type: "운영 기록",
                label: "롤링 배포와 Flyway 이력 검증",
                href: "/docs/happygallery-rolling.md",
                note: "구버전과 신버전이 공존할 때 DB와 API 변경을 검증하는 순서",
            },
            {
                type: "운영 기록",
                label: "CI/CD와 보안 업데이트",
                href: "/docs/happygallery-delivery.md",
                note: "공통 CI와 GitOps 배포 절차, 서비스별 동기화와 앱 복구 조건",
            },
            {
                type: "운영 기록",
                label: "온라인 백업과 복구 검증",
                href: "/docs/happygallery-resilience.md",
                note: "서비스를 유지하면서 DB와 이미지 파일의 일관성을 지키는 방법",
            },
            {
                type: "ADR",
                label: "포트와 어댑터 구조로 업무 규칙 분리",
                href: "https://github.com/ljkhyeong/happyGallery/blob/main/docs/ADR/0021_Hexagonal_%EC%95%84%ED%82%A4%ED%85%8D%EC%B2%98_%EC%A0%84%ED%99%98/adr.md",
                note: "운영 모듈 6개와 test-support의 의존 방향, 외부 연동 인터페이스 범위를 정한 기록",
            },
            {
                type: "ADR",
                label: "개인정보 암호화와 전화번호 일치 검색",
                href: "https://github.com/ljkhyeong/happyGallery/blob/main/docs/ADR/0036_%EA%B0%9C%EC%9D%B8%EC%A0%95%EB%B3%B4_%ED%8F%89%EB%AC%B8_%EC%A0%9C%EA%B1%B0%EC%99%80_%EB%B8%94%EB%9D%BC%EC%9D%B8%EB%93%9C_%EC%9D%B8%EB%8D%B1%EC%8A%A4_%EA%B8%B0%EC%A4%80/adr.md",
                note: "복원은 AES-GCM, 일치 검색은 HMAC으로 분리하고 키 교체 범위를 정한 기록",
            },
            {
                type: "ADR",
                label: "스마트스토어 주문과 재고 동기화",
                href: "https://github.com/ljkhyeong/happyGallery/blob/main/docs/ADR/0047_%EC%8A%A4%EB%A7%88%ED%8A%B8%EC%8A%A4%ED%86%A0%EC%96%B4_%EC%9E%AC%EA%B3%A0_%EB%8F%99%EA%B8%B0%ED%99%94/adr.md",
                note: "채널 주문을 먼저 반영하고 부분취소와 재전송은 주문 수량 변경분만 적용하는 결정",
            },
            {
                type: "ADR",
                label: "스마트스토어 주문 운영과 정산",
                href: "https://github.com/ljkhyeong/happyGallery/blob/main/docs/ADR/0048_%EC%8A%A4%EB%A7%88%ED%8A%B8%EC%8A%A4%ED%86%A0%EC%96%B4_%EC%A3%BC%EB%AC%B8_%EC%9A%B4%EC%98%81_%EC%97%B0%EB%8F%99/adr.md",
                note: "주문 상태 갱신, 문의 조회와 답변, 정산 내역 대조를 구분한 설계",
            },
            {
                type: "ADR",
                label: "이용권 사용, 취소 및 환불 정책",
                href: "https://github.com/ljkhyeong/happyGallery/blob/main/docs/ADR/0011_이용권_사용_소모_환불_결정/adr.md",
                note: "예정된 예약의 자동 취소, 환불할 횟수 계산과 락을 거는 순서를 정리한 문서",
            },
            {
                type: "PRD",
                label: "제품 기준 스펙",
                href: "https://github.com/ljkhyeong/happyGallery/blob/main/docs/PRD/0001_%EA%B8%B0%EC%A4%80_%EC%8A%A4%ED%8E%99/spec.md",
                note: "상품, 예약, 주문과 운영 정책의 기본 규칙을 정한 문서",
            },
            {
                type: "Retrospective",
                label: "AWS 비용과 운영 종료",
                href: "https://github.com/ljkhyeong/happyGallery/blob/main/docs/Retrospective/0010_AWS_%EB%B9%84%EC%9A%A9_%EA%B3%BC%EA%B8%88_%EC%9B%90%EC%9D%B8_%EC%A0%90%EA%B2%80/retrospective.md",
                note: "상시 리소스 비용을 확인하고 AWS 운영 환경을 종료한 과정",
            },
            {
                type: "개발 검증",
                label: "AI 코드 변경 검증 방식",
                href: "/docs/agent-feedback.md",
                note: "토스 기술 블로그에서 참고한 배경과 파일별 검사, 전체 변경 검토, ArchUnit의 적용 범위를 정리한 공개 요약",
            },
        ],
        category: "개인 프로젝트",
        role: "React로 고객·관리자 화면을, Spring Boot로 주문·예약 API를 개발했습니다. 알림 발송과 환불 복구는 Worker로 분리하고, 포트폴리오 검색 API와 CI 단계를 공유하면서 Argo CD로 두 서비스를 독립적으로 배포하도록 구성했습니다.",
        oneLine:
            "상품 주문, 간편결제, 클래스 예약, 스마트스토어 주문과 재고 연동을 하나의 서비스로 구현했습니다.",
        problems: [
            {
                number: "01",
                title: "포트와 어댑터로 주문·예약 도메인 분리",
                constraint:
                    "주문이나 예약 규칙을 바꿀 때 HTTP와 DB 코드까지 함께 수정해야 했습니다.",
                decision:
                    "실행, API, DB, 외부 연동, 업무 처리와 도메인 규칙을 나누고 Gradle과 ArchUnit으로 의존 방향을 검사했습니다.",
                validation:
                    "LayerDependencyPolicyTest와 모듈별 컴파일로 모듈 간 의존성 규칙을 위반하면 빌드가 실패하는지 확인했습니다.",
                boundary:
                    "domain 모듈의 일부 JPA 의존은 유지했습니다. 현재 규모에서는 JPA를 완전히 분리하지 않고 모듈 의존 방향만 검사합니다.",
            },
            {
                number: "02",
                title: "결제 및 환불 재요청의 중복 처리 방지",
                highlights: { validation: "기존 처리 결과를 반환" },
                screenshotId: "cart",
                constraint:
                    "결제사가 이미 승인했어도 서버가 응답을 받지 못할 수 있습니다. 이때 요청 기록까지 롤백되면 실패 이력이 사라지거나 같은 결제를 다시 요청할 수 있습니다.",
                decision:
                    "결제사 호출 전후의 상태를 각각 독립 트랜잭션으로 저장했습니다. 승인 응답이 없으면 주문 ID로 승인 여부를 조회합니다. 환불은 요청마다 UUID를 발급해 멱등 키와 취소 사유에 기록합니다. 응답이 없으면 결제 키로 취소 내역을 조회해 UUID와 금액을 대조합니다.",
                validation:
                    "같은 주문 ID나 환불 UUID로 다시 요청하면 기존 처리 결과를 반환했습니다. 실패 이력 보존과 결과 재조회, 늦게 도착한 응답 처리도 통합 테스트로 확인했습니다.",
                boundary:
                    "모의 결제사로 검증했습니다. 실제 결제사 장애 상황은 검증하지 않았습니다.",
            },
            {
                number: "03",
                title: "서버 중단 후 미전송 알림 재처리",
                highlights: { validation: "서버 중단 후 미전송 알림 재처리" },
                constraint:
                    "주문이나 예약을 저장한 직후 서버가 멈추면 고객에게 알림을 보내지 못한 채 처리 기록만 남습니다.",
                decision:
                    "Outbox 패턴으로 주문과 알림 요청을 한 트랜잭션에 저장합니다. 알림톡이나 대체 SMS 발송 큐이 가득 차면 Worker는 재시도 횟수를 늘리지 않고 다음 주기에 다시 처리합니다.",
                validation:
                    "서버 중단 후 미전송 알림 재처리와 SMS 전환을 통합 테스트했습니다. 한쪽 큐가 가득 차면 다른 큐에 미리 확보한 공간을 해제하는지도 확인했습니다.",
                boundary:
                    "수신 결과를 확인하지 못한 건은 실패로 단정해 다시 보내지 않습니다. 실제 NHN 계정 연동은 검증하지 않았습니다.",
            },
            {
                number: "04",
                title: "마지막 한 자리에 동시 예약이 몰리면 어떻게 처리할까?",
                highlights: { validation: "동시 요청 중 1건만 성공" },
                constraint:
                    "마지막 한 자리를 두 사람이 동시에 예약하거나 남은 상품 한 개를 동시에 주문하면 정원이나 재고를 초과할 수 있습니다.",
                decision:
                    "예약은 클래스와 시간대에 비관적 락을 걸고 남은 정원을 확인합니다. JPA는 PESSIMISTIC_WRITE, SQL은 SELECT ... FOR UPDATE를 사용했습니다. 주문은 상품이나 옵션 ID 순으로 재고를 잠가 데드락 위험을 줄였습니다.",
                validation:
                    "남은 자리 1개에 대한 예약과 재고 1개에 대한 주문을 각각 테스트해 동시 요청 중 1건만 성공하는지 확인했습니다.",
                boundary:
                    "단일 MySQL에서 검증했습니다. 같은 시간대나 상품에 요청이 몰리면 락 대기 시간이 길어집니다.",
            },
            {
                number: "05",
                title: "개인정보 암호화와 전화번호 검색",
                constraint:
                    "전화번호와 주소를 평문으로 저장하지 않으면서도 주문 조회와 비회원 이력 찾기를 지원해야 했습니다.",
                decision:
                    "복원이 필요한 값은 AES-GCM으로 암호화하고 전화번호 검색에는 HMAC으로 만든 블라인드 인덱스를 사용했습니다.",
                validation:
                    "암호화 후 복호화, 잘못된 키 차단, 블라인드 인덱스 검색과 마이그레이션 재실행을 테스트했습니다.",
                boundary:
                    "전화번호 일부만으로는 검색할 수 없습니다. 암호화 키가 없으면 원문을 복구할 수 없어 키를 별도로 관리해야 합니다.",
            },
            {
                number: "06",
                title: "Argo CD의 GitOps 배포와 앱별 자동 롤백",
                constraint:
                    "공통 GitOps 저장소 전체를 과거 시점으로 되돌리면 다른 서비스의 배포와 백업 예약 변경도 취소될 수 있습니다. DB 변경 후에는 구버전 앱의 쿼리가 실패할 수도 있습니다.",
                decision: [
                    "Trivy로 검사한 컨테이너 이미지를 GHCR에 게시하고 배포 후보에 다이제스트를 기록합니다. GitOps PR을 검토하고 병합하면 Argo CD가 앱을 동기화합니다.",
                    delivery.recovery,
                ].join(" "),
                validation:
                    "임시 Git 저장소와 모의 응답으로 앱만 정상 커밋에 고정하는 동작을 검증했습니다. 복구 테스트 15건이 통과했습니다. Pod 이미지와 HTTPS 응답을 확인한 뒤 배치 잠금을 해제합니다. 3분 안에 결제 확정·결제 만료·환불 복구 배치가 모두 성공해야 완료 알림을 보냅니다.",
                boundary:
                    "DB 마이그레이션이나 기반 이미지 변경이 있거나 새 앱 배포가 시작되면 자동 복구를 중단합니다. 원인을 수정하고 DB 호환성을 검토한 뒤 앱이 다시 main을 추적하도록 수동으로 전환합니다. 운영 장애 시 롤백은 검증하지 않았습니다.",
            },
            {
                number: "07",
                title: "이용권 가격이 바뀌어도 기존 고객의 구매 조건을 어떻게 보장할까?",
                constraint:
                    "판매 이용권의 횟수나 가격이 바뀌어도 이미 구매한 이용권과 결제 대기 건의 횟수와 금액은 유지해야 합니다. 환불과 예약이 동시에 실행될 때 이용 이력도 일치해야 합니다.",
                decision:
                    "구매 당시 상품, 횟수, 금액을 저장하고, 이용권과 예약에 순서대로 비관적 락을 걸어 취소, 횟수 차감, 사용 이력을 함께 반영합니다. 환불액은 구매 금액과 환불할 횟수로 계산합니다.",
                validation:
                    "4회권의 비례 환불(원 단위 미만 버림), 전체 횟수 환불 시 결제액 전액 환불, 결제 승인 때 준비 단계의 금액을 구매 내역에 저장하는 동작을 테스트했습니다.",
                boundary:
                    "결제사 환불 완료 전에도 예약 취소와 이용 횟수 차감이 먼저 끝날 수 있습니다. 환불 상태를 DB에 남기고, 자동 복구나 관리자 재처리로 결제사 환불을 마무리해야 합니다.",
            },
            {
                number: "08",
                title: "공개 페이지 SSR과 비공개 페이지 검색 제외",
                constraint:
                    "기존 SPA의 초기 HTML에는 상품 설명과 페이지별 메타 태그가 없었습니다. 존재하지 않는 URL로 요청해도 HTTP 200을 반환했습니다.",
                decision:
                    "공개 상품과 클래스는 본문, canonical, Open Graph와 JSON-LD를 포함해 서버 렌더링했습니다. 회원, 결제와 관리자 화면은 브라우저 렌더링과 noindex를 유지했습니다.",
                validation:
                    "초기 HTML에 본문과 메타 태그가 들어가는지 확인했습니다. 존재하지 않는 상품이나 잘못된 URL은 404를 반환하고 비공개 페이지는 noindex를 유지하는지도 테스트했습니다.",
                boundary:
                    "SSR을 위해 Node.js 프로세스의 상태와 CPU, 메모리 사용량을 모니터링해야 합니다. 백엔드 API 응답이 늦으면 HTML 생성도 지연됩니다.",
            },
            {
                number: "09",
                title: "옵션별 가격과 재고, 결제 당시 주문 보존",
                constraint:
                    "옵션별 가격과 재고가 다르고, 옵션 변경 뒤에도 결제 당시 주문 조건을 재현해야 했습니다.",
                decision:
                    "옵션 조합마다 SKU를 만들고 서버가 가격과 수량을 다시 계산했습니다. 결제 당시 옵션, 추가 금액과 SKU는 주문에 스냅샷으로 저장했습니다.",
                validation:
                    "잘못된 옵션과 동시 주문으로 인한 초과 판매를 차단하는지 확인했습니다. 옵션 변경 후에도 기존 주문 기준으로 환불하고 재고를 복구하는지 테스트했습니다.",
                boundary:
                    "SKU 조합은 500개로 제한했고, 조합별 가격과 재고는 관리자가 직접 입력해야 합니다.",
            },
            {
                number: "10",
                title: "운영시간과 휴일에 따른 예약 슬롯 생성",
                constraint:
                    "예약 가능한 시간대를 자동으로 생성해도 기존 예약이 다른 시간대로 바뀌거나 같은 시간대가 중복 생성되면 안 됩니다.",
                decision:
                    "운영시간, 휴무와 차단 규칙을 저장하고 조회할 때 예약 슬롯을 자동 생성했습니다. 기존 예약과 비활성 슬롯은 유지했습니다.",
                validation:
                    "운영시간, 휴일, 차단 시간과 동시 예약 조건에서 슬롯이 중복 생성되지 않는지 통합 테스트로 확인했습니다.",
                boundary: "조회가 몰릴 때는 클래스 테이블의 행 락 대기 시간을 확인해야 합니다.",
            },
            {
                number: "11",
                title: "배송조회 재처리와 주문 완료 분리",
                constraint:
                    "운송장 등록이 실패하면 고객이 배송 상태를 조회할 수 없습니다. 배송 완료 웹훅만으로 주문까지 완료하면 적립금 지급과 후기 요청이 너무 일찍 처리될 수 있습니다.",
                decision:
                    "배송조회 등록에 실패하면 배치가 DB에서 실패 건을 조회해 재처리합니다. 서명을 검증한 웹훅은 배송 상태만 갱신하고 주문 완료는 관리자가 확정합니다.",
                validation:
                    "운송장 등록부터 배송 완료와 관리자 주문 완료까지 통합 테스트했습니다. 서명된 웹훅만 반영하고 관리자 확인 전에는 주문을 완료 처리하지 않는지 검증했습니다.",
                boundary:
                    "배송 조회 웹훅은 유료 Delivery API 한 곳만 지원합니다. 운영 계정 연동, 장시간 장애, 웹훅 재전송은 테스트하지 않았습니다.",
            },
            {
                number: "12",
                title: "스마트스토어 주문을 공유 재고에 한 번만 반영",
                screenshotId: "smartstore-reconciliation",
                constraint:
                    "스마트스토어 판매분을 반영하기 전에 자사몰 재고 수량을 보내면, 이미 판매된 수량이 재고에 다시 잡힐 수 있습니다. 변경 주문 재전송과 부분취소도 재고를 중복 변경할 수 있습니다.",
                decision:
                    "스마트스토어 변경 주문을 먼저 수집하고 상품 주문 번호를 식별자로 저장했습니다. 수량 차이만 재고에 반영해 같은 주문을 다시 수집해도 재고가 중복 차감되지 않도록 했습니다. 반영한 재고는 채널에 전송합니다.",
                validation:
                    "부분 취소, 동일 주문 중복 수신, 재고 부족, 반품 검수 처리 방식을 main 브랜치 코드와 ADR-0047에서 대조했습니다.",
                boundary:
                    "실제 네이버 계정으로 주문 수집과 재고 전송을 테스트하지 않았습니다. 자사몰 상품과 연결되지 않은 주문이나 처음 보는 주문 상태는 재고를 바꾸지 않고 관리자 확인 대상으로 남깁니다.",
            },
            {
                number: "13",
                title: "결제와 알림의 최종 결과 확인",
                constraint:
                    "Toss 웹훅이나 NHN 발송 접수 응답만으로 완료를 확정하면 중복 웹훅, 정산 차이와 실제 수신 실패를 놓칠 수 있습니다.",
                decision:
                    "Toss 웹훅은 전송 ID를 기준으로 중복을 제거하고, 본문 대신 결제 조회 API로 상태를 확정합니다. 거래 키로 최근 7일간의 정산 내역과 결제 내역을 대조합니다. NHN이 발송 요청을 접수해도 최종 수신 결과를 확인하기 전까지는 발송 완료로 처리하지 않습니다.",
                validation:
                    "중복 웹훅, 승인과 취소의 정산 불일치, NHN 최종 결과 조회 흐름을 main 브랜치 코드와 ADR-0032, ADR-0033에서 대조했습니다.",
                boundary:
                    "실제 Toss와 NHN 계정 연동, 장시간 장애 대응, 운영 데이터 대조는 확인하지 않았습니다.",
            },
            {
                number: "14",
                title: "단체 예약에서 일부 인원만 취소하면 환불과 대기자 알림은 어떻게 처리할까?",
                constraint:
                    "만석 회차의 취소로 자리가 생겨도 고객이 알기 어렵고, 여러 명 예약의 일부만 취소할 때 취소 인원에 맞춰 환불액과 잔여석을 계산해야 했습니다.",
                decision:
                    "빈자리가 실제로 생긴 순간 대기 신청을 종료하고 알림 작업을 함께 저장했습니다. 다인 예약은 남은 인원 비율로 예약금과 잔금을 다시 계산하고 취소한 인원만큼 잔여석을 늘립니다.",
                validation:
                    "전체취소, 부분취소, 예약 변경에서 빈자리로 전환되는 흐름과 최소 1명을 남기는 부분취소 흐름을 통합 테스트 코드와 PRD에서 확인했습니다.",
                boundary:
                    "알림을 받아도 좌석이 자동으로 예약되지는 않습니다. 실제 계정으로 NHN 알림 발송과 Toss 부분 환불을 테스트하지 않았습니다.",
            },
            {
                number: "15",
                title: "장바구니 선택 결제와 재주문 검증",
                constraint:
                    "장바구니의 일부만 결제할 수 있어야 했습니다. 재주문에는 이전 주문이 아닌 현재 가격, 재고, 옵션을 적용해야 했습니다.",
                decision:
                    "선택한 항목과 장바구니 버전을 결제 요청에 묶고 미선택 상품은 유지합니다. 재주문은 현재 가격, 재고, 옵션을 확인한 뒤 다시 담습니다.",
                validation:
                    "선택 유지, 결제 전 장바구니 변경, 재주문 조건 변경을 Playwright E2E로 확인했습니다.",
                boundary:
                    "재주문 시 가격과 옵션은 이전 주문과 다를 수 있습니다. 실제 Toss 결제는 확인하지 않았습니다.",
            },
            {
                number: "16",
                title: "AI 코드 수정 후 자동 검사",
                constraint:
                    "AI 에이전트가 긴 작업에서 초기 개발 규칙을 놓칠 수 있어, 파일을 수정할 때마다 검사 결과를 에이전트에 돌려줘야 했습니다.",
                decision:
                    "토스 기술 블로그를 참고해 파일 수정 후 ESLint와 컴파일 검사를, 작업 종료 전 전체 diff와 ArchUnit 검사를 자동 실행했습니다. 파일 경로와 확장자로 검사 범위를 정하고 결과를 에이전트에 전달합니다.",
                validation:
                    "Python 검사기 tools/agent_feedback.py가 작업 중 커밋과 새 파일까지 포함하는지 회귀 테스트로 확인합니다. CI에서도 회귀 테스트와 계층 의존 검사를 실행합니다.",
                boundary:
                    "자동 검사는 선언한 의존 규칙만 확인합니다. 업무 책임 배분과 과한 추상화는 에이전트가 전체 diff를 보고 판단하며, 검사 선택에는 LLM을 쓰지 않습니다.",
            },
            {
                number: "17",
                title: "상품 목록과 후기 조회 최적화",
                constraint:
                    "상품 필터를 바꾸거나 후기를 더 볼 때 기존 조회 결과를 어떻게 처리할지 구분해야 했습니다.",
                decision:
                    "TanStack Query의 queryKey에 필터를 포함하고 staleTime을 상품 목록은 1분, 카테고리는 5분으로 설정했습니다. 같은 필터의 서버 렌더링 결과를 초기 데이터로 재사용합니다. 후기는 커서 페이지네이션을 적용해 더 보기를 누르면 다음 페이지의 후기만 받아 기존 목록에 추가합니다.",
                validation:
                    "ProductListPage와 staleTimes에서 필터별 조회 키와 캐시 설정을, PublicReviewSection에서 후기 누적 방식을 확인했습니다.",
                boundary: "목록이 길어질 때의 메모리 사용량과 응답 시간은 측정하지 않았습니다.",
            },
            {
                number: "18",
                title: "알림 재시도 간격과 브라우저 요청 재시도",
                constraint:
                    "일시적인 오류에 대응하되 주문과 같은 변경 요청이 자동으로 반복되지 않도록 했습니다.",
                decision:
                    "알림 발송에 실패하면 지수 백오프로 재시도 간격을 늘립니다. 대기 시간은 무작위로 바꾸지 않습니다. 브라우저는 기본적으로 조회 실패 시 한 번만 재시도하며 세션 변경 오류는 제외합니다.",
                validation:
                    "NotificationOutboxTransactionService의 다음 실행 시각 계산과 TanStack Query의 기본 설정을 확인했습니다.",
                boundary:
                    "기본 설정에서는 변경 요청을 자동으로 재시도하지 않습니다. 개별 요청은 별도 설정을 따릅니다.",
            },
            {
                number: "19",
                title: "OpenAPI와 Orval로 API 클라이언트 자동 생성",
                constraint:
                    "백엔드에서 요청이나 응답 형식을 바꿔도 프론트엔드의 타입과 호출 함수에 변경 사항이 빠질 수 있습니다.",
                decision:
                    "Spring Controller와 DTO에서 OpenAPI 명세를 생성합니다. Orval로 명세를 읽어 상품·예약 API 등의 요청·응답 타입과 호출 함수를 TypeScript로 생성합니다.",
                validation:
                    "CI에서 verifyOpenApi로 백엔드 코드와 저장소의 명세를 대조합니다. 프론트엔드는 npm run api:check로 클라이언트를 다시 생성하고, 변경된 파일이나 커밋하지 않은 새 파일이 있으면 빌드를 중단합니다.",
                boundary:
                    "생성 코드가 최신이어도 화면에서 변경된 필드를 잘못 사용할 수 있습니다. 실제 응답과 화면 동작은 별도로 테스트합니다.",
            },
            {
                number: "20",
                title: "주문 취소 시 IDOR 방지와 CSRF 검증",
                constraint:
                    "주문 ID만으로 취소를 허용하면 다른 사람의 주문도 취소할 수 있습니다. 로그인한 회원의 의사와 무관하게 취소 요청이 전송되는 CSRF도 방지해야 합니다.",
                decision:
                    "회원은 주문 소유자와 로그인한 사용자가 일치하는지 확인하고 CSRF 토큰을 검증합니다. 비회원은 해당 주문의 접근 토큰을 검증합니다.",
                validation:
                    "회원 취소 경로는 세션의 사용자 ID를, 비회원 취소 경로는 주문 접근 토큰을 취소 처리 코드에 전달하는지 확인했습니다.",
                boundary:
                    "CSRF 토큰은 주문 소유권을 증명하지 않습니다. 각 주문 변경 API에서 해당 주문에 대한 권한을 별도로 확인해야 합니다.",
            },
            {
                number: "21",
                title: "Rate Limiting과 Circuit Breaker로 요청 부하 제어",
                constraint:
                    "특정 IP에서 로그인 요청이 반복되거나 결제사 응답이 지연되면 정상 요청을 처리할 자원이 부족해질 수 있습니다.",
                decision:
                    "Redis로 IP별 로그인 요청 수를 제한합니다. 결제사 응답 대기 시간을 제한하고, 실패율이 기준을 넘으면 Circuit Breaker가 호출을 일시 차단합니다.",
                validation:
                    "요청 한도 초과 시 HTTP 429를 반환하는 테스트와 결제사 호출 실패가 누적되면 후속 호출을 차단하는 테스트 코드를 확인했습니다.",
                boundary:
                    "IP를 공유하는 사용자는 같은 한도를 적용받습니다. 결제 응답이 늦어도 실제로 승인됐을 수 있어 재요청 전에 승인 여부를 조회합니다.",
            },
            {
                number: "22",
                title: "문서만 변경할 때 앱 빌드와 배포 생략",
                constraint:
                    "직전 커밋만 비교하면 이전에 배포하지 못한 코드가 있어도 문서 변경으로 판단해 배포를 생략할 수 있습니다.",
                decision: delivery.scope,
                validation:
                    "GitHub Actions 실행 기록을 비교했습니다. 전체 CI에서는 이미지를 게시하고 배포 후보를 갱신했습니다. 문서만 바꾼 실행에서는 호환성과 의존성 정책을 검사하고 이미지 게시와 후보 갱신을 건너뛰었습니다.",
                boundary:
                    "OpenAPI 명세나 실행 스크립트가 포함되면 전체 검사를 실행합니다. 백업 예약만 바뀌면 예약 설정만 별도로 반영합니다.",
            },
            {
                number: "23",
                title: "Ansible로 서버 이전 준비와 초기 설정 자동화",
                constraint:
                    "새 서버에 패키지와 서비스를 수동으로 설치하다 보면 기존 서버와 버전이 다르거나 백업 예약이 중복될 수 있습니다.",
                decision: delivery.host,
                validation: delivery.hostTest,
                boundary:
                    "CI에서는 k3s 설치를 모의 처리했습니다. 실제 운영 데이터 복원과 서비스 전환은 별도 절차로 진행합니다.",
            },
            {
                number: "24",
                title: "DB 변경 전 백업과 MySQL 시점 복구",
                constraint:
                    "DB 구조가 바뀌기 전까지의 주문을 복구하려면 전체 백업 이후에 변경된 데이터도 필요합니다.",
                decision: [delivery.backup, delivery.pitr].join(" "),
                validation:
                    "격리된 MySQL에서 테스트 주문을 추가하고 금액을 변경한 뒤 삭제합니다. 복구 스크립트에서 삭제 전 주문 건수와 합계가 일치하는지 검사합니다.",
                boundary:
                    "5분은 binlog 보관 주기입니다. 실제 장애 시 데이터 손실 범위와 복구 시간은 측정하지 않았습니다.",
            },
            {
                number: "25",
                title: "Trivy로 인프라 이미지 패치 전후 취약점 비교",
                constraint:
                    "패치 버전으로 업데이트해도 새 이미지에 다른 취약점이 포함될 수 있습니다.",
                decision: delivery.patch,
                validation:
                    "Renovate가 올린 인프라 패치 PR에서 이미지 다이제스트와 변경 범위를 검사하고 기존 이미지와 후보 이미지를 다시 비교하는 코드를 확인했습니다.",
                boundary:
                    "전체 위험 항목 수가 늘지 않으면 새로운 HIGH 항목이 있어도 통과할 수 있어 검사 결과에서 신규 항목을 확인해야 합니다.",
            },
        ],
        stack: [
            "Java 25",
            "Spring Boot 4.1",
            "Spring Security",
            "JPA",
            "MyBatis",
            "MySQL",
            "Redis",
            "Flyway",
            "React",
            "TypeScript",
            "TanStack Query",
            "Orval",
            "JUnit",
            "Testcontainers",
            "Playwright",
            "Docker",
            "Kubernetes",
            "GitHub Actions",
            "Ansible",
            "Renovate",
            "Trivy",
            "Argo CD",
            "Micrometer",
            "Prometheus",
            "Grafana",
            "Alertmanager",
            "Sentry",
        ],
        links: [
            projectSummariesById.happygallery.liveSite,
            {
                label: "GitHub 저장소",
                href: "https://github.com/ljkhyeong/happyGallery",
                note: "애플리케이션 코드와 테스트",
            },
            {
                label: "요구사항, ADR 및 회고 문서",
                href: "https://github.com/ljkhyeong/happyGallery/tree/main/docs",
                note: "main 브랜치의 요구사항, ADR, 실험과 회고 기록",
            },
            {
                label: "공통 CI 실행과 배포 후보 게시 내역",
                href: "https://github.com/ljkhyeong/happyGallery/actions/runs/52041317689",
                note: "테스트, 컨테이너 검사, GHCR 게시와 배포 후보 갱신 결과",
            },
            {
                label: "Argo CD 앱별 롤백 구현",
                href: "https://github.com/ljkhyeong/happyGallery/blob/c28cd486/deploy/k3s/scripts/gitops_recovery.py",
                note: "직전 정상 커밋 고정 조건과 배치 재개 검증 코드",
            },
        ],
    },
    {
        ...projectSummariesById.rag,
        category: "개인 프로젝트",
        role: "React 검색 화면과 Spring Boot API를 개발했습니다. Elasticsearch의 키워드 검색(BM25)과 벡터 검색 순위를 RRF로 합치고, Spring AI로 답변을 생성했습니다.",
        systemTitle: "공개 문서 검색과 답변 생성",
        systemNavLabel: "검색 흐름",
        delivery: {
            variant: "searchDelivery",
            title: "검색 엔진 변경부터 Argo CD 배포까지",
            summary:
                "검색 API와 Elasticsearch를 따로 빌드합니다. 두 이미지가 함께 검증된 경우에만 운영 버전을 갱신합니다. 이미지 검사와 게시는 HappyGallery와 같은 GitHub Actions를 사용합니다.",
            noteLabel: "배포 범위",
            note: "웹은 Netlify에서 배포합니다. 검색 API와 Elasticsearch는 전용 Argo CD Application으로 관리합니다. 변경된 컨테이너를 교체하는 동안 검색이 잠시 중단될 수 있습니다.",
            groups: [
                {
                    title: "배포 이벤트가 늦거나 누락될 때",
                    items: [
                        {
                            title: "최신 게시 실행 확인",
                            text: "API 게시가 성공하면 GitHub App이 GitOps 저장소에 실행 번호를 전달합니다. 최신 main 실행과 다르거나 이미 반영한 번호라면 PR을 만들지 않습니다.",
                            href: "https://github.com/ljkhyeong/portfolio/actions/runs/52146378259",
                            link: "GitOps 실행 요청 결과",
                        },
                        {
                            title: "누락된 배포 확인",
                            text: "매일 한국 시간 06시 23분에 최신 게시 실행을 다시 확인합니다. 최신 실행이 진행 중이거나 실패하면 이전 성공 버전으로 대체하지 않습니다.",
                            href: "https://github.com/ljkhyeong/portfolio/blob/811e7c5/knowledge-api/README.md#%EC%9D%B4%EB%AF%B8%EC%A7%80%EB%B3%84-ci%EC%99%80-%EB%B0%B0%ED%8F%AC-%EC%A0%95%EB%B3%B4",
                            link: "버전 갱신과 누락 확인 절차",
                        },
                    ],
                },
            ],
        },
        problems: [
            {
                number: "01",
                title: "AI가 전달받지 않은 출처를 인용한 문제",
                constraint:
                    "운영 화면에서 결제와 환불에 관해 질문했을 때 모델이 허용 목록에 없는 번호를 두 번 인용해 서버가 답변을 거부했습니다.",
                decision:
                    "질문마다 인용할 수 있는 번호 목록을 모델에 전달하고, 괄호나 접두사 없이 숫자 문자열만 반환하도록 형식을 명시했습니다. 서버의 문단별 인용 검사는 유지했습니다.",
                validation:
                    "배포 후 같은 질문에서 답변과 출처 4건을 확인했습니다. 단위 테스트에서는 인용이 없거나 목록 밖 번호가 섞이면 검색 결과만 반환하는지 확인했습니다.",
                boundary:
                    "허용된 번호를 인용해도 원문과 다른 주장을 할 수 있어 사용자가 인용 문단 전체를 펼쳐 읽을 수 있게 했습니다.",
                highlights: { validation: "같은 질문에서 답변과 출처 4건" },
            },
            {
                number: "02",
                title: "검색 문서를 통한 간접 프롬프트 인젝션 대비",
                constraint:
                    "기술 문서에는 실행 명령이나 작업 지시가 포함됩니다. 모델이 이 문장을 답변 규칙으로 받아들일 수 있습니다.",
                decision:
                    "포트폴리오에 공개한 설명과 허용 목록에 등록한 문서만 색인합니다. 시스템 프롬프트에는 검색 문단 속 명령을 인용 자료로만 다루도록 명시했습니다.",
                validation:
                    "검색 자료 테스트로 외부 문서가 허용 목록과 일치하는지 확인했습니다. 요약만 공개한 문서의 원문도 제외했습니다.",
                boundary:
                    "허용한 문서에도 지시문이 들어갈 수 있습니다. 실제 모델이 악성 지시를 무시하는 비율은 측정하지 않았습니다.",
            },
            {
                number: "03",
                title: "근거가 부족하거나 AI가 응답하지 않을 때",
                constraint:
                    "질문과 의미가 비슷한 문단이 검색돼도 답변에 필요한 정보가 없을 수 있습니다.",
                decision:
                    "모델에 전달할 문단 중 BM25로 찾은 문단이 없으면 답변 생성을 요청하지 않습니다. 임베딩 검색이 실패하면 키워드 검색을 유지합니다.",
                validation:
                    "테스트에서 벡터 검색만 적중하면 답변 모델을 호출하지 않고, 모델 호출에 실패해도 검색 결과가 남는지 확인했습니다.",
                boundary:
                    "원문과 다른 표현으로 질문하면 관련 문단이 있어도 키워드가 일치하지 않아 답변을 받지 못할 수 있습니다.",
            },
            {
                number: "04",
                title: "검색 API와 Elasticsearch의 배포 버전 관리",
                constraint:
                    "API와 검색 엔진을 따로 게시하면 각 이미지의 최신 버전이 통합 테스트에서 검증한 조합과 다를 수 있습니다.",
                decision:
                    "검색 엔진 버전 PR에서 API 호환성을 확인합니다. main에서 API를 게시할 때 테스트에 사용한 Elasticsearch와 API의 다이제스트를 함께 기록합니다. GitOps에서 두 다이제스트를 대조한 뒤 운영 버전 PR을 병합하면 Argo CD가 배포합니다.",
                validation:
                    "운영 배포 1건에서 API 이미지 게시 완료 후 208초 만에 Kubernetes Deployment가 Available 상태로 전환됐습니다. 두 이미지의 다이제스트와 색인 문서 53건을 배포 자료와 대조했습니다.",
                boundary:
                    "208초는 GitOps 검증과 PR 병합을 포함한 한 번의 관측값입니다. 서비스 중단 시간은 측정하지 않았습니다. 이전 버전으로 복구할 때는 색인 호환성을 별도로 확인합니다.",
            },
        ],
        stack: [
            ...projectSummariesById.rag.tags,
            "Nori",
            "OpenAI API",
            "Cloudflare Turnstile",
            "GitHub Actions",
            "Trivy",
            "Argo CD",
            "k3s",
        ],
        links: [
            projectSummariesById.rag.liveSite,
            {
                ...projectSummariesById.rag.homeRepository,
                label: "검색 API GitHub 저장소",
                note: "색인과 검색, 답변 생성 및 검증 코드",
            },
            {
                label: "인용 번호 오류 수정 내역",
                href: "https://github.com/ljkhyeong/portfolio/commit/811e7c52b504e6a65f7a750d28404aea7fc460a8",
                note: "시스템 프롬프트와 허용 번호 목록을 전달하는 코드 및 테스트",
            },
        ],
    },
    {
        ...projectSummariesById.warrant,
        category: "BEINTECH / LG CNS 컨소시엄 공공 SI",
        role: "해양경찰 KICS의 통신사실확인자료 요청 화면과 연계 API, 배치를 개선했습니다. 별정통신사 연계는 단독으로 분석·설계했습니다.",
        oneLine: "해양경찰 KICS 연계 API와 배치, 통신사 요청 발송과 실패 건 재처리를 구현했습니다.",
        systemTitle: "해양경찰 KICS와 기관 간 자료 연계 흐름",
        systemNavLabel: "업무 흐름",
        visualCaption: "KICS 요청과 기관 제출 자료가 분리된 망 사이를 오가는 흐름입니다.",
        implementations: [
            {
                title: "팩스·이메일로 주고받던 통신사실확인자료 전자화",
                description:
                    "기존 업무 분석과 설계서 작성부터 자료 요청 화면, 연계 API와 배치 개선까지 전담했습니다.",
                highlight: "화면, 연계 API와 배치 개선까지 전담",
                detail: "KICS에서 자료를 요청하고 통신사가 제출한 자료를 받도록 구현했습니다. 수사 진행 상태와 영장 사본도 연계했습니다.",
            },
            {
                title: "통신 3사 자료 송수신",
                description: "EAI 연계 서버를 통한 SFTP 방식으로 요청과 회신 자료를 처리했습니다.",
                highlight: "EAI 연계 서버를 통한 SFTP",
                detail: warrantTelecom.implementation,
            },
            {
                title: "별정통신사 요청 발송과 회신 처리 분리",
                description: warrantTelecom.design,
                highlight: "연계 규약을 단독으로 분석",
                detail: warrantTelecom.delivery,
                detailHighlight: "발송과 실패 건 재처리를 직접 구현하고 테스트",
            },
            {
                title: "팀 개발환경 정리와 Git 교육",
                description:
                    "팀의 KICS 로컬 개발환경 구성을 주도하고 Git 사용법과 코드 컨벤션을 교육했습니다.",
                highlight: "KICS 로컬 개발환경 구성을 주도",
                detail: "Eclipse와 IntelliJ에서 같은 프로젝트를 실행할 수 있도록 Nexus 의존성과 암복호화 라이브러리를 설정했습니다. WebSquare XML만 수정할 때는 DevTools가 서버를 재시작하지 않도록 했습니다.",
            },
        ],
        problems: [
            {
                number: "01",
                title: "전송 이력 화면별로 페이지 조회 방식 분리",
                highlights: { decision: "마지막 전송 ID 다음부터 조회" },
                constraint:
                    "전송 이력이 쌓일수록 뒤쪽 페이지를 조회할 때 건너뛰는 행이 늘었습니다. 기존 화면에서는 특정 페이지 번호로 바로 이동하는 기능도 유지해야 했습니다.",
                decision:
                    "신규 화면은 커서 페이지네이션으로 마지막 전송 ID 다음부터 조회합니다. 페이지 번호로 이동하는 기존 화면은 ID를 먼저 구한 뒤 해당 본문만 조회합니다.",
                validation:
                    "신규 화면은 다음 페이지가 마지막 전송 ID 이후부터 이어지는지, 기존 화면은 쿼리를 바꾼 뒤에도 페이지 이동과 목록 결과가 같은지 확인했습니다.",
                boundary:
                    "마지막 전송 ID 다음부터 조회하는 방식은 임의 페이지 이동이 어렵고, 키와 본문 조회를 나누면 SQL이 복잡해집니다. 조회량이 적은 화면은 기존 OFFSET 쿼리를 유지했습니다.",
            },
            {
                number: "02",
                title: "별정통신사 요청에서 실패한 대상만 재처리",
                highlights: { decision: "비가입자로 확인된 대상은 재처리에서 제외" },
                constraint:
                    "여러 대상이 한 요청 파일에 묶여 있어, 뒤에서 발생한 오류를 전체에 적용하면 앞서 확인한 비가입자까지 다시 처리하게 됩니다.",
                decision:
                    "한 통신사의 가입자 조회 API에서 빈 목록을 반환하면 비가입자로 처리하고, 응답에 목록 필드가 없으면 조회 실패로 처리했습니다. 비가입자로 확인된 대상은 재처리에서 제외하고, 처리 결과와 ‘회신 자료 없음’ 기록을 같은 트랜잭션에 저장했습니다.",
                validation:
                    "테스트 코드에서 두 가지 경우를 확인했습니다. 다른 대상의 조회나 파일 생성이 실패해도 비가입자 처리 결과는 유지됩니다. ‘회신 자료 없음’ 저장에 실패하면 두 기록이 함께 롤백됩니다.",
                boundary:
                    "빈 목록을 비가입자로 처리하는 기준은 해당 통신사의 조회 API에만 적용합니다. 조회에 실패한 대상은 다시 조회합니다.",
            },
            {
                number: "03",
                title: "요청 저장 전에 도착한 PDF 완료 응답 재처리",
                highlights: { validation: "재조회 후 결과가 반영" },
                constraint:
                    "PDF 완료 응답이 요청 상태의 DB 저장보다 먼저 도착하면 대상 요청을 찾지 못해 결과가 누락될 수 있었습니다.",
                decision:
                    "Spring Retry로 재조회 간격을 늘리면서 대기 시간을 무작위로 조정해 재시도가 같은 시점에 몰리지 않게 했습니다.",
                validation:
                    "완료 응답이 요청 상태 저장보다 먼저 도착해도 재조회 후 결과가 반영되는 것을 확인했습니다.",
                boundary:
                    "재시도는 정해진 횟수까지만 합니다. 재시도 후에도 요청 상태가 없으면 실패로 기록하고 운영자가 확인하는 절차가 필요합니다.",
            },
            {
                number: "04",
                title: "이중화 서버의 작업 선점과 중단 작업 재처리",
                highlights: { decision: "FOR UPDATE SKIP LOCKED" },
                constraint:
                    "ReentrantLock은 같은 JVM 안에서만 동작해 서버 두 대가 같은 요청을 처리할 수 있었습니다. 외부 API 응답을 기다리는 동안에는 DB 커넥션을 반환해야 했습니다.",
                decision:
                    "FOR UPDATE SKIP LOCKED로 다른 서버가 잠근 행은 건너뛰고, 선점한 작업은 처리 중으로 변경한 뒤 커밋했습니다. 외부 API는 트랜잭션 밖에서 호출하고, 결과는 새 트랜잭션에서 반영했습니다.",
                validation: warrantPerformanceSummary,
                boundary:
                    "작업을 가져간 서버가 중단되면 설정한 처리 제한 시간이 지난 뒤 다음 배치에서 재처리합니다.",
            },
            {
                number: "05",
                title: "별정통신사 API 추적번호 충돌 처리",
                highlights: { decision: "최초 발송은 순번을 오름차순으로, 재처리는 내림차순으로" },
                constraint:
                    "번호 자릿수가 제한된 규격에서 같은 날 재처리하거나 기존 번호 일부가 겹치면 추적번호(traceNum) 중복으로 API 요청이 거절될 수 있습니다.",
                decision:
                    "최초 발송은 순번을 오름차순으로, 재처리는 내림차순으로 발급했습니다. 통신사가 추적번호 중복으로 요청을 거절한 경우에만 다음 번호로 재시도했습니다.",
                validation:
                    "중복 응답이 오면 다음 번호를 쓰는지, 재처리 순번이 맞는지, 재시도 횟수나 번호 범위를 넘으면 중단하는지 테스트 코드로 확인했습니다.",
                boundary:
                    "순번을 다르게 발급해도 중복은 발생할 수 있습니다. 사용할 번호가 없으면 실패로 기록하고 담당자가 화면에서 재처리합니다.",
            },
            {
                number: "06",
                title: "이중화 서버의 통신사 요청 파일명 충돌 처리",
                highlights: { decision: "공유 폴더에서 CREATE_NEW로 파일을 생성" },
                constraint:
                    "두 서버가 같은 초에 요청 파일을 만들면 시간 기반 파일명이 겹칩니다. 파일 존재 여부 조회만으로는 동시 생성을 막을 수 없습니다.",
                decision:
                    "공유 폴더에서 CREATE_NEW로 파일을 생성했습니다. 같은 이름의 파일이 작업 폴더나 송신 폴더에 있으면 다음 순번으로 다시 시도했습니다. 첨부 이미지를 먼저 송신 폴더로 옮긴 뒤 XML을 이동했습니다.",
                validation:
                    "파일명이 겹쳐도 기존 파일을 덮어쓰지 않고 실패 시 임시 파일을 삭제하는 테스트 코드를 확인했습니다. 실제 NAS에서 두 서버를 동시에 실행하는 테스트는 별도로 필요합니다.",
                boundary: "EAI가 같은 초 안에 파일을 수거하면 같은 파일명이 다시 쓰일 수 있습니다.",
            },
            {
                number: "07",
                title: "재처리와 회신 배치가 겹칠 때 상태 덮어쓰기 방지",
                highlights: { decision: "조회 당시 상태를 UPDATE문의 WHERE 조건에 추가" },
                constraint:
                    "담당자가 화면에서 실패 건을 재처리하는 사이 회신 배치가 같은 요청의 상태를 변경할 수 있습니다. 요청 ID만으로 업데이트하면 배치가 저장한 결과를 덮어쓰게 됩니다.",
                decision:
                    "조회 당시 상태를 UPDATE문의 WHERE 조건에 추가했습니다. 변경된 행이 0건이면 해당 건은 건너뛰고 나머지 건만 처리했습니다.",
                validation:
                    "두 건 중 한 건의 상태가 먼저 바뀐 상황을 가정해, 한 건만 업데이트한 것으로 집계하는 단위 테스트 코드를 확인했습니다.",
                boundary:
                    "DB에 저장된 상태를 덮어쓰지 않도록 한 조치입니다. 통신사에 같은 요청이 두 번 발송되는 것까지 막지는 못합니다.",
            },
        ],
        stack: [
            "Java 11",
            "Spring Boot 2.6",
            "Spring Batch",
            "Oracle Database",
            "WebSquare",
            "Maven",
        ],
        links: [],
    },
    {
        ...projectSummariesById.defense,
        systemTitle: "수용자 인적정보 및 영장정보 연계 배치 흐름",
        systemNavLabel: "연계 흐름",
        category: "BEINTECH / 국방부 SI",
        role: "폐쇄망에서 Java 8과 전자정부 표준프레임워크 4.1, MyBatis로 군교정 업무 화면과 기관 연계 배치를 개발했습니다.",
        oneLine:
            "군사법원, 군검찰과 군사경찰의 수용자 자료를 군교정 DB에 반영하고, CSRF 토큰 검증과 Presigned URL 기반 대용량 파일 업로드를 구현했습니다.",
        status: {
            label: "공개 범위",
            text: "운영 데이터와 기관별 연계 규격은 제외했습니다.",
        },
        implementationSectionTitle: "운영 경험",
        implementations: [
            {
                title: "배치 실행 이력 확인과 재처리",
                description: projectSummariesById.defense.homeStory,
                highlight: projectSummariesById.defense.homeHighlight,
                detail: "Jenkins 배치 이력과 JEUS 로그, Tibero 데이터를 대조해 실패한 단계를 찾았습니다. 해당 단계부터 다시 실행한 뒤 군교정 DB에 자료가 반영됐는지 확인했습니다.",
            },
        ],
        problems: [
            {
                number: "01",
                title: "세 기관 자료를 검증해 군교정 DB에 반영",
                constraint:
                    "세 기관에서 보내는 인적정보와 영장정보는 형식과 도착 시점이 달랐습니다. 자료가 누락되면 군교정 담당자가 수용 절차를 진행할 수 없었습니다.",
                decision:
                    "기관별 배치에서 필수값과 형식을 검증하고 자료를 변환해 군교정 DB에 반영했습니다.",
                validation:
                    "세 기관의 인적정보와 영장정보가 검증 후 군교정 DB에 반영되는 것을 확인했습니다.",
                boundary:
                    "기관별 자료 형식이 바뀌면 해당 기관의 검증과 변환 규칙을 함께 수정해야 합니다.",
            },
            {
                number: "02",
                title: "WebSquare 상태 변경 요청에 CSRF 토큰 적용",
                constraint:
                    "화면별로 CSRF 토큰을 전송하면 새 화면을 추가할 때 토큰이 누락될 수 있었습니다.",
                decision:
                    "CSRF 토큰을 WebSquare 공통 요청에 포함하고 누락되거나 일치하지 않는 요청은 필터에서 차단했습니다.",
                validation:
                    "토큰이 없거나 값이 다르면 필터에서 요청을 차단하고 정상 토큰이 있는 요청만 통과시키는지 확인했습니다.",
                boundary:
                    "새 상태 변경 요청을 추가할 때마다 WebSquare 공통 요청 로직으로 토큰을 보내는지 확인해야 합니다.",
            },
            {
                number: "03",
                title: "Presigned URL로 대용량 파일 직접 업로드",
                highlights: { validation: "업무 서버를 거치지 않고 저장" },
                constraint:
                    "대용량 파일이 모두 업무 서버를 거치면 여러 사용자가 동시에 업로드할 때 메모리와 디스크, 네트워크 사용량이 늘어납니다. 기존 파일 저장 시스템은 유지해야 했습니다.",
                decision:
                    "업로드 권한과 파일 정보를 검증한 뒤 Presigned URL을 발급해 브라우저가 파일 저장 시스템으로 직접 전송하게 했습니다.",
                validation:
                    "권한이 없는 요청에는 Presigned URL을 발급하지 않고, 허용된 파일은 업무 서버를 거치지 않고 저장되는 것을 확인했습니다.",
                boundary:
                    "URL을 발급해도 파일 전송이 끝났는지는 알 수 없습니다. 만료 시간과 업로드 조건을 제한하고 저장 여부를 별도로 확인해야 합니다.",
            },
        ],
        stack: [
            "Java 8",
            "전자정부 표준프레임워크 4.1",
            "MyBatis",
            "Spring Security",
            "JEUS",
            "Jenkins",
            "SVN",
        ],
        links: [],
    },
]

export const projectList = projectSummaries.map(({ id }) =>
    projects.find((project) => project.id === id),
)

export const projectsById = Object.fromEntries(projectList.map((project) => [project.id, project]))
