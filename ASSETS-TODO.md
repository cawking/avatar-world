# V1.5 자산 생성 가이드 (ChatGPT DALL-E 3 수동 생성)

ChatGPT (DALL-E 3) 웹 UI 열고 — https://chatgpt.com

## 워크플로우

1. **새 채팅 열기** (ChatGPT)
2. **아래 "Style Preamble" 한 번 붙여넣고 → "이 스타일로 그림 그릴 거야. 다음 명령마다 같은 스타일 유지해줘"라고 말함**
3. **각 자산 prompt 하나씩 붙여넣음** (또는 batch로 "다음 5개를 같은 스타일로 만들어줘" + 5개 prompt)
4. **생성된 이미지 다운로드** → 지정된 파일 경로에 저장
5. **시작 권장 순서: M2.1 + M3.1 + M4.1 (캐릭터 1개 + home 배경 + 소파 1개) 먼저 → 스타일 검수 → OK면 나머지 batch**

전체 ~28개 자산.

---

## Style Preamble (모든 prompt 앞에 붙임)

```
Cute 2D cartoon illustration in the style of Toca Boca and Avatar World by Pazu Games.
Hand-drawn look, soft pastel colors (peach, mint, sky blue, butter yellow, blush pink).
Rounded shapes, large expressive eyes, simple but warm.
Single subject centered, no text or watermarks.
Kid-friendly, suitable for ages 7-9 Korean children's game.
PNG format, 1024x1024.
Background: transparent (unless specified otherwise — for backgrounds, solid scene).
```

---

## M2. Characters (8개)

저장 경로 공통: `/Users/MACPRO/avatar/public/assets/characters/base-{N}.png`

### M2.1 — base-1.png (여자아이, 7세)
```
A 7-year-old Korean girl character standing facing forward, full body view.
Long curly dark brown hair with a small bow, big round brown eyes, gentle smile.
Wearing a peach pastel hoodie and light blue jeans, white sneakers.
Light skin tone. Cute chibi proportions (slightly large head).
Standing pose, both arms slightly forward as if greeting.
Transparent background.
```

### M2.2 — base-2.png (남자아이, 8세)
```
An 8-year-old Korean boy character standing facing forward, full body view.
Short straight black hair, round black eyes, happy open smile showing teeth.
Wearing a sky blue striped t-shirt, gray shorts, red sneakers.
Light skin tone. Cute chibi proportions.
Standing pose, one hand raised waving.
Transparent background.
```

### M2.3 — base-3.png (엄마)
```
A young Korean mother in her early 30s, full body view.
Long straight black hair to shoulders, warm brown eyes, gentle motherly smile.
Wearing a coral pink sweater, beige skirt, comfortable flats.
Light skin tone. Slightly taller proportions than kid characters.
Standing pose, hands clasped in front.
Transparent background.
```

### M2.4 — base-4.png (아빠)
```
A young Korean father in his early 30s, full body view.
Short curly black hair, dark eyes behind round glasses, warm smile.
Wearing a gray button-up shirt, navy chinos, brown shoes.
Light skin tone. Tall proportions.
Standing pose, casual lean with hands in pockets.
Transparent background.
```

### M2.5 — base-5.png (할머니)
```
A kind Korean grandmother in her 60s, full body view.
Silver-gray hair in a neat bun, warm wrinkled smile, kind eyes.
Wearing a sage green cardigan over a white blouse, soft pink skirt, comfortable slippers.
Light skin tone with subtle laugh lines.
Standing pose, holding hands together at waist.
Transparent background.
```

### M2.6 — base-6.png (동생, 4세)
```
A 4-year-old Korean toddler, full body view, gender-neutral cute child.
Short brown hair, very round eyes, big happy smile.
Wearing a yellow t-shirt with a cartoon animal print, denim overalls, tiny sneakers.
Light skin tone. Very chibi proportions (largest head relative to body).
Standing pose, arms slightly out and up as if reaching for hug.
Transparent background.
```

### M2.7 — base-7.png (친구 남)
```
A 7-year-old boy character, friend type, full body view.
Short straight brown hair, hazel eyes wide with surprise, small "o" shaped mouth.
Wearing blue denim overalls over a white t-shirt, red sneakers.
Pale skin tone. Cute chibi proportions.
Standing pose, holding a small backpack strap.
Transparent background.
```

