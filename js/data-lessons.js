// ПОДРОБНЫЕ ОБЪЯСНЕНИЯ грамматики: маленькие шаги, простые слова, после шага — вопрос на понимание.
// Краткая таблица из data-grammar.js / data-chunks.js (theory) остаётся в конце урока как шпаргалка.
//
// Формат:
//   @ g1                                   урок
//   # Заголовок шага
//   Обычная строка — абзац. **жирный**, *английский*
//   = Кто: I + Помощник: am + Кто я: an agent. => Я агент.     кирпичики предложения
//   > English = перевод                    пример с озвучкой
//   x Wrong => Right | почему              ошибка и как правильно (почему — необязательно)
//   | A | B                                строка таблицы (первая — заголовок)
//   - пункт списка
//   ~ подсказка от Мими
//   ? вопрос :: вариант / *верный / вариант :: объяснение
(function () {
  const TEXT = `
@ g1
# Зачем нужно маленькое слово am / is / are
По-русски мы говорим: «Я агент». Два слова — и всё понятно. А в английском так нельзя. Между «я» и «агент» нужен **мостик**. Без него предложение разваливается.
Этот мостик — глагол **to be** (быть). Представьте, что вы говорите: «Я **есть** агент», «Заказ **есть** готов». По-русски звучит смешно, а по-английски это правильно.
= Кто: I + Мостик: am + Кто я: an agent. => Я агент.
= Кто: Your order + Мостик: is + Какой: ready. => Ваш заказ готов.
x I agent. => I am an agent. | Забыли мостик.
~ Проверяйте себя так: если в русском предложении **нет глагола** («Я дома», «Доставка бесплатная»), в английском почти всегда нужен am, is или are.
? Как сказать «Доставка бесплатная»? :: Shipping free. / *Shipping is free. / Shipping be free. :: В русском глагола нет, значит, ставим мостик is.
# Какой мостик выбрать
Мостиков три. Какой взять, зависит от того, **о ком** мы говорим.
| Кто | Мостик | Коротко
| I (я) | am | I'm
| he (он), she (она), it (это, предмет) | is | he's, she's, it's
| you (вы), we (мы), they (они) | are | you're, we're, they're
Слова *I, he, she* легко узнать. А если это «заказ» или «заказы»? Просто замените слово:
- the order (один заказ) → это **it** → *is*
- the orders (много заказов) → это **they** → *are*
> I'm happy to help. = Я рада помочь.
> The link is here. = Ссылка здесь.
> Your items are ready. = Ваши товары готовы.
~ Один предмет — **is**. Много предметов — **are**. А **am** дружит только с I.
? Your photos ___ here. :: am / is / *are :: Photos — это «они», много. Значит, are.
# Как сказать «не» и как спросить с to be
Чтобы сказать «не», поставьте **not** сразу после мостика.
= Кто: The link + Мостик: is + Не: not + Какая: safe. => Ссылка небезопасная.
Коротко: *is not* → **isn't**, *are not* → **aren't**. А у I коротко так: **I'm not**.
Чтобы спросить, поменяйте местами первые два кирпичика. Мостик прыгает вперёд:
= Кто: You + Мостик: are + Какой: ready. => Вы готовы.
= Мостик: Are + Кто: you + Какой: ready? => Вы готовы?
> Is the app free? = Приложение бесплатное?
> I'm not sure. = Я не уверена.
? Спросите: «Это ваш заказ?» :: This is your order? / *Is this your order? / Are this your order? :: Мостик выходит вперёд. This — один предмет, поэтому is.
# Обычные действия: Present Simple
Теперь возьмём настоящие действия: работать, открывать, стоить. Если это происходит **всегда, часто или обычно**, нужно время Present Simple. Оно самое простое: берём глагол из словаря и ничего с ним не делаем.
= Кто: We + Действие: help + Кому: customers. => Мы помогаем клиентам.
Мостик тут **не нужен**: действие уже есть.
x I am work in support. => I work in support. | Либо мостик, либо действие. Вместе они в этом времени не стоят.
> I work in support. = Я работаю в поддержке.
> Refunds take 5 days. = Возврат занимает 5 дней.
Слова-подсказки: **always** (всегда), **usually** (обычно), **often** (часто), **every day** (каждый день).
? Как сказать «Мы отвечаем быстро»? :: *We answer quickly. / We are answer quickly. / We is answer quickly. :: Answer — это действие. Мостик ему не нужен.
# Хвостик -s
Если действие делает **он, она или оно (один предмет)**, у глагола вырастает хвостик **-s**.
| Кто | Действие
| I, you, we, they | work
| he, she, it | work**s**
> The app works well. = Приложение хорошо работает.
> It costs $10. = Это стоит 10 долларов.
> She helps customers. = Она помогает клиентам.
У некоторых слов хвостик чуть длиннее: go → go**es**, fix → fix**es**, try → tr**ies**. А have меняется целиком: **has**.
x The customer want a refund. => The customer wants a refund. | Клиент один, это «он или она». Нужен хвостик.
? The website ___ slowly. :: open / *opens / are open :: Сайт один, это it. Поэтому opens.
# Помощники do и does
Глаголы-действия сами не умеют задавать вопросы и говорить «не». Они зовут **помощника**.
- для I, you, we, they помощник **do**
- для he, she, it помощник **does**
В вопросе помощник встаёт **в самое начало**:
= Помощник: Do + Кто: you + Действие: have + Что: an account? => У вас есть аккаунт?
= Помощник: Does + Кто: the app + Действие: work? => Приложение работает?
В отрицании помощник встаёт **перед действием** вместе с not: **don't** или **doesn't**.
= Кто: The app + Помощник + не: doesn't + Действие: open. => Приложение не открывается.
~ Хвостик **-s** только один! Помощник do**es** забрал его себе, поэтому глагол остаётся без хвостика.
x Does the app works? => Does the app work? | Хвостик уже у does.
? It ___ work. (не работает) :: don't / isn't / *doesn't :: It — это «оно», помощник does. Плюс not = doesn't.
# Собираем всё вместе
Перед тем как написать предложение, задайте себе два вопроса:
- Есть ли **действие**? Нет → мостик am, is, are. Есть → просто глагол.
- **Кто** это делает? Один предмет или человек (he, she, it) → хвостик -s или помощник does.
> I'm a support agent. I help customers every day. = Я агент поддержки. Я каждый день помогаю клиентам.
> The button is blue. It opens the menu. = Кнопка синяя. Она открывает меню.
> We don't charge any fees. = Мы не берём комиссию.
? Где всё правильно? :: She is work here. / *She works here. / She work here. :: Есть действие work, значит, мостик не нужен. She — значит, хвостик -s.

@ g2
# Почему нельзя просто поднять голос
По-русски вопрос делают голосом: «Вы получили письмо.» → «Вы получили письмо?» Слова те же, порядок тот же.
В английском так обычно не делают. Там вопрос — это **поезд**, и у каждого вагона своё место. Если вагоны перепутать, клиент может вас не понять.
= Вопрос: When + Помощник: did + Кто: you + Действие: order + Что: it? => Когда вы это заказали?
Вагонов четыре: **Вопросительное слово → Помощник → Кто → Действие**. Всё остальное едет в конце.
~ Запомните четыре слова: **вопрос, помощник, кто, действие**. Повторите вслух три раза.
? Что стоит сразу после вопросительного слова? :: Кто / *Помощник / Действие :: When **did** you order? Сначала When, потом помощник did.
# Первый вагон: вопросительное слово
Оно говорит, **что именно** вы хотите узнать.
| Слово | О чём спрашиваем | Пример ответа
| What | что, какой | order number
| When | когда | yesterday
| Where | где, куда | in New York
| Why | почему | because it is broken
| Who | кто | my wife
| How | как | by card
| Which | который из нескольких | the blue one
С how есть полезные пары:
- **How long** — как долго
- **How many** — сколько штук (можно посчитать: 3 items)
- **How much** — сколько денег или сколько того, что не считают штуками
> How many items did you order? = Сколько товаров вы заказали?
> How much is it? = Сколько это стоит?
? ___ is my package? — It's in London. :: When / *Where / Who :: В ответе место, значит, спрашивали «где».
# Второй вагон: помощник
Помощник показывает **время**. Вы уже знаете некоторых:
| Помощник | Когда | Пример
| do / does | обычно, вообще | What do you see?
| did | в прошлом | What did you see?
| is / are | мостик to be | What is your name?
| can | могу, можно | How can I help?
x When you ordered? => When did you order? | Вагон с помощником потерялся.
x What browser you use? => What browser do you use? | Та же ошибка. Она самая частая!
~ Как выбрать? Есть действие в прошлом — **did**. Есть действие «обычно» — **do / does**. Действия нет — **is / are**.
? When ___ the problem start? (началась) :: do / is / *did :: Началась — это прошлое. Помощник прошлого — did.
# Третий и четвёртый вагоны: кто и действие
После помощника идёт **кто**, а потом **действие**. Действие стоит в самой простой форме, как в словаре. Ни -s, ни -ed не нужны: время уже показал помощник.
= Вопрос: What + Помощник: did + Кто: the customer + Действие: say? => Что сказал клиент?
= Вопрос: How + Помощник: can + Кто: I + Действие: help + Кому: you? => Как я могу вам помочь?
x What did the customer said? => What did the customer say? | Did уже показал прошлое.
С мостиком to be ещё проще: действия нет, вагонов меньше.
= Вопрос: What + Мостик: is + Кто или что: your order number? => Какой у вас номер заказа?
? Соберите вопрос «Где вы это купили?» :: Where you did buy it? / Where did you bought it? / *Where did you buy it? :: Where → did → you → buy. Глагол простой: buy.
# Вопросы, на которые отвечают «да» или «нет»
Если вопросительное слово не нужно, просто уберите первый вагон. Поезд начинается сразу с помощника.
= Помощник: Did + Кто: you + Действие: get + Что: the email? => Вы получили письмо?
= Мостик: Is + Кто или что: the app + Какое: open? => Приложение открыто?
Коротко ответить можно тем же помощником:
> Did you get it? — Yes, I did. = Вы это получили? — Да.
> Does it work? — No, it doesn't. = Это работает? — Нет.
? ___ you see the button? — Yes, I do. :: *Do / Are / Did :: В ответе помощник do, значит, и в вопросе он.
# Когда помощник не нужен
Есть одно исключение. Если вы спрашиваете **«кто?»** или **«что?»** о том, **кто сделал действие**, помощник не нужен. Вопросительное слово само встаёт на место «кто».
= Кто: Who + Действие: placed + Что: the order? => Кто сделал заказ?
= Кто или что: What + Действие: happened? => Что случилось?
x What did happen? => What happened? | Этот вопрос вы будете задавать часто. Запомните его целиком.
? Как спросить «Что случилось?» :: What did happen? / *What happened? / What happen did? :: Мы не знаем, **что** сделало действие. Поэтому помощник не нужен.
# Вежливые вопросы: поезд едет прямо
Прямой вопрос может звучать резко: *What is your name?* Чтобы было мягче, начните с **Could you tell me...** (не могли бы вы сказать).
Вопросом здесь стала **первая часть**. Поэтому во второй части порядок обычный, как в простом предложении: сначала **кто**, потом **действие**.
| Прямой вопрос | Вежливый вопрос
| What **is your name**? | Could you tell me what **your name is**?
| What **does the error say**? | Could you tell me what **the error says**?
| When **did you order** it? | Could you tell me when **you ordered** it?
Видите? Помощники do, does, did **исчезли**.
x Could you tell me where is it? => Could you tell me where it is? | Вопрос уже задан словами Could you.
~ Один вопрос — одна перестановка. Её забрали слова **Could you**, и дальше всё стоит ровно.
? Выберите правильный вежливый вопрос. :: Could you tell me when did it start? / Could you tell me when started it? / *Could you tell me when it started? :: После Could you tell me: when + it + started. Помощника did нет.

@ g3
# Фотография или правило?
Представьте два предложения: «Я работаю в поддержке» и «Я работаю над вашей проблемой». По-русски глагол один и тот же. Но смысл разный!
- Первое — **правило**: так всегда, каждый день.
- Второе — **фотография**: это происходит прямо сейчас. Щёлк!
В английском для правила и для фотографии нужны **разные времена**.
> I work in support. = Я работаю в поддержке. (вообще)
> I am working on your request. = Я работаю над вашим запросом. (сейчас)
Время-фотография называется **Present Continuous**.
? «Я сейчас смотрю на ваш заказ». Это... :: правило / *фотография :: Слово «сейчас» — это фотография одного момента.
# Две детали: мостик и -ing
Чтобы сделать такую фотографию, нужны **две детали**. Обе обязательны.
- мостик **am / is / are** (вы его уже знаете)
- хвостик **-ing** у действия
= Кто: I + Мостик: am + Действие + ing: checking + Что: your account. => Я проверяю ваш аккаунт.
= Кто: Our team + Мостик: is + Действие + ing: working + Над чем: on it. => Наша команда над этим работает.
x I checking your account. => I am checking your account. | Потеряли мостик.
x I am check your account. => I am checking your account. | Потеряли -ing.
~ Это как два ботинка: в одном далеко не уйдёшь. Всегда проверяйте: **мостик есть? -ing есть?**
? We ___ the problem now. :: fixing / *are fixing / are fix :: Нужны обе детали: are и fixing.
# Как прибавить -ing
Чаще всего просто приклеиваем: check → check**ing**, look → look**ing**, send → send**ing**.
Но есть две маленькие хитрости.
| Что происходит | Примеры
| -e на конце убегает | use → using, write → writing, update → updating
| Короткое слово удваивает последнюю букву | get → getting, stop → stopping, run → running
> I'm updating your address. = Я обновляю ваш адрес.
> The app is running slowly. = Приложение работает медленно.
? write + ing = ? :: writeing / writting / *writing :: Буква -e убегает: writ + ing.
# «Не» и вопросы
Тут всё как с мостиком to be. Для «не» ставим **not** после мостика. Для вопроса мостик **прыгает вперёд**.
= Кто: The page + Мостик + не: isn't + Действие + ing: loading. => Страница не загружается.
= Мостик: Are + Кто: you + Действие + ing: using + Что: the app? => Вы пользуетесь приложением?
= Вопрос: What + Мостик: are + Кто: you + Действие + ing: trying to do? => Что вы пытаетесь сделать?
x Do you using the app? => Are you using the app? | Помощник do тут не нужен. Работает мостик.
? ___ it loading now? :: Does / *Is / Do :: Есть loading (-ing), значит, нужен мостик. It → is.
# Слова-подсказки
Как понять, что нужна фотография? Ищите слова:
- **now** — сейчас
- **right now** — прямо сейчас
- **at the moment** — в данный момент
- **currently** — в настоящее время
А слова **usually, always, every day** говорят о правиле. С ними берём Present Simple.
> We are currently having some problems. = Сейчас у нас небольшие проблемы.
> We usually answer in 5 minutes. = Обычно мы отвечаем за 5 минут.
? She usually ___ emails in the morning. :: is answering / *answers / answering :: Usually — это правило. Значит, Present Simple с хвостиком -s.
# Глаголы, которые не любят -ing
Некоторые глаголы говорят не о действии, а о том, что у нас **в голове или в сердце**. Сфотографировать их нельзя. Поэтому они остаются без -ing, даже если это «сейчас».
- **know** — знать
- **understand** — понимать
- **want** — хотеть
- **need** — нуждаться
- **like** — нравиться
> I understand your problem. = Я понимаю вашу проблему.
> Do you need help now? = Вам сейчас нужна помощь?
x I am understanding you. => I understand you.
~ «Я понимаю» в чате нужно постоянно. Запомните сразу: **I understand**. Никакого -ing!
? Как сказать «Я понимаю»? :: *I understand. / I am understanding. / I am understand. :: Understand живёт в голове. Без -ing и без мостика.
# Зачем это клиенту
Клиент не видит, что вы делаете. Если вы молчите, ему кажется, что про него забыли. Поэтому рассказывайте ему, что происходит:
> I'm checking your order now. = Я сейчас проверяю ваш заказ.
> I'm looking into it right now. = Я прямо сейчас с этим разбираюсь.
> Our team is working on the problem. = Наша команда работает над проблемой.
? Клиент спрашивает: «Are you there?» Что ответить? :: Yes, I check your order. / *Yes, I'm checking your order now. / Yes, I checking. :: Вы делаете это прямо сейчас: мостик + -ing.

@ g4
# Машина времени
Past Simple — это **машина времени**. Она переносит действие в прошлое: вчера, неделю назад, в понедельник. Действие случилось и **закончилось**.
| Сейчас, обычно | Раньше
| I check emails every day. | I check**ed** your email yesterday.
| It works. | It work**ed** last week.
Слова-подсказки: **yesterday** (вчера), **last week** (на прошлой неделе), **two days ago** (два дня назад), **in May** (в мае, если он уже прошёл).
? Где тут прошлое? :: I open the app every day. / *I opened the app yesterday. / I'm opening the app now. :: Yesterday и хвостик -ed — это прошлое.
# Правильные глаголы: хвостик -ed
Большинство глаголов послушные. Мы приклеиваем **-ed**, и готово. И форма одна **для всех**: я, он, мы, они. Никаких -s!
= Кто: I + Действие + ed: checked + Что: your account. => Я проверила ваш аккаунт.
= Кто: She + Действие + ed: called + Кого: us. => Она нам позвонила.
Маленькие хитрости с буквами:
- уже есть -e → добавляем только -d: update → updat**ed**
- согласная и -y → -ied: try → tr**ied**
- короткое слово удваивает букву: stop → stop**ped**
> The app stopped working. = Приложение перестало работать.
> I tried again. = Я попробовала ещё раз.
? try в прошлом — это... :: tryed / *tried / trying :: Y меняется на i: tried.
# Непослушные глаголы
Некоторые глаголы не хотят -ed. Они **меняются сами**. Их нужно запомнить, как имена новых друзей. Зато их немного, и встречаются они каждый день.
| Сейчас | Раньше | Перевод
| send | sent | отправить
| get | got | получить
| pay | paid | заплатить
| buy | bought | купить
| forget | forgot | забыть
| find | found | найти
| see | saw | увидеть
| make | made | сделать
> I sent you a new link. = Я отправила вам новую ссылку.
> The customer paid by card. = Клиент заплатил картой.
~ Не учите все сразу. Возьмите **три на сегодня** и придумайте с каждым предложение про себя. *I bought a phone. I forgot my password.*
? I ___ your order. (нашла) :: finded / find / *found :: Find — непослушный: found.
# Помощник did: вопросы
Чтобы спросить о прошлом, зовём помощника **did**. Он один для всех.
Did — это и есть машина времени. Раз она уже в предложении, глагол **возвращается в простую форму**.
= Помощник: Did + Кто: you + Действие: get + Что: the code? => Вы получили код?
= Вопрос: When + Помощник: did + Кто: you + Действие: pay? => Когда вы заплатили?
x Did you got the code? => Did you get the code? | Прошлое показываем только один раз.
x Did you received it? => Did you receive it?
~ Правило одной метки: метка прошлого в предложении **одна**. Она либо на did, либо на глаголе.
? Did you ___ my email? :: saw / *see / seen :: Прошлое уже показал did. Глагол простой: see.
# Помощник didn't: «не»
«Не» в прошлом — это **didn't** (did + not). Глагол снова простой.
= Кто: I + Помощник + не: didn't + Действие: get + Что: the package. => Я не получил посылку.
> The code didn't work. = Код не сработал.
> We didn't get your payment. = Мы не получили вашу оплату.
x I didn't received it. => I didn't receive it. | Метка прошлого уже у didn't.
? The email ___. (не пришло) :: didn't came / *didn't come / not came :: Didn't + простой глагол: come.
# Was и were: мостик в прошлом
Мостик to be тоже умеет ездить в прошлое. «Был, была, было» — **was**. «Были» — **were**.
| Кто | Мостик в прошлом
| I, he, she, it | was
| you, we, they | were
> The box was empty. = Коробка была пустая.
> The items were broken. = Товары были сломаны.
Помощник did мостику не нужен. Он сам прыгает вперёд: *Was the box open?* И сам берёт not: *It wasn't open.*
x Did the box was empty? => Was the box empty?
? The photos ___ very clear. (были) :: was / did / *were :: Photos — это «они». Значит, were.
# Клиент рассказывает историю
Теперь прочитайте историю клиента. Найдите в ней все метки прошлого.
> I ordered a phone last week. = Я заказал телефон на прошлой неделе.
> It arrived yesterday, but the box was open. = Он пришёл вчера, но коробка была открыта.
> The phone didn't turn on. = Телефон не включился.
А вот что можно спросить:
> When did the package arrive? = Когда пришла посылка?
> Did you try another charger? = Вы пробовали другую зарядку?
? Клиент пишет: «I bought it on Monday». Что он сделал? :: Купит в понедельник / Покупает по понедельникам / *Купил в понедельник :: Bought — это прошлое от buy.

@ g5
# Прошлое, которое важно сейчас
Представьте: вы оформили клиенту возврат. Клиенту всё равно, в какую минуту вы это сделали. Ему важно, что **теперь всё готово**.
Для этого в английском есть отдельное время — **Present Perfect**. Это мостик между прошлым и настоящим: действие было раньше, а **результат есть сейчас**.
| Что сказали | Что это значит сейчас
| I've sent the link. | Ссылка уже у вас.
| We've fixed the problem. | Теперь всё работает.
| I've forgotten my password. | Я сейчас не могу войти.
~ Представьте, что вы говорите и **показываете результат рукой**: «Вот, смотрите, готово!» Это Present Perfect.
? «I've updated your address». Что важно? :: Во сколько я это сделала / *Адрес теперь новый :: Важен результат: адрес уже новый.
# Две детали: have и третья форма
Снова нужны две детали:
- помощник **have** или **has**
- **третья форма** глагола
= Кто: I + Помощник: have + Третья форма: sent + Что: the link. => Я отправила ссылку.
= Кто: Your package + Помощник: has + Третья форма: arrived. => Ваша посылка пришла.
**Has** берём для he, she, it. **Have** — для всех остальных.
Тут have **не значит «иметь»**. Это просто помощник, переводить его не нужно.
Коротко: I have → **I've**, we have → **we've**, it has → **it's**.
? The team ___ fixed it. :: have been / *has / is :: The team — одна команда, это it. Значит, has.
# Что такое третья форма
У каждого глагола есть три формы: сейчас, раньше и третья. Хорошая новость: у послушных глаголов вторая и третья **одинаковые**, с -ed.
| Сейчас | Раньше | Третья форма
| check | checked | checked
| fix | fixed | fixed
| receive | received | received
| send | sent | sent
| find | found | found
| make | made | made
Немного труднее те, у кого все формы разные. Их мало:
| Сейчас | Раньше | Третья форма
| do | did | done
| see | saw | seen
| forget | forgot | forgotten
| write | wrote | written
> I've done it. = Я это сделала.
> Have you seen my message? = Вы видели моё сообщение?
? I have ___ it for you. (сделала) :: did / do / *done :: После have нужна третья форма: done.
# «Не» и вопросы
Помощник have всё делает сам. Для «не» он берёт not: **haven't, hasn't**. Для вопроса прыгает вперёд.
= Кто: I + Помощник + не: haven't + Третья форма: received + Что: the code. => Я не получил код.
= Помощник: Have + Кто: you + Третья форма: tried + Что: another browser? => Вы пробовали другой браузер?
x Did you have tried it? => Have you tried it? | Два помощника вместе не работают.
> Have you tried restarting the app? = Вы пробовали перезапустить приложение?
> The refund hasn't arrived. = Возврат не пришёл.
? ___ you checked your spam folder? :: Did / *Have / Are :: Checked тут третья форма, а you дружит с have.
# Маленькие слова: already, just, yet
Эти слова часто ходят вместе с Present Perfect. Главное — запомнить, **где они стоят**.
| Слово | Значение | Где стоит
| already | уже | между have и глаголом
| just | только что | между have и глаголом
| yet | уже? / ещё не | в самом конце
> I've already sent it. = Я уже это отправила.
> I've just checked your order. = Я только что проверила ваш заказ.
> Have you got the email yet? = Вы уже получили письмо?
> It hasn't arrived yet. = Это ещё не пришло.
~ **Yet** любит вопросы и «не», и всегда в хвосте. В простом «да»-предложении берите **already**.
? The package hasn't arrived ___. :: already / just / *yet :: Есть «не» (hasn't), и слово стоит в конце. Это yet.
# Главный секрет: есть ли точное время?
Чем Present Perfect отличается от Past Simple? Задайте один вопрос: **«Сказано, когда?»**
- Есть точное время в прошлом (yesterday, at 5 PM, on Monday) → **Past Simple**
- Времени нет, важен результат → **Present Perfect**
| Когда сказано | Когда не сказано
| I **sent** it yesterday. | I'**ve sent** it.
| We **fixed** it on Monday. | We'**ve fixed** it.
x I have sent it yesterday. => I sent it yesterday. | Yesterday и have не дружат.
И в вопросе со словом **when** тоже нужен Past Simple: *When did you send it?*
? I ___ your refund this morning at 9. :: have processed / *processed / has processed :: Есть точное время: at 9. Поэтому Past Simple.
# Как это звучит в чате
Весь разговор держится на двух вещах: спросить, что клиент уже попробовал, и сообщить, что вы уже сделали.
> Have you tried another browser? = Вы пробовали другой браузер?
> I've checked your account. = Я проверила ваш аккаунт.
> I've sent you a new code. = Я отправила вам новый код.
> Has the code arrived? = Код пришёл?
? Вы только что исправили адрес. Что написать? :: I just updating your address. / *I've just updated your address. / I have just update your address. :: Have + just + третья форма updated.

@ g6
# Слово, которое открывает будущее
Чтобы сказать о будущем, в английском есть волшебное слово **will**. Поставьте его **перед глаголом**, и действие переедет в завтра.
= Кто: I + Будущее: will + Действие: check + Что: it. => Я это проверю.
= Кто: You + Будущее: will + Действие: get + Что: an email. => Вы получите письмо.
Слово will **не меняется никогда**. Я, он, мы, они — всегда will. И глагол после него простой, как в словаре.
x She will calls you. => She will call you. | После will никаких хвостиков.
x I will to check. => I will check. | И никакого to.
? The refund will ___ in 5 days. :: arrives / to arrive / *arrive :: После will — простой глагол: arrive.
# Коротко: I'll
В чате почти всегда пишут коротко. От will остаются две буквы: **'ll**.
| Полностью | Коротко
| I will | I'll
| you will | you'll
| we will | we'll
| it will | it'll
> I'll check that for you. = Я проверю это для вас.
> We'll send you a new one. = Мы отправим вам новый.
> You'll get it tomorrow. = Вы получите это завтра.
~ Не забывайте запятую наверху! **I'll** — «я сделаю», а **ill** — «больной».
? We will help = ... :: We'l help / *We'll help / Well help :: Апостроф и две l: we'll.
# «Не буду»: won't
will + not = **won't**. Да, слово сильно изменилось. Просто запомните его как новое.
= Кто: It + Не будет: won't + Действие: take + Сколько: long. => Это не займёт много времени.
> It won't happen again. = Это больше не повторится.
> You won't lose your data. = Вы не потеряете свои данные.
Чтобы успокоить клиента, это слово очень полезно.
? Как сказать «Мы не возьмём с вас деньги»? :: We don't will charge you. / We willn't charge you. / *We won't charge you. :: Will + not = won't.
# Вопросы о будущем
Will — сам себе помощник. В вопросе он прыгает вперёд.
= Будущее: Will + Кто: it + Действие: arrive + Когда: tomorrow? => Это придёт завтра?
= Вопрос: When + Будущее: will + Кто: I + Действие: get + Что: my money? => Когда я получу свои деньги?
> Will I get a refund? — Yes, you will. = Я получу возврат? — Да.
x Do you will help me? => Will you help me? | Помощник do тут лишний.
? When ___ my order arrive? :: does will / *will / is will :: Will сам встаёт после вопросительного слова.
# Когда говорят will
Will подходит в трёх случаях, и все три бывают в поддержке каждый день.
- **Решили прямо сейчас.** Клиент написал о проблеме, и вы отвечаете: *I'll check.*
- **Обещаете.** *I'll send you an email today.*
- **Говорите, что произойдёт.** *The money will arrive in 5 days.*
По-русски мы часто говорим «Сейчас проверю» или даже «Проверяю». Если вы ещё **не начали**, а только решили, по-английски это **I'll check**.
x I check it for you. => I'll check it for you. | Вы только что решили это сделать.
? Клиент: «My link doesn't work». Вы решаете помочь: :: I send you a new one. / *I'll send you a new one. / I sent you a new one. :: Решили прямо сейчас и обещаете: I'll.
# Планы: be going to
Если всё **решено заранее**, говорят **be going to** — «собираемся».
= Кто: We + Мостик: are + Собираемся: going to + Действие: update + Что: the app. => Мы собираемся обновить приложение.
Тут снова нужен мостик am, is или are.
| Решили сейчас | Решили раньше
| I'll help you. | I'm going to call him at 5.
| I'll check it. | We are going to change the prices in May.
x We going to update the app. => We are going to update the app. | Потеряли мостик.
? Обновление запланировали месяц назад. We ___ update the site on Friday. :: going to / *are going to / are will :: План решён заранее: мостик are + going to.
# Обещаем правильно
Клиенту важно знать **что** будет дальше и **когда**. Хорошее обещание состоит из двух частей:
= Что сделаю: I'll email you + Когда: today. => Я напишу вам сегодня.
Слова *I will try* (я попробую) звучат неуверенно. Если вы точно можете это сделать, говорите просто **I'll**.
| Неуверенно | Уверенно
| I will try to check. | I'll check it now.
| Maybe we will answer. | We'll answer today.
~ Обещайте только то, что точно сделаете. Не знаете точно? Тогда честно: *I'll ask our team and write to you today.*
? Что звучит увереннее? :: Maybe I will check it. / I will try to check it. / *I'll check it right now. :: Тут ясно, что вы сделаете и когда.

@ g7
# Волшебные слова
Помните, как в детстве учили: «Скажи волшебное слово»? В английском таких слов больше, чем одно «пожалуйста». И в поддержке они нужны **в каждом сообщении**.
Сравните:
| Звучит как приказ | Звучит вежливо
| Give me your email. | Could you give me your email, please?
| Wait. | Could you wait a minute, please?
Русское «Пришлите скриншот, пожалуйста» звучит нормально. А английское *Send me a screenshot, please* клиенту может показаться немного резким. Мягче начать с **Could you**.
? Какая просьба самая вежливая? :: Tell me your name. / *Could you tell me your name, please? / You must tell me your name. :: Could you и please делают просьбу мягкой.
# Общее правило для всех этих слов
Слова **can, could, may, should** — особенные помощники. У них три правила:
- после них **нет to**
- у них и у глагола после них **нет -s**
- вопрос они задают **сами**: просто прыгают вперёд
= Помощник: Could + Кто: you + Действие: send + Что: a photo? => Не могли бы вы прислать фото?
= Кто: She + Помощник: can + Действие: help + Кому: you. => Она может вам помочь.
x Could you to send a photo? => Could you send a photo?
x She cans help. => She can help.
? He should ___ his password. :: to change / changes / *change :: После should простой глагол: без to и без -s.
# Просим: Could you...?
Когда **клиент** должен что-то сделать, спрашиваем: **Could you...?** Дословно это «Не могли бы вы...?»
*Can you...?* тоже можно. Это чуть проще и дружелюбнее. *Could* — чуть вежливее.
> Could you confirm your address, please? = Подтвердите, пожалуйста, ваш адрес.
> Could you send me a screenshot? = Не могли бы вы прислать мне скриншот?
~ Не знаете, что выбрать? Берите **Could you... please?** С ним вы никогда не ошибётесь.
? ___ you check your email, please? :: May / *Could / Should :: Просим клиента сделать что-то: Could you.
# Спрашиваем разрешения: Can I...? и May I...?
Теперь действие делаете **вы**. Поэтому вместо you стоит **I**.
| Фраза | Как звучит
| Can I...? | обычно, дружелюбно
| May I...? | очень вежливо, официально
> May I have your order number? = Можно узнать ваш номер заказа?
> Can I help you with anything else? = Могу я ещё чем-нибудь помочь?
> May I ask you a question? = Можно задать вам вопрос?
x May you send me a photo? => Could you send me a photo? | May I — можно. А просить словами May you нельзя.
? ___ I ask you a few questions? :: Would / *May / Do :: Вы просите разрешения для себя: May I.
# Предлагаем: Would you like...?
Когда вы **предлагаете** что-то клиенту, говорите **Would you like...?** Это вежливое «Хотите...?».
Прямое *Do you want...?* не грубое, но звучит проще. В поддержке лучше would you like.
= Предлагаем: Would you like + Что: a refund? => Хотите возврат?
= Предлагаем: Would you like + to + действие: to cancel + Что: the order? => Хотите отменить заказ?
Видите **to**? Перед предметом его нет, а перед действием он нужен.
А если действие сделаете **вы**, добавьте **me**:
> Would you like me to cancel it? = Хотите, чтобы я это отменила?
? Would you like ___ the plan? :: change / *to change / changing :: Change — действие. После would like нужно to.
# Советуем: should
**Should** — мягкий совет: «вам стоит». Это не приказ, клиент решает сам.
= Кто: You + Совет: should + Действие: update + Что: the app. => Вам стоит обновить приложение.
«Не стоит» — это **shouldn't**: *You shouldn't share your password.*
У should есть и второе значение: «скорее всего, так и будет».
> It should work now. = Теперь должно заработать.
> You should get it soon. = Скоро вы должны это получить.
? «It should arrive tomorrow» значит... :: Оно обязано прийти завтра / *Скорее всего, оно придёт завтра / Оно пришло вчера :: Здесь should — это «мы так ожидаем».
# Нужно: need to и have to
Иногда без действия **никак**: не подтвердишь почту — не войдёшь. Тогда говорим **need to** или **have to** («нужно»).
> You need to verify your email. = Вам нужно подтвердить почту.
> You have to enter the code. = Вам нужно ввести код.
Эти двое **любят to**. Это обычные глаголы, поэтому у них есть и -s, и помощник do:
- *She need**s** to log in.* — Ей нужно войти.
- *You **don't have to** pay.* — Вам **не обязательно** платить.
Слово **must** (обязан) в чате с клиентом лучше не использовать: звучит как приказ.
| Слово | Нужно ли to
| can, could, may, should | нет
| need, have, would like | да
? You don't have to call us. Это значит... :: Вам нельзя нам звонить / *Вам не обязательно нам звонить / Вы нам не звонили :: Don't have to = нет необходимости.

@ g8
# Самое простое предложение на свете
Чтобы сказать клиенту, что делать, просто возьмите **глагол**. Без you, без to, без хвостиков. Прямо с него и начинайте.
= Действие: Open + Что: the app. => Откройте приложение.
= Действие: Click + Что: the button. => Нажмите кнопку.
По-английски нет разницы между «открой» и «откройте». Одна форма для всех.
x You click the button. => Click the button. | Слово you не нужно: и так ясно, кто это делает.
x To open the menu. => Open the menu.
? Как сказать «Введите код»? :: To enter the code. / You enters the code. / *Enter the code. :: Начинаем прямо с глагола: Enter.
# Добавляем вежливость и «не»
Один голый глагол звучит как команда. Слово **please** делает её мягкой. Ставьте его в начало.
> Please open the settings. = Откройте, пожалуйста, настройки.
Чтобы попросить **не делать**, поставьте в начало **Don't**. А если с please, то после него.
= Вежливо: Please + Не: don't + Действие: close + Что: the page. => Пожалуйста, не закрывайте страницу.
x Not close the page. => Don't close the page. | Одного not мало, нужен помощник do.
x Please to wait. => Please wait. | После please нет to.
~ В длинной инструкции не нужно писать please в каждой строке. Хватит **одного раза**, в начале.
? ___ share your password. (Не сообщайте) :: No / *Don't / Not :: «Не делайте» — это Don't + глагол.
# Слова, которыми управляют экраном
Представьте, что клиент сидит с закрытыми глазами, а вы ведёте его руку. Вам нужны точные слова:
| Слово | Что делает рука
| click | нажимает мышкой на компьютере
| tap | нажимает пальцем на телефоне
| go to | переходит в раздел
| select / choose | выбирает из списка
| enter / type | вводит текст
| scroll down | листает вниз
| turn on / turn off | включает / выключает
> Go to Settings and tap Security. = Зайдите в «Настройки» и нажмите «Безопасность».
> Enter your new password. = Введите новый пароль.
~ Спросите себя: у клиента **мышка** или **палец**? Мышка — *click*, палец — *tap*.
? Клиент пишет с телефона. Что сказать? :: Click the icon. / *Tap the icon. / Type the icon. :: На телефоне нажимают пальцем: tap. А type — это «печатать».
# Где это на экране: at, in, on
Клиент не видит кнопку. Объясните, где она. Тут помогут три маленьких слова.
| Слово | Картинка в голове | Примеры
| at | точка, край | at the top (вверху), at the bottom (внизу)
| in | внутри чего-то | in the corner (в углу), in the menu (в меню), in the app
| on | на поверхности или на стороне | on the page, on the screen, on the left (слева), on the right (справа)
> The button is at the bottom of the page. = Кнопка внизу страницы.
> Click the icon in the top right corner. = Нажмите значок в правом верхнем углу.
> The menu is on the left. = Меню слева.
~ Угол — как коробочка, вы **внутри** неё: **in** the corner. Экран — как стена, всё висит **на** ней: **on** the screen.
? You can see it ___ the top of the page. :: in / on / *at :: Верх страницы — это край: at the top.
# Ведём по шагам
Одна инструкция — одно действие. А чтобы клиент не заблудился, поставьте **дорожные знаки**:
- **First** — сначала
- **Then** — потом
- **After that** — после этого
- **Finally** — в конце
> First, open the app. = Сначала откройте приложение.
> Then, tap your photo. = Потом нажмите на своё фото.
> After that, choose Settings. = После этого выберите «Настройки».
> Finally, tap Save. = В конце нажмите «Сохранить».
x Open the app tap your photo choose Settings tap Save. => First, open the app. Then, tap your photo. | Когда всё в одной куче, клиент запутается.
? Какое слово подойдёт для последнего шага? :: First / Then / *Finally :: Finally — «в конце».
# Предупреждаем: If и before
Иногда нужно сказать: «Если не видите кнопку, обновите страницу». «Если» — это **if**.
= Если: If you don't see it, + Действие: refresh the page. => Если вы её не видите, обновите страницу.
А «прежде чем» — это **before**, «после того как» — **after**.
> Save your work before you close the app. = Сохраните работу, прежде чем закрыть приложение.
> If it doesn't work, write to me. = Если не получится, напишите мне.
? ___ you see an error, send me a screenshot. :: Before / *If / Then :: «Если увидите ошибку»: If.
# Вся инструкция целиком
Хорошая инструкция похожа на рецепт: коротко, по порядку, и в конце понятно, что получится.
> Here is how to change your password. = Вот как сменить пароль.
> First, go to Settings. = Сначала зайдите в «Настройки».
> Then, click Security on the left. = Потом нажмите «Безопасность» слева.
> Finally, enter your new password and click Save. = В конце введите новый пароль и нажмите «Сохранить».
> Did it work? = Получилось?
Последний вопрос очень важен: так вы узнаете, что клиент не потерялся.
? Где инструкция без ошибок? :: First, you to open Settings. / *First, open Settings. Then, click Save. / First opens Settings, then not close. :: Шаги начинаются прямо с глагола: open, click.

@ g9
# Когда неважно, кто это сделал
Клиент спрашивает: «Где мой заказ?» Ему всё равно, кто его отправил: Том, Анна или робот. Ему важно, что заказ **отправлен**.
Предложение, где главный — **предмет**, а не человек, называется **пассив**.
| Главный — человек | Главный — предмет
| Tom sent the order. | The order was sent.
| Том отправил заказ. | Заказ был отправлен.
~ По-русски вы это уже умеете: «заказ отправлен», «оплата отклонена», «проблема решена». Все эти слова и есть пассив.
? Где пассив? :: We closed the ticket. / *The ticket was closed. / Close the ticket. :: Главный тут — ticket. Кто его закрыл, не сказано.
# Две детали: be и третья форма
Пассив всегда собирают из двух деталей:
- мостик **be** в нужном времени (is, was, will be...)
- **третья форма** глагола (sent, shipped, paid)
= Что: Your payment + Мостик: was + Третья форма: declined. => Ваша оплата была отклонена.
= Что: Shipping + Мостик: is + Третья форма: included. => Доставка включена.
x Your order was ship. => Your order was shipped. | Нужна третья форма.
x Your order shipped yesterday by us. => Your order was shipped yesterday. | Без мостика кажется, что заказ отправил сам себя.
Нужные третьи формы: **shipped** (отправлен), **delivered** (доставлен), **cancelled** (отменён), **refunded** (возвращены деньги), **charged** (списано), **sent** (отправлен), **paid** (оплачен).
? The items were ___ on Monday. :: deliver / *delivered / delivering :: После мостика were нужна третья форма: delivered.
# Время показывает мостик
Главный секрет: третья форма **никогда не меняется**. Меняется только мостик. Он и показывает время.
| Когда | Мостик | Пример
| обычно | is / are | Orders **are** shipped every day.
| в прошлом | was / were | It **was** shipped yesterday.
| в будущем | will be | It **will be** shipped tomorrow.
~ Shipped, shipped, shipped — везде одно и то же! Смотрите только на **мостик**.
> The refund was sent yesterday. = Возврат был отправлен вчера.
> The refund will be sent tomorrow. = Возврат будет отправлен завтра.
? Your order ___ shipped tomorrow. :: was / is been / *will be :: Tomorrow — будущее. Мостик будущего: will be.
# Уже готово: has been
Помните Present Perfect — «готово, вот результат»? В пассиве он тоже есть, и для поддержки он **самый полезный**.
= Что: Your order + Уже: has been + Третья форма: shipped. => Ваш заказ отправлен.
= Что: Your tickets + Уже: have been + Третья форма: closed. => Ваши заявки закрыты.
Один предмет — **has been**, много — **have been**. Слово **been** — это третья форма от be.
А если есть точное время, снова берём was: *It **was** shipped **yesterday**.*
x Your order has shipped been. => Your order has been shipped. | Сначала has been, потом третья форма.
? The problem ___ fixed. Всё уже работает. :: have been / has / *has been :: Проблема одна, результат уже есть: has been.
# В процессе: is being
Бывает, что дело ещё **не закончено**: деньги в пути, заявку смотрят. Тогда между мостиком и третьей формой встаёт **being**.
= Что: Your refund + В процессе: is being + Третья форма: processed. => Ваш возврат сейчас оформляется.
| Готово | В процессе
| has **been** processed | is **being** processed
| оформлен | оформляется
Эти два слова легко спутать, а разница для клиента огромная!
~ B**eing** заканчивается на **-ing**, как фотография «прямо сейчас». Значит, дело ещё идёт.
? «Your account is being checked» значит... :: Аккаунт проверен / *Аккаунт сейчас проверяют / Аккаунт проверят завтра :: Being = в процессе.
# Вопросы и «не»
Всё как обычно: для «не» ставим **not** после первого слова мостика, а для вопроса это слово прыгает вперёд.
= Мостик: Was + Что: your card + Третья форма: charged? => С вашей карты списали деньги?
= Что: The payment + Мостик + не: wasn't + Третья форма: received. => Оплата не была получена.
> Has my order been shipped? = Мой заказ уже отправили?
> You won't be charged. = С вас не спишут деньги.
? Как спросить «Вам вернули деньги?» :: Did you refunded? / *Were you refunded? / Was you refunded? :: You дружит с were, а refunded — третья форма.
# Пассив спасает в трудный момент
Пассив помогает не обвинять клиента. Сравните:
| Обидно | Мягко
| You entered the wrong code. | The wrong code was entered.
| You didn't pay. | The payment wasn't received.
Второй вариант говорит о **проблеме**, а не о человеке.
Но если ошиблась ваша компания, не прячьтесь за пассив. Скажите честно: *We made a mistake.*
> I'm sorry, you were charged twice. = Извините, с вас списали деньги дважды.
> The extra payment will be returned. = Лишний платёж будет возвращён.
? Клиент ошибся в адресе. Как сказать мягче? :: You wrote the wrong address. / *The wrong address was entered. / Your address is your mistake. :: Говорим о проблеме, а не о человеке.

@ g10
# Три коробки: in, on, at
Представьте три коробки: большую, среднюю и маленькую. В них лежит время.
| Коробка | Что внутри | Примеры
| **in** — большая | месяцы, годы, части дня | in June, in 2026, in the morning
| **on** — средняя | дни и даты | on Monday, on May 5
| **at** — маленькая | точное время на часах | at 5 PM, at noon (в полдень)
Чем **точнее** время, тем меньше коробка.
> The sale starts in June. = Распродажа начинается в июне.
> The sale starts on Monday. = Распродажа начинается в понедельник.
> The sale starts at 9 AM. = Распродажа начинается в 9 утра.
~ По-русски везде «в»: в июне, в понедельник, в 9 утра. Поэтому не переводите «в», а ищите **коробку**.
? We are closed ___ Sunday. :: in / *on / at :: Воскресенье — это день. Средняя коробка: on.
# Когда коробка не нужна
Перед некоторыми словами предлог **не ставят** совсем:
- **today, tomorrow, yesterday**
- **last** week, **next** Monday, **this** month, **every** day
> It will arrive tomorrow. = Это придёт завтра.
> I ordered it last week. = Я заказал это на прошлой неделе.
x on next Monday => next Monday | Слово next прогоняет предлог.
x in this week => this week
И одно исключение: «ночью» — **at night**, хотя «утром» — in the morning.
? I'll write to you ___. :: on tomorrow / *tomorrow / in tomorrow :: Перед tomorrow предлог не нужен.
# «Через» — это in
Клиент спрашивает: «Когда придут деньги?» — «Через 5 дней». Рука сама тянется написать after. Но «через» от этого момента — это **in**.
= Что: You will get it + Через сколько: in 5 days. => Вы получите это через 5 дней.
x after 5 days => in 5 days | Когда считаем от «сейчас», говорим in.
> I'll be back in 2 minutes. = Я вернусь через 2 минуты.
А «назад» — это **ago**. Оно стоит **после** времени:
> You paid 3 days ago. = Вы заплатили 3 дня назад.
~ **In 3 days** — шагаем вперёд. **3 days ago** — шагаем назад.
? Возврат придёт через неделю. The refund will arrive ___. :: after a week ago / *in a week / a week ago :: Через неделю — in a week.
# Within и in: внутри срока
**Within** значит «в течение», не позже этого срока. Может быть и раньше!
| Фраза | Что понимает клиент
| in 24 hours | примерно через сутки
| within 24 hours | в любой момент, но не позже чем через сутки
> We reply within 24 hours. = Мы отвечаем в течение 24 часов.
> You can return it within 30 days. = Вы можете вернуть это в течение 30 дней.
~ Within — любимое слово поддержки. Если вы не знаете точного времени, оно вас спасёт.
? Ответ придёт сегодня или завтра, но не позже. We'll reply ___ 2 days. :: ago / at / *within :: Не позже срока — within.
# By и until: два разных «до»
По-русски и там и там «до». А по-английски это разные слова.
- **by** — сделать **один раз**, не позже этого момента
- **until** — что-то **длится** всё время до этого момента
> Please reply by Friday. = Ответьте, пожалуйста, до пятницы.
> The sale is open until Friday. = Распродажа идёт до пятницы.
= Один раз: Please pay + Не позже: by 5 PM. => Пожалуйста, оплатите до 5 вечера.
= Длится: We are open + До какого момента: until 5 PM. => Мы работаем до 5 вечера.
x Please send it until Monday. => Please send it by Monday. | Отправить — это один раз.
? We are here ___ 8 PM. Мы тут всё время до восьми. :: by / *until / in :: Это длится, значит, until.
# For и from ... to: сколько и с какого по какое
**For** отвечает на вопрос **«как долго?»**
> Turn off the phone for 10 seconds. = Выключите телефон на 10 секунд.
> I waited for an hour. = Я ждал час.
**From ... to** — «с ... до»:
= Кто: We work + С: from 9 AM + До: to 6 PM. => Мы работаем с 9 утра до 6 вечера.
> We are open from Monday to Friday. = Мы работаем с понедельника по пятницу.
? Please wait ___ 5 minutes. :: *for / from / at :: Как долго ждать? For 5 minutes.
# Считаем дни правильно
Клиенту мало услышать «5 дней». Какие это дни?
- **business days** — рабочие дни, без выходных
- **calendar days** — все дни подряд
> It takes 3 to 5 business days. = Это занимает от 3 до 5 рабочих дней.
> The refund will arrive within 5 business days. = Возврат придёт в течение 5 рабочих дней.
Ещё одно полезное: **AM** — ночь и утро (от полуночи до полудня), **PM** — день и вечер. 3 PM — это 15:00.
~ Клиенты живут в разных часовых поясах. Поэтому добавляйте пояс: *at 3 PM New York time*.
? Сегодня пятница. Возврат придёт через 1 рабочий день. Когда это? :: в субботу / в воскресенье / *в понедельник :: Суббота и воскресенье — не business days.

@ g11
# Глагол и его маленький хвостик
Возьмём слово **look** — «смотреть». Теперь приклеим к нему маленькое слово и посмотрим, что будет:
| Слово | Значение
| look | смотреть
| look **for** | искать
| look **into** | разобраться
| look **like** | выглядеть как
Глагол тот же, а смысл каждый раз новый! Такие пары называются **фразовые глаголы**.
~ Это как конструктор: одна деталь поменялась, и вместо машинки получился кораблик. Поэтому учите **пару целиком**, а не два слова отдельно.
> I'm looking for my order. = Я ищу свой заказ.
> I'll look into it. = Я разберусь с этим.
? Клиент просит разобраться. Что вы ответите? :: I'll look for it. / I'll look like it. / *I'll look into it. :: Look into — разобраться. А look for — искать.
# Семья «вход и выход»
Начнём с тех, что нужны каждый день: аккаунт, вход, регистрация.
| Пара | Значение
| sign up | зарегистрироваться (в первый раз)
| log in / sign in | войти
| log out / sign out | выйти
| set up | настроить
| fill in / fill out | заполнить
> Please log out and log in again. = Выйдите, пожалуйста, и войдите снова.
> Please fill out this form. = Заполните, пожалуйста, эту форму.
> I'll help you set up your account. = Я помогу вам настроить аккаунт.
~ **In** — внутрь, **out** — наружу. Log in — вошли в домик, log out — вышли.
? У клиента ещё нет аккаунта. Что ему нужно сделать? :: log out / *sign up / fill in :: Первый раз — это sign up.
# Семья «включить и выключить»
**On** — горит, работает. **Off** — погасло.
| Пара | Значение
| turn on | включить
| turn off | выключить
| go through | пройти (о платеже)
| come up | возникнуть, появиться
> Turn off your phone and turn it on again. = Выключите телефон и включите его снова.
> Your payment didn't go through. = Ваш платёж не прошёл.
> An error came up. = Появилась ошибка.
? «My payment didn't go through» — что случилось? :: Клиент не хочет платить / *Платёж не прошёл / Платёж вернули :: Go through о платеже — «пройти».
# Семья «узнать и решить»
Эти слова помогают рассказать клиенту, что вы занимаетесь его проблемой.
| Пара | Значение
| look into | разобраться, изучить
| find out | узнать (факт)
| figure out | понять, найти ответ (подумав)
| sort out | уладить
| deal with | заниматься чем-то
> I'll find out and tell you. = Я узнаю и скажу вам.
> Let me figure out what happened. = Давайте я пойму, что случилось.
> We'll sort this out. = Мы это уладим.
Чем похожи find out и figure out? **Find out** — спросили или прочитали. **Figure out** — подумали и догадались.
? Вы спросите у коллеги и узнаете ответ. I'll ___. :: *find out / set up / turn on :: Узнать факт — find out.
# Семья «связаться»
| Пара | Значение
| reach out | обратиться, написать
| get back to | вернуться с ответом к кому-то
| follow up | написать ещё раз по тому же делу
| pass on | передать
> Thank you for reaching out! = Спасибо, что обратились!
> I'll get back to you today. = Я вернусь к вам с ответом сегодня.
> I'm following up on your request. = Пишу ещё раз по вашему запросу.
> I'll pass it on to our team. = Я передам это нашей команде.
x I'll get back you. => I'll get back to you. | Get back to — три слова, to не теряем.
? I'll get back ___ you in an hour. :: for / *to / on :: Get back to you.
# Семья «ждать и заканчиваться»
| Пара | Значение
| hold on / hang on | подождать немного
| run out of | закончиться (о запасе)
> Hold on a second, please. = Подождите секунду, пожалуйста.
> We've run out of this color. = Этот цвет у нас закончился.
Второе предложение устроено не так, как по-русски. Мы говорим «цвет закончился», а англичане — «**мы** выбежали из этого цвета». Представьте полку: мы брали-брали, и там пусто.
? Размер M закончился. Как сказать? :: Size M has held on. / We've filled out size M. / *We've run out of size M. :: Run out of — закончиться о запасе.
# Куда поставить it
Некоторые пары можно **разделить**. Если вместо предмета стоит маленькое слово **it** или **them**, оно садится **в серединку**.
= Глагол: Turn + Серединка: it + Хвостик: off. => Выключите его.
| С предметом | С it
| Turn off the phone. | Turn **it** off.
| Fill out the form. | Fill **it** out.
| Pass on the message. | Pass **it** on.
Но look into, deal with, go through **не делятся**: *I'll look into it.*
x Turn off it. => Turn it off.
~ Не уверены? Запоминайте готовое: **turn it on, turn it off, fill it out, pass it on, sort it out**. И отдельно: **look into it, deal with it**.
? Как сказать «Заполните её» (форму)? :: Fill out it. / *Fill it out. / Fill it. :: It садится в серединку: fill it out.

@ g12
# Слова тоже дружат
По-русски мы говорим «принять решение», а не «сделать решение». Почему? Просто **так принято**: эти слова дружат.
В английском так же. У каждого слова есть **лучшие друзья**, и лучше их не разлучать.
| По-русски | По-английски
| **сделать** заказ | **place** an order
| **сделать** ошибку | **make** a mistake
| **задать** вопрос | **ask** a question
~ Не спрашивайте «почему?». Просто знакомьтесь сразу с **парой**: не *mistake*, а *make a mistake*.
> You placed the order on Monday. = Вы сделали заказ в понедельник.
? Какой глагол дружит со словом mistake? :: do / *make / place :: Make a mistake — запоминаем парой.
# Make или do
Оба слова — «делать». Но есть подсказка.
- **make** — появляется **что-то новое**: ошибка, платёж, решение
- **do** — вы **выполняете дело**: работу, тест, своё лучшее
| make | do
| make a mistake (сделать ошибку) | do your best (сделать всё возможное)
| make a payment (сделать платёж) | do a test (провести проверку)
| make a decision (принять решение) | do me a favor (сделать мне одолжение)
| make sure (убедиться) | do the work (сделать работу)
> We made a mistake. = Мы сделали ошибку.
> I'll do my best to help. = Я сделаю всё возможное, чтобы помочь.
? I'll ___ my best. :: make / place / *do :: Do my best — запоминаем целиком.
# Слова вокруг заказа и денег
Проследим путь заказа. На каждом шаге — своя пара.
| Пара | Перевод
| place an order | сделать заказ
| make a payment | оплатить
| cancel an order | отменить заказ
| process a refund | оформить возврат
| issue a refund | выдать возврат
> I'd like to cancel my order. = Я хочу отменить свой заказ.
> I've processed your refund. = Я оформила ваш возврат.
x I've done your refund. => I've processed your refund. | Refund дружит с process и issue.
? Вы оформили возврат. I've ___ your refund. :: made / *processed / placed :: Process a refund.
# Слова вокруг проблемы
Теперь путь проблемы: клиент заметил, вы посмотрели, создали заявку, решили.
| Пара | Перевод
| have a question / a problem | есть вопрос / проблема
| take a look | посмотреть
| open a ticket | создать заявку
| solve a problem / resolve an issue | решить проблему
| give an update | сообщить новости
| file a complaint | подать жалобу
> Let me take a look. = Давайте я посмотрю.
> I've opened a ticket for you. = Я создала для вас заявку.
> I'll give you an update tomorrow. = Завтра я сообщу вам новости.
x We decided your problem. => We solved your problem. | «Решить» проблему — solve. А decide — принять решение.
? Let me ___ a look at your account. :: do / make / *take :: Take a look.
# Товар: где он сейчас
Маленькие выражения с предлогом учим как **одно длинное слово**.
| Выражение | Перевод
| in stock | в наличии
| out of stock | нет в наличии
| on the way | в пути
| on hold | на паузе, на удержании
> This item is out of stock. = Этого товара нет в наличии.
> Your package is on the way. = Ваша посылка в пути.
> Your order is on hold. = Ваш заказ приостановлен.
~ **In** stock — внутри склада, **out of** stock — на складе пусто.
? Посылка уже едет. It's ___. :: in the way / *on the way / out of the way :: В пути — on the way. А in the way — «мешает на дороге».
# Деньги и случайности
| Выражение | Перевод
| for free / free of charge | бесплатно
| at no extra cost | без доплаты
| by mistake | по ошибке
| in advance | заранее
| just in case | на всякий случай
| on behalf of | от имени
> You were charged by mistake. = С вас списали деньги по ошибке.
> We'll replace it at no extra cost. = Мы заменим это без доплаты.
> Thank you in advance! = Заранее спасибо!
> Just in case, here is the link. = На всякий случай, вот ссылка.
? Клиент нажал не туда и купил лишнее. He bought it ___. :: in advance / for free / *by mistake :: Случайно, по ошибке — by mistake.
# Мостики между мыслями
Эти выражения соединяют предложения. С ними речь звучит живо и естественно.
| Выражение | Перевод
| in that case | в таком случае
| as far as I know | насколько я знаю
| to be honest | честно говоря
> It's out of stock. In that case, I can offer a refund. = Этого нет в наличии. В таком случае могу предложить возврат.
> As far as I know, it's free. = Насколько я знаю, это бесплатно.
Как запоминать? Возьмите **три выражения в день**. Скажите каждое вслух и придумайте пример из жизни. Завтра повторите. Так они останутся надолго.
? «Я не хочу ждать новый товар». — «___, I can refund you». :: To be honest / By mistake / *In that case :: В таком случае — in that case.
`;

  const fail = (n, m) => { throw new Error(`data-lessons.js, строка ${n + 1}: ${m}`); };
  const split2 = (s, sep, n) => { const i = s.indexOf(sep); if (i < 0) fail(n, `нет «${sep.trim()}»: ${s}`); return [s.slice(0, i).trim(), s.slice(i + sep.length).trim()]; };
  const LESSONS = {}; let steps = null, step = null;
  TEXT.split("\n").forEach((raw, n) => {
    const line = raw.trim(); if (!line) return;
    const m = line.match(/^([@#=>x|\-~?]) (.+)$/), k = m ? m[1] : "", s = m ? m[2] : line;
    if (k === "@") { steps = LESSONS[s] = []; step = null; return; }
    if (k === "#") { step = { title: s, blocks: [] }; steps.push(step); return; }
    if (!step) fail(n, "текст до первого шага");
    const B = step.blocks, last = B[B.length - 1], add = b => B.push(b);
    if (k === "=") {
      const [parts, ru] = split2(s, " => ", n);
      // «Подпись: слово», подпись сама может содержать « + »
      const bricks = []; let label = "";
      parts.split(" + ").forEach(p => { const i = p.indexOf(": "); if (i < 0) { label += p + " + "; return; } bricks.push([label + p.slice(0, i), p.slice(i + 2)]); label = ""; });
      if (label || bricks.length < 2) fail(n, "кирпичики без подписи");
      add({ t: "bricks", bricks, ru });
    } else if (k === ">") { const e = split2(s, " = ", n); last && last.t === "ex" ? last.items.push(e) : add({ t: "ex", items: [e] }); }
    else if (k === "x") { const [bad, rest] = split2(s, " => ", n), [good, why] = rest.split(" | "); add({ t: "fix", bad, good, why: why || "" }); }
    else if (k === "|") { const row = s.split(" | ").map(c => c.trim()); if (last && last.t === "table") { if (row.length !== last.rows[0].length) fail(n, "другое число колонок"); last.rows.push(row); } else add({ t: "table", rows: [row] }); }
    else if (k === "-") { last && last.t === "list" ? last.items.push(s) : add({ t: "list", items: [s] }); }
    else if (k === "~") add({ t: "tip", text: s });
    else if (k === "?") {
      const [q, o, why] = s.split(" :: "), options = (o || "").split(" / "), a = options.findIndex(x => x.startsWith("*"));
      if (!why || options.filter(x => x.startsWith("*")).length !== 1) fail(n, "у вопроса нужен один верный ответ и объяснение");
      // место верного ответа меняем, чтобы его нельзя было угадать по привычке
      const right = options.splice(a, 1)[0].slice(1), at = (q.length + why.length) % (options.length + 1);
      options.splice(at, 0, right);
      add({ t: "ask", q, options, a: at, why });
    } else add({ t: "p", text: line });
  });
  window.GRAMMAR.forEach(g => {
    if (!LESSONS[g.id]) throw new Error(`data-lessons.js: нет урока ${g.id}`);
    LESSONS[g.id].forEach(s => { if (!s.blocks.some(b => b.t === "ask")) throw new Error(`data-lessons.js: ${g.id}, «${s.title}» без вопроса`); });
    g.steps = LESSONS[g.id];
  });
})();
