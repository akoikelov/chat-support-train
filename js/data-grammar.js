// ГРАММАТИКА. Упражнения: choice — выбрать вариант (a = индекс верного), input — вписать (answers = верные варианты)
window.GRAMMAR = [
  {
    id: "g1", title: "Глагол to be и Present Simple",
    why: "Чтобы рассказать о себе, о компании и о том, как всё обычно работает.",
    theory: `
<p><b>To be</b> (быть) — am / is / are. В русском мы его опускаем («Я агент»), а в английском — <b>нельзя</b>: <i>I <b>am</b> an agent.</i></p>
<table><tr><th>Кто</th><th>Форма</th><th>Пример</th></tr>
<tr><td>I</td><td>am (I'm)</td><td>I'm happy to help.</td></tr>
<tr><td>he / she / it</td><td>is (it's)</td><td>Your order is ready.</td></tr>
<tr><td>you / we / they</td><td>are (you're)</td><td>We are open 24/7.</td></tr></table>
<p><b>Present Simple</b> — регулярные действия, факты, правила: <i>Our team <b>works</b> every day. Refunds <b>take</b> 5 days.</i></p>
<p>⚠️ С <b>he / she / it</b> добавляем <b>-s</b>: <i>The app work<b>s</b>. It cost<b>s</b> $10.</i></p>
<p>Вопрос и отрицание — через <b>do / does</b>: <i><b>Do</b> you have an account? The app <b>doesn't</b> open.</i></p>`,
    examples: [["I'm a customer support agent.", "Я агент поддержки."], ["Shipping is free.", "Доставка бесплатная."], ["Does the app work now?", "Приложение теперь работает?"], ["We don't charge any fees.", "Мы не берём комиссию."]],
    exercises: [
      { q: "I ___ happy to help you.", options: ["am", "is", "are"], a: 0 },
      { q: "Your order ___ on the way.", options: ["am", "is", "are"], a: 1 },
      { q: "We ___ open 24 hours a day.", options: ["is", "are", "be"], a: 1 },
      { q: "The app ___ on iPhone and Android.", options: ["work", "works", "working"], a: 1 },
      { q: "___ you have an account with us?", options: ["Are", "Does", "Do"], a: 2 },
      { q: "The website ___ open. (не открывается)", options: ["doesn't", "don't", "isn't"], a: 0 },
      { q: "Впишите: The refund usually ___ (take) 5 days.", input: true, answers: ["takes"] },
      { q: "Впишите: My name ___ Aikol.", input: true, answers: ["is"] }
    ]
  },
  {
    id: "g2", title: "Вопросы: порядок слов",
    why: "В поддержке вы постоянно задаёте вопросы клиенту. Это главный навык!",
    theory: `
<p>В английском вопрос строится <b>особым порядком</b>: вопросительное слово → вспомогательный глагол → подлежащее → глагол.</p>
<table><tr><th>Вопр. слово</th><th>Вспом.</th><th>Кто</th><th>Глагол...</th></tr>
<tr><td>What</td><td>is</td><td>your</td><td>order number?</td></tr>
<tr><td>When</td><td>did</td><td>you</td><td>place the order?</td></tr>
<tr><td>Which browser</td><td>do</td><td>you</td><td>use?</td></tr></table>
<p>Вопросительные слова: <b>What</b> (что/какой), <b>When</b> (когда), <b>Where</b> (где), <b>Why</b> (почему), <b>How</b> (как), <b>Which</b> (который), <b>How long</b> (как долго), <b>How many</b> (сколько).</p>
<p>💡 <b>Вежливые вопросы</b> для клиента: <i>Could you tell me <u>what the error says</u>?</i> — после <i>Could you tell me</i> порядок слов <b>прямой</b> (не «what does the error say»).</p>`,
    examples: [["What is your email address?", "Какой у вас email?"], ["When did the problem start?", "Когда началась проблема?"], ["How can I help you?", "Чем могу помочь?"], ["Could you tell me when you placed the order?", "Подскажите, когда вы сделали заказ?"]],
    exercises: [
      { q: "___ is your order number?", options: ["What", "Where", "Who"], a: 0 },
      { q: "___ did you place the order? — Yesterday.", options: ["Why", "When", "How"], a: 1 },
      { q: "Выберите правильный вопрос:", options: ["What browser you use?", "What browser do you use?", "What do browser you use?"], a: 1 },
      { q: "___ can I help you today?", options: ["What", "How", "Which"], a: 1 },
      { q: "Выберите правильный вариант:", options: ["Could you tell me what the error says?", "Could you tell me what does the error say?", "Could you tell me what says the error?"], a: 0 },
      { q: "___ items did you order? — Three.", options: ["How much", "How many", "How long"], a: 1 },
      { q: "Впишите вспомогательный глагол: ___ you receive my email?", input: true, answers: ["did", "Did"] },
      { q: "Впишите: ___ device are you using? (Какое устройство)", input: true, answers: ["what", "which", "What", "Which"] }
    ]
  },
  {
    id: "g3", title: "Present Continuous — «прямо сейчас»",
    why: "Чтобы сказать клиенту, что вы делаете в данный момент: «Я проверяю ваш аккаунт».",
    theory: `
<p>Формула: <b>am / is / are + глагол-ing</b>.</p>
<table><tr><th>Пример</th><th>Перевод</th></tr>
<tr><td>I <b>am checking</b> your account.</td><td>Я проверяю ваш аккаунт (сейчас).</td></tr>
<tr><td>We <b>are experiencing</b> technical problems.</td><td>У нас сейчас технические проблемы.</td></tr>
<tr><td>Your order <b>is being prepared</b>.</td><td>Ваш заказ готовится.</td></tr></table>
<p>Сравните: <i>I <b>work</b> in support</i> (вообще, постоянно) vs <i>I <b>am working</b> on your request</i> (сейчас).</p>
<p>Слова-подсказки: <b>now, right now, at the moment, currently</b>.</p>`,
    examples: [["I'm looking into this right now.", "Я разбираюсь с этим прямо сейчас."], ["Our team is working on the problem.", "Наша команда работает над проблемой."], ["Are you using the latest version?", "Вы пользуетесь последней версией?"]],
    exercises: [
      { q: "I ___ your account right now.", options: ["check", "am checking", "checks"], a: 1 },
      { q: "Our team ___ on the issue at the moment.", options: ["is working", "are work", "working"], a: 0 },
      { q: "We ___ technical problems now.", options: ["are experiencing", "experiences", "is experiencing"], a: 0 },
      { q: "___ you using the mobile app?", options: ["Do", "Are", "Is"], a: 1 },
      { q: "Выберите: «Я работаю в поддержке 2 года» (вообще, постоянно) — I ___ in support.", options: ["am working now", "work", "working"], a: 1 },
      { q: "Впишите: I ___ (look) into it now.", input: true, answers: ["am looking", "'m looking"] }
    ]
  },
  {
    id: "g4", title: "Past Simple — что случилось",
    why: "Клиенты рассказывают, что произошло. Вам нужно спрашивать и рассказывать о прошлом.",
    theory: `
<p>Правильные глаголы: <b>+ed</b>: check → check<b>ed</b>, order → order<b>ed</b>, try → tri<b>ed</b>.</p>
<p>Неправильные глаголы — учим наизусть (самые нужные в поддержке):</p>
<table><tr><th>Глагол</th><th>Прошедшее</th><th>Перевод</th></tr>
<tr><td>send</td><td>sent</td><td>отправить</td></tr><tr><td>get</td><td>got</td><td>получить</td></tr>
<tr><td>pay</td><td>paid</td><td>заплатить</td></tr><tr><td>buy</td><td>bought</td><td>купить</td></tr>
<tr><td>make</td><td>made</td><td>сделать</td></tr><tr><td>see</td><td>saw</td><td>увидеть</td></tr>
<tr><td>forget</td><td>forgot</td><td>забыть</td></tr><tr><td>find</td><td>found</td><td>найти</td></tr></table>
<p>Вопрос и отрицание — через <b>did</b> + глагол <u>в начальной форме</u>: <i><b>Did</b> you <b>receive</b> (не received!) the code? I <b>didn't get</b> an email.</i></p>`,
    examples: [["When did you order it?", "Когда вы это заказали?"], ["I sent you a new link.", "Я отправила вам новую ссылку."], ["I didn't receive the package.", "Я не получил посылку."]],
    exercises: [
      { q: "I ___ you an email five minutes ago.", options: ["send", "sent", "sended"], a: 1 },
      { q: "When ___ you place the order?", options: ["did", "do", "was"], a: 0 },
      { q: "Did you ___ the verification code?", options: ["received", "receive", "receives"], a: 1 },
      { q: "I ___ for the order, but it didn't arrive.", options: ["payed", "paid", "pay"], a: 1 },
      { q: "The customer ___ his password.", options: ["forgot", "forgeted", "forget"], a: 0 },
      { q: "We ___ get your payment. (не получили)", options: ["didn't", "don't", "wasn't"], a: 0 },
      { q: "Впишите: I ___ (check) your account yesterday.", input: true, answers: ["checked"] },
      { q: "Впишите: She ___ (buy) the Pro plan last week.", input: true, answers: ["bought"] }
    ]
  },
  {
    id: "g5", title: "Present Perfect — «уже сделала»",
    why: "Самое частое время в поддержке, чтобы сказать о результате: «Я уже оформила возврат».",
    theory: `
<p>Формула: <b>have / has + 3-я форма глагола</b> (V3).</p>
<p>Используем, когда важен <b>результат сейчас</b>, а не точное время:</p>
<table><tr><td>I <b>have refunded</b> your payment.</td><td>Я оформила возврат.</td></tr>
<tr><td>I'<b>ve sent</b> you a new link.</td><td>Я отправила вам новую ссылку.</td></tr>
<tr><td><b>Have</b> you <b>tried</b> restarting the app?</td><td>Вы пробовали перезапустить приложение?</td></tr>
<tr><td>The package <b>has arrived</b>.</td><td>Посылка прибыла.</td></tr></table>
<p>Слова-подсказки: <b>already</b> (уже), <b>just</b> (только что), <b>yet</b> (ещё/уже — в вопросах и отрицаниях), <b>ever</b>.</p>
<p>⚠️ Если есть точное время (<i>yesterday, at 5 PM</i>) — используйте Past Simple: <i>I sent it yesterday.</i></p>
<p>V3 частых глаголов: send → <b>sent</b>, do → <b>done</b>, fix → <b>fixed</b>, see → <b>seen</b>, make → <b>made</b>, receive → <b>received</b>.</p>`,
    examples: [["I've just updated your address.", "Я только что обновила ваш адрес."], ["Have you received the email yet?", "Вы уже получили письмо?"], ["The issue has been fixed.", "Проблема исправлена."]],
    exercises: [
      { q: "I ___ already sent you the link.", options: ["has", "have", "am"], a: 1 },
      { q: "___ you tried clearing the cache?", options: ["Have", "Has", "Did you"], a: 0 },
      { q: "Your package ___ arrived at the warehouse.", options: ["have", "has", "is"], a: 1 },
      { q: "I have ___ the problem.", options: ["fix", "fixed", "fixing"], a: 1 },
      { q: "Выберите правильное: «Я отправила письмо вчера».", options: ["I have sent the email yesterday.", "I sent the email yesterday.", "I send the email yesterday."], a: 1 },
      { q: "Have you received the code ___?", options: ["already", "yet", "just"], a: 1 },
      { q: "Впишите: I have just ___ (do) it for you.", input: true, answers: ["done"] }
    ]
  },
  {
    id: "g6", title: "Будущее: will и I'll",
    why: "Обещания и следующие шаги: «Я проверю», «Вы получите письмо».",
    theory: `
<p><b>will + глагол</b> — обещания, решения в момент речи, прогнозы.</p>
<table><tr><td><b>I'll check</b> that for you.</td><td>Я проверю это для вас.</td></tr>
<tr><td>You <b>will receive</b> an email.</td><td>Вы получите письмо.</td></tr>
<tr><td>It <b>won't take</b> long.</td><td>Это не займёт много времени.</td></tr>
<tr><td><b>Will</b> it arrive tomorrow?</td><td>Это придёт завтра?</td></tr></table>
<p><b>won't</b> = will not. <b>I'll</b> = I will.</p>
<p><b>be going to</b> — планы, уже принятые решения: <i>We <b>are going to</b> update the app next week.</i></p>
<p>💡 В поддержке говорите <b>I'll...</b> вместо <i>I will try...</i> — звучит увереннее.</p>`,
    examples: [["I'll send you the details by email.", "Я пришлю вам детали по email."], ["The refund will arrive in 5 days.", "Возврат придёт через 5 дней."], ["Don't worry, it won't happen again.", "Не волнуйтесь, это не повторится."]],
    exercises: [
      { q: "Don't worry, I ___ check it for you.", options: ["will", "am", "did"], a: 0 },
      { q: "You will ___ an email in 5 minutes.", options: ["receives", "receive", "received"], a: 1 },
      { q: "It ___ take long. (не займёт)", options: ["won't", "doesn't will", "isn't"], a: 0 },
      { q: "___ the package arrive tomorrow?", options: ["Do", "Will", "Is"], a: 1 },
      { q: "We ___ update the app next week (уже запланировано).", options: ["are going to", "going to", "will to"], a: 0 },
      { q: "Впишите сокращение: I will = ___", input: true, answers: ["I'll", "i'll", "I’ll"] }
    ]
  },
  {
    id: "g7", title: "Вежливость: can, could, would, may, should",
    why: "Вежливость — главный инструмент поддержки. Эти слова делают просьбы мягкими.",
    theory: `
<table><tr><th>Слово</th><th>Когда</th><th>Пример</th></tr>
<tr><td><b>Could you...?</b></td><td>вежливая просьба</td><td>Could you send me a screenshot, please?</td></tr>
<tr><td><b>Can I...?</b></td><td>предложить/спросить</td><td>Can I help you with anything else?</td></tr>
<tr><td><b>May I...?</b></td><td>очень вежливо спросить</td><td>May I have your order number?</td></tr>
<tr><td><b>Would you like...?</b></td><td>предложить</td><td>Would you like a refund or a replacement?</td></tr>
<tr><td><b>should</b></td><td>совет</td><td>You should update the app.</td></tr>
<tr><td><b>need to / have to</b></td><td>необходимость</td><td>You need to verify your email.</td></tr></table>
<p>⚠️ После этих слов глагол <b>без to</b> и <b>без -s</b>: <i>Could you <b>send</b>... (не to send / sends)</i>. Исключение: <b>would like <u>to</u></b>, <b>need <u>to</u></b>, <b>have <u>to</u></b>.</p>
<p>❌ <i>Give me your email.</i> (грубо) → ✅ <i>Could you please give me your email?</i></p>`,
    examples: [["Would you like me to cancel the order?", "Хотите, чтобы я отменила заказ?"], ["May I ask you a few questions?", "Могу я задать вам несколько вопросов?"], ["You should receive it soon.", "Вы должны скоро это получить."]],
    exercises: [
      { q: "Самый вежливый вариант:", options: ["Send me a screenshot.", "Could you please send me a screenshot?", "You must send a screenshot."], a: 1 },
      { q: "Could you ___ your email address?", options: ["to confirm", "confirm", "confirms"], a: 1 },
      { q: "___ you like a refund or a replacement?", options: ["Would", "Do", "Should"], a: 0 },
      { q: "___ I have your order number, please?", options: ["May", "Would", "Should"], a: 0 },
      { q: "Совет: You ___ restart your phone.", options: ["should", "would", "may to"], a: 0 },
      { q: "You need ___ verify your account.", options: ["—", "to", "for"], a: 1 },
      { q: "Впишите: ___ I help you with anything else? (Могу ли я)", input: true, answers: ["can", "Can", "may", "May"] }
    ]
  },
  {
    id: "g8", title: "Инструкции: повелительное наклонение и шаги",
    why: "Объяснить клиенту, куда нажать и что сделать по шагам.",
    theory: `
<p>Повелительное наклонение = глагол в начальной форме. Добавляйте <b>please</b>: <i><b>Please click</b> the button. <b>Don't close</b> the page.</i></p>
<p><b>Связки для шагов:</b> First (сначала) → Then (затем) → After that (после этого) → Finally (наконец).</p>
<p><b>Глаголы интерфейса:</b> click (нажать мышкой), tap (нажать пальцем), go to (перейти), open, select / choose (выбрать), enter / type (ввести), scroll down (прокрутить вниз), save, download, upload.</p>
<p><b>Предлоги места на экране:</b></p>
<table><tr><td><b>at the top / at the bottom</b> of the page</td><td>вверху / внизу страницы</td></tr>
<tr><td><b>in the</b> top right corner</td><td>в правом верхнем углу</td></tr>
<tr><td><b>on the</b> left / right</td><td>слева / справа</td></tr>
<tr><td><b>in the</b> menu / <b>on the</b> page / <b>in the</b> app</td><td>в меню / на странице / в приложении</td></tr></table>`,
    examples: [["First, open the app. Then, tap Settings.", "Сначала откройте приложение. Затем нажмите «Настройки»."], ["Click the button in the top right corner.", "Нажмите кнопку в правом верхнем углу."], ["Please don't refresh the page.", "Пожалуйста, не обновляйте страницу."]],
    exercises: [
      { q: "___ click Save. (Пожалуйста, нажмите)", options: ["Please", "You please", "Please to"], a: 0 },
      { q: "___ close the page! (Не закрывайте)", options: ["Not", "Don't", "No"], a: 1 },
      { q: "The button is ___ the top right corner.", options: ["on", "in", "at"], a: 1 },
      { q: "Scroll down. The link is ___ the bottom of the page.", options: ["at", "in", "on"], a: 0 },
      { q: "First, go to Settings. ___, click Security.", options: ["Then", "Before", "Finally first"], a: 0 },
      { q: "On a phone we usually say:", options: ["click", "tap", "push"], a: 1 },
      { q: "Впишите: Please ___ (ввести) your new password.", input: true, answers: ["enter", "type"] }
    ]
  },
  {
    id: "g9", title: "Пассив: «заказ отправлен»",
    why: "Сообщить статус: что сделано с заказом, оплатой, заявкой.",
    theory: `
<p>Пассив = <b>be + V3</b>. Используем, когда неважно, <i>кто</i> сделал — важен результат.</p>
<table><tr><th>Время</th><th>Формула</th><th>Пример</th></tr>
<tr><td>сейчас (вообще)</td><td>is / are + V3</td><td>Shipping <b>is included</b>.</td></tr>
<tr><td>прошлое</td><td>was / were + V3</td><td>Your payment <b>was declined</b>.</td></tr>
<tr><td>результат</td><td>has / have been + V3</td><td>Your order <b>has been shipped</b>.</td></tr>
<tr><td>будущее</td><td>will be + V3</td><td>The money <b>will be returned</b>.</td></tr>
<tr><td>в процессе</td><td>is being + V3</td><td>Your refund <b>is being processed</b>.</td></tr></table>
<p>Частые V3: shipped, delivered, processed, cancelled, refunded, sent, charged, declined, resolved, fixed.</p>`,
    examples: [["Your order has been cancelled.", "Ваш заказ отменён."], ["You were charged twice.", "С вас списали дважды."], ["The issue will be resolved today.", "Проблема будет решена сегодня."]],
    exercises: [
      { q: "Your order has been ___.", options: ["ship", "shipped", "shipping"], a: 1 },
      { q: "Your payment ___ declined yesterday.", options: ["was", "is", "has"], a: 0 },
      { q: "The refund ___ processed right now.", options: ["is being", "has", "will"], a: 0 },
      { q: "The money will ___ returned in 5 days.", options: ["is", "be", "been"], a: 1 },
      { q: "You ___ charged twice. (прошлое)", options: ["was", "were", "are being"], a: 1 },
      { q: "Впишите: Your ticket has ___ resolved.", input: true, answers: ["been"] }
    ]
  },
  {
    id: "g10", title: "Предлоги времени и сроки",
    why: "Сроки — частый вопрос клиентов: «Когда придёт? Через сколько?»",
    theory: `
<table><tr><th>Предлог</th><th>С чем</th><th>Пример</th></tr>
<tr><td><b>at</b></td><td>время на часах</td><td>at 5 PM, at noon</td></tr>
<tr><td><b>on</b></td><td>дни и даты</td><td>on Monday, on May 5</td></tr>
<tr><td><b>in</b></td><td>месяцы, годы; «через»</td><td>in June, in 2 days (через 2 дня)</td></tr>
<tr><td><b>within</b></td><td>в пределах срока</td><td>within 24 hours</td></tr>
<tr><td><b>by</b></td><td>не позже чем</td><td>by Friday (до пятницы)</td></tr>
<tr><td><b>for</b></td><td>как долго</td><td>for 10 minutes</td></tr>
<tr><td><b>ago</b></td><td>назад (ставится после)</td><td>2 days ago</td></tr></table>
<p>⚠️ Не путайте: <i>«через 2 дня» = <b>in</b> 2 days</i> (не «after 2 days»).</p>`,
    examples: [["The package will arrive on Monday.", "Посылка придёт в понедельник."], ["We will reply within 24 hours.", "Мы ответим в течение 24 часов."], ["I placed the order 3 days ago.", "Я сделал заказ 3 дня назад."]],
    exercises: [
      { q: "Our support works from 9 AM ___ 6 PM.", options: ["to", "at", "by"], a: 0 },
      { q: "The delivery will arrive ___ Monday.", options: ["in", "on", "at"], a: 1 },
      { q: "We will reply ___ 24 hours.", options: ["within", "on", "at"], a: 0 },
      { q: "Через 3 дня = ___ 3 days", options: ["after", "in", "on"], a: 1 },
      { q: "I placed the order a week ___.", options: ["ago", "before", "back"], a: 0 },
      { q: "Please pay ___ Friday (не позже пятницы).", options: ["by", "until on", "at"], a: 0 },
      { q: "Впишите: The call is ___ 3 PM.", input: true, answers: ["at"] }
    ]
  }
];
