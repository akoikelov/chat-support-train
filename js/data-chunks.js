// УСТОЙЧИВЫЕ ФРАЗЫ для каждой темы грамматики + 2 новые темы. Формат: [английский, русский]
(function () {
  // Только настоящие устойчивые выражения: они не меняются и не переводятся по словам.
  const CHUNKS = {
    g1: [
      ["You're welcome.", "Пожалуйста (в ответ на спасибо)."],
      ["My pleasure.", "Не за что, мне приятно."],
      ["No problem.", "Без проблем."],
      ["It depends.", "Зависит от ситуации."],
      ["It doesn't matter.", "Это не важно."],
      ["That makes sense.", "Понятно, логично."],
      ["That sounds good.", "Звучит хорошо, подходит."],
      ["It's up to you.", "Решать вам."],
      ["It's no big deal.", "Ничего страшного."],
      ["I'm afraid not.", "Боюсь, что нет."],
      ["Here you go.", "Вот, пожалуйста (когда что-то даёте)."]
    ],
    g2: [
      ["How can I help you?", "Чем могу помочь?"],
      ["What's wrong?", "Что не так?"],
      ["What's the matter?", "В чём дело?"],
      ["What do you mean?", "Что вы имеете в виду?"],
      ["Does that make sense?", "Понятно объясняю?"],
      ["How does that sound?", "Как вам такой вариант?"],
      ["Is everything OK?", "Всё в порядке?"],
      ["Anything else?", "Что-нибудь ещё?"],
      ["How come?", "Как так вышло?"],
      ["What if ...?", "А что, если ...?"]
    ],
    g3: [
      ["What's going on?", "Что происходит?"],
      ["How is it going?", "Как дела?"],
      ["I'm working on it.", "Я этим занимаюсь."],
      ["I'm looking forward to your reply.", "Жду вашего ответа с нетерпением."],
      ["Are you kidding me?", "Вы шутите? (так пишет злой клиент)"],
      ["It's driving me crazy.", "Это сводит меня с ума."],
      ["We're running late.", "Мы опаздываем."],
      ["Time is running out.", "Время на исходе."]
    ],
    g4: [
      ["What happened?", "Что случилось?"],
      ["Something went wrong.", "Что-то пошло не так."],
      ["I had no idea.", "Я понятия не имел(а)."],
      ["I didn't mean to.", "Я не нарочно."],
      ["It was my fault.", "Это была моя вина."],
      ["It slipped my mind.", "Вылетело из головы."],
      ["It turned out that ...", "Оказалось, что ..."],
      ["Did I get that right?", "Я правильно понял(а)?"],
      ["I was wondering if ...", "Я хотел(а) узнать, ... (очень вежливо)"]
    ],
    g5: [
      ["I've changed my mind.", "Я передумал(а)."],
      ["I've made up my mind.", "Я принял(а) решение."],
      ["I've had enough.", "С меня хватит."],
      ["It's been a while.", "Прошло много времени."],
      ["You've been very helpful.", "Вы мне очень помогли."],
      ["It's been a pleasure.", "Было приятно пообщаться."],
      ["Have you ever ...?", "Вы когда-нибудь ...?"],
      ["I've lost track of time.", "Я потерял(а) счёт времени."],
      ["So far, so good.", "Пока всё хорошо."]
    ],
    g6: [
      ["I'll be right back.", "Я сейчас вернусь."],
      ["I'll let you know.", "Я дам вам знать."],
      ["I'll keep you posted.", "Буду держать вас в курсе."],
      ["I'll do my best.", "Сделаю всё возможное."],
      ["I'll see what I can do.", "Посмотрю, что можно сделать."],
      ["I'll take care of it.", "Я об этом позабочусь."],
      ["I'll keep that in mind.", "Буду иметь в виду."],
      ["It won't take long.", "Это не займёт много времени."],
      ["We'll see.", "Посмотрим."],
      ["You won't regret it.", "Вы не пожалеете."]
    ],
    g7: [
      ["Would you mind ...?", "Вы не против ...? / Не могли бы вы ...?"],
      ["Could you do me a favor?", "Не могли бы вы сделать мне одолжение?"],
      ["Could you bear with me?", "Не могли бы вы немного подождать?"],
      ["Would you like me to ...?", "Хотите, чтобы я ...?"],
      ["I would appreciate it if ...", "Буду признателен(льна), если ..."],
      ["That would be great.", "Было бы отлично."],
      ["I'd rather ...", "Я бы лучше ..."],
      ["May I ask why?", "Можно узнать почему?"],
      ["If you don't mind, ...", "Если вы не против, ..."],
      ["I couldn't agree more.", "Полностью согласен(на)."]
    ],
    g8: [
      ["Take your time.", "Не торопитесь."],
      ["Give it a try.", "Попробуйте."],
      ["Go ahead.", "Давайте, продолжайте."],
      ["Hold on.", "Подождите."],
      ["Never mind.", "Неважно, забудьте."],
      ["Don't worry about it.", "Не беспокойтесь об этом."],
      ["Let me know.", "Дайте мне знать."],
      ["Feel free to ask.", "Спрашивайте, не стесняйтесь."],
      ["Don't hesitate to contact us.", "Обращайтесь к нам без колебаний."],
      ["Keep in mind that ...", "Имейте в виду, что ..."],
      ["Make sure that ...", "Убедитесь, что ..."],
      ["step by step", "шаг за шагом"]
    ],
    g9: [
      ["as requested", "как вы просили"],
      ["as promised", "как и обещали"],
      ["as mentioned above", "как сказано выше"],
      ["if needed", "если нужно"],
      ["sold out", "распродано"],
      ["Well done!", "Отличная работа!"],
      ["I was told that ...", "Мне сказали, что ..."],
      ["It's supposed to ...", "Это должно ... (по идее)"],
      ["It can't be undone.", "Это нельзя отменить."]
    ],
    g10: [
      ["at the moment", "в данный момент"],
      ["as soon as possible", "как можно скорее"],
      ["in the meantime", "тем временем"],
      ["by the end of the day", "до конца дня"],
      ["on time", "вовремя (точно по графику)"],
      ["in time", "вовремя (успеть, не опоздать)"],
      ["from time to time", "время от времени"],
      ["for now", "пока что"],
      ["at any time", "в любое время"],
      ["in no time", "очень быстро, мигом"],
      ["sooner or later", "рано или поздно"],
      ["around the clock", "круглосуточно"]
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
      ["look into it", "разобраться с этим"],
      ["get back to you", "вернуться к вам с ответом"],
      ["follow up on it", "напомнить, уточнить повторно"],
      ["Thank you for reaching out.", "Спасибо, что обратились."],
      ["sort it out", "уладить это"],
      ["figure it out", "понять, выяснить это"],
      ["find out", "узнать"],
      ["pass it on", "передать это дальше"],
      ["run out of ...", "закончиться (о запасах)"],
      ["go through", "пройти (о платеже)"],
      ["Hold on a second.", "Секундочку."]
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
      ["place an order", "сделать заказ"],
      ["process a refund", "оформить возврат"],
      ["make a mistake", "сделать ошибку"],
      ["make a decision", "принять решение"],
      ["take a look", "взглянуть, посмотреть"],
      ["do me a favor", "сделайте мне одолжение"],
      ["file a complaint", "подать жалобу"],
      ["by mistake", "по ошибке"],
      ["just in case", "на всякий случай"],
      ["in that case", "в таком случае"],
      ["as far as I know", "насколько я знаю"],
      ["to be honest", "честно говоря"],
      ["in advance", "заранее"],
      ["free of charge", "бесплатно"],
      ["at no extra cost", "без доплаты"],
      ["on behalf of", "от имени"],
      ["You're all set.", "У вас всё готово."],
      ["No worries.", "Ничего страшного."]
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

// Как тема называется в плане: «Грамматика: ...». По дню плана открываются предложения для перевода.
{
  const TASK = { g1: "to be и Present Simple", g2: "Вопросы — порядок слов", g3: "Present Continuous", g4: "Past Simple", g5: "Present Perfect", g6: "Будущее will", g7: "Вежливость — could, would, may", g8: "Инструкции и шаги", g9: "Пассив", g10: "Предлоги времени", g11: "Фразовые глаголы поддержки", g12: "Устойчивые выражения и сочетания" };
  window.GRAMMAR.forEach(g => { g.task = TASK[g.id]; });
}
