---
name: portfolio-diagram
description: 포트폴리오 상세·검색 화면의 React SVG 도식을 만들거나 노드, 연결선, 라벨 배치를 수정한다. 라벨 문구만 다듬거나 기존 도식을 검사할 때는 제외한다.
---

# React SVG 도식

1. 본문과 근거에서 설명할 질문 하나를 정한다. 처리 순서, 실패·재시도 경로, 모의 연동 여부를 확인한다. 미검증 단계를 운영 사실로 표시하지 않는다.
2. `src/component/project/diagrams/`에서 전자영장은 `WarrantIntegrationDiagram.jsx`, 나머지는 `PortfolioFlowDiagram.jsx`의 해당 변형을 찾는다. HappyGallery는 `architecture`와 `delivery`, 군사법은 `defense`, 검색은 `knowledge`다. 호출부에서 넘기는 문구도 확인한다.
3. 기존 960 너비 좌표계와 8 단위 간격을 우선한다. 공통 도식은 `zones`, `nodes`, `edges`와 높이를 함께 조정한다. 노드 안쪽 여백을 남기고 직교 연결선의 화살표는 테두리에서 끝낸다. 라벨 마스크가 노드나 다른 글자를 가리지 않게 한다.
4. SVG 제목과 설명, `aria-labelledby`, 키보드로 접근 가능한 스크롤 영역과 `useCenteredDiagramViewport` 동작을 유지한다. `src/css/EditorialDiagram.css`와 상세 화면에서 덮어쓴 글자 크기를 모두 확인한다.
5. `portfolio-visual-check`의 도식 옵션으로 실제 경로에서 검사한다. 넓은 화면과 모바일에서 모든 도식의 라벨, 대비, 초기 위치와 양쪽 끝까지 스크롤 가능한지 확인한다.
