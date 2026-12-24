# Картинки для комиксов: промпты для ChatGPT

Одна картинка — это весь комикс: 5 кадров и украшение. Текста на ней быть не должно: реплики, озвучку и перевод сайт добавит сам.

Начните с одного комикса и посмотрите, нравится ли результат. Остальные 13 можно делать постепенно: пока картинки нет, комикс показывает героиню, вырезанную из ваших двух картинок.

## Что делать

1. Откройте новый чат в ChatGPT. Прикрепите две свои картинки, чтобы он видел стиль.
2. Скопируйте и отправьте «Стиль» (ниже).
3. Скопируйте и отправьте промпт первого комикса.
4. Проверьте картинку: 6 одинаковых квадратов (2 в ряд, 3 ряда), текста нет, героиня похожа. Если что-то не так, отправьте фразу из раздела «Если получилось не так».
5. Скачайте картинку и назовите её, как написано над промптом, например `c01.png`. Подходят png, jpg и webp.
6. Положите файл в папку `frontend/src/comics` внутри проекта.
7. Напишите мне. Я проверю, как реплики легли на картинку, поправлю их места и уменьшу размер файла.

Все комиксы делайте в одном чате: так героиня меньше меняется.

## Стиль (отправить первым)

```text
I am making a series of comic pages. Use the two attached images as the style and character reference for every page. Do not draw anything yet, just remember these rules.

STYLE: cute modern anime / webtoon illustration, clean dark brown outlines, soft cel shading, pastel pink and lilac palette, cozy room with a window and green plants, soft glow, high detail.

HEROINE (the same in every panel): young woman, very long wavy dark brown hair, messy bun on top with a pink scrunchie, loose strands at the face, big brown eyes, light blush, oversized pink hoodie. When I say "headphones", they are pink over-ear headphones. Her laptop is purple with a pink bunny on the lid.
DAUGHTER: small girl, about 4 years old, the same dark brown hair in two little buns with pink ties, cream T-shirt.
CAT: chubby grey-and-white cat with closed smiling eyes.

PAGE LAYOUT (always exactly the same): portrait image, 1024x1536. A strict grid of 2 columns and 3 rows: six equal square frames of the same size, straight thin white gutters, no outer border, nothing crosses from one frame to another.
Frames 1 to 5 are the story. Frame 6 (bottom right) is a decoration: pink headphones, small hearts and the sleeping cat on a pink blanket.

COMPOSITION OF FRAMES 1 TO 5: the heroine is drawn from the waist up in the LOWER HALF of the frame, close to the side I name. The top 40% of the frame and the opposite side are only calm, slightly blurred background. I will put my own speech bubbles there.

VERY IMPORTANT: no text at all. No letters, no numbers, no speech bubbles, no captions, no signs, no logos. Screens and papers are blank or show only simple icons.

Reply "OK" and wait for the first page.
```

## Если получилось не так

- Есть текст или облачка: `Remove all text, letters and speech bubbles. Keep everything else the same.`
- Кадры разного размера: `Redraw as a strict grid: 2 columns, 3 rows, six equal squares, 1024x1536. Keep the same scenes.`
- Героиня слишком большая: `In every frame move the heroine to the lower half and keep the top 40% as empty background.`
- Героиня не похожа: `Make the heroine exactly like in the first reference image: same hair, scrunchie and pink hoodie.`

## Промпты

### 1. My First Day — Мой первый день (день 1)

Сохранить как `frontend/src/comics/c01.png`

```text
Draw page 1 of the series. Same style, same characters, same layout: portrait 1024x1536, six equal square frames in 2 columns and 3 rows. No text, no letters, no speech bubbles.

Frame 1 (top left): heroine on the LEFT side, wearing pink headphones, laughing happily, one fist raised, laptop in front of her; bright morning.
Frame 2 (top right): heroine on the RIGHT side, hands clasped under her chin, big shining eyes, delighted.
Frame 3 (middle left): heroine on the LEFT side, leaning to her laptop, surprised curious smile, looking at the screen.
Frame 4 (middle right): heroine on the RIGHT side, worried face, one sweat drop, hands on the desk, thinking hard.
Frame 5 (bottom left): heroine on the LEFT side, both arms stretched up in joy, eyes closed, big laugh, grey-and-white cat sleeping on the desk; warm sunset light.
Frame 6 (bottom right): decoration only, pink headphones, small hearts, the cat asleep on a pink blanket.

In frames 1 to 5 keep the top 40% and the opposite side as empty blurred background.
```

### 2. The Lost Password — Потерянный пароль (день 2)

Сохранить как `frontend/src/comics/c02.png`

