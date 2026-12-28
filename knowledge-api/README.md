# 포트폴리오 공개 기술문서 검색 API

포트폴리오에 공개한 프로젝트 설명과 대표 문서를 Elasticsearch에 색인하고, BM25와 벡터 검색 결과를 Java RRF로 결합하는 Spring Boot API입니다. AI 답변은 검색된 공개 근거만 전달해 생성하며, 제공자 오류가 발생해도 문서 검색 결과는 유지합니다.

## 실행 구성

-   Java 21
-   Spring Boot 4.1.4
-   Spring AI 2.0.0
-   Elasticsearch 9.6.0 + 한국어 분석기 Nori
-   Elasticsearch Java Client 9.4.10(Spring Boot 관리 버전)
-   운영 AI: OpenAI
-   로컬 AI: Ollama

Spring AI 2.0.x는 Spring Boot 4.0 및 4.1을 지원합니다. 버전 기준은 [Spring AI Getting Started](https://docs.spring.io/spring-ai/reference/getting-started.html)에서 확인할 수 있습니다.

## 기본 실행

AI 프로필을 지정하지 않으면 AI를 끈 상태입니다. API 키 없이 기동하고, 공개 문서를 임베딩 없이 색인해 BM25 검색만 제공합니다. AI 답변 요청은 `GENERATION_UNAVAILABLE`과 기존 검색 결과를 반환합니다.

```bash
cd knowledge-api
docker compose up --build
```

애플리케이션만 실행할 때는 Elasticsearch를 먼저 실행한 뒤 다음 명령을 사용합니다.

```bash
KNOWLEDGE_SYNC_ON_STARTUP=true ./gradlew bootRun
```

`KNOWLEDGE_SYNC_ON_STARTUP`을 설정하지 않으면 애플리케이션은 기존 색인을 조회하되 시작 시 공개 문서를 색인하지 않습니다. 시작 동기화를 끈 환경에서는 `KNOWLEDGE_SYNC_KEY`를 설정하고 아래의 내부 동기화 API를 한 번 호출해야 합니다.

검색은 `KNOWLEDGE_ELASTICSEARCH_INDEX_NAME`(기본 `portfolio-knowledge`) alias를 조회하며 검색 요청에서 인덱스를 만들지 않습니다. 첫 동기화 전에는 빈 결과를 반환합니다.

빌드 시 루트의 `public/knowledge/portfolio.json`을 리소스 처리 단계에서 JAR에 포함합니다. JAR에 별도 문서 사본을 직접 관리하지 않으므로 원본과 색인 자료가 달라지는 문제를 막습니다.

설정 기본값은 [KnowledgeProperties](src/main/java/com/ljkhyeong/portfolio/knowledge/config/KnowledgeProperties.java)에만 두고 `application.yml`에 다시 적지 않습니다. `knowledge.*` 설정은 Spring Boot 완화 바인딩 이름의 환경변수로 바꿉니다. 예를 들어 `knowledge.sync.key`는 `KNOWLEDGE_SYNC_KEY`, `knowledge.elasticsearch.index-name`은 `KNOWLEDGE_ELASTICSEARCH_INDEX_NAME`입니다. [Spring Boot 환경변수 바인딩](https://docs.spring.io/spring-boot/reference/features/external-config.html#features.external-config.typesafe-configuration-properties.relaxed-binding.environment-variables).

Compose는 `homeserver` 프로필을 항상 포함하고, 셸이나 `.env`에 값이 있는 변수만 컨테이너에 전달합니다. 빈 값(`KEY=`)도 기본값을 덮어쓰므로 `.env.example`에서 쓰지 않을 항목은 주석으로 둡니다.

## OpenAI 운영 프로필

```bash
SPRING_PROFILES_ACTIVE=openai \
OPENAI_API_KEY=... \
docker compose up --build
```

기본 모델은 `gpt-5-mini`, 임베딩 모델은 `text-embedding-3-large` 1024차원이며 `OPENAI_CHAT_MODEL`, `OPENAI_EMBEDDING_MODEL`, `OPENAI_EMBEDDING_DIMENSIONS`로 바꿉니다. OpenAI의 임베딩 API는 `text-embedding-3` 계열에서 출력 차원 설정을 지원합니다. [OpenAI Embeddings API](https://developers.openai.com/api/reference/resources/embeddings/methods/create)

API 키는 백엔드 환경 변수에만 설정하며 React의 `VITE_*` 환경 변수에 넣지 않습니다.

OpenAI 요청은 기본 30초 안에 완료되지 않으면 중단하고 추론 토큰을 포함한 답변 출력을 최대 2,000토큰으로 제한합니다. `OPENAI_REQUEST_TIMEOUT`, `OPENAI_MAX_COMPLETION_TOKENS`로 조정할 수 있습니다. [Spring AI OpenAI 설정](https://docs.spring.io/spring-ai/reference/api/embeddings/openai-embeddings.html#_configuration_properties)

OpenAI 답변과 임베딩은 자동 재시도하지 않고 한 번만 호출합니다. Spring AI 2.0의 OpenAI 모델은 `spring.ai.retry` 설정을 쓰지 않고 OpenAI SDK의 재시도만 사용합니다. SDK 재시도는 서버가 보낸 `Retry-After`를 상한 없이 기다리므로, 켜면 검색 질문의 임베딩이 지연돼 BM25 결과로 바로 대체되지 않습니다. 그래서 `spring.ai.openai.max-retries`를 0으로 고정합니다.

Cloudflare AI Gateway를 경유하려면 `ai-gateway` 프로필과 `.env.ai-gateway.example`의 값을 사용합니다. `ai-gateway`는 프로필 그룹으로 `openai`를 함께 켜며, 홈서버는 `homeserver,ai-gateway`로 지정합니다. 답변·임베딩 모두 같은 Gateway로 전달하며 OpenAI 키와 Gateway 인증 토큰을 구분합니다. Gateway도 재시도하지 않도록 시도 횟수를 1회로 제한하고, 캐시 건너뛰기·원문 로그 미수집 헤더를 적용합니다. 구체적인 설정은 [외부 연동 및 홈서버 준비](../docs/portfolio-external-integrations.md#선택-cloudflare-ai-gateway)에 정리했습니다.

임베딩 응답은 요청 개수와 각 벡터의 순번을 검사하고 입력 순서로 정렬합니다. 순번 누락·중복·범위 오류, 차원 불일치·유효하지 않은 수·영벡터는 캐시나 색인에 넣지 않습니다. [Spring AI 임베딩 응답](https://docs.spring.io/spring-ai/reference/api/embeddings.html#_embeddingresponse).

잘못된 응답을 받으면 검색은 BM25 결과를 유지하고, 동기화는 만들던 새 색인을 지운 뒤 기존 검색 대상을 유지합니다. 응답 오류를 이유로 AI를 자동 재호출하지 않으며 다음 검색·동기화 요청에서 다시 시도합니다. Ollama는 Spring AI가 부여한 배열 순번을 사용합니다.

## Ollama 로컬 프로필

Ollama 컨테이너와 모델을 먼저 준비합니다.

```bash
docker compose --profile ollama up -d elasticsearch ollama
docker compose exec ollama ollama pull qwen3:8b
docker compose exec ollama ollama pull bge-m3
SPRING_PROFILES_ACTIVE=ollama docker compose --profile ollama up --build knowledge-api
```

Ollama 답변도 자동 재시도하지 않습니다. Spring AI 기본값(최대 10회, 2초부터 최장 3분 간격)을 쓰면 Ollama가 내려가 있는 동안 답변 요청 하나가 20분 넘게 대기하므로 `spring.ai.retry.max-attempts`를 0으로 둡니다. 연결에 실패하면 바로 `GENERATION_UNAVAILABLE`과 검색 결과를 반환합니다.

Ollama의 기본 답변 모델은 `qwen3:8b`, 임베딩 모델은 `bge-m3` 1024차원이며 `OLLAMA_CHAT_MODEL`, `OLLAMA_EMBEDDING_MODEL`, `OLLAMA_EMBEDDING_DIMENSIONS`로 바꿉니다.

모든 프로필의 기본 검색 alias는 `portfolio-knowledge`이며 `KNOWLEDGE_ELASTICSEARCH_INDEX_NAME`으로 바꿀 수 있습니다. 임베딩 모델이나 차원을 바꾸면 다음 동기화가 전체 문서를 새 색인에 다시 색인한 뒤 검색 대상을 교체합니다.

AI 제공자는 `SPRING_PROFILES_ACTIVE`의 프로필 하나로 정합니다. `openai`, `ollama`, `ai-gateway` 중 하나를 지정하고, 지정하지 않으면 AI 없이 기동합니다. 존재하지 않는 프로필 이름(예: `opneai`)은 오류 없이 AI 비활성 상태로 기동하므로 기동 로그의 활성 프로필을 확인합니다.

## API

### 문서 검색

```http
POST /api/v1/knowledge/search
Content-Type: application/json

{
  "query": "BATON 알림 아웃박스는 어떻게 복구하나요?",
  "projectIds": ["baton"],
  "serviceIds": ["relay"],
  "documentTypes": ["problem_solution"],
  "limit": 10
}
```

응답은 결과 수 `total`과 RRF 순서의 `results`만 반환하고, 요청한 검색어와 순위 점수는 되돌려 주지 않습니다. `results`에는 `chunkId`, 프로젝트와 서비스, 문서 종류, 제목, 관련 문단, 원문 URL 또는 포트폴리오 경로가 포함됩니다. 목록은 문서별 최상위 문단 하나만 표시합니다.

Elasticsearch 검색은 부분 결과를 허용하지 않도록 요청합니다. HTTP 200이어도 시간 초과·샤드 실패·조기 종료나 문서 본문 누락이 있으면 결과를 사용하지 않습니다. 키워드 검색이 불완전하면 `503 / SEARCH_UNAVAILABLE`로 종료하고, 벡터 검색만 실패하면 정상 키워드 결과를 유지합니다. [Elasticsearch 검색 응답](https://www.elastic.co/docs/api/doc/elasticsearch/v9/operation/operation-search).

`projectIds`, `serviceIds`, `documentTypes`는 선택 필터입니다. BATON의 Core·GO·WATCH·RELAY·BRIEF·CAL·ROUND 문서만 조회할 때는 `projectIds`와 `serviceIds`를 함께 지정합니다. 검색과 답변 API에 같은 필터를 전달해야 결과와 답변 근거의 범위가 일치합니다.

필터 값은 앞뒤 공백을 지우고 소문자로 바꾼 뒤 중복을 뺍니다. `documentTypes`는 `project_overview`, `service_overview`, `architecture_decision`, `problem_solution`, `implementation_evidence`, `representative_document`만 허용하며, 다른 값은 검색 전에 `400`과 `fieldErrors`(예: `documentTypes[1]`)로 거부합니다.

발췌문은 Elasticsearch unified highlighter가 찾은 본문 구간을 사용합니다. CommonMark로 제목·강조·링크 등 Markdown을 일반 텍스트로 바꾸고, 긴 글은 280자 안의 문장 또는 단어 경계에서 줄입니다. 일치 구간이 없는 벡터 검색 결과는 본문 앞부분을 표시합니다. [Elasticsearch 발췌 설정](https://www.elastic.co/docs/reference/elasticsearch/rest-apis/highlighting-settings), [CommonMark Java](https://github.com/commonmark/commonmark-java).

### 근거 기반 답변

```http
POST /api/v1/knowledge/answers
Content-Type: application/json
X-Turnstile-Token: 브라우저에서 발급받은 일회용 토큰

{
  "question": "BATON 알림 아웃박스는 어떻게 복구하나요?",
  "projectIds": ["baton"],
  "serviceIds": ["relay"],
  "documentTypes": ["problem_solution"],
  "limit": 6
}
```

응답은 `status`, `answer`, 인용 근거 전문 `citations`와 검색 결과 `results`를 반환하며 질문은 되돌려 주지 않습니다. 답변 상태는 다음 세 가지입니다.

-   `GENERATED`: 답변과 검증된 인용을 반환합니다.
-   `INSUFFICIENT_EVIDENCE`: 관련 공개 근거가 부족해 답변을 만들지 않습니다.
-   `GENERATION_UNAVAILABLE`: AI 제공자 오류·비정상 응답·설정 없음으로 답변을 만들지 않고 검색 결과만 반환합니다.

### 오류 응답

오류는 [RFC 9457](https://www.rfc-editor.org/rfc/rfc9457) 형식의 `application/problem+json`으로 반환합니다. Spring의 `ProblemDetail` 필드(`title`, `status`, `detail`, `instance`)에 오류 코드 `code`를 더하고, 요청 값 검증 오류에만 필드별 안내 `fieldErrors`를 포함합니다. [Spring 오류 응답](https://docs.spring.io/spring-framework/reference/web/webmvc/mvc-ann-rest-exceptions.html).

```json
{
    "title": "Bad Request",
    "status": 400,
    "detail": "요청 값을 확인해 주세요.",
    "instance": "/api/v1/knowledge/search",
    "code": "BAD_REQUEST",
    "fieldErrors": { "query": "검색어는 2자 이상 300자 이하로 입력해 주세요." }
}
```

`code`는 다음 업무 코드를 사용하고, 그 밖의 오류에는 HTTP 상태 이름(`BAD_REQUEST`, `NOT_FOUND`, `METHOD_NOT_ALLOWED`, `UNSUPPORTED_MEDIA_TYPE`, `INTERNAL_SERVER_ERROR` 등)을 사용합니다.

| 상태  | `code`                                       | 의미                                      |
| ----- | -------------------------------------------- | ----------------------------------------- |
| `429` | `SEARCH_RATE_LIMITED`, `ANSWER_RATE_LIMITED` | 호출 제한. `Retry-After`를 함께 반환      |
| `403` | `HUMAN_VERIFICATION_FAILED`                  | Turnstile 토큰·호스트·action 불일치       |
| `503` | `HUMAN_VERIFICATION_UNAVAILABLE`             | Turnstile 검증 서버·설정 오류             |
| `503` | `SEARCH_UNAVAILABLE`                         | Elasticsearch 장애나 불완전한 키워드 검색 |
| `403` | `SYNC_FORBIDDEN`                             | 내부 동기화·상태 API의 키 불일치          |
| `409` | `SYNC_IN_PROGRESS`                           | 같은 인스턴스에서 동기화 실행 중          |

`405`는 `Allow`, `415`는 `Accept` 헤더를 유지합니다. 예상하지 못한 오류는 내부 예외 메시지를 숨기고 `500 / INTERNAL_SERVER_ERROR`와 일반 안내를 반환하며, 원인은 서버 오류 로그에 남깁니다. Spring MVC 표준 오류의 한글 `detail`은 `src/main/resources/messages.properties`에서 관리합니다. 웹은 `detail`을 오류 안내로, `code`와 `Retry-After`를 상태 구분에 사용합니다.

브라우저는 검색을 90초, AI 답변을 180초까지 기다립니다. 응답 본문을 읽는 시간도 포함하며, 초과하면 `REQUEST_TIMEOUT` 안내와 재시도 버튼을 표시합니다. 검색어·필터는 유지하고, 답변 실패 때는 기존 검색 결과도 유지합니다. 자동 재요청하지 않으며 화면 이동이나 조건 변경으로 취소한 요청은 오류로 표시하지 않습니다. 브라우저의 대기 중단이 서버·AI 작업의 취소나 과금 중단을 보장하지는 않습니다.

`429`·`503` 응답에 유효한 `Retry-After`가 있으면 화면과 평가 도구에 대기 시간을 안내합니다. 초 단위 정수와 표준 HTTP 날짜를 읽으며, 값이 없거나 잘못되면 기존 오류 안내를 사용합니다. 응답 시점의 안내일 뿐 카운트다운이나 재시도 버튼 잠금은 아닙니다. 별도 프록시가 이 헤더를 보내는 경우에도 브라우저에서 읽을 수 있도록 CORS에 노출해야 합니다.

웹은 HTTP 200 응답의 검색 목록·건수·표시 필드와 답변 상태·본문·출처를 검사합니다. 형식이 잘못됐거나 생성된 답변에 출처가 없으면 `INVALID_RESPONSE`로 안내하며 빈 검색 결과나 정상 답변으로 표시하지 않습니다. 출처는 HTTP(S) 주소 또는 사이트 내부 경로만 허용하고 URL의 인증 정보·제어 문자·역슬래시는 거부합니다.

검색·답변 요청은 리다이렉트를 따르지 않습니다. 질문과 Turnstile 토큰이 이동 대상에 전달되지 않도록 `redirect: error`를 사용합니다. `VITE_KNOWLEDGE_API_BASE_URL`에는 리다이렉트 없는 최종 API 주소를 지정합니다. [브라우저 리다이렉트 차단](https://developer.mozilla.org/en-US/docs/Web/API/Response/redirected#disallowing_redirects).

Spring AI가 자동 설정한 `ChatClient.Builder`를 주입받아 공통 옵션과 메트릭·추적 설정을 적용합니다. `ChatClient.responseEntity()`로 답변 본문과 생성 종료 상태를 함께 받습니다. 종료 상태는 대소문자 구분 없이 `stop`만 허용합니다. 길이 제한·콘텐츠 필터·도구 호출로 종료됐거나 종료 상태가 없으면, JSON이 정상이어도 `GENERATION_UNAVAILABLE`로 처리합니다. [Spring AI ChatClient](https://docs.spring.io/spring-ai/reference/api/chatclient.html).

서비스는 각 문단의 근거 ID를 확인하고 인용 순서대로 `[1]` 번호와 출처 목록을 만듭니다. 제공하지 않은 ID, 인용이 없는 문단이나 잘못된 JSON도 `GENERATION_UNAVAILABLE`로 처리합니다. 비정상 응답은 캐시하지 않고 검색 결과를 유지합니다. 형식 오류나 생성 중단을 복구하기 위한 추가 AI 호출은 하지 않습니다.

답변에는 목록에서 선택한 문서의 검색 문단을 문서당 최대 3개, 본문 합계 12,000자까지 전달합니다. `limit`은 검색 목록의 문서 수이며 AI 입력 문단 수와 다릅니다. 키워드 일치 문단 한 건을 먼저 확보한 뒤 문서별 대표 문단과 추가 문단을 순위에 따라 선택합니다. 같은 문서의 문단도 각각 인용할 수 있습니다.

인용의 `excerpt`에는 AI에 전달한 전체 근거 문단을 일반 텍스트로 반환합니다. 검색 결과의 `snippet`만 280자로 줄이며, 화면에서 인용 번호를 누르면 전체 근거를 펼쳐 확인할 수 있습니다. 프런트엔드는 응답 본문을 읽는 중 취소된 요청을 중단하고, 잘못된 JSON을 빈 결과 대신 읽기 오류로 안내합니다. JSON이 아닌 오류 응답도 HTTP 상태에 따른 안내는 유지합니다.

실제로 전달할 문단에 BM25 키워드 검색 근거가 없으면 AI를 호출하지 않습니다. 벡터 검색에서 선택한 대표 문단과 같은 문서의 다른 문단이 키워드 검색에 적중했다면, 그 문단을 함께 전달해 불필요한 답변 거절을 막습니다. 목록 밖 문서의 키워드 적중만으로 답변을 허용하지 않습니다.

## 공개 답변 자동 호출 방지

Cloudflare Turnstile을 선택적으로 사용해 비용이 큰 AI 답변 API의 자동 호출을 막습니다. 검색 API는 기존 호출 제한을 유지하고, `/api/v1/knowledge/answers`만 검증합니다. 브라우저 위젯에서 받은 토큰을 서버가 Cloudflare Siteverify API로 확인하며 성공 여부뿐 아니라 `hostname`과 `action=knowledge_answer`도 검사합니다. 토큰은 5분 동안 한 번만 사용할 수 있으므로 답변 요청이 끝나면 프런트엔드 위젯을 초기화합니다. [Turnstile 서버 검증](https://developers.cloudflare.com/turnstile/get-started/server-side-validation/)

프런트엔드와 API에 다음 값을 함께 설정합니다. 설정하지 않으면 기존 동작을 유지합니다.

```bash
# React 빌드 환경의 공개값
VITE_KNOWLEDGE_TURNSTILE_SITE_KEY=...

# Knowledge API의 비밀값
KNOWLEDGE_TURNSTILE_ENABLED=true
KNOWLEDGE_TURNSTILE_SECRET_KEY=...
KNOWLEDGE_TURNSTILE_EXPECTED_HOSTNAMES=ljkportfolio.netlify.app
```

사이트 키는 브라우저에 공개되는 값이지만 비밀 키는 Knowledge API에만 둡니다. 로컬에서 Cloudflare 테스트 키를 사용할 때는 허용 호스트를 `localhost`로 바꿉니다. Siteverify 연결·서버·설정 오류는 `503`, 토큰·호스트·action 불일치는 `403`으로 반환하며 검증이 끝나기 전에는 OpenAI를 호출하지 않습니다.

웹은 `503`의 `HUMAN_VERIFICATION_UNAVAILABLE` 코드를 확인해 자동 요청 방지 검증 장애를 별도로 안내합니다. 일반 검색·답변 서버 오류와 구분하며, 검색 결과는 유지하고 `Retry-After`가 있으면 대기 시간을 표시합니다.

브라우저 위젯의 스크립트 로딩은 20초로 제한합니다. 네트워크 오류·시간 초과·API 누락 시 실패한 스크립트를 제거하고 `확인 다시 불러오기` 버튼으로 새로 로드합니다. 검증 토큰이 없으면 AI 답변 버튼은 비활성 상태를 유지합니다.

연결 실패(거부·끊김), HTTP 5xx와 `internal-error`는 같은 토큰·멱등 키로 즉시 한 번만 재시도합니다. 토큰 만료·중복, 잘못된 비밀 키, HTTP 429·그 밖의 4xx, 응답 형식 오류는 재시도하지 않습니다. Siteverify 호출은 연결 3초, 응답 대기 5초로 제한하고 리다이렉트를 따르지 않으며, 연결·응답 대기 시간 초과는 대기 시간이 늘지 않도록 재시도 없이 종료합니다. 알 수 없는 오류도 인증 성공으로 처리하지 않고 `503`으로 종료합니다. [Siteverify 오류 코드·멱등 키](https://developers.cloudflare.com/turnstile/get-started/server-side-validation/#error-codes-reference).

`npm run knowledge:evaluate -- --answers`는 `KNOWLEDGE_SYNC_KEY`를 답변 요청에 함께 보내 인증된 배포 평가임을 증명합니다. 이 키가 서버 설정과 일치할 때만 Turnstile을 우회합니다. 브라우저 CORS에는 해당 헤더를 허용하지 않습니다.

## 동기화

루트의 `npm run knowledge:refresh-docs`는 허용 목록의 공개 문서를 GitHub에서 가져와
`docs/knowledge-document-snapshots.json`에 원본 커밋과 함께 저장합니다. 본문 diff를 검토한 뒤
`npm run knowledge:generate`로 검색 자료를 생성합니다. 일반 빌드에서는 보관된 본문만 사용하며 외부 문서를 다시 내려받지 않습니다.
연락처 형식이 포함된 문서는 본문을 복제하지 않고 기존 제목·설명만 색인합니다.

GitHub API 호출 한도가 필요한 환경에서는 `GITHUB_TOKEN` 또는 `GH_TOKEN`을 설정합니다. GitHub Actions의
정기 최신화 검사는 기본 `github.token`을 사용하며, 원격 문서가 바뀌면 실패 결과와 비교용 파일을 남깁니다.
검사가 운영 색인이나 저장소 문서를 자동으로 덮어쓰지는 않습니다.

수집기는 GitHub의 SHA 전용 응답으로 커밋을 확인하고 저장소·참조별로 재사용합니다. 40자리 SHA, HTTP 200, UTF-8과 빈 본문 여부를 검사합니다. 요청은 본문 수신을 포함해 30초, 문서는 건당 1MiB로 제한하고 리다이렉트를 거부합니다. 토큰은 커밋 API에만 보내며 공개 원문 다운로드에는 보내지 않습니다. [GitHub SHA 응답](https://docs.github.com/en/rest/commits/commits#get-a-commit).

이메일·휴대전화 검사를 스냅샷 저장 전에도 적용합니다. 한 문서라도 검사나 수집에 실패하면 기존 스냅샷을 유지합니다. 전체 성공 시 같은 디렉터리의 임시 파일을 완성한 뒤 교체하며, 본문과 출처가 그대로면 파일을 다시 쓰지 않습니다. 연락처 검사는 일부 형식만 감지하므로 비공개 정보가 없는지는 본문 diff로 별도 검토해야 합니다.

외부 도구에서 `repository_dispatch`의 `knowledge-documents-changed` 이벤트를 보내도 같은 검사를 실행합니다. 전송 도구는 `scripts/dispatch-knowledge-refresh.mjs`, 환경변수 예시는 루트 `.env.integrations.example`입니다. `--dry-run`으로 실제 전송 없이 요청을 확인할 수 있습니다. 토큰·실행 절차는 [외부 연동 및 홈서버 준비](../docs/portfolio-external-integrations.md)에 정리했습니다.

동기화는 자료 버전(`sourceRevision`), 임베딩 모델과 차원, 청크 설정, 문서 수를 검색 alias가 가리키는 색인의 매핑 `_meta`와 비교합니다. 모두 같으면 Elasticsearch에 쓰지 않고 끝냅니다. 하나라도 다르면 alias 이름 뒤에 UTC 생성 시각을 붙인 새 색인(`portfolio-knowledge-20261007010203004` 형식)을 만들고 전체 문서를 32청크씩 임베딩해 벌크 색인합니다. 새로 고침 후 전체 청크 수가 색인한 수와 같을 때만 alias 변경 요청 한 번으로 검색 대상을 옮기고 이전 색인을 삭제합니다. [Elasticsearch alias 변경](https://www.elastic.co/docs/api/doc/elasticsearch/v9/operation/operation-indices-update-aliases).

임베딩, 벌크 색인, 청크 수 확인이나 alias 교체에 실패하면 새 색인을 지우고 기존 alias를 그대로 둡니다. 검색은 교체 전까지 이전 색인만 보므로 일부만 갱신된 결과가 노출되지 않습니다. alias 교체 응답을 받지 못하면(응답 대기 초과·연결 끊김) alias가 새 색인을 가리키는지 다시 확인해, 이미 교체됐으면 성공으로 처리합니다. 새 색인 정리도 alias가 가리키지 않을 때만 삭제하므로 확인 요청까지 실패해도 공개된 색인을 지우지 않습니다. 새 색인 삭제까지 실패하면 원래 오류에 함께 기록하며, 남은 색인은 다음 교체 때 삭제합니다.

동기화는 API 인스턴스당 한 번에 하나만 실행합니다. 진행 중인 동기화가 있으면 후속 요청은 자료 수집·임베딩·색인을 시작하지 않고 `409 / SYNC_IN_PROGRESS`로 종료합니다. 성공·실패 모두 잠금을 해제하며, 실행 중에는 상태 API의 `upToDate`를 `false`로 반환합니다. 관리 도구는 자동 재요청하지 않으므로 작업이 끝난 뒤 자료 상태를 확인하고 필요할 때 다시 실행합니다.

이 잠금은 같은 인스턴스의 중복 실행만 막습니다. 여러 API 인스턴스가 같은 alias를 쓰는 경우에는 동기화 실행 주체를 하나로 정해야 합니다. alias 교체 때 같은 이름 규칙의 다른 색인을 함께 삭제하므로, 다른 인스턴스가 만들고 있던 색인도 지워질 수 있습니다.

검색 alias가 여러 색인을 가리키면 상태 조회와 동기화를 중단합니다. 매핑 `_meta`의 형식 버전이 코드와 다르거나 alias와 같은 이름의 일반 인덱스가 있으면 공개한 색인이 없는 것으로 보고 다음 동기화에서 새 색인으로 교체합니다.

최대 청크 길이와 겹침 범위는 `chunking-v1|max=1200|overlap=150` 형식으로 `_meta`에 저장합니다. 두 값 중 하나를 바꾸면 다음 동기화에서 전체 문서를 다시 색인합니다.

벡터 검색은 청크에 저장한 `embeddingModelId`가 현재 설정 모델과 같은 청크만 비교합니다. 모델을 바꾼 뒤 재색인 전에는 벡터 검색 결과가 없거나 차원 불일치로 실패하며, 두 경우 모두 BM25 결과를 반환합니다.

문서 0건인 목록은 생성 오류로 간주해 동기화를 거부하고, 상태 API에서도 최신으로 판정하지 않습니다.

자료의 `documents`는 배열이며 각 항목은 JSON 객체여야 합니다. 누락과 `null`은 빈 목록으로 처리하지 않습니다. `visibility`는 문자열 `public`과 `private`만 허용하고(숫자 값 거부), `private` 문서는 색인에서 제외합니다. 공개 범위가 없거나 잘못됐으면 일부 문서를 누락한 채 진행하지 않고 전체 동기화를 중단합니다.

수동 동기화를 사용하려면 `KNOWLEDGE_SYNC_KEY`를 설정합니다.

```http
POST /internal/v1/knowledge/sync
X-Knowledge-Sync-Key: 설정한 값
```

응답은 `sourceRevision`, `documents`, `chunks`(이번에 색인한 청크 수, 건너뛰면 0), `embeddingModelId`, `rebuilt`(새 색인으로 교체했는지)를 반환합니다.

자료는 JAR에 포함된 `classpath:knowledge/portfolio.json`만 읽습니다. 외부 주소를 요청 본문이나 설정으로 받지 않으며, `knowledge.source.location`에 `classpath:` 외의 값(원격 URL, 파일 경로)을 지정하면 기동 단계에서 거부합니다. 자료를 바꾸려면 저장소의 `public/knowledge/portfolio.json`을 갱신하고 이미지를 다시 빌드합니다.

자료는 기본 8MiB까지만 읽으며, 용량 초과나 JSON 검증 실패 시 색인을 변경하지 않습니다. `KNOWLEDGE_SOURCE_MAX_BYTES`(1~67,108,864바이트)로 조정합니다. 자료 읽기·형식 오류는 요청 오류가 아니므로 동기화·상태 API가 `500 / INTERNAL_SERVER_ERROR`를 반환하고, 원인은 서버 로그에서 확인합니다.

## 비용 제한과 프록시 주소

AI 답변 생성은 기본적으로 인스턴스 전체 분당 30회, 클라이언트별 5회로 제한합니다. OpenAI 프로필에서는 검색 질문의 임베딩에도 비용이 발생하므로 검색은 전체 300회, 클라이언트별 30회로 제한합니다. 초과 시 `429`와 `Retry-After`를 반환하며 브라우저 JavaScript에서도 `Retry-After`를 읽을 수 있게 CORS 응답 헤더로 노출합니다. CORS 사전 요청인 `OPTIONS`는 횟수에 포함하지 않습니다.

횟수는 UTC 분 경계마다 초기화하는 고정 창으로 셉니다. `Retry-After`는 다음 분까지 남은 초(1~60)입니다. 클라이언트 한도에 걸린 요청은 전역 횟수를 소모하지 않습니다.

요청 종류별로 한 분 동안 최대 100개 클라이언트의 횟수를 기록합니다. 상한에 도달하면 기록된 클라이언트에는 제한을 계속 적용하고, 새 클라이언트는 다음 분까지 `429`로 차단합니다.

| 환경 변수                                         | 기본값 | 의미                                |
| ------------------------------------------------- | ------ | ----------------------------------- |
| `KNOWLEDGE_RATE_LIMIT_GLOBAL_ANSWERS_PER_MINUTE`  | 30     | 인스턴스 전체 분당 답변 수          |
| `KNOWLEDGE_RATE_LIMIT_CLIENT_ANSWERS_PER_MINUTE`  | 5      | 클라이언트별 분당 답변 수           |
| `KNOWLEDGE_RATE_LIMIT_GLOBAL_SEARCHES_PER_MINUTE` | 300    | 인스턴스 전체 분당 검색 수          |
| `KNOWLEDGE_RATE_LIMIT_CLIENT_SEARCHES_PER_MINUTE` | 30     | 클라이언트별 분당 검색 수           |
| `KNOWLEDGE_RATE_LIMIT_MAX_CLIENTS_PER_MINUTE`     | 100    | 요청 종류별 분당 클라이언트 수 상한 |

값이 0 이하이면 해당 한도를 적용하지 않습니다.

클라이언트 구분에는 Tomcat이 정한 `remoteAddr`를 사용합니다. `server.forward-headers-strategy: native`로 Tomcat `RemoteIpValve`를 켜 두었으므로, 직접 접속한 주소가 내부 프록시 범위(사설망, 루프백, `100.64.0.0/10` 등 Spring Boot 기본값)이면 `X-Forwarded-For`를 오른쪽부터 확인해 내부 프록시가 아닌 첫 주소를 클라이언트 주소로 씁니다. 클라이언트가 직접 넣은 왼쪽 값으로는 다른 클라이언트로 바꿀 수 없습니다. 쿠버네티스에서는 Spring Boot가 이 방식을 자동으로 켜며, Compose와 JAR 직접 실행에서도 같은 기준을 쓰도록 명시했습니다. 가장 왼쪽 값을 쓰는 Spring의 `framework` 방식은 사용하지 않습니다.

앞단 프록시는 받은 `X-Forwarded-For` 뒤에 자신에게 접속한 주소를 덧붙여야 합니다. 프록시가 이 헤더를 자기 접속 주소로 덮어쓰면 모든 요청이 프록시 주소 하나로 합쳐집니다. 내부 범위를 좁히려면 `SERVER_TOMCAT_REMOTEIP_INTERNALPROXIES`(CIDR 목록, 예: k3s Pod 대역 `10.42.0.0/16`)를, 공인 주소의 프록시가 헤더에 남는 구성이면 `SERVER_TOMCAT_REMOTEIP_TRUSTEDPROXIES`(정규식)를 설정합니다. Cloudflare Tunnel 뒤의 Ingress가 `X-Forwarded-For`를 덮어쓰면 `SERVER_TOMCAT_REMOTEIP_REMOTEIPHEADER=CF-Connecting-IP`로 Cloudflare가 넣은 주소를 쓸 수 있습니다. 실제 배포 경로(cloudflared에서 Ingress를 거쳐 Service로 가는지)와 프록시의 헤더 처리 방식은 운영 환경에서 확인해야 합니다. 사설망에서 프록시를 거치지 않고 API에 접근할 수 있으면 그 사용자는 `X-Forwarded-For`로 클라이언트 주소를 바꿀 수 있으므로 업무 포트는 프록시에만 노출합니다.

현재 호출 제한 카운터는 인스턴스 메모리에 저장됩니다. 서버를 여러 대로 확장하면 인스턴스별로 한도가 따로 적용되지만, Turnstile을 켠 답변 요청은 각 인스턴스에서 같은 외부 검증을 거칩니다. 정확한 전체 호출 상한이 필요하면 API Gateway 또는 Redis 기반의 공유 호출 제한으로 교체해야 합니다.

Compose의 Knowledge API 상태 확인은 `/actuator/health/readiness`를 사용하며, Spring Boot 기본 Elasticsearch 상태 지표가 클러스터 상태를 조회합니다. 연결 실패, 응답 시간 초과와 HTTP 오류는 `DOWN`, `red`는 `OUT_OF_SERVICE`로 모두 HTTP `503`을 반환합니다. HTTP 200이어도 응답 본문의 상태를 검사하며, `green`과 `yellow`는 요청 수신을 허용합니다. [Elasticsearch 상태 API](https://www.elastic.co/docs/api/doc/elasticsearch/v9/operation/operation-cluster-health).

복구되면 다음 상태 확인부터 정상으로 전환합니다. `/actuator/health/liveness`는 Elasticsearch를 조회하지 않아 검색 서버 장애로 API 프로세스를 재시작하지 않습니다. readiness는 클러스터 상태를 검사하며, 자료 버전·색인 완료 여부는 `knowledge:sync`의 상태 검사로 확인합니다.

Elasticsearch 연결은 Spring Boot 자동 설정을 사용합니다. `ELASTICSEARCH_URL`, `ELASTICSEARCH_USERNAME`, `ELASTICSEARCH_PASSWORD`를 `spring.elasticsearch.*`에 연결하고, 연결은 3초, 응답 대기는 10초로 제한하며 리다이렉트를 따라가지 않습니다. 시간 제한은 `SPRING_ELASTICSEARCH_CONNECTION_TIMEOUT`, `SPRING_ELASTICSEARCH_SOCKET_TIMEOUT`으로 조정합니다. 사용자 이름과 비밀번호는 서버의 인증 요청을 받은 뒤 보내므로, 인증을 켠 클러스터에서는 요청마다 왕복이 한 번 늘지 않도록 `SPRING_ELASTICSEARCH_API_KEY`를 권장합니다. [Spring Boot Elasticsearch](https://docs.spring.io/spring-boot/reference/data/nosql.html#data.nosql.elasticsearch).

`docker-compose.yml`의 Elasticsearch 보안 비활성화 설정은 로컬 개발용입니다. 공개 운영 환경에서는 TLS와 인증이 설정된 관리형 Elasticsearch를 사용하거나 Elasticsearch를 비공개 네트워크에 배치해야 합니다.

CORS 기본 허용 주소는 다음 두 개이며 와일드카드를 사용하지 않습니다.

-   `http://localhost:5173`
-   `https://ljkportfolio.netlify.app`

운영 주소가 달라지면 `KNOWLEDGE_CORS_ALLOWED_ORIGINS`에 쉼표로 구분해 설정합니다.

## 이미지별 CI와 배포 정보

| 워크플로                      | 빌드 대상                                     | 호환성 검증                                                                | 게시 결과                                                                                        |
| ----------------------------- | --------------------------------------------- | -------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| `knowledge-api.yml`           | API 코드와 공개 검색 자료를 포함한 API 이미지 | `elasticsearch.digest`로 고정한 GHCR 이미지로 통합 테스트와 검색 품질 평가 | `knowledge-release`의 `release.json`에 소스 커밋, API digest, 테스트한 Elasticsearch digest 기록 |
| `knowledge-elasticsearch.yml` | `elasticsearch.Dockerfile`로 만든 Nori 이미지 | 후보 이미지로 API 통합 테스트                                              | `knowledge-elasticsearch-release`의 `release.json`에 소스 커밋과 Elasticsearch digest 기록       |

각 워크플로는 자체 이미지를 검사합니다. PR과 매주 월요일의 검색 엔진 정기 검사는 이미지를 게시하지 않습니다. main 푸시와 main 수동 실행만 `knowledge-publish.yml`을 호출해 검증된 이미지 한 개를 게시합니다. 공통 게시 파일이 바뀌면 두 워크플로가 모두 실행됩니다.

검색 엔진 게시 후 digest가 바뀌면 봇이 `knowledge-api/elasticsearch.digest`만 바꾸는 PR을 열고 해당 브랜치에서 API 검증을 수동 실행 이벤트로 시작합니다. PR 이벤트에 별도 실행 승인이 표시될 수 있습니다. 봇이 만든 단일 파일 PR은 통합 테스트, 검색 평가, 이미지 검사를 통과하면 검증한 커밋만 자동 병합합니다. 기준 커밋이나 PR 내용이 달라지면 중단합니다. 병합 후 API 게시를 위해 main 워크플로를 별도로 호출합니다. 이 호출만 실패하면 main에서 API 검증을 수동 실행합니다. 일반 코드 PR은 사람이 병합합니다. main에서 다시 검증하고 게시한 API와 테스트에 사용한 검색 엔진 조합만 GitOps 변경 대상으로 사용합니다.

공통 게시 작업은 레이어가 처리된 뒤 GHCR이 거절한 경우에만 20초 후 같은 이미지를 한 번 더 전송합니다. 계속 실패하면 권한과 레지스트리 로그를 확인합니다. PR 생성이나 검증 시작만 실패하면 해당 작업만 재실행합니다. 닫힌 PR은 같은 실행에서 다시 만들지 않습니다.

API의 `source`는 API를 빌드한 커밋이며 두 이미지의 태그는 서로 다를 수 있습니다. 기존 태그의 재게시가 필요하면 해당 실행에서 실패한 게시 작업만 재실행합니다.

main의 API 게시 실행이 성공하면 `knowledge-gitops.yml`이 완료 이벤트를 받아 GitOps에 원본 실행 번호만 보냅니다. 검색 엔진 단독 게시와 PR 검사는 전달하지 않습니다. API 워크플로 이름을 바꾸면 수신 조건도 함께 수정합니다.

전용 앱의 Client ID와 개인키는 main 전용 `gitops-dispatch` 환경의 변수와 Secret으로 관리합니다. 전달에 실패하면 해당 전달 작업만 재실행합니다. GitOps는 매일 한국 시간 06:23에도 최신 실행을 대조합니다. 전달 성공과 운영 반영은 별개이므로 수신 실행과 Argo CD 상태를 확인합니다.

중앙 GitOps 저장소는 최신 main 실행의 소스와 API·Elasticsearch digest를 대조하고 버전 파일만 바꾼 PR을 검증합니다. 병합하면 검색 전용 Argo CD Application이 k3s에 반영합니다. 변경된 Deployment는 Recreate 방식으로 교체하므로 검색이 잠시 중단될 수 있습니다. 배포 후 API 준비 상태와 자료 버전, 색인 문서 수를 확인합니다. [서비스별 배포와 복구 기준](../public/docs/happygallery-delivery.md)

로컬에서 특정 이미지로 통합 테스트를 실행할 때는 이미지를 먼저 준비한 뒤 `./gradlew -PknowledgeTestImage=이미지명:태그 integrationTest`를 실행합니다. 생략하면 아래 기본 태그를 사용합니다.

## 검증

```bash
docker build -f elasticsearch.Dockerfile -t portfolio-knowledge-elasticsearch:9.6.0-nori ..
./gradlew test
./gradlew integrationTest
./gradlew bootJar
```

단위 테스트는 공개 문서와 필수값 검증, 색인 메타데이터 비교와 전체 재색인, 실패 시 새 색인 정리, RRF 순위, 저장소·제공자 장애 처리, 구조화 답변과 인용 순서, 설정 바인딩 및 요청 제한을 확인합니다. `DependencyRulesTest`는 Domain·Port의 독립성과 Controller·Service의 계층 간 의존 규칙을 확인합니다. 통합 테스트는 위에서 빌드한 Nori 이미지를 Testcontainers로 실행하고, Spring Boot 자동 설정 연결과 readiness, 벡터 색인 방식(`int8_hnsw`), 임베딩 유무, 한국어 조사, BM25 및 kNN 검색을 확인합니다. alias 교체와 이전 색인 삭제, 청크 수가 다를 때 기존 alias 유지, 첫 동기화 전 빈 검색, 다른 임베딩 모델 벡터 제외, alias와 같은 이름의 기존 인덱스 교체도 실제 Elasticsearch에서 확인합니다. Docker가 없거나 이미지를 만들지 않았으면 건너뛰지 않고 실패합니다.

## 검색 품질과 배포 자료 확인

이전 버전이 만든 `portfolio-knowledge-openai-v3` 같은 인덱스는 새 이름 규칙과 달라 사용하지도 자동 삭제하지도 않습니다. 필요 없으면 직접 삭제하거나 Compose 볼륨을 초기화합니다. 관리형 Elasticsearch에서도 같은 버전의 `analysis-nori` 설치가 필요합니다. [Nori 공식 문서](https://www.elastic.co/docs/reference/elasticsearch/plugins/analysis-nori-analyzer).

`GET /internal/v1/knowledge/status`는 동기화와 같은 `X-Knowledge-Sync-Key`를 요구합니다. API에 포함된 자료 버전, 기대 문서 수, 공개한 색인의 문서 수, 일치 문서 수와 `upToDate`를 반환합니다. `upToDate`는 동기화 중이 아니고 자료가 비어 있지 않으며, 공개한 색인의 자료 버전, 임베딩 모델과 차원, 청크 설정, 문서 수가 모두 현재 값과 같을 때만 참입니다. 일치 문서 수는 최신이면 기대 문서 수, 아니면 0입니다.

운영 환경은 API 시작 시 공개 자료를 동기화합니다. 아래 명령은 CI나 별도 검증 환경에서 **같은 공개 자료로 빌드한 API를 실행한 뒤** 저장소 루트에서 실행합니다.

```bash
export KNOWLEDGE_API_BASE_URL=http://127.0.0.1:8080
# KNOWLEDGE_SYNC_KEY는 배포 환경의 비밀값으로 설정
npm run knowledge:sync
npm run knowledge:evaluate -- --url "$KNOWLEDGE_API_BASE_URL"
```

동기화 명령은 현재 자료와 API 버전이 다르면 색인을 수정하지 않습니다. 최신이면 재색인을 생략하고, 동기화 후에도 최신이 아니면 실패합니다. CI에서는 새 API 이미지로 이 절차와 검색 평가를 실행하고 결과 JSON을 보관합니다. 운영 검색과 답변을 제공하는 공개 경로에서는 내부 동기화 API에 접근할 수 없습니다.

동기화·평가 도구는 최종 API 주소만 호출하고 리다이렉트를 거부합니다. 주소에 인증 정보·쿼리·해시를 넣지 않으며, 동기화 키는 상태 확인·동기화·인증된 답변 평가에만 전달합니다. 일반 검색 평가에는 키를 보내지 않습니다. [Fetch 리다이렉트 설정](https://developer.mozilla.org/en-US/docs/Web/API/Request/redirect).

도구의 오류 안내에는 실패한 API 경로를 표시합니다. 연결 실패, 본문 수신 실패, 시간 초과와 잘못된 JSON을 구분하며, 응답 본문을 받는 시간도 요청 제한에 포함합니다. 오류 본문 정리에 실패해도 먼저 받은 HTTP 상태와 대기 안내를 유지합니다.

자료 상태는 `upToDate`의 참·거짓 자료형, 문서 수의 정수 여부·상호 일치, 현재 자료 버전을 검사합니다. 잘못된 상태 응답에서는 동기화나 평가를 시작하지 않습니다. 상태 확인은 30초, 동기화는 10분으로 제한합니다. 검색·답변 평가는 웹과 같은 설정을 사용해 요청당 각각 90초·180초로 제한하며 자동 재시도하지 않습니다. 동기화 응답을 받지 못했다면 상태를 확인한 뒤 다시 실행합니다.

`scripts/knowledge-evaluation-cases.json`에는 대표 질문 26개와 답할 근거가 없는 질문 4개가 있습니다. 간접 프롬프트 인젝션과 인용 오류에 관한 질문은 해당 구현 문서를 찾는지 평가합니다. 실제 공격 차단 여부는 평가하지 않습니다.

기본 평가는 검색 결과의 상위 5건 적중률과 MRR@5, 요청 시간을 기록하며 적중률이 85% 미만이면 실패합니다. OpenAI 프로필의 검색은 질문 임베딩 비용이 발생할 수 있습니다. RRF로 청크 순위를 결합한 뒤 문서별 최상위 문단 하나를 선택하므로 긴 문서의 여러 문단이 검색 결과를 중복 차지하지 않습니다. 답변은 선택한 문서의 추가 검색 문단을 함께 사용합니다. 문단 전달과 인용 연결은 회귀 테스트로 확인하며, 여러 절을 종합하는 답변의 의미 정확도는 실제 모델로 별도 평가합니다.

`KNOWLEDGE_SYNC_KEY`가 있으면 평가 전후에 자료 버전·문서 수·색인 일치를 확인합니다. 종료 상태가 다르거나 확인에 실패하면 새 보고서를 저장하지 않습니다. 키가 없으면 상태 확인을 생략하고 보고서의 `verifiedSourceRevision`을 `null`로 남깁니다. 전후 확인만으로 평가 중간의 변경·원복까지 감지할 수는 없으므로 평가 중에는 재배포와 동기화를 피합니다.

```bash
# AI가 설정된 별도 평가 서버에서만 실행: 실제 모델 사용 비용 발생
npm run knowledge:evaluate -- --url "$KNOWLEDGE_API_BASE_URL" --answers
```

평가 도구는 웹과 같은 응답 검사 함수를 사용합니다. 검색 목록·건수·표시 필드와 답변 상태·본문·출처 주소를 검사하고, 답변 평가의 검색 결과도 확인합니다. 잘못된 응답은 성공으로 집계하지 않고 평가를 중단합니다. 답변 모드는 생성·거절 상태와 답변·출처를 기록하지만, 의미가 근거와 일치하는지는 각 질문의 `criteria`와 원문으로 검토해야 합니다. 형식 검사를 사실 정확도 점수로 계산하지 않습니다. 평가용 인스턴스는 기존 호출 제한에 걸리지 않도록 별도로 설정하되(CI는 `KNOWLEDGE_RATE_LIMIT_CLIENT_SEARCHES_PER_MINUTE=0`) 운영 한도를 낮추지 않습니다.

질문 벡터는 Caffeine으로 2분간 최대 256개 재사용합니다. 문서 검색은 매번 실행합니다.

AI 답변은 질문과 실제 전달 근거가 모두 같을 때만 기본 2분간 최대 128개 재사용합니다. 캐시 키는 질문과 전달한 근거(번호·제목·절·본문)를 값으로 비교하므로 색인이 바뀌면 새 답변을 생성합니다. 동일 키의 동시 요청은 한 번만 생성하고, 제공자 오류와 잘못된 답변은 저장하지 않습니다. `KNOWLEDGE_AI_ANSWER_CACHE_TTL_SECONDS`, `KNOWLEDGE_AI_ANSWER_CACHE_MAX_ENTRIES`로 조정합니다. `KNOWLEDGE_AI_ANSWER_CACHE_TTL_SECONDS`를 0으로 두면 답변을 저장해 재사용하지 않으며, 최대 개수는 1 이상이어야 합니다. 인스턴스 간 공유 캐시는 사용하지 않습니다.

## 운영 지표

Compose는 업무 API를 `127.0.0.1:8080`, Actuator를 `127.0.0.1:9091`에 연결합니다. 컨테이너 상태 확인도 9091의 `/actuator/health/readiness`를 사용합니다. 외부 프록시는 업무 포트만 연결하고 운영 지표 포트는 공개하지 않습니다.

| 지표                   | 용도                                                                                           |
| ---------------------- | ---------------------------------------------------------------------------------------------- |
| `http.server.requests` | Spring 기본 요청 수·응답 시간·HTTP 오류. `uri`와 `status`로 구분                               |
| `knowledge.answers`    | HTTP 200으로 반환한 `GENERATED`, `INSUFFICIENT_EVIDENCE`, `GENERATION_UNAVAILABLE` 횟수        |
| `knowledge.searches`   | 결과를 반환한 검색 실행의 `keyword`, `hybrid`, `fallback` 횟수. 답변에 필요한 내부 검색도 포함 |
| `cache.gets`           | 답변(`answer`)·질문 임베딩(`query_embedding`) 캐시의 `hit`, `miss` 횟수. Caffeine 기본 지표    |
| `http.client.requests` | Turnstile 등 `RestClient` 외부 호출 수·응답 시간·오류. `client.name`으로 구분                  |

`keyword`는 AI를 설정하지 않은 검색이고, `fallback`은 임베딩 또는 벡터 검색 실패로 키워드 검색 결과를 반환한 경우입니다. 질문과 문서 ID는 지표 태그에 저장하지 않습니다. 생성 불가 비율은 `GENERATION_UNAVAILABLE / 전체 답변 결과`, 검색 대체 비율은 `fallback / (hybrid + fallback)`, 캐시 적중률은 `hit / (hit + miss)`로 비교합니다. 지표는 프로세스 재시작 때 초기화되며 장기 보관은 운영 모니터링 시스템에서 구성합니다.

```bash
curl -fsS http://127.0.0.1:9091/actuator/metrics/knowledge.answers
curl -fsS http://127.0.0.1:9091/actuator/metrics/knowledge.searches
curl -fsS 'http://127.0.0.1:9091/actuator/metrics/cache.gets?tag=cache:answer'
curl -fsS 'http://127.0.0.1:9091/actuator/metrics/http.server.requests?tag=uri:/api/v1/knowledge/answers'
```

아직 실행되지 않은 경로의 지표는 생성 전이므로 404일 수 있습니다. Compose 또는 `homeserver` 프로필은 9091 포트의 `/actuator/prometheus`에서 Prometheus 수집 형식도 제공합니다. 수집기는 이 주소를 조회하고 Grafana는 수집된 지표를 표시합니다. [Spring Boot Prometheus 연동](https://docs.spring.io/spring-boot/reference/actuator/metrics.html#actuator.metrics.export.prometheus).

JAR 직접 실행은 기본 Actuator 설정을 유지합니다. 컨테이너에서는 `homeserver` 프로필을 사용하고, 호스트에서 JAR를 실행할 때는 `MANAGEMENT_SERVER_ADDRESS=127.0.0.1`로 관리 포트를 제한합니다. `homeserver`를 사용하지 않고 별도 설정할 때는 `MANAGEMENT_SERVER_PORT=9091`, `MANAGEMENT_SERVER_ADDRESS=127.0.0.1`, `MANAGEMENT_ENDPOINTS_WEB_EXPOSURE_INCLUDE=health,metrics,prometheus`를 함께 지정합니다. [관리 포트 설정](https://docs.spring.io/spring-boot/reference/actuator/monitoring.html).

홈서버용 환경변수는 `.env.homeserver.example`, 이미지 빌드와 k3s 연결 기준은 [외부 연동 및 홈서버 준비](../docs/portfolio-external-integrations.md)를 참고합니다.

## 배포 후 수동 검증

`.github/workflows/knowledge-release-check.yml`은 이미 배포된 API의 자료 버전을 확인하고 동기화·검색 평가를 실행합니다. API 서버 자체를 배포하는 워크플로는 아닙니다.

1. GitHub의 `knowledge-production` 환경에 변수 `KNOWLEDGE_API_BASE_URL`과 비밀값 `KNOWLEDGE_SYNC_KEY`를 설정합니다. 동기화 키는 해당 API의 키와 같아야 합니다.
2. 배포에 사용한 커밋을 선택해 **배포된 검색 API 자료 및 품질 확인**을 수동 실행합니다. API와 자료 버전이 다르면 색인을 변경하기 전에 중단합니다.
3. 실제 답변 평가가 필요할 때만 `answers`를 켭니다. 모델이 설정되고 평가 요청을 허용할 호출 한도를 갖춘 서버에서 실행합니다. OpenAI 키는 API 서버에만 설정합니다.
4. 업로드된 검색·답변 결과를 확인합니다. 답변의 인용과 의미는 질문별 `criteria`로 검토합니다.

동시 검증은 직렬 처리합니다. 원격 주소와 비밀값이 준비되기 전에는 운영 검증을 실행하지 않습니다.
