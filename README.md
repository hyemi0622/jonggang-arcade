# 아이고, 종강이야!

30초 안에 장난감 주먹으로 정강이를 10번 맞히는 모바일 브라우저 게임입니다. 교수님이 칠판을 볼 때 조준점이나 발사 버튼을 탭하면 한 발, 꾹 누르면 연사합니다. 교수님은 예고 없이 돌아봅니다. 정면을 보는데 발사하거나 주먹이 날아가는 중에 돌아보면 시험지에 C-가 찍힙니다. 연속 명중은 콤보가 되고, 최고 기록과 소리 설정은 브라우저에 저장됩니다.

## 실행과 배포

- 로컬에서는 이 폴더의 `index.html`을 브라우저로 엽니다.
- GitHub Pages에서는 이 폴더의 **내용 전체**를 저장소의 기본 브랜치 루트에 올립니다. `assets` 폴더와 `.nojekyll`도 포함합니다.
- 저장소의 **Settings → Pages**에서 **Deploy from a branch**를 선택하고 기본 브랜치와 **/ (root)**를 지정합니다. 배포가 완료되면 Pages에 표시된 주소를 카카오톡에서 공유할 수 있습니다. [GitHub Pages 배포 설정](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## 그래픽 제작 기록

ImageGen에서 강의실 배경과 교수님 동작 두 장을 생성했습니다. 웹용으로 저장한 파일은 `assets/lecture-room.webp`와 `assets/lecturer.webp`입니다.

<details>
<summary>사용한 이미지 프롬프트</summary>

Use case: illustration-story. Create a portrait 3:4 polished illustrated game background of a real-looking contemporary Korean university lecture room, natural proportions, hand-painted editorial animation background, subtle textures and some clean linework, grounded architecture and neutral color. It is a bright white room, white painted walls taking most of upper half, softly lit drop ceiling, broad dark green blank blackboard on front wall centered-left between 26% and 52% image height, tall daylight windows to right, gray-beige continuous commercial vinyl floor with consistent perspective. Calm pale oak and neutral gray colors. No purple or pink color cast, no pixel art, no fantasy. Camera from behind and slightly to the side of the player at seated eye height, level with floor. Very specific composition: keep center-x 58%, from y=36% to y=70%, CLEAR and completely unoccupied for a separate standing lecturer sprite, whose shoes will be composited on floor at x=58%, y=70%. No desks or chairs in the open center aisle separating front and back. Only peripheral empty classroom tables at far left and right edges. In the immediate foreground at bottom left from x=4% to x=49%, y=71% to bottom, draw exactly one Korean college student seated naturally in a charcoal molded classroom chair, seen three-quarter from behind, gaze toward front board, adult proportions, natural dark short hair and washed denim-blue sweatshirt, partially visible forearms. Their right hand rests on the right edge of the pale oak desk as if ready to use a small toy, at x=43%, y=85%. Both feet can be obscured by classroom furniture, grounded chair legs. Show the chair and body as one coherent silhouette, integrated in the room. Do not show a toy, weapon or any other person. Keep bottom-right quarter visually quiet, with floor to accommodate a separate game control. No captions, lettering, badges or interface. Clean sophisticated ordinary campus material, very light and airy, no ornamental distractions.

Use case: illustration-story. Asset: transparent two-frame sprite strip for a mobile game set in a bright real Korean university classroom. True alpha background throughout. Wide landscape canvas with exactly two full-length depictions of the SAME original Korean male middle-aged lecturer, 50s, black straight hair subtly greying at temples and black rectangular glasses, light dusty-blue button-down shirt tucked into charcoal trousers, brown belt, dark-brown loafers. Realistic adult anatomy and natural restrained features, stylized refined editorial animated illustration with soft shading and fine linework, warm neutral daylight, no pixel art, no thick comic outlines. LEFT cell, centered at 26% image width, lecturer faces away towards the left in a clear three-quarter back view, one hand raised loosely holding a short white piece of chalk at shoulder height. RIGHT cell, centered at 75% image width, same lecturer turns to face us at the same standing position, same feet height and size, eyebrows drawn slightly together, hand with chalk lowered. Left and right sprites clearly separate horizontally with at least 15% canvas transparent gutter in center. Equal height both figures, from top 8% to bottom 93%, heads and shoes fully inside both frames. No background or floor shadows, no extra objects, no text, no sprite dividers, no pose labels, no drop shadow.

</details>
