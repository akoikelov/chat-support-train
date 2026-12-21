// ЛЕКСИКА: [английский, русский, пример]
window.VOCAB = [
  {
    id: "basics", title: "Основы работы в поддержке", icon: "🎧",
    words: [
      ["customer", "клиент, покупатель", "The customer has a question about the order."],
      ["support agent", "сотрудник поддержки", "I am a support agent. How can I help you?"],
      ["support team", "команда поддержки", "Our support team works 24/7."],
      ["ticket", "заявка, обращение (тикет)", "I have created a ticket for your problem."],
      ["request", "запрос, просьба", "Thank you for your request."],
      ["issue", "проблема, вопрос", "I will help you solve this issue."],
      ["solution", "решение", "Here is a quick solution."],
      ["feedback", "отзыв, обратная связь", "Thank you for your feedback!"],
      ["shift", "смена (рабочая)", "My shift starts at 9 AM."],
      ["queue", "очередь", "There are 5 chats in the queue."],
      ["response time", "время ответа", "Our response time is 2 minutes."],
      ["escalate", "передать выше (старшему специалисту)", "I will escalate this to our technical team."],
      ["supervisor", "руководитель смены, старший", "Let me ask my supervisor."],
      ["policy", "правила (компании)", "According to our policy, refunds take 5 days."],
      ["knowledge base", "база знаний", "I found the answer in our knowledge base."]
    ]
  },
  {
    id: "account", title: "Аккаунт и вход", icon: "🔐",
    words: [
      ["account", "аккаунт, учётная запись", "I can see your account now."],
      ["username", "имя пользователя, логин", "What is your username?"],
      ["password", "пароль", "Please do not share your password."],
      ["log in", "войти (в систему)", "I can't log in to my account."],
      ["log out", "выйти (из системы)", "Please log out and log in again."],
      ["sign up", "зарегистрироваться", "You can sign up with your email."],
      ["reset", "сбросить", "You can reset your password here."],
      ["verify", "подтвердить, проверить", "I need to verify your identity."],
      ["verification code", "код подтверждения", "We sent a verification code to your phone."],
      ["email address", "адрес электронной почты", "Could you please confirm your email address?"],
      ["settings", "настройки", "Go to Settings and click Profile."],
      ["profile", "профиль", "You can change your name in your profile."],
      ["locked", "заблокирован", "Your account is locked for security reasons."],
      ["update", "обновить; обновление", "Please update your phone number."],
      ["security", "безопасность", "This is for your security."]
    ]
  },
  {
    id: "orders", title: "Заказы и доставка", icon: "📦",
    words: [
      ["order", "заказ; заказывать", "When did you place the order?"],
      ["order number", "номер заказа", "Could you please send me your order number?"],
      ["item", "товар, позиция", "One item is missing."],
      ["shipping", "доставка, отправка", "Shipping is free for orders over $50."],
      ["delivery", "доставка (получение)", "The delivery takes 3–5 business days."],
      ["track", "отслеживать", "You can track your package here."],
      ["tracking number", "трек-номер", "Your tracking number is AB123."],
      ["package / parcel", "посылка", "Your package is on the way."],
      ["arrive", "прибыть, прийти", "It will arrive tomorrow."],
      ["delay", "задержка", "Sorry for the delay."],
      ["address", "адрес", "Is this your correct address?"],
      ["cancel", "отменить", "I can cancel your order for you."],
      ["out of stock", "нет в наличии", "This item is out of stock right now."],
      ["warehouse", "склад", "Your order is still in our warehouse."],
      ["estimated delivery date", "ожидаемая дата доставки", "The estimated delivery date is May 5."]
    ]
  },
  {
    id: "billing", title: "Оплата и возвраты", icon: "💳",
    words: [
      ["payment", "оплата, платёж", "Your payment was successful."],
      ["charge", "списание; списать деньги", "I see two charges on your card."],
      ["invoice / bill", "счёт", "I will send you the invoice by email."],
      ["refund", "возврат денег; вернуть деньги", "I have processed your refund."],
      ["subscription", "подписка", "Your subscription renews every month."],
      ["credit card", "кредитная карта", "Which credit card did you use?"],
      ["discount", "скидка", "I can offer you a 20% discount."],
      ["promo code / coupon", "промокод, купон", "This promo code is expired."],
      ["fee", "комиссия, плата", "There is no extra fee."],
      ["receipt", "чек, квитанция", "You can find your receipt in your email."],
      ["transaction", "транзакция, операция", "The transaction was declined."],
      ["renew", "продлить", "Your plan will renew on June 1."],
      ["upgrade", "перейти на тариф выше", "You can upgrade to the Pro plan."],
      ["downgrade", "перейти на тариф ниже", "You can downgrade your plan anytime."],
      ["balance", "баланс, остаток", "Your balance is $10."]
    ]
  },
  {
    id: "tech", title: "Технические проблемы", icon: "🛠️",
    words: [
      ["bug", "ошибка в программе, баг", "Thank you for reporting this bug."],
      ["error message", "сообщение об ошибке", "What does the error message say?"],
      ["app", "приложение", "Please update the app."],
      ["website", "сайт", "The website is working now."],
      ["browser", "браузер", "Which browser do you use?"],
      ["cache", "кэш", "Please clear your browser cache."],
      ["clear", "очистить", "Clear the cache and try again."],
      ["restart", "перезапустить", "Please restart your phone."],
      ["install / reinstall", "установить / переустановить", "Please reinstall the app."],
      ["screenshot", "скриншот, снимок экрана", "Could you send me a screenshot?"],
      ["crash", "вылетать, падать (о программе)", "The app crashes when I open it."],
      ["slow", "медленный", "The website is very slow today."],
      ["connection", "соединение, подключение", "Please check your internet connection."],
      ["device", "устройство", "What device are you using?"],
      ["troubleshoot", "искать и устранять неисправность", "Let's troubleshoot this together."]
    ]
  },
  {
    id: "empathy", title: "Эмпатия и вежливость", icon: "💛",
    words: [
      ["apologize", "извиняться", "I apologize for the inconvenience."],
      ["inconvenience", "неудобство", "Sorry for any inconvenience."],
      ["understand", "понимать", "I understand how you feel."],
      ["frustrating", "неприятный, раздражающий", "I know this is frustrating."],
      ["appreciate", "ценить, быть благодарным", "I appreciate your patience."],
      ["patience", "терпение", "Thank you for your patience."],
      ["unfortunately", "к сожалению", "Unfortunately, we can't do that."],
      ["happy to help", "рад(а) помочь", "I'm happy to help you with that."],
      ["certainly", "конечно, безусловно", "Certainly! Let me check."],
      ["of course", "конечно", "Of course, I can help."],
      ["glad", "рад(а)", "I'm glad the problem is solved."],
      ["concern", "беспокойство, вопрос", "I understand your concern."],
      ["assure", "заверить", "I assure you we will fix it."],
      ["recommend", "рекомендовать", "I recommend updating the app."],
      ["kindly", "любезно, пожалуйста (вежл.)", "Could you kindly wait a moment?"]
    ]
  },
  {
    id: "verbs", title: "Главные глаголы", icon: "⚡",
    words: [
      ["check", "проверить", "Let me check that for you."],
      ["confirm", "подтвердить", "Could you confirm your email, please?"],
      ["provide", "предоставить", "Could you provide your order number?"],
      ["send", "отправить", "I will send you a link."],
      ["resolve", "решить (проблему)", "The issue is resolved."],
      ["contact", "связаться", "Thank you for contacting us."],
      ["explain", "объяснить", "Let me explain how it works."],
      ["follow", "следовать", "Please follow these steps."],
      ["attach", "прикрепить", "Please attach a screenshot."],
      ["forward", "переслать, передать", "I will forward your request to our team."],
      ["receive", "получить", "Did you receive my email?"],
      ["require", "требовать", "This action requires a password."],
      ["process", "обработать", "Your refund is being processed."],
      ["replace", "заменить", "We will replace the item for free."],
      ["notice", "заметить", "Did you notice any error message?"]
    ]
  },
  {
    id: "linkers", title: "Время и связки", icon: "⏱️",
    words: [
      ["as soon as possible", "как можно скорее", "We will fix it as soon as possible."],
      ["within 24 hours", "в течение 24 часов", "You will get an answer within 24 hours."],
      ["business days", "рабочие дни", "The refund takes 3–5 business days."],
      ["currently", "в данный момент", "We are currently checking the issue."],
      ["already", "уже", "I have already sent the email."],
      ["yet", "ещё (не); уже (в вопросах)", "Have you received it yet?"],
      ["still", "всё ещё", "Is the problem still there?"],
      ["meanwhile / in the meantime", "тем временем", "In the meantime, you can use the website."],
      ["however", "однако", "However, I can offer you a discount."],
      ["also", "также", "I have also updated your address."],
      ["then", "затем, потом", "Click Save, then restart the app."],
      ["after that", "после этого", "After that, log in again."],
      ["right now", "прямо сейчас", "I'm checking it right now."],
      ["later", "позже", "Please try again later."],
      ["by the end of the day", "к концу дня", "You will get an update by the end of the day."]
    ]
  }
];

