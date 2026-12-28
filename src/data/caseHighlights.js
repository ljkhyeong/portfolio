import { projectSummariesById } from "./projectSummaries"
import { warrantOperationSummary, warrantPerformanceSummary } from "./warrantEvidence"

// 상세 첫 화면의 한 줄 소개
export const caseIntroductions = {
    happygallery: projectSummariesById.happygallery.homeSummary,
    rag: projectSummariesById.rag.homeSummary,
    warrant:
        "법무부, 공수처, 검찰, 경찰, 해양경찰이 참여한 전자영장 시스템입니다. 해양경찰이 통신사에 자료를 요청하고 회신을 받는 업무를 전자화했습니다.",
    defense:
        "군사법원, 군검찰, 군사경찰, 군교정을 연결하는 시스템입니다. 군교정 담당자가 수용 업무에 필요한 인적정보와 영장정보를 세 기관에서 전달받습니다.",
}

// 상세 첫 화면의 확인한 범위. 어디까지 확인했는지와 확인하지 않은 범위를 문장으로 쓴다.
export const caseResults = {
    rag: "운영 화면에서 결제·환불 질문에 대한 답변과 출처 4건을 확인했습니다. 다른 질문까지 답변의 정확도를 검증하지는 않았습니다.",
    happygallery:
        "통합 테스트에서 재고 한 개와 예약 한 자리에 각각 동시 요청을 보내자 주문과 예약 모두 한 건씩만 성공했습니다. 결제와 환불은 모의 결제사로 검증했습니다. 실제 외부 계정 연동은 확인하지 않았습니다.",
    // 운영 사실을 먼저 쓰고, 성능 테스트는 작업 선점 설계의 검증 근거로 끝에 둔다.
    warrant: `${warrantOperationSummary} ${warrantPerformanceSummary}`,
    defense:
        "세 기관의 자료가 군교정 DB에 반영되는지 확인했습니다. 업로드 권한이 없으면 파일 전송용 URL을 발급하지 않고, CSRF 토큰이 누락된 요청은 차단하는지도 검증했습니다.",
}

// 상세 요약에서 먼저 읽어야 할 구현 결과만 강조한다.
export const caseResultHighlights = {
    rag: "답변과 출처 4건",
    happygallery: "주문과 예약 모두 한 건씩만 성공",
    warrant: warrantOperationSummary,
    defense: "세 기관의 자료가 군교정 DB에 반영",
}
