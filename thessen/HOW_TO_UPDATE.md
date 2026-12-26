# 더쎈기획 홈페이지 업데이트 가이드

이 홈페이지는 **`data/site-data.js`** 파일 하나만 수정하면 홈·전자책·게임·소개·소식 페이지가 모두 자동으로 갱신되도록 설계되어 있습니다.

## 새 항목 추가 방법
1. **전자책 추가**: `data/site-data.js`의 `ebooks` 배열에 항목 추가 (표지 이미지는 `assets/ebooks/`에 넣고 경로 지정)
2. **게임 추가**: `data/site-data.js`의 `games` 배열에 항목 추가 (아이콘·배너·스크린샷은 `assets/games/{slug}/`에 저장)
3. **소식·업데이트 추가**: `data/site-data.js`의 `news` 배열 맨 위에 날짜·카테고리·제목·요약 추가

## GitHub Pages 배포
`main` 브랜치에 푸시하면 `https://j6075082-ship-it.github.io/thessen-web/` 에 자동으로 반영됩니다.
