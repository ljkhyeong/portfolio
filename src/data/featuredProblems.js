// 문제 해결의 대표 사례. 처리 순서와, 사례 제목 아래에 둘 한 문장(problem)만 둔다.
// 문제, 방법, 확인, 한계는 projects.js의 문제 데이터가 담는다.
const featuredProblems = {
    happygallery: {
        problemNumber: "02",
        problem: "결제사 응답이 유실되어도 승인과 환불을 다시 실행해서는 안 됩니다.",
        steps: [
            { title: "호출 전 상태 저장", description: "결제 orderId와 환불 UUID 유지" },
            { title: "결제사 호출", description: "DB 트랜잭션 밖에서 실행" },
            {
                title: "결과 반영 또는 재조회",
                description: "주문 ID로 승인 확인, 결제 키로 취소 내역 조회",
            },
        ],
    },
    warrant: {
        problemNumber: "04",
        problem:
            "서버 이중화로 프로세스 내부 잠금만으로는 같은 연계 작업의 중복 실행을 막을 수 없었습니다.",
        steps: [
            {
                title: "처리 대상 선점",
                description: "잠긴 행은 건너뛰고 처리대상(N)을 처리 중(P)으로 변경",
            },
            { title: "외부 API 호출", description: "DB 트랜잭션 밖에서 실행" },
            {
                title: "완료 또는 재처리",
                description: "완료 시 상태 초기화, 처리 기한이 지난 P는 N으로 복구",
            },
        ],
    },
    defense: {
        problemNumber: "01",
        problem:
            "기관별 자료 형식과 전달 시점이 달랐고, 연계가 중단되면 후속 군교정 업무를 처리할 수 없었습니다.",
        steps: [
            { title: "기관 자료 수신", description: "수용자 인적정보와 영장정보 확인" },
            { title: "검증 및 DB 반영", description: "기관별 자료를 군교정 DB에 저장" },
            { title: "중단 시 재처리", description: "실행 이력, 로그와 DB를 대조" },
        ],
    },
}

export default featuredProblems
