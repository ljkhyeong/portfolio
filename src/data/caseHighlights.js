import { warrantOperationSummary, warrantPerformanceSummary } from "./warrantEvidence"

// 상세 첫 화면의 한 줄 소개
export const caseIntroductions = {
    happygallery:
        "공방의 상품 주문과 클래스 예약을 받고, 스마트스토어 주문과 재고를 동기화하는 서비스입니다.",
    warrant: "법무부, 공수처, 검찰, 경찰, 해양경찰의 전자영장 업무를 연계하는 시스템입니다.",
    defense: "군사법원, 군검찰, 군사경찰, 군교정의 업무를 연계하는 시스템입니다.",
}

// 상세 첫 화면의 확인한 범위. 어디까지 확인했는지와 확인하지 않은 범위를 문장으로 쓴다.
export const caseResults = {
    happygallery:
        "동시 주문과 예약을 통합 테스트로 검증했습니다. 결제와 환불은 모의 결제사로 확인했으며, 실제 외부 계정 연동은 미검증입니다.",
    // 운영 사실을 먼저 쓰고, 성능 테스트는 작업 선점 설계의 검증 근거로 끝에 둔다.
    warrant: `${warrantOperationSummary} ${warrantPerformanceSummary}`,
    defense:
        "폐쇄망에서 수용자 자료 배치, CSRF 검증, Presigned URL 업로드를 확인했습니다. 운영 중단 배치는 이력, 로그, DB로 원인을 찾고 재처리 후 군교정 DB 반영까지 확인했습니다.",
}

// 상세 요약에서 먼저 읽어야 할 구현 결과만 강조한다.
export const caseResultHighlights = {
    happygallery: "동시 주문과 예약을 통합 테스트로 검증",
    warrant: warrantOperationSummary,
    defense: "CSRF 검증, Presigned URL 업로드",
}
