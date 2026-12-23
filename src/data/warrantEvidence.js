// 이용 규모에 따른 부하 조건은 사용자 제공 설명(2026-11-20) 기준이다. 사용자 수로 환산하지 않는다.
export const warrantPerformance = {
    basis: "해양경찰 KICS 이용 규모",
    load: "100 RPS·300 TPS",
    duration: "1시간",
    result: "커넥션 풀 고갈, 오류, DB 잠금 문제 없이 전량 처리",
}

export const warrantPerformanceSummary =
    `${warrantPerformance.basis}를 기준으로 설정한 ${warrantPerformance.load} 부하로 ` +
    `${warrantPerformance.duration} 테스트해 ` +
    `${warrantPerformance.result}했습니다.`

// 개통일은 공개 보도, 운영 여부는 사용자 확인(2026-10-11) 기준이다. 처리량 같은 운영 지표는 근거가 없어 쓰지 않는다.
export const warrantOperation = {
    // 별정통신사 연계 추가 개통일은 사용자 확인 기준이다.
    stage: "별정통신사 연계 포함 운영 중",
    telecom: "별정통신사 연계는 2026년 12월 16일 추가 개통해 운영 중입니다.",
    openedOn: "2026년 9월 28일",
}

export const warrantOperationSummary = `전자영장 시스템은 ${warrantOperation.openedOn} 개통했습니다. ${warrantOperation.telecom}`

// 별정통신사 연계의 담당 범위는 2026년 12월 사용자 확인 기준이다. 기존 시스템 개통과 구분한다.
export const warrantTelecom = {
    design: "별정통신사 연계 규약을 단독으로 분석하고, 요청과 회신을 저장할 DB 테이블을 설계했습니다. 연계 시스템은 요청 발송을, 배치 시스템은 회신 수신과 DB 반영을 맡도록 분리했습니다.",
    delivery:
        "통신사별 파일 및 API 발송과 실패 건 재처리를 직접 구현하고 테스트했습니다. 회신 배치 담당 개발자에게는 SFTP 파일 수신과 DB 갱신 규칙을 전달했습니다.",
    implementation:
        "업무 DB의 요청정보로 XML을 생성하고, 회신 XML을 파싱해 업무 테이블에 반영했습니다. 회신 파일의 압축 해제와 업로드도 구현했습니다.",
}
