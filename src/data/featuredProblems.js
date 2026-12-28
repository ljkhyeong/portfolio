// 문제 해결의 대표 사례. 처리 순서와, 사례 제목 아래에 둘 한 문장(problem)만 둔다.
// 문제, 방법, 확인, 한계는 projects.js의 문제 데이터가 담는다.
const featuredProblems = {
    rag: {
        problemNumber: "01",
        problem: "모델은 근거 번호를 고르고, 서버는 그 번호에 해당하는 원문을 연결합니다.",
        steps: [
            { title: "근거 번호 부여", description: "검색한 문단마다 번호를 붙여 모델에 전달" },
            {
                title: "인용 검사",
                description: "답변의 각 문단에 인용이 있는지, 허용한 번호인지 대조",
            },
            { title: "결과 표시", description: "검사에 실패하면 답변을 숨기고 원문 링크 유지" },
        ],
    },
    happygallery: {
        problemNumber: "02",
        problem: "응답이 없다는 이유만으로 결제나 환불을 다시 요청하지 않습니다.",
        steps: [
            { title: "호출 전 상태 저장", description: "주문 ID와 환불 요청별 UUID 기록" },
            { title: "결제사 호출", description: "DB 트랜잭션 밖에서 실행" },
            {
                title: "결과 반영 또는 재조회",
                description: "주문 ID로 승인 확인, 결제 키로 취소 내역 조회",
            },
        ],
    },
    warrant: {
        problemNumber: "04",
        problem: "두 서버가 같은 요청을 처리하지 않도록 DB에서 처리할 요청을 선점했습니다.",
        steps: [
            {
                title: "처리 대상 선점",
                description: "다른 서버가 잠근 행은 건너뛰고 처리 중으로 변경",
            },
            { title: "외부 API 호출", description: "DB 트랜잭션 밖에서 실행" },
            {
                title: "완료 또는 재처리",
                description: "완료 시 상태 초기화, 제한 시간 초과 시 대기 상태로 변경",
            },
        ],
    },
    defense: {
        problemNumber: "01",
        problem: "기관별로 다른 자료 형식을 군교정 DB에 맞게 변환하는 배치를 개발했습니다.",
        steps: [
            { title: "기관 자료 수신", description: "수용자 인적정보와 영장정보 확인" },
            { title: "검증 및 DB 반영", description: "기관별 자료를 군교정 DB에 저장" },
            { title: "중단 시 재처리", description: "실행 이력, 로그와 DB를 대조" },
        ],
    },
}

export default featuredProblems
