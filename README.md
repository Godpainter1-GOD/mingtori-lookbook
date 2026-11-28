# MINGTORI LOOKBOOK

밍토리의 실사·웹툰 룩북, 개별 의상·액세서리, 블로그를 모은 웹사이트입니다.

공개 웹사이트: https://mingtori-lookbook.jy1977.chatgpt.site/lookbook

## 기능

- 실사·웹툰 및 룩북·의상·액세서리 필터
- 가입 신청과 관리자 승인·거절
- 승인된 회원의 댓글·개인 스크랩
- 회원 등급별 캐릭터 아이콘과 감정 이모티콘
- 관리자 블로그·SNS·뷰어 설정

## 실행 환경

Vinext / Cloudflare Workers / D1 기반입니다. GitHub Pages만으로는 회원·댓글·관리 기능이 작동하지 않습니다.

서버 설정 `OWNER_EMAIL`, `COADMIN_EMAIL`은 호스팅 비공개 환경 변수로 관리합니다. 실제 계정 이메일과 인증 비밀키는 이 저장소에 포함하지 않습니다. Google 직접 로그인 연동은 아직 완료되지 않았으며, 현재 로그인은 Sites가 제공하는 ChatGPT 인증을 사용합니다.

```sh
npm ci
npm run build
```

데이터베이스 변경 사항은 `drizzle/`에 있습니다. 회원 정보와 운영 데이터는 저장소에 포함하지 않습니다.

## GitHub Pages

공유용 갤러리 주소: https://godpainter1-god.github.io/mingtori-lookbook/

`node scripts/build-pages.mjs`는 `dist/pages/`에 정적 갤러리를 생성합니다. 룩북·의상·액세서리 필터, 확대 보기와 다운로드를 제공합니다. 블로그와 SNS는 빌드 시점의 공개 내용으로 저장됩니다. 회원·댓글·스크랩은 기존 서버 사이트로 연결됩니다. GitHub Pages는 `gh-pages` 브랜치 루트에서 제공합니다.
