// МИНИ-ЧАТЫ к главам раздела «Фразы для чата»: клиент пишет, ученик отвечает фразой из этой или прошлых глав.
//
// Формат чата:
//   # глава | название | клиент | аватар | ситуация
//   < сообщение клиента = перевод
//   ? задача = фраза, фраза      какие фразы подходят (глава + номер с нуля). Первая — образец.
//   ? задача = ask6{шаблон}      та же фраза, но с деталями этого чата
//   > реплика оператора = перевод   (её ученик не печатает)
// Чат открывают по номеру внутри главы, поэтому новые добавляйте в конец главы.
//
// Шаблон: (a|b) — любой вариант, [x] — можно без этого, « | » — другой вариант целиком. Первый вариант = сама фраза.
// Слово please и имя клиента при проверке не учитываются.
(function () {
  const P = {
    greet: [
      "(Hi|Hello)! (Thank you|Thanks) for (contacting us|reaching out). My name is Aikol. How (can|may) I help you [today]?",
      "(Hello|Hi)! I'm (happy|glad) to help [you]. | I'm (happy|glad) to help [you]. | I (would|will) be (happy|glad) to help [you].",
      "(Good morning|Hello|Hi)! Welcome to our [support] chat. | Good morning! Welcome to [the] support chat.",
      "(Thank you|Thanks) for (reaching out|contacting us|writing to us|contacting support)!",
      "How are you [today]? | How are you doing [today]?"
    ],
    ask: [
      "(Could|Can|Would) you please (send|give|tell) me your order number? | (May|Can|Could) I have your order number? | What is your order number?",
      "(May|Can|Could) I have your email [address], please? | (Could|Can) you (send|give|tell) me your email [address]? | What is your email [address]?",
      "(Could|Can) you tell me more about (the|this|your) (problem|issue)? | (Could|Can) you tell me more?",
      "When did (this|the|your) (problem|issue) (start|begin)? | When did (it|this) (start|begin)?",
      "(What|Which) device and browser (are you using|do you use)?",
      "(Could|Can) you send (me|us) a screenshot, please? | (Could|Can) you send a screenshot?",
      "Just to confirm, you want to cancel your order, (right|correct)?",
      "(Sorry|I'm sorry), I (didn't|don't) understand. (Could|Can) you explain (it|that|this) again, please? | (Sorry|I'm sorry), I (didn't|don't) understand. (Could|Can) you explain [it|that|this]?"
    ],
    empathy: [
      "I'm sorry to hear (that|this|about that|about this). | I'm (so|very|really) sorry to hear (that|this|about that).",
      "I understand how frustrating (this|it|that) is. | I [completely|really] understand how (frustrating|upsetting|annoying) (this|it|that) is.",
      "(I|We) apologize for the inconvenience. | (I|We) apologize for (this|any) inconvenience. | (Sorry|I'm sorry|We are sorry) for the inconvenience.",
      "I completely understand your (concern|concerns). | I [fully|totally] understand your (concern|concerns).",
      "(Thank you|Thanks) for (your patience|being patient).",
      "Don't worry, I (will|can) help you with (this|that|it). | Don't worry, I (will|can) help [you].",
      "(Thank you|Thanks) for (letting us know|letting me know|telling us|telling me|reporting this)."
    ],
    hold: [
      "Let me check (that|this|it) for you. | (Let me|I will) check [that|this|it]. | I will check (that|this|it) for you.",
      "(Could|Can) you please wait (2–3 minutes|a few minutes|a couple of minutes|a moment|a minute) while I check? | (Could|Can) you wait (2–3 minutes|a few minutes|a moment|a minute) while I check (it|this|that)? | (Could|Can) you wait (2–3 minutes|a few minutes|a moment|a minute)?",
      "One moment, please. | (One|Just a|Just one) (moment|minute|second).",
      "(Thank you|Thanks) for waiting.",
      "I'm still checking. (Thank you|Thanks) for (your patience|waiting). | I'm still checking (it|this|that). (Thank you|Thanks) for (your patience|waiting)."
    ],
    solve: [
      "Good news! I (have fixed|fixed|have solved|solved|have resolved) the (problem|issue). | Good news! The (problem|issue) (is|has been) (fixed|solved|resolved).",
      "Please follow these steps: | Follow (the|these) (steps|instructions).",
      "First, go to Settings. (Then|After that), click Password. | First, go to [the] settings. (Then|After that), click on Password.",
      "Please clear your cache and try again. | Clear (your|the) [browser] cache and try [it] again.",
      "I (have sent|sent|have just sent|just sent) you an email with (a|the) link.",
      "(Your|The) (refund|money) will (arrive|come) (in|within) 3–5 (business|working) days. | You will (get|receive) (your|the) (refund|money) (in|within) 3–5 (business|working) days.",
      "Is it working now? | Does it work now?",
      "Does (that|this|it) answer your question?"
    ],
    bad: [
      "Unfortunately, (this|the|that) item is (out of stock|not in stock|not available). | (I'm sorry, but|I'm afraid) (this|the|that) item is (out of stock|not in stock|not available).",
      "I'm afraid we can't do (that|this|it) because of our (policy|rules). | (Unfortunately|I'm sorry, but) we can't do (that|this|it) because of our (policy|rules).",
      "(However|But), (I|we) can (offer|give) you (a 10% discount|10% off). | (I|We) can (offer|give) you (a 10% discount|10% off).",
      "What I can do is give you a refund.",
      "I (understand|know) this is not the answer you (wanted|want|expected|were hoping for)."
    ],
    escalate: [
      "I will (forward|send|pass) your (request|question|problem|issue) to (our|the) (technical|tech) team. | I will (forward|send|pass) (it|this) to (our|the) (technical|tech) team. | I will pass (it|this|your request) on to (our|the) technical team.",
      "I (have created|created|have opened|opened) a ticket for you. (The ticket|Your ticket|The|Your) number is 4521.",
      "(Our|The) team will (contact|email|write to|get back to) you (within|in) 24 hours. | (Our|The) technical team will (contact|email|write to|get back to) you (within|in) 24 hours.",
      "(Let me|I will) (connect|transfer) you (with|to) my (supervisor|manager).",
      "You will (receive|get) an email update. | You will (receive|get) an update (by|via) email. | You will (receive|get) an email [with an update]."
    ],
    close: [
      "Is there anything else I can (help you with|help with|do for you)? | Is there anything else? | (Can|May) I help you with anything else?",
      "(Thank you|Thanks) for (contacting us|reaching out|contacting support)!",
      "Have a (great|good|nice|wonderful|lovely) day!",
      "It was a pleasure (helping|to help) you. | It was my pleasure [to help you].",
      "If you have (any other|any more|any|other|more) questions, feel free to (contact|write to|message) us. | If you have (any other|any more|any|other|more) questions, (please|you can [always]) (contact|write to|message) us.",
      "Since I haven't heard from you, I will close (this|the) chat now. Have a (nice|great|good) day! | Since I haven't heard from you, I will close (this|the) chat [now]."
    ]
  };

  const TEXT = `
# greet | Первое сообщение | Emma | 👩 | Клиентка только что открыла чат. Начните разговор.
< Hello! Is this customer support? = Здравствуйте! Это поддержка?
? Полное приветствие: поздоровайтесь, поблагодарите за обращение, назовите своё имя, спросите, чем помочь. = greet0
< Hi! I have a question about my order. = Здравствуйте! У меня вопрос о заказе.
? Скажите, что рады помочь. = greet1
# greet | Утро в чате | Tom | 👨 | 9 утра, ваша смена началась. Клиент пишет первым.
< Good morning! = Доброе утро!
? Пожелайте доброго утра и пригласите в чат поддержки: «добро пожаловать». = greet2
< Thank you! = Спасибо!
? Вежливо спросите, как у клиента дела. = greet4
< I'm fine, thanks. I need some help with my account. = Хорошо, спасибо. Мне нужна помощь с аккаунтом.
? Скажите, что рады помочь. = greet1
# greet | Письмо с сайта | Olivia | 👱‍♀️ | Клиентка нашла вас через форму на сайте.
< Hi, I found this chat on your website. = Здравствуйте, я нашла этот чат на вашем сайте.
? Поблагодарите за то, что она написала. = greet3
< No problem! Can you help me with a refund? = Не за что! Можете помочь с возвратом?
? Скажите, что рады помочь. = greet1

# ask | Где заказ? | Jack | 🧔 | Клиент спрашивает про заказ, но не пишет никаких данных.
< Hello, I have a problem with my order. = Здравствуйте, у меня проблема с заказом.
? Поздоровайтесь и скажите, что рады помочь. = greet1
< Great. So, where is it? = Отлично. Так где он?
? Чтобы найти заказ, попросите его номер. = ask0
< It's 7310. = 7310.
? Для проверки попросите ещё и адрес электронной почты. = ask1
# ask | Сайт не работает | Mia | 👩‍🦰 | Клиентка пишет очень коротко. Соберите информацию о проблеме.
< Your website is broken! = Ваш сайт сломан!
? Попросите рассказать о проблеме подробнее. = ask2
< I can't open the payment page. = Я не могу открыть страницу оплаты.
? Узнайте, когда это началось. = ask3
< Yesterday evening. = Вчера вечером.
? Спросите, с какого устройства и в каком браузере она работает. = ask4
< iPhone and Safari. I see a strange error. = iPhone и Safari. Я вижу странную ошибку.
? Попросите прислать снимок экрана. = ask5
# ask | Непонятное сообщение | Leo | 👦 | Клиент торопится и пишет с ошибками.
< Hi! order stop no want = Привет! заказ стоп не хочу
? Извинитесь, скажите, что не поняли, и попросите объяснить ещё раз. = ask7
< Sorry! I don't want my order. Please stop it. = Извините! Мне не нужен мой заказ. Остановите его.
? Уточните, правильно ли вы поняли: он хочет отменить заказ. = ask6
< Yes, that's right. = Да, верно.
? Попросите номер заказа. = ask0

# empathy | Разбитая чашка | Grace | 👵 | Клиентка получила сломанный товар. Она расстроена.
< Hi. I got my cup today and it's broken. = Здравствуйте. Сегодня мне пришла чашка, и она разбита.
? Посочувствуйте: вам жаль это слышать. = empathy0, empathy1
< It was a gift for my sister. The party is tomorrow! = Это был подарок для сестры. Праздник завтра!
? Успокойте её: не нужно волноваться, вы поможете. = empathy5
< Thank you. What do you need from me? = Спасибо. Что вам нужно от меня?
? Попросите номер заказа. = ask0
# empathy | Приложение вылетает | Ryan | 👨‍🦱 | Приложение закрывается у клиента уже третий раз.
< Your app closes again and again! It's the third time today! = Ваше приложение снова и снова закрывается! Сегодня уже третий раз!
? Покажите, что понимаете, как это неприятно. = empathy1, empathy0
< So fix it, please. = Так почините, пожалуйста.
? Извинитесь за неудобства. = empathy2
< OK. I just want to work. = Ладно. Я просто хочу работать.
? Спросите, каким устройством и браузером он пользуется. = ask4
< A Windows laptop and Chrome. I also found a mistake on your home page. = Ноутбук на Windows и Chrome. Ещё я нашёл ошибку на вашей главной странице.
? Поблагодарите за то, что он сообщил. = empathy6
# empathy | Мои данные в безопасности? | Sofia | 👩‍💼 | Клиентка беспокоится о своей карте.
< I got a strange email from your company. Is my card safe? = Я получила странное письмо от вашей компании. Моя карта в безопасности?
? Скажите, что полностью понимаете её беспокойство. = empathy3
< So what should I do? = Так что мне делать?
? Попросите прислать скриншот письма. = ask5{Could you send me a screenshot, please? | (Could|Can) you send (me|us) a screenshot [of (the|this|that) email]?}
< OK, I need a few minutes to make it. Sorry! = Хорошо, мне нужно несколько минут, чтобы его сделать. Извините!
> No problem, take your time. = Ничего страшного, не торопитесь.
< Here it is. Sorry again, I was very slow. And you waited so long! = Вот он. Ещё раз извините, я очень медленно. А вы так долго ждали!
> It's really no problem. I need five more minutes to read it. = Правда ничего страшного. Мне нужно ещё пять минут, чтобы его прочитать.
< Of course, I can wait. = Конечно, я могу подождать.
? Поблагодарите её за терпение. = empathy4

# hold | Проверяю заказ | Noah | 👨 | Чтобы ответить, вам нужно открыть систему.
< Hi, is my order ready? The number is 2048. = Здравствуйте, мой заказ готов? Номер 2048.
? Скажите, что сейчас это проверите. = hold0
< OK. How long will it take? = Хорошо. Сколько это займёт?
? Попросите подождать 2–3 минуты, пока вы проверяете. = hold1
< Sure, I'm here. = Конечно, я здесь.
> Your order is ready. You can pick it up today. = Ваш заказ готов. Его можно забрать сегодня.
< Finally! = Наконец-то!
? Поблагодарите за ожидание. = hold3, empathy4
# hold | Долгая проверка | Chloe | 👩‍🦱 | Проверка занимает больше времени, чем вы обещали.
< I paid twice for one bag! = Я заплатила дважды за одну сумку!
? Посочувствуйте клиентке. = empathy0, empathy1
< Can you see my payments? = Вы видите мои платежи?
? Коротко попросите подождать одну минуту. = hold2, hold1
< Hello? Are you still there? = Алло? Вы ещё здесь?
? Скажите, что ещё проверяете, и поблагодарите за терпение. = hold4
# hold | Вопрос по аккаунту | Lucas | 🧑 | Клиент не может войти. Сначала нужно найти его аккаунт.
< I can't log in to my account. = Я не могу войти в аккаунт.
? Успокойте клиента: вы поможете ему с этим. = empathy5
< Thank you! What do you need? = Спасибо! Что вам нужно?
? Попросите адрес электронной почты. = ask1
< lucas@mail.com = lucas@mail.com
? Скажите, что сейчас проверите. = hold0, hold2, hold1

# solve | Новый пароль | Ella | 👩 | Вы видите аккаунт клиентки. Ей нужно сменить пароль в настройках.
< I want to change my password, but I don't know how. = Я хочу сменить пароль, но не знаю как.
? Начните инструкцию: попросите выполнить эти шаги. = solve1
< OK, I'm ready. = Хорошо, я готова.
? Два шага: сначала зайти в Settings, потом нажать Password. = solve2
< I see it, but the page asks for a link from an email. = Вижу, но страница просит ссылку из письма.
? Скажите, что отправили ей письмо со ссылкой. = solve4
< Got it! My new password is ready. = Получила! Новый пароль готов.
? Проверьте, что это ответ на её вопрос. = solve7
# solve | Страница не грузится | Ben | 👨‍🦰 | Ошибка в старых данных браузера. Помогает очистка кэша.
< The page doesn't load. It's so annoying! = Страница не загружается. Это так раздражает!
? Извинитесь за неудобства. = empathy2, empathy1, empathy0
< How can I fix it? = Как это исправить?
? Попросите очистить кэш и попробовать ещё раз. = solve3
< Done. = Готово.
? Спросите, работает ли теперь. = solve6
< Not yet... I still see an error. = Ещё нет... Я всё ещё вижу ошибку.
> I found the problem on our side. One moment, please. = Я нашла проблему на нашей стороне. Одну минуту, пожалуйста.
< OK, I'm waiting. = Хорошо, жду.
? Сообщите хорошие новости: вы исправили проблему. = solve0
# solve | Когда придут деньги? | Zoe | 👱‍♀️ | Возврат уже оформлен. Деньги идут 3–5 рабочих дней.
< Hi! I returned my shoes last week. Where is my money? = Здравствуйте! Я вернула обувь на прошлой неделе. Где мои деньги?
? Попросите номер заказа. = ask0
< 9054. = 9054.
? Скажите, что сейчас проверите. = hold0, hold2, hold1
< Sure. = Конечно.
? Назовите срок: возврат придёт через 3–5 рабочих дней. = solve5
< Oh, great. = О, отлично.
? Спросите, ответили ли вы на её вопрос. = solve7

# bad | Нет в наличии | Ivy | 👩‍🦰 | Синей куртки нет на складе. Вы можете дать скидку 10% на другую.
< Hi! Do you have the blue jacket in size M? = Здравствуйте! У вас есть синяя куртка размера M?
? Скажите, что сейчас проверите. = hold0, hold2, hold1
< Thanks, I really want this one. = Спасибо, я очень хочу именно её.
? Сообщите плохую новость: к сожалению, этого товара нет в наличии. = bad0{Unfortunately, this item is out of stock. | (Unfortunately|I'm sorry, but|I'm afraid) (this|the|that) [blue] (item|jacket) is (out of stock|not in stock|not available).}
< Oh no... The red one is nice too, but it's expensive. = О нет... Красная тоже красивая, но дорогая.
? Предложите скидку 10%. = bad2
# bad | Возврат через полгода | Max | 🧔 | По правилам вернуть товар можно только 30 дней. Можно предложить ремонт.
< I bought this phone 6 months ago. I want my money back. = Я купил этот телефон 6 месяцев назад. Я хочу вернуть деньги.
? Вежливо откажите: боитесь, что не можете этого сделать из-за правил. = bad1
< That's not fair! = Это нечестно!
? Скажите: понимаете, что он хотел услышать другой ответ. = bad4, empathy1
< So you can't help me at all? = То есть вы совсем не можете мне помочь?
? Скажите, что вы можете сделать: починить телефон бесплатно (repair your phone for free). = bad3{What I can do is repair your phone for free. | What (I|we) can do is [to] (repair|fix) (your|the) phone (for free|free of charge). | [However,|But] (I|we) can (repair|fix) (your|the) phone (for free|free of charge).}
# bad | Поздно отменять | Lily | 👧 | Заказ уже отправлен, отменить его нельзя. Можно вернуть деньги, когда посылка придёт назад.
< Please stop my order 3377. = Остановите, пожалуйста, мой заказ 3377.
? Уточните, что она хочет отменить заказ. = ask6
< Yes. = Да.
> Your order is already on its way. = Ваш заказ уже в пути.
< Can you still cancel it? = Вы всё ещё можете его отменить?
? Откажите из-за правил компании. = bad1
< Hmm. What about my money? = Хм. А мои деньги?
? Скажите, что вы можете сделать: дать ей возврат (give you a refund). = bad3{What I can do is give you a refund. | What (I|we) can do is [to] (give|offer|send) you a refund. | [However,|But] (I|we) can (give|offer) you a refund.}

# escalate | Сложная ошибка | Adam | 👨‍💻 | Вы не можете исправить ошибку сами. Нужна техническая команда. Номер заявки 4521.
< I cleared the cache, but the app still doesn't work. = Я очистил кэш, но приложение всё равно не работает.
? Скажите, что передадите запрос технической команде. = escalate0
< OK. How can I check the status? = Хорошо. Как я могу проверить статус?
? Скажите, что создали заявку, и назовите её номер: 4521. = escalate1
< And when will they answer? = А когда они ответят?
? Команда свяжется с ним в течение 24 часов. = escalate2
# escalate | Позовите начальника! | Victoria | 👩‍💼 | Клиентка злится и хочет говорить с руководителем.
< I wrote to you three times! Nobody helps me! = Я писала вам три раза! Никто мне не помогает!
? Покажите, что понимаете, как это неприятно. = empathy1, empathy0, empathy2
< I want to talk to your manager. Now! = Я хочу поговорить с вашим менеджером. Сейчас же!
? Предложите соединить её с вашим руководителем. = escalate3
< Good. I'm waiting. = Хорошо. Я жду.
? Поблагодарите за терпение. = empathy4, hold3
# escalate | Новости по почте | Daniel | 👨‍🦱 | Возврат проверяет другая команда. Клиент хочет знать, что будет дальше.
< My refund didn't come. It's been two weeks! = Мой возврат не пришёл. Прошло две недели!
? Извинитесь за неудобства. = empathy2, empathy0, empathy1
< Can you fix it today? = Вы можете решить это сегодня?
? Скажите, что (к сожалению) не можете этого сделать из-за правил. = bad1
> Another team checks refunds. They need one day. = Возвраты проверяет другая команда. Им нужен один день.
< And how will I know the result? = А как я узнаю результат?
? Он получит письмо с новостями. = escalate4

# close | Всё решено | Hannah | 👩‍🦱 | Проблема решена. Красиво завершите чат.
< It works now! Thank you so much! = Теперь работает! Большое спасибо!
? Узнайте, нужна ли помощь с чем-то ещё. = close0
< No, that's all. You were very helpful. = Нет, это всё. Вы очень помогли.
? Скажите, что было приятно ей помочь. = close3
< Bye! = Пока!
? Пожелайте хорошего дня. = close2
# close | От вопроса до прощания | Oscar | 🧑 | Полный маленький чат. Возврат займёт 3–5 рабочих дней.
< Hi! When will I get my refund? = Здравствуйте! Когда я получу возврат?
? Попросите номер заказа. = ask0
< It's 6120. = 6120.
? Возврат придёт через 3–5 рабочих дней. = solve5
< Perfect. That's all I need. = Отлично. Это всё, что мне нужно.
? Пригласите писать вам, если будут другие вопросы. = close4
< OK, I will. = Хорошо, напишу.
? Поблагодарите за обращение. = close1
# close | Клиент молчит | Kevin | 👤 | Вы помогли клиенту, но он перестал отвечать.
< The page is white. I can't see anything. = Страница белая. Я ничего не вижу.
? Попросите очистить кэш и попробовать снова. = solve3
< ok, wait = ок, подождите
? Прошло несколько минут. Спросите, работает ли теперь. = solve6
< (No answer for 10 minutes.) = (Клиент молчит 10 минут.)
? Объясните, что закрываете чат, потому что он не отвечает, и пожелайте хорошего дня. = close5
`;

  const S = window.PHRASES, num = id => S.findIndex(s => s.id === id);
  const fail = (line, why) => { throw new Error(`data-minichats.js: ${why}: ${line}`); };
  const pair = s => { const i = s.lastIndexOf(" = "); return i < 0 ? fail(s, "нет « = »") : [s.slice(0, i).trim(), s.slice(i + 3).trim()]; };
  S.forEach(s => { if (P[s.id].length !== s.items.length) fail(s.id, "число шаблонов не равно числу фраз"); s.chats = []; });
  let chat, sec;
  for (const line of TEXT.trim().split("\n").filter(l => l.trim())) {
    const rest = line.slice(2);
    if (line[0] === "#") {
      const [id, title, customer, avatar, situation] = rest.split("|").map(x => x.trim());
      sec = num(id); if (sec < 0 || !situation) fail(line, "неверный заголовок");
      chat = { id: `${id}-${S[sec].chats.length + 1}`, title, customer, avatar, situation, lines: [] };
      S[sec].chats.push(chat);
    } else if (line[0] === "?") {
      const m = rest.match(/^(.*?) = ([a-z]+\d.*)$/) || fail(line, "нет фразы");
      const answers = [...m[2].matchAll(/([a-z]+)(\d)(?:\{([^}]*)\})?/g)].map(([, id, n, own]) => {
        const at = num(id), item = at >= 0 && S[at].items[n];
        if (!item || at > sec) fail(line, "фразы нет или она из следующей главы");
        return { phrase: item[0], ru: own ? "" : item[1], en: own || P[id][n] };
      });
      chat.lines.push({ goal: m[1], answers });
    } else if (line[0] === "<" || line[0] === ">") {
      const [text, ru] = pair(rest);
      chat.lines.push({ [line[0] === "<" ? "customer" : "agent"]: text, ru });
    } else fail(line, "непонятная строка");
  }
})();
