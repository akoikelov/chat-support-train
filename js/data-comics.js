// КОМИКСЫ: одна история на каждый день плана с новой лексикой или грамматикой.
// В истории только то, что к этому дню уже пройдено: слова в [скобках] проверяет tools/export-content.js.
//
// Формат:
//   @ день | English title | Русское название | грамматика (g1,g2)
//   # подпись кадра = перевод | поза | фон | детали
//        поза — картинка из frontend/src/comics/art: phones (в наушниках, смеётся), smile, look (за ноутбуком), work (в наушниках),
//        shock, oops (ужас), plead (машет руками), agree (в восторге), laugh, tired (задумалась), heart (спокойно), mug, cosy (с планшетом), hug (с дочкой), cheer
//        фон: day, evening, night, home        детали: cat, bang (!!!), spark, love, sweat
//        если есть страница frontend/src/comics/c01.png, .jpg или .webp (номер по порядку комикса), рисунок берётся с неё, а поза и детали не нужны
//   C: клиент = перевод     C Emma: другой собеседник     M: мой ответ в чате
//   S: говорю вслух         T: думаю                      K: дочка
//   N: заголовок списка, дальше строки «- пункт = перевод»
//   P: полезная фраза = перевод
//   ? вопрос :: вариант / *верный / вариант :: объяснение
// В кадре сначала рисуется чат, потом список, потом реплики героини.
// [слово] — слово из лексики, [формой:слово] — если форма другая, {так} — грамматика урока.
(function () {
  const TEXT = `
@ 1 | My First Day | Мой первый день | g1
# 9:00 AM. My first shift! = 9 утра. Моя первая смена! | phones | day | spark
S: Hi! I{'m} Aikol. I{'m} a [support agent]! = Привет! Я Айкол. Я сотрудник поддержки!
S: This {is} my first [shift]! = Это моя первая смена!
# Meet the team = Знакомство с командой | agree | day | love
S: My [support team] {is} great. We {help} [customers:customer] every day! = Моя команда поддержки отличная. Мы помогаем клиентам каждый день!
S: Emma {is} my [supervisor]. She {works} here too. = Эмма — моя старшая. Она тоже здесь работает.
# The first chat = Первый чат | look | day | bang
C: Hello! {Are} you a robot? = Здравствуйте! Вы робот?
M: No, I{'m} a real person! How can I help you? = Нет, я настоящий человек! Чем могу помочь?
T: This [customer] {is} funny! = Этот клиент забавный!
# Oh no, a problem! = Ой, проблема! | shock | day | sweat
C: I {have} an [issue]. My app {doesn't} open. = У меня проблема. Моё приложение не открывается.
T: Hmm... I {don't} know the [solution]. = Хм... Я не знаю решения.
T: But I {have} a [knowledge base]! = Но у меня есть база знаний!
# End of the shift = Конец смены | cheer | evening | cat,love
C: It {works} now! You{'re} great! = Теперь работает! Вы молодец!
S: My first good [feedback]! I {love} this job! = Мой первый хороший отзыв! Я обожаю эту работу!
P: I'm a support agent. = Я сотрудник поддержки.
P: We help customers every day. = Мы помогаем клиентам каждый день.
P: How can I help you? = Чем могу помочь?
P: I don't know the solution. = Я не знаю решения.
P: It works now! = Теперь работает!
? Кто такая Emma? :: клиентка / *старшая смены / робот :: Emma is my **supervisor**: старшая, руководитель смены.
? Какая проблема у клиента? :: *приложение не открывается / нет денег / он не знает пароль :: My app **doesn't open**.
? Where is the solution? :: in the app / in the queue / *in the knowledge base :: Ответ нашёлся в базе знаний: **knowledge base**.

@ 2 | The Lost Password | Потерянный пароль | g2
# A new chat = Новый чат | work | day
C: Help! I can't [log in]! = Помогите! Я не могу войти!
M: Hi! {What is} your [username]? = Здравствуйте! Какое у вас имя пользователя?
S: Okay. An easy [request]! = Так. Лёгкий запрос!
# A strange question = Странный вопрос | shock | day | bang
C: It's sunny_cat. {What is} my [password]? = Это sunny_cat. А какой у меня пароль?
S: Oh! I don't know it! It's a [security] rule. = Ой! Я его не знаю! Это правило безопасности.
# Step by step = Шаг за шагом | look | day | spark
M: {Do you see} the “[Reset] password” button? = Вы видите кнопку «Сбросить пароль»?
C: Yes, I do. {Where is} the [verification code]? = Да. А где код подтверждения?
M: It's in your email! = Он в вашей почте!
# One minute later = Через минуту | smile | day | love
M: {Does it work} now? = Теперь работает?
C: Yes! My [account] is open! {Why are you} so nice? = Да! Мой аккаунт открыт! Почему вы такая милая?
S: Because I love my job! = Потому что я люблю свою работу!
# Break time = Перерыв | mug | home | cat
N: My question words = Мои вопросительные слова
- What? = Что? Какой?
- Where? = Где?
- When? = Когда?
- Why? = Почему?
- Who? = Кто?
S: {Who is} next? I'm ready! = Кто следующий? Я готова!
P: What is your username? = Какое у вас имя пользователя?
P: Do you see the button? = Вы видите кнопку?
P: Where is the verification code? = Где код подтверждения?
P: Does it work now? = Теперь работает?
P: I can't log in. = Я не могу войти.
? What is the problem? :: *The customer can't log in. / The customer has no email. / The website is closed. :: Клиент пишет: I **can't log in**.
? Почему Me не говорит пароль? :: она занята / *она его не знает / она забыла :: I **don't know** it: сотрудник не видит паролей клиентов.
? Where is the verification code? :: on the button / in the username / *in the email :: It's **in your email**.

@ 3 | My Cat Is Helping | Моя кошка помогает | g3
# A busy morning = Напряжённое утро | tired | day | sweat,cat
S: I{'m answering} three chats right now! = Я сейчас отвечаю в трёх чатах!
S: And my cat {is sleeping}. Lucky cat! = А моя кошка спит. Везёт ей!
# A new message = Новое сообщение | work | day
C: Hello? {Are} you {checking} my [account]? = Алло? Вы проверяете мой аккаунт?
M: Yes! I{'m checking} it right now. = Да! Я проверяю его прямо сейчас.
T: The [customer] {is waiting}... = Клиент ждёт...
# Suddenly! = Вдруг! | plead | day | cat,bang
M: asdfghjkl;;;;;; = (это печатает кошка)
S: No, kitty! You{'re walking} on my laptop! = Нет, киса! Ты ходишь по моему ноутбуку!
# Oops... = Ой... | oops | day | cat,sweat
C: What {are} you {writing}? I don't understand. = Что вы пишете? Я не понимаю.
M: Sorry! My cat {is helping} me today. = Извините! Моя кошка сегодня мне помогает.
# A happy ending = Счастливый конец | laugh | home | cat,love
C: Ha-ha! I{'m laughing}! I love your [support team]! = Ха-ха! Я смеюсь! Обожаю вашу команду поддержки!
S: My cat is a good [support agent]! = Моя кошка — хороший сотрудник поддержки!
P: I'm checking it right now. = Я проверяю это прямо сейчас.
P: I'm answering another chat. = Я отвечаю в другом чате.
P: What are you writing? = Что вы пишете?
P: I don't understand. = Я не понимаю.
P: The customer is waiting. = Клиент ждёт.
? What is the cat doing in the first picture? :: It is walking. / *It is sleeping. / It is eating. :: My cat **is sleeping**.
? Кто написал asdfghjkl? :: клиент / Me / *кошка :: Кошка ходит по ноутбуку: You**'re walking** on my laptop!
? Клиент сердится? :: да, очень / *нет, он смеётся / он ушёл :: I**'m laughing**! Он смеётся.

@ 4 | Where Is My Package? | Где моя посылка? | g1,g2,g3
# An angry message = Сердитое сообщение | shock | day | bang
C: Where {is} my [order]? My [package:package / parcel] {is} late! = Где мой заказ? Моя посылка опаздывает!
T: Oh... An angry [customer]. = Ой... Сердитый клиент.
# Stay calm = Спокойствие | heart | day | spark
M: I{'m} sorry about that! What {is} your [order number]? = Мне очень жаль! Какой у вас номер заказа?
T: Breathe... Be polite... I can do this! = Дышу... Вежливо... Я справлюсь!
# Looking for the box = Ищем коробку | work | day
C: It's 5512. = 5512.
M: Thank you! I{'m checking} the [tracking number] now. = Спасибо! Я сейчас проверяю трек-номер.
S: Where {are} you, little box? = Где же ты, коробочка?
# Found! = Нашлась! | agree | day | bang
M: Your [package:package / parcel] {is} in our [warehouse]. The new [delivery] day is Friday. = Ваша посылка на нашем складе. Новый день доставки — пятница.
S: The [address] {is} wrong! That's why! = Адрес неправильный! Вот почему!
# A special day = Особенный день | cheer | day | love
C: Friday? Great! It's a present for my son. His birthday is on Saturday! = Пятница? Отлично! Это подарок сыну. У него день рождения в субботу!
S: Phew! No more [delay]! = Фух! Больше никаких задержек!
P: What is your order number? = Какой у вас номер заказа?
P: I'm checking the tracking number. = Я проверяю трек-номер.
P: Your package is in our warehouse. = Ваша посылка на нашем складе.
P: I'm sorry about that! = Мне очень жаль!
P: The address is wrong. = Адрес неправильный.
? Where is the package? :: in the shop / *in the warehouse / at home :: Your package is in our **warehouse**: на складе.
? Почему посылка опаздывает? :: *неправильный адрес / плохая погода / клиент не заплатил :: The **address** is wrong.
? Для кого подарок? :: для жены / для кошки / *для сына :: It's a present for my **son**.

@ 5 | The Green Dress | Зелёное платье | g4
# Monday morning = Утро понедельника | shock | day | bang
C: I {ordered} a blue dress, but I {got} a green one! = Я заказала синее платье, а получила зелёное!
S: Oh no! What {happened}? = О нет! Что случилось?
# Questions = Вопросы | work | day
M: I'm sorry! When {did} you {order} it? = Мне жаль! Когда вы его заказали?
C: Last week. It {arrived} yesterday. = На прошлой неделе. Оно пришло вчера.
# A little detective = Маленький детектив | tired | day | spark
T: I {found} the [order]... The [customer] {clicked} “green”! = Я нашла заказ... Клиентка нажала «зелёный»!
T: It was not our mistake! = Это была не наша ошибка!
# The truth = Правда | look | day | love
M: I {checked} your [order]. The color was green. = Я проверила ваш заказ. Цвет был зелёный.
C: Oh... I {didn't see} that! I {forgot} my glasses! = Ой... Я этого не увидела! Я забыла очки!
M: No problem! We can change the [item]. = Не страшно! Мы можем поменять товар.
# In the evening = Вечером | hug | home | love
K: Mom, {did} you {have} a good day? = Мама, у тебя был хороший день?
S: Yes! I {helped} ten people and {found} one dress! = Да! Я помогла десяти людям и нашла одно платье!
P: What happened? = Что случилось?
P: When did you order it? = Когда вы это заказали?
P: I checked your order. = Я проверила ваш заказ.
P: It arrived yesterday. = Оно пришло вчера.
P: I didn't see that. = Я этого не увидела.
? What did the customer get? :: a blue dress / *a green dress / glasses :: I **got** a green one.
? Почему пришло зелёное платье? :: *клиентка сама нажала «зелёный» / склад ошибся / синих не было :: The customer **clicked** “green”.
? When did the dress arrive? :: last week / today / *yesterday :: It **arrived yesterday**. А заказали его last week.

@ 8 | Two Payments | Два платежа | g5
# A money problem = Проблема с деньгами | shock | day | bang
C: You{'ve} [charged:charge] me two times! I'm so angry! = Вы списали с меня деньги два раза! Я так злюсь!
S: Oh... Two [payments:payment]! = Ох... Два платежа!
# First, I listen = Сначала слушаю | heart | day | sweat
M: I'm very sorry! {Have} you {received} a [receipt]? = Мне очень жаль! Вы получили чек?
C: Yes. I{'ve received} two! = Да. Я получила два!
T: Stay calm. Find the problem. = Спокойно. Найди проблему.
# The search = Поиск | work | day | spark
M: I{'ve checked} your [balance]. One [transaction] is extra. = Я проверила ваш баланс. Одна операция лишняя.
S: I{'ve found} it! = Нашла!
# The solution = Решение | smile | day | spark
M: I{'ve} just {sent} your [refund]. = Я только что отправила ваш возврат.
C: Already? {Have} you really {done} it? = Уже? Вы правда это сделали?
M: Yes, I have! = Да!
# Good news = Хорошие новости | mug | evening | cat,love
C: The money {has arrived}! Thank you! = Деньги пришли! Спасибо!
S: I{'ve solved} it! Tea time! = Я всё решила! Пора пить чай!
P: Have you received a receipt? = Вы получили чек?
P: I've checked your balance. = Я проверила ваш баланс.
P: I've found the problem. = Я нашла проблему.
P: I've just sent your refund. = Я только что отправила ваш возврат.
P: The money has arrived. = Деньги пришли.
? What is the problem? :: *There are two payments. / There is no receipt. / The card is lost. :: You've **charged** me **two times**.
? Что сделала Me? :: дала скидку / *вернула деньги / закрыла аккаунт :: I've just sent your **refund**: возврат денег.
? Деньги уже у клиентки? :: нет, ещё в пути / неизвестно / *да, пришли :: The money **has arrived**: результат уже есть.

@ 9 | Off and On Again | Выключить и включить | g8
# A slow app = Медленное приложение | tired | day
C: Your [app] is so [slow]! And now I see an [error message]! = Ваше приложение такое медленное! А теперь я вижу сообщение об ошибке!
S: A new [bug]? Let's look! = Новый баг? Давай посмотрим!
# Step one = Шаг первый | look | day | spark
M: {First}, {close} the [app]. {Then}, [restart] your phone. = Сначала закройте приложение. Потом перезапустите телефон.
C: Okay. One minute... = Хорошо. Минутку...
# Five minutes later = Через пять минут | oops | day | bang
C: Hi! It's me again. I'm on my wife's [device] now. What's next? = Привет! Это снова я. Я теперь с устройства жены. Что дальше?
M: {After that}, [clear] the [cache]. {Don't delete} your photos! = После этого очистите кэш. Не удаляйте фотографии!
# Where is it? = Где это? | work | day | sweat
C: Where is the button? = Где кнопка?
M: It's {at the bottom} of the page. {Please send} me a [screenshot]. = Она внизу страницы. Пришлите мне, пожалуйста, скриншот.
# The screenshot = Скриншот | laugh | day | cat,love
C: Here it is! 🐈 = Вот он! 🐈
M: That's your cat! {Try} again, please! = Это ваша кошка! Попробуйте ещё раз, пожалуйста!
C: Oops! But the [app] works now! = Ой! Но приложение теперь работает!
S: What a cute [screenshot]! = Какой милый скриншот!
P: First, close the app. = Сначала закройте приложение.
P: Then, restart your phone. = Потом перезапустите телефон.
P: Don't delete your photos. = Не удаляйте фотографии.
P: It's at the bottom of the page. = Это внизу страницы.
P: Please send me a screenshot. = Пришлите мне, пожалуйста, скриншот.
? What is the first step? :: *Close the app. / Clear the cache. / Delete the photos. :: **First**, close the app.
? Где кнопка? :: вверху страницы / *внизу страницы / в телефоне жены :: It's **at the bottom** of the page.
? Что было на скриншоте? :: ошибка / жена клиента / *кошка :: That's your **cat**!

@ 10 | The Wedding Dress | Свадебное платье | g6
# A worried bride = Взволнованная невеста | agree | day | bang
C: {Will} my [order] {arrive} tomorrow? It's my wedding dress! = Мой заказ придёт завтра? Это моё свадебное платье!
S: A wedding! I{'ll help} her! = Свадьба! Я ей помогу!
# A promise = Обещание | heart | day | love
M: Don't worry! I{'ll check} the [delivery] right now. = Не волнуйтесь! Я сейчас же проверю доставку.
C: Thank you! I {won't sleep} tonight... = Спасибо! Я сегодня не усну...
# The clock is ticking = Время идёт | shock | evening | sweat
T: The [warehouse] is closing soon... = Склад скоро закрывается...
S: I{'ll write} to them now! = Я сейчас им напишу!
# Good news = Хорошие новости | phones | evening | spark
M: Your dress {will arrive} tomorrow morning! = Ваше платье придёт завтра утром!
C: I'm so happy! I{'ll send} you a photo! = Я так счастлива! Я пришлю вам фото!
# The next day = На следующий день | cosy | home | cat,love
C: Look! We did it! 👰 = Смотрите! У нас получилось! 👰
S: She's so beautiful! I{'m going to cry}! = Она такая красивая! Я сейчас заплачу!
P: I'll check it right now. = Я сейчас же проверю.
P: Will it arrive tomorrow? = Это придёт завтра?
P: It will arrive tomorrow morning. = Это придёт завтра утром.
P: Don't worry! = Не волнуйтесь!
P: I'll send you a photo. = Я пришлю вам фото.
? What is in the package? :: *a wedding dress / a phone / a photo :: It's my **wedding dress**.
? Когда придёт заказ? :: сегодня вечером / *завтра утром / через неделю :: It will arrive **tomorrow morning**.
? «I won't sleep tonight» значит... :: я хорошо посплю / я уже спала / *я не буду спать :: **won't** = will not: не буду.

@ 11 | An Angry Customer | Сердитый клиент | g5,g6
# Oh no... = О нет... | shock | day | bang
C: This is terrible! The [app] {has} [crashed:crash] again! 😡 = Это ужасно! Приложение опять вылетело! 😡
S: Oh... He's very angry. = Ох... Он очень сердится.
# Breathe = Дыши | heart | day | spark
M: I [understand]. This is really [frustrating]. = Я понимаю. Это действительно неприятно.
T: Breathe... Be kind... I can do this! = Дышу... По-доброму... Я справлюсь!
# Kind words = Добрые слова | work | day
M: I [apologize] for the [inconvenience]. I{'ll check} it right now. = Прошу прощения за неудобство. Я сейчас же проверю.
C: Hmm. Okay. I'm waiting. = Хм. Ладно. Жду.
# A surprise = Сюрприз | smile | day | spark
M: Thank you for your [patience]! We{'ve fixed} it. = Спасибо за терпение! Мы всё исправили.
C: So fast? I'm sorry. I had a bad day. = Так быстро? Извините. У меня был плохой день.
M: [Of course], I [understand]! = Конечно, я понимаю!
# Lesson of the day = Урок дня | mug | evening | cat,love
N: Lesson of the day = Урок дня
- Be calm = Будь спокойной
- Be polite = Будь вежливой
- Listen = Слушай
- Find a [solution] = Найди решение
S: Kind words work! = Добрые слова работают!
P: I understand. = Я понимаю.
P: This is really frustrating. = Это действительно неприятно.
P: I apologize for the inconvenience. = Прошу прощения за неудобство.
P: Thank you for your patience! = Спасибо за терпение!
P: We've fixed it. = Мы всё исправили.
? Why is the customer angry? :: The refund is late. / *The app has crashed. / The price is high. :: The app has **crashed**: вылетело.
? Что Me сделала сначала? :: *сказала, что понимает его / попросила подождать до завтра / закрыла чат :: I **understand**. Сначала — понимание, потом решение.
? Почему клиент извинился? :: он ошибся чатом / он забыл пароль / *у него был плохой день :: I had a **bad day**.

@ 15 | The Magic Words | Волшебные слова | g7
# Not like this! = Не так! | tired | day | sweat
T: “Give me your [order number]!” = «Дайте мне номер заказа!»
S: No, no, no! That's not polite! = Нет-нет-нет! Это невежливо!
# Much better = Гораздо лучше | look | day | spark
M: {Could you} [confirm] your [order number], please? = Подтвердите, пожалуйста, ваш номер заказа.
C: [Of course]! It's 7780. I [received:receive] a broken cup. = Конечно! 7780. Я получил разбитую чашку.
# Another question = Ещё вопрос | shock | day | bang
M: Oh no! {Could you} [attach] a photo, please? = О нет! Не могли бы вы прикрепить фото?
C: Here it is. = Вот оно.
S: Poor little cup! = Бедная чашечка!
# A good offer = Хорошее предложение | smile | day | love
M: {Would you like} a [refund], or {should we} [replace] it? = Хотите возврат или нам её заменить?
C: {Could you} [replace] it, please? = Замените её, пожалуйста.
M: [Certainly]! = Конечно!
# At home = Дома | hug | home | love
K: Give me a cookie! = Дай мне печенье!
S: “{Could I have} a cookie, please?” = «Можно мне печенье, пожалуйста?»
K: {May I have} two cookies, please? = Можно мне два печенья, пожалуйста?
P: Could you confirm your order number, please? = Подтвердите, пожалуйста, ваш номер заказа.
P: Could you attach a photo, please? = Прикрепите, пожалуйста, фото.
P: Would you like a refund? = Хотите возврат?
P: Should we replace it? = Нам её заменить?
P: May I have two cookies? = Можно мне два печенья?
? What is broken? :: a phone / *a cup / a laptop :: I received a broken **cup**.
? Что выбрал клиент? :: возврат денег / скидку / *замену :: Could you **replace** it, please?
? Как вежливо попросить печенье? :: Give me a cookie! / *Could I have a cookie, please? / I must have a cookie. :: Волшебные слова: **Could I... please?**

@ 16 | The Travelling Box | Коробка-путешественница | g9
# Where is it? = Где она? | tired | day
C: My order {was shipped} last week, but it's [still] not here! = Мой заказ отправили на прошлой неделе, а его всё ещё нет!
S: Hmm... Where is that box? = Хм... Где же эта коробка?
# In Paris! = В Париже! | oops | day | bang
M: I'm checking it [right now]. Oh! Your box {was sent} to Paris! = Я проверяю прямо сейчас. Ой! Вашу коробку отправили в Париж!
C: Paris?! I live in London! = Париж?! Я живу в Лондоне!
# A long trip = Долгое путешествие | agree | day | spark
N: The box trip = Путешествие коробки
- First, it {was sent} to Paris. = Сначала её отправили в Париж.
- [Then] it {was sent} to Rome. = Потом её отправили в Рим.
- [After that], it {was found} in Madrid! = После этого её нашли в Мадриде!
S: This box travels a lot! = Эта коробка много путешествует!
# The way home = Дорога домой | work | day
M: Your box {will be delivered} [within 24 hours]. = Вашу коробку доставят в течение 24 часов.
C: Lucky box! I [also] want to see Rome! = Везёт коробке! Я тоже хочу увидеть Рим!
# The end of the trip = Конец путешествия | mug | evening | cat,love
C: The box {has been delivered}! There's a postcard on it! = Коробку доставили! На ней открытка!
S: The problem {is solved}! [However], now I want a holiday! = Проблема решена! Однако теперь я хочу в отпуск!
P: Your order was shipped last week. = Ваш заказ отправили на прошлой неделе.
P: It was sent to Paris. = Его отправили в Париж.
P: It will be delivered within 24 hours. = Его доставят в течение 24 часов.
P: Your order has been delivered. = Ваш заказ доставлен.
P: The problem is solved. = Проблема решена.
? Where does the customer live? :: in Paris / *in London / in Madrid :: I live in **London**!
? Где нашли коробку? :: в Париже / в Риме / *в Мадриде :: It **was found** in Madrid.
? «It will be delivered» значит... :: *её доставят / её доставили / её отправили :: **will be** + третья форма — будущее.

@ 17 | The Night Shift | Ночная смена | g10
# The night shift = Ночная смена | tired | night
C: Good afternoon! It's sunny in Sydney! = Добрый день! В Сиднее солнечно!
T: Afternoon? It's 3 AM here... = День? У меня 3 часа ночи...
# A question = Вопрос | work | night
C: When will my [refund] arrive? = Когда придёт мой возврат?
M: It will arrive {within} 5 [business days]. = Он придёт в течение 5 рабочих дней.
S: Today is Monday. So... next Monday! = Сегодня понедельник. Значит... в следующий понедельник!
# A little problem = Небольшая проблема | shock | night | sweat
C: But I'm going on holiday {on} Friday! I need it {by} Friday! = Но я в пятницу уезжаю в отпуск! Он мне нужен до пятницы!
S: I'll ask the money team! They start {at} 4 AM. = Я спрошу команду по платежам! Они начинают в 4 утра.
# Good news = Хорошие новости | phones | night | spark
M: Good news! You'll get it {in} 2 days! = Хорошие новости! Вы получите его через 2 дня!
C: Wednesday? Fantastic! = В среду? Фантастика!
# 7:00 AM = 7 утра | hug | home | cat,love
K: Good morning, Mom! = Доброе утро, мама!
S: Good night, honey! I'll sleep {for} ten hours! = Спокойной ночи, милая! Я буду спать десять часов!
P: It will arrive within 5 business days. = Он придёт в течение 5 рабочих дней.
P: You'll get it in 2 days. = Вы получите его через 2 дня.
P: I need it by Friday. = Мне это нужно до пятницы.
P: They start at 4 AM. = Они начинают в 4 утра.
P: I'm going on holiday on Friday. = Я уезжаю в отпуск в пятницу.
? What time is it in the first picture? :: 3 PM / *3 AM / 7 AM :: It's **3 AM** here: три часа ночи.
? Когда клиент уезжает в отпуск? :: *в пятницу / в понедельник / в среду :: I'm going on holiday **on Friday**.
? Сегодня понедельник. «In 2 days» — это... :: во вторник / в пятницу / *в среду :: **in 2 days** — через 2 дня: среда.

@ 24 | Turn It On! | Включи её! | g11
# A dark room = Тёмная комната | look | day
C: My new lamp doesn't work! = Моя новая лампа не работает!
M: Thank you for {reaching out}! I'll {look into} it [right now]. = Спасибо, что обратились! Я сейчас же с этим разберусь.
# The first idea = Первая идея | tired | day | spark
M: Could you {turn it off} and {turn it on} again? = Не могли бы вы выключить её и снова включить?
C: I did. Nothing! = Уже. Ничего!
S: Hmm... Let me {figure it out}. = Хм... Дайте-ка я пойму, в чём дело.
# One more question = Ещё один вопрос | work | day
M: Is the cable in the wall? = Кабель в розетке?
C: {Hold on} a second. I'll {find out}. = Подождите секунду. Сейчас узнаю.
# Mystery solved! = Тайна раскрыта! | laugh | day | love
C: Oh... The cable is [still] in the box! 🙈 = Ой... Кабель всё ещё в коробке! 🙈
M: No problem! We've {sorted it out}! = Ничего страшного! Мы всё уладили!
S: I love easy [solutions:solution]! = Обожаю простые решения!
# In the evening = Вечером | oops | home | cat,bang
S: Oh no! My laptop won't {turn on}! = О нет! Мой ноутбук не включается!
K: Mom, is the cable in the wall? = Мама, а кабель в розетке?
P: Thank you for reaching out! = Спасибо, что обратились!
P: I'll look into it. = Я с этим разберусь.
P: Turn it off and turn it on again. = Выключите и снова включите.
P: Hold on a second. = Подождите секунду.
P: We've sorted it out! = Мы всё уладили!
? Why doesn't the lamp work? :: The lamp is broken. / *The cable is in the box. / It is too old. :: The cable is **still in the box**!
? «I'll look into it» значит... :: я посмотрю внутрь / я поищу это / *я разберусь :: **look into** — разобраться.
? Что смешного в конце? :: *с Me случилось то же, что с клиентом / дочка купила лампу / кошка сломала ноутбук :: Дочка задаёт тот же вопрос: **is the cable in the wall?**

@ 25 | The Best Agent | Лучший сотрудник | g12
# One hundred cups = Сто чашек | oops | day | bang
C: I {placed an order} for 100 cups, but I {made a mistake}! I need 10! = Я заказал 100 чашек, но ошибся! Мне нужно 10!
S: One hundred cups?! = Сто чашек?!
# Quick! = Быстро! | work | day | spark
M: Don't worry! Let me {take a look}. = Не волнуйтесь! Давайте я посмотрю.
T: It's not {on the way} yet. Good! = Он ещё не в пути. Хорошо!
# Done! = Готово! | smile | day | love
M: I've changed your order and {processed a refund} for 90 cups. = Я изменила ваш заказ и оформила возврат за 90 чашек.
C: And the price? = А сколько это стоит?
M: It's {free of charge}! = Это бесплатно!
# A message from Emma = Сообщение от Эммы | agree | day | bang,spark
C Emma: Aikol, you always {do your best}. You're our best [support agent]! = Айкол, ты всегда стараешься изо всех сил. Ты наш лучший сотрудник поддержки!
S: Me?! Really?! = Я?! Правда?!
# At home = Дома | hug | home | cat,love
S: On my first day, I didn't know the answers. Now I help people every day! = В первый день я не знала ответов. А теперь я каждый день помогаю людям!
K: Mom, I'm proud of you! = Мама, я тобой горжусь!
P: I placed an order. = Я сделал заказ.
P: I made a mistake. = Я ошибся.
P: Let me take a look. = Давайте я посмотрю.
P: I've processed a refund. = Я оформила возврат.
P: It's free of charge. = Это бесплатно.
? How many cups does the customer need? :: 100 / 90 / *10 :: I need **10**! Сто чашек он заказал по ошибке.
? Заказ уже отправили? :: *нет, ещё не отправили / да, он в пути / да, его доставили :: It's not **on the way** yet.
? Who is the best support agent? :: Emma / *Me / the customer :: Эмма пишет: You're our **best support agent**!
`;

  const fail = (n, m) => { throw new Error(`data-comics.js, строка ${n + 1}: ${m}`); };
  const pair = (s, n) => { const i = s.indexOf(" = "); if (i < 0) fail(n, `нет перевода: ${s}`); return { en: s.slice(0, i).trim(), ru: s.slice(i + 3).trim() }; };
  const ART = ["phones", "smile", "look", "work", "shock", "oops", "plead", "agree", "laugh", "tired", "heart", "mug", "cosy", "hug", "cheer"], BG = ["day", "evening", "night", "home"], ADD = ["cat", "bang", "spark", "love", "sweat"];
  const COMICS = []; let c = null, p = null;
  TEXT.split("\n").forEach((raw, n) => {
    const s = raw.trim(); if (!s) return;
    let m;
    if ((m = s.match(/^@ (.+)$/))) {
      const [day, title, ru, g] = m[1].split(" | ");
      c = { id: "day-" + day, day: +day, title, ru, grammar: g.split(","), panels: [], phrases: [], quiz: [] }; p = null; COMICS.push(c);
    } else if ((m = s.match(/^# (.+)$/))) {
      const [cap, art, bg, add = ""] = m[1].split(" | "), adds = add ? add.split(",") : [];
      if (!ART.includes(art) || !BG.includes(bg) || adds.some(a => !ADD.includes(a))) fail(n, "неизвестная поза, фон или деталь");
      p = { cap: pair(cap, n), art, bg, add: adds, chat: [], says: [] }; c.panels.push(p);
    } else if ((m = s.match(/^([CM])(?: ([A-Z]\w+))?: (.+)$/))) p.chat.push({ who: m[1] === "M" ? "me" : "customer", ...(m[2] ? { name: m[2] } : {}), ...pair(m[3], n) });
    else if ((m = s.match(/^([STK]): (.+)$/))) p.says.push({ how: { S: "say", T: "think", K: "kid" }[m[1]], ...pair(m[2], n) });
    else if ((m = s.match(/^N: (.+)$/))) p.note = { ...pair(m[1], n), items: [] };
    else if ((m = s.match(/^- (.+)$/))) p.note.items.push(pair(m[1], n));
    else if ((m = s.match(/^P: (.+)$/))) c.phrases.push(pair(m[1], n));
    else if ((m = s.match(/^\? (.+)$/))) {
      const [q, o, why] = m[1].split(" :: "), options = (o || "").split(" / "), a = options.findIndex(x => x.startsWith("*"));
      if (!why || options.filter(x => x.startsWith("*")).length !== 1) fail(n, "у вопроса нужен один верный ответ и объяснение");
      c.quiz.push({ q, options: options.map(x => x.replace(/^\*/, "")), a, why });
    } else fail(n, "непонятная строка: " + s);
  });
  window.COMICS = COMICS;
})();