```text
Draw page 2 of the series. Same style, same characters, same layout: portrait 1024x1536, six equal square frames in 2 columns and 3 rows. No text, no letters, no speech bubbles.

Frame 1 (top left): heroine on the LEFT side, pink headphones, calm friendly smile, typing on the laptop.
Frame 2 (top right): heroine on the RIGHT side, shocked, round eyes, small open mouth, hand near her face.
Frame 3 (middle left): heroine on the LEFT side, kind smile, looking at the laptop screen, pointing at it with one finger.
Frame 4 (middle right): heroine on the RIGHT side, eyes closed, happy smile, typing on the laptop, small hearts around.
Frame 5 (bottom left): heroine on the LEFT side, cozy break at home, holding a pink mug with a bunny, happy closed eyes, cat next to her.
Frame 6 (bottom right): decoration only, pink headphones, small hearts, the cat asleep on a pink blanket.

In frames 1 to 5 keep the top 40% and the opposite side as empty blurred background.
```

### 3. My Cat Is Helping — Моя кошка помогает (день 3)

Сохранить как `frontend/src/comics/c03.png`

```text
Draw page 3 of the series. Same style, same characters, same layout: portrait 1024x1536, six equal square frames in 2 columns and 3 rows. No text, no letters, no speech bubbles.

Frame 1 (top left): heroine on the LEFT side, pink headphones, stressed busy face, sweat drop, typing fast, the grey-and-white cat sleeping beside the laptop.
Frame 2 (top right): heroine on the RIGHT side, pink headphones, focused gentle look at the laptop.
Frame 3 (middle left): heroine on the LEFT side, panicking, both hands stretched forward, while the grey-and-white cat walks across the laptop keyboard.
Frame 4 (middle right): heroine on the RIGHT side, embarrassed, looking over the top of the laptop, sweat drop, the cat sits proudly next to her.
Frame 5 (bottom left): heroine on the LEFT side, laughing with closed eyes, hugging the grey-and-white cat; cozy home.
Frame 6 (bottom right): decoration only, pink headphones, small hearts, the cat asleep on a pink blanket.

In frames 1 to 5 keep the top 40% and the opposite side as empty blurred background.
```

### 4. Where Is My Package? — Где моя посылка? (день 4)

Сохранить как `frontend/src/comics/c04.png`

```text
Draw page 4 of the series. Same style, same characters, same layout: portrait 1024x1536, six equal square frames in 2 columns and 3 rows. No text, no letters, no speech bubbles.

Frame 1 (top left): heroine on the LEFT side, pink headphones, startled worried face, looking at the laptop.
Frame 2 (top right): heroine on the RIGHT side, eyes closed, calm face, hand on her chest, breathing deeply.
Frame 3 (middle left): heroine on the LEFT side, pink headphones, searching something on the laptop, curious smile.
Frame 4 (middle right): heroine on the RIGHT side, amazed and glad, hands near her cheeks, a cardboard parcel floating in a small thought cloud without text.
Frame 5 (bottom left): heroine on the LEFT side, both arms up, big happy laugh, a small gift box with a ribbon on the desk.
Frame 6 (bottom right): decoration only, pink headphones, small hearts, the cat asleep on a pink blanket.

In frames 1 to 5 keep the top 40% and the opposite side as empty blurred background.
```

### 5. The Green Dress — Зелёное платье (день 5)

Сохранить как `frontend/src/comics/c05.png`

```text
Draw page 5 of the series. Same style, same characters, same layout: portrait 1024x1536, six equal square frames in 2 columns and 3 rows. No text, no letters, no speech bubbles.

Frame 1 (top left): heroine on the LEFT side, pink headphones, worried look, holding a green dress in one hand.
Frame 2 (top right): heroine on the RIGHT side, kind attentive smile, typing on the laptop.
Frame 3 (middle left): heroine on the LEFT side, detective mood: holding a magnifying glass, eyes wide with surprise, a green dress on a hanger behind her.
Frame 4 (middle right): heroine on the RIGHT side, hand on her chest, warm understanding smile, a pair of glasses on the desk.
Frame 5 (bottom left): heroine on the LEFT side, evening at home, hugging her little daughter, both smiling with closed eyes.
Frame 6 (bottom right): decoration only, pink headphones, small hearts, the cat asleep on a pink blanket.

In frames 1 to 5 keep the top 40% and the opposite side as empty blurred background.
```

### 6. Two Payments — Два платежа (день 8)

Сохранить как `frontend/src/comics/c06.png`

```text
Draw page 6 of the series. Same style, same characters, same layout: portrait 1024x1536, six equal square frames in 2 columns and 3 rows. No text, no letters, no speech bubbles.

Frame 1 (top left): heroine on the LEFT side, pink headphones, shocked and worried, two identical bank cards on the desk.
Frame 2 (top right): heroine on the RIGHT side, calm closed eyes, hand on her chest, one sweat drop.
Frame 3 (middle left): heroine on the LEFT side, pink headphones, typing on the laptop, focused, small smile.
Frame 4 (middle right): heroine on the RIGHT side, happy closed eyes, thumbs up over the laptop, golden coins sparkling.
Frame 5 (bottom left): heroine on the LEFT side, sunset light, holding a pink bunny mug, relaxed happy smile, cat sleeping next to her.
Frame 6 (bottom right): decoration only, pink headphones, small hearts, the cat asleep on a pink blanket.

In frames 1 to 5 keep the top 40% and the opposite side as empty blurred background.
```