### M2.8 — base-8.png (친구 여)
```
A 7-year-old girl character, friend type, full body view.
Long auburn hair with volume, sparkling green eyes mid-wink, cheerful smile.
Wearing a light blue V-neck shirt, pink skirt, white sneakers with butterfly print.
Pale skin tone. Cute chibi proportions.
Standing pose, one hand up showing peace sign.
Transparent background.
```

---

## M3. Scene Backgrounds (3개)

저장 경로: `/Users/MACPRO/avatar/public/assets/rooms/{name}.png`
**배경은 1920x1080 landscape, solid (transparent 아님)**

### M3.1 — home.png
```
A cute illustrated children's home interior, landscape orientation 16:9, view from front.
Combined living room and bedroom in one wide scene.
Left side: cozy bedroom area with a small bed (peach pillows, mint comforter), bedside lamp, bookshelf with kid books.
Center: living area with a small pastel orange sofa, area rug with stars pattern, low coffee table.
Right side: TV on a stand, indoor plant in pot, window with morning sunlight.
Warm wooden floor, butter-yellow walls with simple decorations.
Empty spaces in middle for characters to stand/walk. No characters in image.
Toca Boca / Avatar World style, soft pastel colors, hand-drawn illustration.
1920x1080.
```

### M3.2 — kitchen.png
```
A cute illustrated children's kitchen interior, landscape orientation 16:9, view from front.
Left side: cartoon refrigerator (mint green, slightly rounded shape), with magnets and a child's drawing on door.
Center: kitchen island/table with cute bento boxes, fruit bowl, small flowers.
Right side: gas stove with a cute pink kettle on top, cabinets above, hanging utensils.
Backsplash with cute tile pattern. Wooden floor.
Korean kitchen elements: a small rice cooker on counter, chopsticks, kimchi jar.
Empty central space for characters. No characters in image.
Toca Boca / Avatar World style, soft pastel colors, hand-drawn illustration.
1920x1080.
```

### M3.3 — bathroom.png
```
A cute illustrated children's bathroom interior, landscape orientation 16:9, view from front.
Left side: white claw-foot bathtub with rubber ducky floating in bubbles, blue tiles around.
Center: floor with cute bath mat (cloud pattern), low stool, towel rack with pastel towels.
Right side: sink with mirror above (reflecting cute ceiling lamp), toothbrush holder with two toothbrushes, soap dispenser shaped like an animal.
Toilet at far right with cute lid cover.
Mint green walls with bubble pattern wallpaper, white wainscoting bottom.
Empty central walking space. No characters in image.
Toca Boca / Avatar World style, soft pastel colors, hand-drawn illustration.
1920x1080.
```

---

## M4. Interactive Objects (17개)

각 1024x1024, **transparent 배경 필수** (장면 위에 얹어지므로).

### Home objects (5)

저장 경로: `/Users/MACPRO/avatar/public/assets/objects/home/{name}.png`

#### M4.1 — sofa.png
```
Cute cartoon orange pastel sofa, three-cushion, with two small pillows (cream and mint), small white legs.
Side view at 3/4 angle. Toca Boca style, soft pastel illustration. Transparent background.
```

#### M4.2 — bed.png
```
Cute kid's bed with peach pillow, mint comforter folded down, wooden frame with stars carved on headboard.
Side view at 3/4 angle. Toca Boca style. Transparent background.
```

#### M4.3 — tv.png
```
Cute cartoon vintage CRT television on a small wooden stand, screen showing a colorful cartoon image.
Antenna on top. Front view. Toca Boca style. Transparent background.
```

#### M4.4 — bookshelf.png
```
Cute small wooden bookshelf with 3 shelves, filled with colorful children's books and a small stuffed bunny on top.
Front view. Toca Boca style. Transparent background.
```

#### M4.5 — plant.png
```
Cute potted indoor plant, large green leaves (monstera-style), terracotta pot with smile face painted on it.
Front view. Toca Boca style. Transparent background.
```

### Kitchen objects (6)

저장 경로: `/Users/MACPRO/avatar/public/assets/objects/kitchen/{name}.png`

#### M4.6 — fridge.png
```
Cute mint-green cartoon refrigerator, slightly rounded shape, two doors (top freezer + bottom fridge).
Front view. A magnet of a smiley face on front. Toca Boca style. Transparent background.
```

#### M4.7 — stove.png
```
Cute cartoon gas stove with 4 burners (knobs in pastel), white surface, small oven below.
Front view. Toca Boca style. Transparent background.
```

