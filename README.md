# 성연부동산 홈페이지 수정 안내

> 사이트 주소는 임시로 `https://seongyeon.github.io` 로 넣어 두었습니다 (`_config.yml` 의 `url`). GitHub 계정 이름이 정해지면 이 한 줄만 바꾸면 사이트맵·검색엔진 주소가 함께 바뀝니다.

GitHub Pages에서 무료로 운영되는 정적 홈페이지입니다. 내용 수정은 아래 파일만 고치면 모든 페이지에 자동 반영됩니다.

| 바꿀 내용 | 파일 |
|---|---|
| 상호, 대표, 등록번호, 전화·휴대전화·팩스, **문자 상담 번호**, 주소, 상담 시간 | `_data/office.yml` |
| 네이버페이 부동산, 블로그, 플레이스, 유튜브, 실거래가, 지도 링크 | `_data/links.yml` |
| 첫 화면 사진(수원 화성·장안문), 사무소 사진, SNS 공유 사진 | `_data/photos.yml` + `assets/img/` 폴더 |
| 도메인 주소, 네이버·구글 소유확인 코드 | `_config.yml` |
| 상단 메뉴 | `_data/nav.yml` |
| 홈 화면 중개 분야 카드 (분야별 사진 넣기) | `_data/categories.yml` |
| 홈 화면 네이버페이·블로그·유튜브·플레이스 배너 카드 | `_data/channels.yml` |

- 비워 둔(`""`) 외부 링크는 "준비 중"으로 표시되고 링크가 걸리지 않습니다.
- 문자 상담 번호(`sms`)를 비워 두면 문자 버튼이 숨겨집니다.

## 사진 교체
1. 사진을 `assets/img/` 에 올립니다 (가로 1920px 내외, 500KB 이하 권장).
2. `_data/photos.yml` 의 `hero:` 에 `"/assets/img/파일이름.jpg"` 입력.
3. 사진 출처 표기가 필요하면 `hero_credit:` 에 입력.

## GitHub Pages 게시
1. GitHub 저장소를 만들고 이 폴더의 파일을 모두 올립니다.
2. 저장소 Settings → Pages → Source: `Deploy from a branch`, Branch: `main` / `(root)` 선택.
3. 몇 분 뒤 `https://아이디.github.io/저장소이름/` 으로 접속됩니다.
   - 저장소 이름이 `아이디.github.io` 가 아니면 `_config.yml` 의 `baseurl` 에 `"/저장소이름"` 을 입력하세요.
4. 도메인을 연결하면 `_config.yml` 의 `url` 을 도메인으로 바꿉니다.

## 검색엔진 등록
- **네이버 서치어드바이저**: 사이트 등록 → HTML 태그 방식 선택 → content 값을 `_config.yml` 의 `naver_site_verification` 에 입력 → 사이트맵 `https://도메인/sitemap.xml` 제출.
- **구글 서치콘솔**: URL 접두어 방식 → HTML 태그 → content 값을 `google_site_verification` 에 입력 → 사이트맵 제출.
- 자동 생성: `sitemap.xml`, `robots.txt`, 페이지별 메타태그·OG 태그, 구조화 데이터(RealEstateAgent, BreadcrumbList).

## 법정 표시사항
공인중개사법 시행령에 따른 중개사무소 명칭, 소재지, 연락처, 등록번호, 대표 공인중개사 성명이 모든 페이지 하단에 표시됩니다 (`_data/office.yml` 값 사용).