### 7. Off and On Again — Выключить и включить (день 9)

Сохранить как `frontend/src/comics/c07.png`

```text
Draw page 7 of the series. Same style, same characters, same layout: portrait 1024x1536, six equal square frames in 2 columns and 3 rows. No text, no letters, no speech bubbles.

Frame 1 (top left): heroine on the LEFT side, pink headphones, puzzled, hand on her chin, a big smartphone with a cute snail on its screen beside her.
Frame 2 (top right): heroine on the RIGHT side, friendly smile, pointing up with one finger as if giving the first step, laptop in front.
Frame 3 (middle left): heroine on the LEFT side, very surprised, big round eyes, holding a smartphone.
Frame 4 (middle right): heroine on the RIGHT side, gentle smile, pointing down with one finger, one sweat drop.
Frame 5 (bottom left): heroine on the LEFT side, laughing out loud, holding a phone that shows a photo of a ginger cat.
Frame 6 (bottom right): decoration only, pink headphones, small hearts, the cat asleep on a pink blanket.

In frames 1 to 5 keep the top 40% and the opposite side as empty blurred background.
```

### 8. The Wedding Dress — Свадебное платье (день 10)

Сохранить как `frontend/src/comics/c08.png`

```text
Draw page 8 of the series. Same style, same characters, same layout: portrait 1024x1536, six equal square frames in 2 columns and 3 rows. No text, no letters, no speech bubbles.

Frame 1 (top left): heroine on the LEFT side, pink headphones, excited, hands clasped, eyes sparkling, a white wedding dress in a small dream cloud.
Frame 2 (top right): heroine on the RIGHT side, hand on her heart, promising smile.
Frame 3 (middle left): heroine on the LEFT side, worried, looking at a round wall clock without numbers; evening light.
Frame 4 (middle right): heroine on the RIGHT side, pink headphones, joyful, fist raised; evening light.
Frame 5 (bottom left): heroine on the LEFT side, at home, touched to happy tears, looking at a tablet with a photo of a bride, cat next to her.
Frame 6 (bottom right): decoration only, pink headphones, small hearts, the cat asleep on a pink blanket.

In frames 1 to 5 keep the top 40% and the opposite side as empty blurred background.
```

### 9. An Angry Customer — Сердитый клиент (день 11)

Сохранить как `frontend/src/comics/c09.png`

```text
Draw page 9 of the series. Same style, same characters, same layout: portrait 1024x1536, six equal square frames in 2 columns and 3 rows. No text, no letters, no speech bubbles.

Frame 1 (top left): heroine on the LEFT side, pink headphones, scared and worried, leaning back from the laptop, red angry cloud scribbles coming out of the screen.
Frame 2 (top right): heroine on the RIGHT side, eyes closed, very calm, hand on her chest, soft light around her.
Frame 3 (middle left): heroine on the LEFT side, pink headphones, soft caring look, typing gently.
Frame 4 (middle right): heroine on the RIGHT side, happy closed eyes, smiling at the laptop, sparkles.
Frame 5 (bottom left): heroine on the LEFT side, sunset light, holding a pink bunny mug, proud peaceful smile, cat sleeping next to her.
Frame 6 (bottom right): decoration only, pink headphones, small hearts, the cat asleep on a pink blanket.

In frames 1 to 5 keep the top 40% and the opposite side as empty blurred background.
```

### 10. The Magic Words — Волшебные слова (день 15)

Сохранить как `frontend/src/comics/c10.png`

```text
Draw page 10 of the series. Same style, same characters, same layout: portrait 1024x1536, six equal square frames in 2 columns and 3 rows. No text, no letters, no speech bubbles.

Frame 1 (top left): heroine on the LEFT side, unhappy face, finger crossing in front of her as if saying no, sweat drop.
Frame 2 (top right): heroine on the RIGHT side, pink headphones, polite sweet smile, typing on the laptop.
Frame 3 (middle left): heroine on the LEFT side, sad and shocked, looking at a broken pink cup.
Frame 4 (middle right): heroine on the RIGHT side, hand on her chest, kind smile, a new pink cup in a gift box on the desk.
Frame 5 (bottom left): heroine on the LEFT side, at home, her little daughter reaches for a plate of cookies, she smiles and holds one cookie.
Frame 6 (bottom right): decoration only, pink headphones, small hearts, the cat asleep on a pink blanket.

In frames 1 to 5 keep the top 40% and the opposite side as empty blurred background.
```