#### M4.8 — kimchi.png
```
Cute jar of kimchi, glass jar with cartoon kimchi pieces visible inside, red and white colors.
Cute label on front saying "김치" in cute Korean handwriting. Front view. Toca Boca style. Transparent background.
```

#### M4.9 — ramen.png
```
Cute bowl of Korean ramen, white bowl with cartoon noodles, egg, green onions floating, steam rising.
Top-down 3/4 view. Toca Boca style. Transparent background.
```

#### M4.10 — tteokbokki.png
```
Cute plate of Korean tteokbokki, red sauce with white rice cake pieces (tteok), fish cake slices, cute steam.
Top-down 3/4 view. Toca Boca style. Transparent background.
```

#### M4.11 — kettle.png
```
Cute pink cartoon tea kettle with curved spout and round handle, small steam coming from spout.
Side view. Toca Boca style. Transparent background.
```

### Bathroom objects (5)

저장 경로: `/Users/MACPRO/avatar/public/assets/objects/bathroom/{name}.png`

#### M4.12 — bathtub.png
```
Cute white claw-foot bathtub filled with blue bubbly water, yellow rubber duck floating, bubbles overflowing.
Side view at 3/4 angle. Toca Boca style. Transparent background.
```

#### M4.13 — sink.png
```
Cute white pedestal sink with chrome faucet, water drop on faucet, small soap dispenser shaped like a duck on the side.
Front view. Toca Boca style. Transparent background.
```

#### M4.14 — toilet.png
```
Cute white toilet with closed lid that has a cartoon cat face printed on it.
Side view at 3/4 angle. Toca Boca style. Transparent background.
```

#### M4.15 — toothbrush.png
```
Cute toothbrush holder with two toothbrushes (one pink, one blue), small tube of toothpaste leaning beside.
Front view. Toca Boca style. Transparent background.
```

#### M4.16 — towel.png
```
Cute folded pastel towel stack (3 towels: peach, mint, butter yellow), small flower decoration on top.
Front view. Toca Boca style. Transparent background.
```

---

## M5. SFX (Freesound CC0, 12개)

https://freesound.org 가입 → CC0 라이선스 필터 → 검색 → 다운로드

저장 경로: `/Users/MACPRO/avatar/public/assets/sfx/{name}.mp3`

| 파일명 | 검색어 | 용도 | 길이 |
|--------|--------|------|------|
| sit.mp3 | "cushion squish" or "sit down soft" | 소파 앉기 | 1초 |
| sleep.mp3 | "gentle snore" or "yawn" | 침대 잠자기 | 2초 |
| eat.mp3 | "munch" or "chomp" | 음식 먹기 | 1초 |
| tv.mp3 | "TV power on" or "click" | TV 켜기 | 1초 |
| water.mp3 | "water tap" or "faucet" | 세면대 | 1초 |
| bell.mp3 | "gentle ding" or "kid chime" | 버튼 탭 | 0.5초 |
| splash.mp3 | "bath splash" or "water splash big" | 욕조 | 2초 |
| brush.mp3 | "toothbrush brushing" | 칫솔 | 2초 |
| flush.mp3 | "toilet flush" | 변기 | 3초 |
| fridge-open.mp3 | "fridge door open" | 냉장고 | 1초 |
| kitchen-sizzle.mp3 | "stove sizzle" or "frying pan" | 가스레인지 | 2초 |
| kettle.mp3 | "kettle whistle" | 주전자 | 2초 |

---

## 진행률 체크

총 자산: 28개 PNG + 12개 mp3 = 40개

- [ ] M2.1 base-1 (여자아이)
- [ ] M2.2 base-2 (남자아이)
- [ ] M2.3 base-3 (엄마)
- [ ] M2.4 base-4 (아빠)
- [ ] M2.5 base-5 (할머니)
- [ ] M2.6 base-6 (동생)
- [ ] M2.7 base-7 (친구 남)
- [ ] M2.8 base-8 (친구 여)
- [ ] M3.1 home.png (집 배경)
- [ ] M3.2 kitchen.png (주방 배경)
- [ ] M3.3 bathroom.png (욕실 배경)
- [ ] M4.1~M4.5 home objects (5)
- [ ] M4.6~M4.11 kitchen objects (6)
- [ ] M4.12~M4.16 bathroom objects (5)
- [ ] M5 SFX (12)

자산 일부만 있어도 코드는 작동 (해당 자산은 broken image). 우선순위: **M2.1 + M3.1 + M4.1** 먼저 → 스타일 확인 → 나머지 batch.
