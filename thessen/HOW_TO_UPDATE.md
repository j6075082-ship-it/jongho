# 더쎈기획 홈페이지 업데이트 가이드

이 홈페이지는 **전자책 전용** 페이지입니다. **`data/site-data.js`** 파일 하나만 수정하면 홈·전자책·소개·소식 페이지가 모두 자동으로 갱신되도록 설계되어 있습니다. (게임 쇼케이스는 저장소 루트의 **`/games/`** 폴더에서 따로 관리합니다.)

## 새 항목 추가 방법
1. **전자책 추가**: `data/site-data.js`의 `ebooks` 배열에 항목 추가 (표지 이미지는 `assets/ebooks/`에 넣고 경로 지정. 표지가 없으면 `cover`를 빈 문자열로 두면 타이포 표지가 자동 생성됨)
2. **소식·업데이트 추가**: `data/site-data.js`의 `news` 배열 맨 위에 날짜·카테고리·제목·요약 추가
3. **게임 추가/수정**: 저장소 루트의 `games/data/games-data.js` 수정 (게임 이미지·아이콘은 `games/assets/games/{slug}/`)

## GitHub Pages 배포
GitHub Pages 소스 브랜치는 **`gh-pages`** 입니다. `gh-pages` 브랜치에 푸시하면 `https://j6075082-ship-it.github.io/jongho/thessen/` 와 `https://j6075082-ship-it.github.io/jongho/games/` 에 자동으로 반영됩니다.
