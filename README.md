# 아이고, 종강이야!

30초 안에 장난감 주먹으로 정강이를 20번 맞히는 모바일 브라우저 게임입니다. 교수님이 칠판을 볼 때 조준점이나 발사 버튼을 탭하면 한 발, 꾹 누르면 연사합니다. 교수님은 무작위 간격으로 예고 없이 돌아봅니다. 정면을 보는데 발사하거나 주먹이 날아가는 중에 돌아보면 시험지에 C-가 찍힙니다. 배경음은 수업 중에만 재생되며 소리 설정은 브라우저에 저장됩니다.

## 실행과 배포

- 로컬에서는 이 폴더의 `index.html`을 브라우저로 엽니다.
- GitHub Pages에서는 이 폴더의 **내용 전체**를 저장소의 기본 브랜치 루트에 올립니다. `assets` 폴더와 `.nojekyll`도 포함합니다.
- 저장소의 **Settings → Pages**에서 **Deploy from a branch**를 선택하고 기본 브랜치와 **/ (root)**를 지정합니다. 배포가 완료되면 Pages에 표시된 주소를 카카오톡에서 공유할 수 있습니다. [GitHub Pages 배포 설정](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## 그래픽

강의실과 캐릭터의 픽셀 그림은 `scene.js`에서 Canvas로 그립니다.

한글 픽셀 글꼴은 [Galmuri11](https://github.com/quiple/galmuri)을 사용합니다. 웹용 파일은 게임에 필요한 글자만 담았으며 라이선스는 `assets/Galmuri-OFL.txt`에 있습니다.
