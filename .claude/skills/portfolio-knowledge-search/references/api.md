# 검색 API 구현과 검증

`DependencyRulesTest`가 계층 의존을 일반 테스트처럼 막는다. 설계를 이 규칙에 맞춘다.

-   Domain → API, Service, Port, Adapter, Config 의존 금지
-   `@RestController` → Port, Adapter 직접 호출 금지
-   `@Service` → Adapter 구현체, API 의존 금지
-   Port → API, Service, Adapter, Config 의존 금지

외부 제공자(OpenAI, Ollama, Elasticsearch, Turnstile)는 Port 뒤의 Adapter로 둔다. 오류는 검색 결과를 유지하는 응답으로 변환한다. 시간 제한, 요청 크기 제한, 리다이렉트 거부 같은 기존 방어 규칙을 완화하지 않는다. AI 자동 재시도도 켜지 않는다(OpenAI `max-retries: 0`, Ollama `spring.ai.retry.max-attempts: 0`, Gateway `cf-aig-max-attempts: 1`).

호출 제한과 Turnstile 인터셉터는 `WebConfiguration`의 경로별 등록과 `includeHttpMethods(POST)`로 적용하고, URI 문자열로 요청 종류를 판별하지 않는다. 클라이언트 주소는 `server.forward-headers-strategy: native`가 정한 `remoteAddr`만 쓰며 `X-Forwarded-For`를 직접 해석하지 않는다.

설정 기본값은 `KnowledgeProperties`의 `@DefaultValue`에만 둔다. `knowledge.*` 환경변수는 완화 바인딩 이름(`KNOWLEDGE_SYNC_KEY` → `knowledge.sync.key`)을 쓰고, `application.yml`에 `${환경변수:기본값}` 매핑을 다시 만들지 않는다. AI 제공자는 Spring 프로필(`openai`, `ollama`, `ai-gateway`)로만 고른다.

HTTP 오류 본문은 `GlobalExceptionHandler`가 RFC 9457 `ProblemDetail`과 `code`로 만든다. 인터셉터와 컨트롤러는 응답을 직접 쓰지 않고 `KnowledgeApiException`을 던지며, Spring 표준 오류의 한글 문구는 `messages.properties`에 둔다. 웹이 읽는 `detail`, `code`와 `Retry-After`를 바꾸면 `src/api/knowledgeSearch.js`와 테스트를 함께 고친다.

검색 결과가 비어 있으면 API 연결, 색인 상태, AI 설정을 나눠 확인한다. 첫 동기화 전에는 검색이 빈 결과를 반환한다. AI 프로필 없이도 BM25 검색이 가능하며 답변은 `GENERATION_UNAVAILABLE`과 검색 결과를 반환한다.

서버 평가에는 저장소 루트에서 `npm run knowledge:evaluate -- --url <API 주소>`를 사용한다. `KNOWLEDGE_SYNC_KEY`가 설정돼 있으면 평가 전에 공개 자료와 대상 색인의 리비전을 대조한다. 불일치 시 대상과 배포 자료를 확인한다. AI 답변 평가는 `--answers`를 붙이고 `--local`과 함께 쓰지 않는다.

검증은 `knowledge-api/README.md`에서 현재 Docker 이미지와 준비 절차를 확인하고 `knowledge-api/`에서 실행한다.

-   단위 테스트는 `./gradlew test`, Elasticsearch 통합은 `./gradlew integrationTest`, 배포 파일 생성은 `./gradlew bootJar`를 사용한다. Docker 준비 실패, 테스트 실패와 미실행을 구분한다.
-   청크 길이·겹침, 임베딩 모델·차원 변경은 다음 동기화의 전체 재색인과 alias 교체에 영향을 준다. 기존 alias를 임의로 바꾸지 않는다.
