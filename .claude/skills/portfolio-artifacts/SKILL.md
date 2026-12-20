---
name: portfolio-artifacts
description: 포트폴리오와 경력기술서 PDF, OG 이미지, 글꼴, 사이트맵, 검색 JSON 및 경로별 메타 HTML을 생성하거나 검사 실패를 진단한다. 검색 대상과 순위 변경은 portfolio-knowledge-search에서 다룬다.
---

# 산출물 갱신

화면과 인쇄 배치를 먼저 확정한다. `scripts/artifact-inputs.mjs`에서 변경한 입력이 영향을 주는 산출물을 찾는다. 새 컴포넌트나 CSS를 연결했다면 지문 계산에 포함됐는지 확인한다. 생성 파일과 기록을 손으로 맞추지 않는다.

## 대상별 명령

| 대상        | 생성                          | 확인                                            |
| ----------- | ----------------------------- | ----------------------------------------------- |
| 포트폴리오  | `npm run pdf:generate`        | `/portfolio/print`                              |
| 경력기술서  | `npm run pdf:generate:career` | `/career/print`                                 |
| 홈·상세 OG  | `npm run og:generate`         | `public/og-cover.png`, `public/og/`             |
| 사이트맵    | `npm run sitemap:generate`    | `src/data/routeMeta.js`의 공개 경로와 noindex   |
| 검색 자료   | `npm run knowledge:generate`  | `public/knowledge/portfolio.json`의 본문과 출처 |
| 경로별 HTML | `npm run build`의 postbuild   | `build/`의 메타 태그와 미리 불러오는 자원       |

## 확인 순서

1. 글꼴 누락은 `npm run font:check`로 확인한다. 필요하면 `npm run font:subset -- --source <원본> --python <fonttools가 있는 Python>`을 사용한다. 제목 글꼴은 해당 원본과 `--font display`를 지정한다. 글꼴이 바뀌면 PDF와 OG 입력을 다시 확인한다.
2. PDF 대상과 출력 위치는 `scripts/pdf-documents.mjs`를 따른다. 두 문서는 별도로 생성한다. 생성한 PDF의 페이지 수, 잘림과 글꼴을 직접 확인하고 변경한 OG도 이미지로 확인한다. Chrome 경로는 `CHROME_PATH`로 지정한다. 브라우저나 외부 폰트 변경이 지문에 잡히지 않을 때만 생성 명령에 `-- --force`를 붙인다.
3. 개별 진단에는 `npm run pdf:check`, `npm run og:check`, `npm run sitemap:check`를 사용한다. 최종 빌드의 prebuild가 검색 자료를 생성하고 사이트맵·글꼴·OG·PDF를 검사하므로 바로 전후에 중복 실행하지 않는다.
4. `public/`의 산출물과 `scripts/`의 관련 매니페스트를 함께 검토한다. `output/`의 미리보기는 제외한다. 종료 검사 중 파일 변경이 생기면 diff를 확인한 후 같은 검사를 다시 실행한다.
