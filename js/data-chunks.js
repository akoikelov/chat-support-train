// УСТОЙЧИВЫЕ ФРАЗЫ для каждой темы грамматики + 2 новые темы. Формат: [английский, русский]
(function () {
  const CHUNKS = {
    g1: [
      ["I'm happy to help.", "Рада помочь."],
      ["I'm here to help.", "Я здесь, чтобы помочь."],
      ["It's my pleasure.", "Мне приятно (помочь). / Не за что."],
      ["That's correct.", "Всё верно."],
      ["That's right.", "Правильно."],
      ["It doesn't matter.", "Это не важно / ничего страшного."],
      ["It depends on your plan.", "Это зависит от вашего тарифа."],
      ["Shipping is free of charge.", "Доставка бесплатная."],
      ["We're available 24/7.", "Мы работаем круглосуточно."],
      ["What does it say?", "Что там написано?"]
    ],
    g2: [
      ["How can I help you today?", "Чем могу помочь сегодня?"],
      ["What seems to be the problem?", "В чём, похоже, проблема?"],
      ["What happens when you click the button?", "Что происходит, когда вы нажимаете кнопку?"],
      ["How long has this been happening?", "Как давно это происходит?"],
      ["Which email did you use?", "Какой email вы использовали?"],
      ["What do you mean by ...?", "Что вы имеете в виду под ...?"],
      ["Could you tell me what the error says?", "Подскажите, что написано в ошибке?"],
      ["Do you know your order number?", "Вы знаете номер заказа?"],
      ["Is that right?", "Верно?"],
      ["Does that make sense?", "Понятно? / Это логично?"]
    ],
    g3: [
      ["I'm looking into it.", "Я разбираюсь с этим."],
      ["I'm working on it right now.", "Я сейчас над этим работаю."],
      ["We're currently experiencing high volume.", "Сейчас у нас очень много обращений."],
      ["We're experiencing technical issues.", "У нас технические неполадки."],
      ["Our team is working on a fix.", "Команда работает над исправлением."],
      ["I'm still checking.", "Я ещё проверяю."],
      ["Are you still having this issue?", "Проблема ещё есть?"],
      ["Thank you for contacting us. You're speaking with Aikol.", "Спасибо за обращение. С вами общается Айкол."]
    ],
    g4: [
      ["What happened?", "Что случилось?"],
      ["When did it happen?", "Когда это случилось?"],
      ["Did you get my message?", "Вы получили моё сообщение?"],
      ["It was charged by mistake.", "Это списали по ошибке."],
      ["I didn't mean that.", "Я не это имела в виду."],
      ["Sorry, I missed your message.", "Извините, я пропустила ваше сообщение."],
      ["It worked before the update.", "До обновления всё работало."],
      ["You placed the order on May 5.", "Вы сделали заказ 5 мая."]
    ],
    g5: [
      ["I've just sent it.", "Я только что отправила."],
      ["I've fixed it for you.", "Я исправила это для вас."],
      ["Have you tried restarting the app?", "Вы пробовали перезапустить приложение?"],
      ["Has it arrived yet?", "Уже пришло?"],
      ["I haven't heard from you.", "Вы мне не ответили. (Я от вас ничего не слышала.)"],
      ["I've passed it on to our team.", "Я передала это команде."],
      ["Your order has been shipped.", "Ваш заказ отправлен."],
      ["It has already been done.", "Это уже сделано."],
      ["Have you received the email yet?", "Вы уже получили письмо?"]
    ],
    g6: [
      ["I'll look into it.", "Я разберусь с этим."],
      ["I'll get back to you shortly.", "Я скоро вернусь к вам с ответом."],
      ["I'll keep you posted.", "Я буду держать вас в курсе."],
      ["I'll keep you updated.", "Я буду сообщать вам новости."],
      ["I'll be right back.", "Я сейчас вернусь."],
      ["It won't take long.", "Это не займёт много времени."],
      ["It will be sorted out today.", "Это решится сегодня."],
      ["You'll hear from us within 24 hours.", "Мы свяжемся с вами в течение 24 часов."],
      ["I'll make sure it doesn't happen again.", "Я позабочусь, чтобы это не повторилось."]
    ],
    g7: [
      ["Could you bear with me for a moment?", "Не могли бы вы немного подождать?"],
      ["Would you mind waiting a few minutes?", "Вы не против подождать несколько минут?"],
      ["Would you like me to ...?", "Хотите, чтобы я ...?"],
      ["May I ask ...?", "Могу я спросить ...?"],
      ["Feel free to contact us.", "Смело пишите нам."],
      ["You don't have to worry.", "Вам не о чем беспокоиться."],
      ["You might want to clear your cache.", "Возможно, стоит очистить кэш. (мягкий совет)"],
      ["I'd be happy to help.", "Я буду рада помочь."],
      ["I'd recommend updating the app.", "Я бы рекомендовала обновить приложение."],
      ["If you don't mind, ...", "Если вы не против, ..."]
    ],
    g8: [
      ["Please follow these steps:", "Пожалуйста, выполните эти шаги:"],
      ["Give it a try.", "Попробуйте."],
      ["Try it again, please.", "Попробуйте ещё раз, пожалуйста."],
      ["Let me know if it works.", "Дайте знать, сработало ли."],
      ["Let me know if you need anything else.", "Сообщите, если нужно что-то ещё."],
      ["Take your time.", "Не торопитесь."],
      ["Don't worry about it.", "Не беспокойтесь об этом."],
      ["Make sure you are logged in.", "Убедитесь, что вы вошли в аккаунт."],
      ["Click on the link below.", "Нажмите на ссылку ниже."],
      ["Here is the link:", "Вот ссылка:"]
    ],
    g9: [
      ["Your refund has been processed.", "Ваш возврат оформлен."],
      ["Your account has been verified.", "Ваш аккаунт подтверждён."],
      ["The issue has been resolved.", "Проблема решена."],
      ["Your payment was declined.", "Ваш платёж отклонён."],
      ["Shipping is included.", "Доставка включена (в цену)."],
      ["You will be charged $10.", "С вас спишут 10 долларов."],
      ["You won't be charged again.", "С вас больше не будут списывать деньги."],
      ["It is not supported yet.", "Это пока не поддерживается."],
      ["Your ticket has been escalated.", "Ваша заявка передана выше."]
    ],
    g10: [
      ["in a few minutes", "через несколько минут"],
      ["at the moment", "в данный момент"],
      ["as soon as possible", "как можно скорее"],
      ["in the meantime", "тем временем"],
      ["within 3–5 business days", "в течение 3–5 рабочих дней"],
      ["by the end of the day", "до конца дня"],
      ["on time", "вовремя (точно по графику)"],
      ["in time", "вовремя (успеть, не опоздать)"],
      ["from time to time", "время от времени"],
      ["for now", "пока что"],
      ["any time / anytime", "в любое время"]
    ]
  };
  GRAMMAR.forEach(g => { if (CHUNKS[g.id]) g.chunks = CHUNKS[g.id]; });

  // ДОПОЛНИТЕЛЬНЫЕ ПРИМЕРЫ к темам 1–10
  const MORE = {
    g1: [["Our office is in New York.", "Наш офис в Нью-Йорке."], ["The Pro plan costs $20 per month.", "Тариф Pro стоит 20 долларов в месяц."], ["We ship to 50 countries.", "Мы доставляем в 50 стран."], ["Do you have the app on your phone?", "У вас есть приложение на телефоне?"], ["This feature doesn't exist yet.", "Этой функции пока нет."], ["Is your email address correct?", "Ваш email правильный?"], ["The refund usually takes 5 days.", "Возврат обычно занимает 5 дней."], ["I'm not sure, but I'll check.", "Я не уверена, но я проверю."]],
    g2: [["Where did you buy it?", "Где вы это купили?"], ["Why do you want to cancel?", "Почему вы хотите отменить?"], ["How many items are missing?", "Сколько товаров не хватает?"], ["Which plan are you on?", "На каком вы тарифе?"], ["Did you receive a confirmation email?", "Вы получили письмо-подтверждение?"], ["Are you using the app or the website?", "Вы пользуетесь приложением или сайтом?"], ["Could you tell me when the problem started?", "Подскажите, когда началась проблема?"], ["What would you like to do?", "Что бы вы хотели сделать?"]],
    g3: [["I'm checking your order history now.", "Я сейчас смотрю историю ваших заказов."], ["Your package is waiting at the post office.", "Ваша посылка ждёт на почте."], ["We're updating the website at the moment.", "Мы сейчас обновляем сайт."], ["Is the page loading now?", "Страница сейчас загружается?"], ["The courier is delivering your order today.", "Курьер доставляет ваш заказ сегодня."], ["I'm not seeing any errors on my side.", "У себя я не вижу ошибок."]],
    g4: [["I checked your account, and everything looks fine.", "Я проверила аккаунт — всё в порядке."], ["You paid with PayPal, right?", "Вы платили через PayPal, верно?"], ["The courier tried to deliver it yesterday.", "Курьер пытался доставить вчера."], ["What did the error message say?", "Что было в сообщении об ошибке?"], ["We sent the package on Monday.", "Мы отправили посылку в понедельник."], ["I didn't see your second message.", "Я не увидела ваше второе сообщение."], ["Did you change your password recently?", "Вы недавно меняли пароль?"]],
    g5: [["I've updated your email address.", "Я обновила ваш email."], ["We've received your payment.", "Мы получили ваш платёж."], ["I've added 10% off to your next order.", "Я добавила скидку 10% на следующий заказ."], ["Have you checked your spam folder?", "Вы проверили папку «Спам»?"], ["The courier hasn't picked it up yet.", "Курьер ещё не забрал посылку."], ["I've already reported this bug.", "Я уже сообщила об этой ошибке."], ["Has the problem happened before?", "Проблема уже случалась раньше?"]],
    g6: [["I'll send you the link now.", "Я сейчас пришлю вам ссылку."], ["Your new card will arrive next week.", "Новая карта придёт на следующей неделе."], ["We'll notify you by email.", "Мы уведомим вас по email."], ["It will be fixed in the next update.", "Это исправят в следующем обновлении."], ["I'll ask my supervisor and come back to you.", "Я спрошу руководителя и вернусь к вам."], ["We're going to launch a new app in January.", "В январе мы собираемся запустить новое приложение."], ["Will you be available tomorrow?", "Вы будете на связи завтра?"]],
    g7: [["Could you send me the order number, please?", "Пришлите, пожалуйста, номер заказа."], ["Can I put you on hold for two minutes?", "Можно попросить вас подождать две минуты?"], ["Would you like to upgrade to Pro?", "Хотите перейти на Pro?"], ["You should receive the code in a minute.", "Код должен прийти через минуту."], ["You need to confirm your email first.", "Сначала нужно подтвердить email."], ["May I have your full name?", "Можно ваше полное имя?"], ["We can't change the order after it is shipped.", "Мы не можем изменить заказ после отправки."], ["Would you prefer a call or an email?", "Вам удобнее звонок или email?"]],
    g8: [["Tap the three dots in the top right corner.", "Нажмите на три точки в правом верхнем углу."], ["Scroll down and click Save.", "Прокрутите вниз и нажмите «Сохранить»."], ["Enter the code and press Continue.", "Введите код и нажмите «Продолжить»."], ["Choose your country from the list.", "Выберите вашу страну из списка."], ["Don't share this code with anyone.", "Никому не сообщайте этот код."], ["First, log out. After that, log in again.", "Сначала выйдите. После этого войдите снова."], ["Finally, restart the app.", "Наконец, перезапустите приложение."], ["Open the email and click the blue button.", "Откройте письмо и нажмите синюю кнопку."]],
    g9: [["Your order was delivered at 3 PM.", "Ваш заказ был доставлен в 15:00."], ["The money will be returned to your card.", "Деньги вернутся на вашу карту."], ["Your subscription has been cancelled.", "Ваша подписка отменена."], ["The item is being packed now.", "Товар сейчас упаковывается."], ["The password was changed yesterday.", "Пароль был изменён вчера."], ["All prices are shown in US dollars.", "Все цены указаны в долларах США."], ["Your request has been forwarded to the billing team.", "Ваш запрос передан отделу оплаты."]],
    g10: [["Our team is online from 9 AM to 9 PM.", "Наша команда онлайн с 9 утра до 9 вечера."], ["The sale ends on Sunday.", "Распродажа заканчивается в воскресенье."], ["You'll get the code in 5 minutes.", "Код придёт через 5 минут."], ["Please reply by Friday.", "Пожалуйста, ответьте до пятницы."], ["The order was placed 2 hours ago.", "Заказ был сделан 2 часа назад."], ["The app was down for 10 minutes.", "Приложение не работало 10 минут."], ["We'll call you at 4 PM on Tuesday.", "Мы позвоним вам во вторник в 16:00."], ["Your plan renews in March.", "Ваш тариф продлится в марте."]]
  };
  GRAMMAR.forEach(g => { if (MORE[g.id]) g.examples = g.examples.concat(MORE[g.id]); });


  GRAMMAR.push({
    id: "g11", title: "Фразовые глаголы поддержки",
    why: "Носители постоянно используют глагол + маленькое слово (look into, get back to). Без них сложно понимать клиентов и коллег.",
    theory: `
<p><b>Фразовый глагол</b> = глагол + предлог/наречие. Смысл часто меняется полностью: <i>look</i> — смотреть, <i>look <b>into</b></i> — разобраться, <i>look <b>for</b></i> — искать.</p>
<p>Учите их <b>целыми фразами</b>, как одно слово. Ниже — самые нужные в поддержке.</p>
<table><tr><th>Фразовый глагол</th><th>Значение</th><th>Пример</th></tr>
<tr><td>look into</td><td>разобраться, изучить</td><td>I'll look into it.</td></tr>
<tr><td>get back to (sb)</td><td>вернуться с ответом</td><td>I'll get back to you soon.</td></tr>
<tr><td>follow up</td><td>написать повторно, уточнить</td><td>I'm following up on your request.</td></tr>
<tr><td>reach out</td><td>обратиться, связаться</td><td>Thank you for reaching out!</td></tr>
<tr><td>deal with</td><td>разобраться с, заниматься</td><td>I'll deal with it right away.</td></tr>
<tr><td>sort out</td><td>уладить, решить</td><td>Let's sort this out.</td></tr>
<tr><td>figure out</td><td>понять, выяснить</td><td>Let me figure out what happened.</td></tr>
<tr><td>find out</td><td>узнать</td><td>I'll find out for you.</td></tr>
<tr><td>set up</td><td>настроить</td><td>Let's set up your account.</td></tr>
<tr><td>log in / log out</td><td>войти / выйти</td><td>Please log out and log in again.</td></tr>
<tr><td>sign up / sign in</td><td>зарегистрироваться / войти</td><td>You can sign up for free.</td></tr>
<tr><td>fill in / fill out</td><td>заполнить (форму)</td><td>Please fill out this form.</td></tr>
<tr><td>hold on / hang on</td><td>подождать</td><td>Hold on a second, please.</td></tr>
<tr><td>pass on</td><td>передать</td><td>I'll pass it on to our team.</td></tr>
<tr><td>go through</td><td>пройти (о платеже); просмотреть</td><td>The payment didn't go through.</td></tr>
<tr><td>run out of</td><td>закончиться (о запасе)</td><td>We've run out of size M.</td></tr>
<tr><td>turn on / turn off</td><td>включить / выключить</td><td>Turn off your phone and turn it on again.</td></tr>
<tr><td>come up</td><td>возникнуть (о проблеме)</td><td>If any issue comes up, let us know.</td></tr></table>
<p>💡 Если клиент пишет <i>«The payment didn't go through»</i> — это значит «платёж не прошёл», а не «не прошёл через».</p>`,
    examples: [["Thank you for reaching out! I'll look into it.", "Спасибо, что обратились! Я разберусь."], ["I'll get back to you within an hour.", "Я вернусь к вам с ответом в течение часа."], ["I'm following up on your ticket.", "Пишу повторно по вашей заявке."], ["Your payment didn't go through.", "Ваш платёж не прошёл."]],
    chunks: [
      ["I'll look into it right away.", "Я сразу же этим займусь."],
      ["I'll get back to you as soon as I can.", "Я вернусь к вам, как только смогу."],
      ["Just following up on my last message.", "Просто напоминаю о моём прошлом сообщении."],
      ["Thanks for reaching out!", "Спасибо, что написали!"],
      ["Let's sort this out together.", "Давайте решим это вместе."],
      ["Hold on a moment, please.", "Минутку, пожалуйста."],
      ["I'll pass your feedback on to the team.", "Я передам ваш отзыв команде."],
      ["We've run out of this item.", "Этот товар закончился."]
    ],
    exercises: [
      { q: "I'll ___ it and get back to you. (разберусь)", options: ["look into", "look for", "look at"], a: 0 },
      { q: "Thank you for ___ out!", options: ["reaching", "getting", "taking"], a: 0 },
      { q: "I'll get ___ to you in 10 minutes.", options: ["up", "back", "out"], a: 1 },
      { q: "«The payment didn't go through» означает:", options: ["Платёж не прошёл", "Платёж прошёл", "Платёж отменили вы"], a: 0 },
      { q: "Please ___ out this form.", options: ["fill", "full", "feel"], a: 0 },
      { q: "We have ___ out of size S.", options: ["run", "gone", "made"], a: 0 },
      { q: "I'll ___ your request on to our technical team.", options: ["pass", "give", "send"], a: 0 },
      { q: "Впишите: Let me find ___ for you. (узнаю)", input: true, answers: ["out"] },
      { q: "Впишите: Please hold ___ a second.", input: true, answers: ["on"] }
    ]
  });

  GRAMMAR.push({
    id: "g12", title: "Устойчивые выражения и сочетания",
    why: "В английском слова «дружат» парами: place an order, process a refund. Дословный перевод с русского часто звучит странно.",
    theory: `
<p><b>Коллокации</b> — слова, которые обычно используются вместе. Их не нужно «понимать» — их нужно <b>запомнить парой</b>.</p>
<h3>Глагол + существительное</h3>
<table><tr><th>Говорим так ✅</th><th>Не так ❌</th><th>Перевод</th></tr>
<tr><td><b>place</b> an order</td><td>make an order</td><td>сделать заказ</td></tr>
<tr><td><b>process</b> a refund</td><td>do a refund</td><td>оформить возврат</td></tr>
<tr><td><b>issue</b> a refund</td><td>give back money</td><td>выдать возврат</td></tr>
<tr><td><b>make</b> a mistake</td><td>do a mistake</td><td>сделать ошибку</td></tr>
<tr><td><b>make</b> a payment</td><td>do a payment</td><td>произвести оплату</td></tr>
<tr><td><b>take</b> a look</td><td>make a look</td><td>посмотреть</td></tr>
<tr><td><b>open / raise</b> a ticket</td><td>make a ticket</td><td>создать заявку</td></tr>
<tr><td><b>file</b> a complaint</td><td>write a complaint</td><td>подать жалобу</td></tr>
<tr><td><b>solve / resolve</b> an issue</td><td>decide a problem</td><td>решить проблему</td></tr>
<tr><td><b>give</b> an update</td><td>make an update to the client</td><td>сообщить новости</td></tr>
<tr><td><b>have</b> a question</td><td>be a question</td><td>иметь вопрос</td></tr></table>
<h3>Готовые выражения</h3>
<table><tr><td><b>on hold</b></td><td>на удержании, в ожидании</td></tr>
<tr><td><b>in stock / out of stock</b></td><td>в наличии / нет в наличии</td></tr>
<tr><td><b>on the way</b></td><td>в пути</td></tr>
<tr><td><b>by mistake</b></td><td>по ошибке</td></tr>
<tr><td><b>for free / free of charge</b></td><td>бесплатно</td></tr>
<tr><td><b>at no extra cost</b></td><td>без доплаты</td></tr>
<tr><td><b>in advance</b></td><td>заранее</td></tr>
<tr><td><b>on behalf of</b></td><td>от имени</td></tr>
<tr><td><b>in that case</b></td><td>в таком случае</td></tr>
<tr><td><b>just in case</b></td><td>на всякий случай</td></tr>
<tr><td><b>as far as I know</b></td><td>насколько я знаю</td></tr>
<tr><td><b>to be honest</b></td><td>честно говоря</td></tr></table>
<p>⚠️ <b>make</b> vs <b>do</b>: make — создаём результат (a mistake, a payment, a decision); do — выполняем действие (do your best, do me a favor, do a test).</p>`,
    examples: [["You placed the order on Monday.", "Вы сделали заказ в понедельник."], ["I've processed your refund.", "Я оформила ваш возврат."], ["Let me take a look.", "Давайте я посмотрю."], ["The item is on the way.", "Товар в пути."], ["Just in case, here is the link again.", "На всякий случай, вот ссылка ещё раз."]],
    chunks: [
      ["Let me take a quick look.", "Давайте я быстро посмотрю."],
      ["I've opened a ticket for you.", "Я создала для вас заявку."],
      ["We'll replace it at no extra cost.", "Мы заменим это без доплаты."],
      ["It was charged by mistake.", "Это списали по ошибке."],
      ["In that case, I can offer you a refund.", "В таком случае я могу предложить возврат."],
      ["As far as I know, it's available in the Pro plan.", "Насколько я знаю, это есть в тарифе Pro."],
      ["Thank you in advance!", "Заранее спасибо!"],
      ["I'm writing on behalf of the support team.", "Пишу от имени команды поддержки."],
      ["It's a common question.", "Это частый вопрос."],
      ["No worries at all!", "Совсем не беспокойтесь! / Ничего страшного!"],
      ["Sorry for the wait.", "Извините за ожидание."],
      ["You're all set!", "Всё готово! (всё настроено/сделано)"]
    ],
    exercises: [
      { q: "When did you ___ the order?", options: ["make", "place", "do"], a: 1 },
      { q: "I'm sorry, I ___ a mistake.", options: ["did", "made", "had"], a: 1 },
      { q: "Let me ___ a look.", options: ["take", "make", "do"], a: 0 },
      { q: "I have ___ your refund. (оформила)", options: ["processed", "made", "decided"], a: 0 },
      { q: "The item is ___ stock right now. (в наличии)", options: ["on", "in", "at"], a: 1 },
      { q: "Your package is ___ the way.", options: ["in", "on", "at"], a: 1 },
      { q: "We were charged ___ mistake.", options: ["by", "on", "with"], a: 0 },
      { q: "«Всё готово!» клиенту:", options: ["You're all set!", "You're all ready done!", "It is all made!"], a: 0 },
      { q: "Впишите: We'll replace it at no extra ___. (без доплаты)", input: true, answers: ["cost", "charge"] },
      { q: "Впишите: Thank you in ___! (заранее)", input: true, answers: ["advance"] }
    ]
  });
})();

// Как тема называется в плане: «Грамматика: ...». По отметке в плане открываются предложения для перевода.
{
  const TASK = { g1: "to be и Present Simple", g2: "Вопросы — порядок слов", g3: "Present Continuous", g4: "Past Simple", g5: "Present Perfect", g6: "Будущее will", g7: "Вежливость — could, would, may", g8: "Инструкции и шаги", g9: "Пассив", g10: "Предлоги времени", g11: "Фразовые глаголы поддержки", g12: "Устойчивые выражения и сочетания" };
  window.GRAMMAR.forEach(g => { g.task = TASK[g.id]; });
}