### 11. The Travelling Box — Коробка-путешественница (день 16)

Сохранить как `frontend/src/comics/c11.png`

```text
Draw page 11 of the series. Same style, same characters, same layout: portrait 1024x1536, six equal square frames in 2 columns and 3 rows. No text, no letters, no speech bubbles.

Frame 1 (top left): heroine on the LEFT side, pink headphones, puzzled, hand on her chin, an empty doormat in a small thought cloud.
Frame 2 (top right): heroine on the RIGHT side, shocked, leaning to the laptop, a cardboard box with a tiny beret in a small cloud near the Eiffel Tower.
Frame 3 (middle left): heroine on the LEFT side, amazed, looking at a cute map with a dotted route and a small smiling cardboard box.
Frame 4 (middle right): heroine on the RIGHT side, pink headphones, relieved smile, typing on the laptop, a small delivery van toy on the desk.
Frame 5 (bottom left): heroine on the LEFT side, sunset light, holding a pink bunny mug, dreaming happily, a travelling cardboard box with postcards and stickers without text, cat next to her.
Frame 6 (bottom right): decoration only, pink headphones, small hearts, the cat asleep on a pink blanket.

In frames 1 to 5 keep the top 40% and the opposite side as empty blurred background.
```

### 12. The Night Shift — Ночная смена (день 17)

Сохранить как `frontend/src/comics/c12.png`

```text
Draw page 12 of the series. Same style, same characters, same layout: portrait 1024x1536, six equal square frames in 2 columns and 3 rows. No text, no letters, no speech bubbles.

Frame 1 (top left): heroine on the LEFT side, night, dark purple room, moon in the window, pink headphones, very sleepy, yawning at the laptop.
Frame 2 (top right): heroine on the RIGHT side, night, pink headphones, sleepy but kind smile, typing.
Frame 3 (middle left): heroine on the LEFT side, night, worried, hand near her mouth, looking at the laptop, sweat drop.
Frame 4 (middle right): heroine on the RIGHT side, night, pink headphones, joyful laugh, fist raised, stars.
Frame 5 (bottom left): heroine on the LEFT side, bright morning at home, she is very sleepy in bed under a pink blanket, her little daughter hugs her happily, cat on the bed.
Frame 6 (bottom right): decoration only, pink headphones, small hearts, the cat asleep on a pink blanket.

In frames 1 to 5 keep the top 40% and the opposite side as empty blurred background.
```

### 13. Turn It On! — Включи её! (день 24)

Сохранить как `frontend/src/comics/c13.png`

```text
Draw page 13 of the series. Same style, same characters, same layout: portrait 1024x1536, six equal square frames in 2 columns and 3 rows. No text, no letters, no speech bubbles.

Frame 1 (top left): heroine on the LEFT side, pink headphones, friendly smile, typing on the laptop, a dark table lamp in a small thought cloud.
Frame 2 (top right): heroine on the RIGHT side, thinking, one finger up, idea sparkles.
Frame 3 (middle left): heroine on the LEFT side, pink headphones, calm, waiting patiently, chin on her hand.
Frame 4 (middle right): heroine on the RIGHT side, laughing with both arms up, a glowing table lamp and an open cardboard box with a cable.
Frame 5 (bottom left): heroine on the LEFT side, evening at home, shocked face in front of a black laptop screen, her little daughter holds an unplugged cable and giggles, cat next to them.
Frame 6 (bottom right): decoration only, pink headphones, small hearts, the cat asleep on a pink blanket.

In frames 1 to 5 keep the top 40% and the opposite side as empty blurred background.
```

### 14. The Best Agent — Лучший сотрудник (день 25)

Сохранить как `frontend/src/comics/c14.png`

```text
Draw page 14 of the series. Same style, same characters, same layout: portrait 1024x1536, six equal square frames in 2 columns and 3 rows. No text, no letters, no speech bubbles.

Frame 1 (top left): heroine on the LEFT side, pink headphones, shocked, a huge tower of pink cups behind her.
Frame 2 (top right): heroine on the RIGHT side, pink headphones, quick and focused, typing on the laptop.
Frame 3 (middle left): heroine on the LEFT side, happy closed eyes, hand on her chest, ten neat pink cups on the desk.
Frame 4 (middle right): heroine on the RIGHT side, overjoyed, hands on her cheeks, sparkling eyes, a golden star medal and confetti.
Frame 5 (bottom left): heroine on the LEFT side, evening at home, hugging her little daughter proudly, cat next to them, hearts around.
Frame 6 (bottom right): decoration only, pink headphones, small hearts, the cat asleep on a pink blanket.

In frames 1 to 5 keep the top 40% and the opposite side as empty blurred background.
```