// ФРАЗЫ по этапам чата: [английский, русский]
window.PHRASES = [
  {
    id: "greet", title: "1. Приветствие", tip: "Всегда здоровайтесь, называйте своё имя и предлагайте помощь. Используйте имя клиента.",
    items: [
      ["Hi! Thank you for contacting us. My name is Aikol. How can I help you today?", "Здравствуйте! Спасибо, что обратились к нам. Меня зовут Анна. Чем могу помочь?"],
      ["Hello, John! I'm happy to help you.", "Здравствуйте, Джон! Я рада вам помочь."],
      ["Good morning! Welcome to our support chat.", "Доброе утро! Добро пожаловать в чат поддержки."],
      ["Thank you for reaching out!", "Спасибо, что написали нам!"],
      ["How are you today?", "Как у вас дела?"]
    ]
  },
  {
    id: "ask", title: "2. Уточнение информации", tip: "Задавайте вопросы вежливо: Could you please...? / May I have...?",
    items: [
      ["Could you please send me your order number?", "Не могли бы вы прислать номер заказа?"],
      ["May I have your email address, please?", "Можно ваш адрес электронной почты?"],
      ["Could you tell me more about the problem?", "Не могли бы вы рассказать о проблеме подробнее?"],
      ["When did this problem start?", "Когда началась эта проблема?"],
      ["What device and browser are you using?", "Каким устройством и браузером вы пользуетесь?"],
      ["Could you send me a screenshot, please?", "Не могли бы вы прислать скриншот?"],
      ["Just to confirm, you want to cancel your order, right?", "Просто уточню: вы хотите отменить заказ, верно?"],
      ["Sorry, I didn't understand. Could you explain it again, please?", "Извините, я не поняла. Не могли бы вы объяснить ещё раз?"]
    ]
  },
  {
    id: "empathy", title: "3. Эмпатия и извинения", tip: "Покажите, что вы понимаете чувства клиента, ДО решения проблемы.",
    items: [
      ["I'm sorry to hear that.", "Мне жаль это слышать."],
      ["I understand how frustrating this is.", "Я понимаю, как это неприятно."],
      ["I apologize for the inconvenience.", "Приношу извинения за неудобства."],
      ["I completely understand your concern.", "Я полностью понимаю ваше беспокойство."],
      ["Thank you for your patience.", "Спасибо за ваше терпение."],
      ["Don't worry, I will help you with this.", "Не волнуйтесь, я помогу вам с этим."],
      ["Thank you for letting us know.", "Спасибо, что сообщили нам."]
    ]
  },
  {
    id: "hold", title: "4. Попросить подождать", tip: "Никогда не пропадайте молча. Скажите, сколько ждать, и поблагодарите за ожидание.",
    items: [
      ["Let me check that for you.", "Давайте я это проверю."],
      ["Could you please wait 2–3 minutes while I check?", "Не могли бы вы подождать 2–3 минуты, пока я проверяю?"],
      ["One moment, please.", "Одну минуту, пожалуйста."],
      ["Thank you for waiting.", "Спасибо за ожидание."],
      ["I'm still checking. Thank you for your patience.", "Я ещё проверяю. Спасибо за терпение."]
    ]
  },
  {
    id: "solve", title: "5. Решение и инструкции", tip: "Давайте инструкции шаг за шагом: First... Then... After that...",
    items: [
      ["Good news! I have fixed the problem.", "Хорошие новости! Я исправила проблему."],
      ["Please follow these steps:", "Пожалуйста, выполните следующие шаги:"],
      ["First, go to Settings. Then, click Password.", "Сначала зайдите в Настройки. Затем нажмите «Пароль»."],
      ["Please clear your cache and try again.", "Пожалуйста, очистите кэш и попробуйте снова."],
      ["I have sent you an email with a link.", "Я отправила вам письмо со ссылкой."],
      ["Your refund will arrive in 3–5 business days.", "Возврат придёт в течение 3–5 рабочих дней."],
      ["Is it working now?", "Теперь работает?"],
      ["Does that answer your question?", "Это отвечает на ваш вопрос?"]
    ]
  },
  {
    id: "bad", title: "6. Плохие новости и отказ", tip: "Не говорите просто «No». Скажите Unfortunately... и предложите альтернативу: However, I can...",
    items: [
      ["Unfortunately, this item is out of stock.", "К сожалению, этого товара нет в наличии."],
      ["I'm afraid we can't do that because of our policy.", "Боюсь, мы не можем этого сделать из-за наших правил."],
      ["However, I can offer you a 10% discount.", "Однако я могу предложить вам скидку 10%."],
      ["What I can do is...", "Что я могу сделать, так это..."],
      ["I understand this is not the answer you wanted.", "Я понимаю, что это не тот ответ, которого вы ждали."]
    ]
  },
  {
    id: "escalate", title: "7. Передача специалисту", tip: "Если не можете решить сами — передайте и скажите, когда клиент получит ответ.",
    items: [
      ["I will forward your request to our technical team.", "Я передам ваш запрос нашей технической команде."],
      ["I have created a ticket for you. The ticket number is 4521.", "Я создала для вас заявку. Номер заявки 4521."],
      ["Our team will contact you within 24 hours.", "Наша команда свяжется с вами в течение 24 часов."],
      ["Let me connect you with my supervisor.", "Давайте я соединю вас с моим руководителем."],
      ["You will receive an email update.", "Вы получите письмо с новостями."]
    ]
  },
  {
    id: "close", title: "8. Завершение чата", tip: "Всегда спросите, есть ли ещё вопросы, поблагодарите и попрощайтесь тепло.",
    items: [
      ["Is there anything else I can help you with?", "Могу ли я помочь вам чем-то ещё?"],
      ["Thank you for contacting us!", "Спасибо, что обратились к нам!"],
      ["Have a great day!", "Хорошего дня!"],
      ["It was a pleasure helping you.", "Было приятно вам помочь."],
      ["If you have any other questions, feel free to contact us.", "Если будут ещё вопросы, смело пишите нам."],
      ["Since I haven't heard from you, I will close this chat now. Have a nice day!", "Поскольку вы не отвечаете, я сейчас закрою чат. Хорошего дня!"]
    ]
  }
];
