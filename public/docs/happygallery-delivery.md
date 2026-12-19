# CI/CD 보안 검사와 의존성 업데이트

## GitHub Actions Cache로 빌드 최적화

Gradle 의존성은 `setup-gradle`, npm 패키지는 `setup-node`, 배포 설정 검사에 필요한 pip 패키지는 `setup-python`으로 캐시합니다. E2E 테스트에서는 `actions/cache`로 Playwright의 Chromium을 복원합니다. npm 캐시가 있어도 프론트엔드 테스트에서는 `npm ci`를 실행합니다.

Docker Buildx는 GitHub Actions 캐시(`type=gha`)에 백엔드와 프론트엔드 레이어를 따로 저장합니다. 프론트엔드는 의존성 설치 후에 커밋 SHA를 주입합니다. 소스만 바뀌고 설치 레이어의 캐시가 남아 있으면 해당 레이어를 재사용합니다. OS 보안 업데이트는 매번 실행합니다.

[CI 실행 기록](https://github.com/ljkhyeong/happyGallery/actions/runs/49687977607)에서 Gradle, npm, Chromium 캐시 복원을 확인했습니다. [이미지 빌드 로그](https://github.com/ljkhyeong/happyGallery/actions/runs/49687977607/job/153055029619)에는 프론트엔드 빌드 단계의 `RUN npm ci`가 `CACHED`로 표시됩니다.

## Renovate와 Trivy의 역할

Renovate는 의존성 업데이트 PR을 생성하도록 설정했습니다. 일반 업데이트에는 대기 기간을 두고, 심각도가 HIGH 또는 CRITICAL인 보안 수정에는 대기 기간을 적용하지 않습니다. 자동 병합 대상은 공식 봇이 만든 Gradle·npm의 1.0 이상 정식 버전 중 같은 마이너 버전의 보안 패치입니다. 변경 파일 범위와 필수 CI 검사를 모두 통과해야 합니다. 실제 자동 병합 성공 여부는 별도 확인이 필요합니다.

PR에서 Dependency Review로 변경된 의존성을 확인합니다. npm audit은 프론트엔드 의존성을, Trivy는 앱과 프론트엔드 컨테이너 이미지를 검사합니다. Trivy가 발견한 취약점에 대응하는 Renovate PR이 항상 생성되지는 않습니다. 정기 이미지 검사에서는 발견된 취약점과 검사 자체의 오류를 구분해 GitHub 이슈로 추적합니다.

## GitHub Actions와 Argo CD의 역할

새 커밋이 들어오면 이전 검증은 취소할 수 있지만 진행 중인 이미지 게시와 GitOps 갱신은 중간에 취소하지 않습니다. 필수 검사를 통과한 이미지를 같은 실행에서 가져와 재빌드 없이 게시합니다. 배포할 이미지의 해시를 GitOps 브랜치에 기록하면 Argo CD가 k3s에 반영합니다.

[실행 기록](https://github.com/ljkhyeong/happyGallery/actions/runs/48945298770)에서 확인한 범위는 이미지 게시와 GitOps 브랜치 갱신까지입니다. 실제 운영 반영은 Argo CD의 동기화 및 리소스 상태, 배포 후 이미지와 공개 경로 검사 결과로 확인합니다.

[업데이트 정책](https://github.com/ljkhyeong/happyGallery/blob/7379a366/deploy/k3s/dependency-updates.md) · [CI/CD 구성](https://github.com/ljkhyeong/happyGallery/blob/7379a366/deploy/k3s/cicd.md)
