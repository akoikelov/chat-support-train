// ЭКЗАМЕН: отдельные вопросы (не повторяют упражнения уроков)
window.EXAM = {
  grammar: [
    { q: "Our team ___ 24 hours a day.", options: ["work", "works", "working"], a: 1 },
    { q: "I ___ checking your order now.", options: ["am", "is", "do"], a: 0 },
    { q: "When ___ you buy the product?", options: ["do", "did", "have"], a: 1 },
    { q: "I have ___ the link to your email.", options: ["send", "sent", "sended"], a: 1 },
    { q: "___ you tried restarting the app?", options: ["Did", "Have", "Are"], a: 1 },
    { q: "Don't worry, I ___ fix it for you.", options: ["will", "am", "have"], a: 0 },
    { q: "Could you ___ me a screenshot?", options: ["send", "to send", "sending"], a: 0 },
    { q: "Your order has ___ shipped.", options: ["be", "been", "being"], a: 1 },
    { q: "Your refund ___ processed yesterday.", options: ["is", "was", "has"], a: 1 },
    { q: "The package will arrive ___ Friday.", options: ["in", "on", "at"], a: 1 },
    { q: "We will answer ___ 24 hours.", options: ["within", "at", "on"], a: 0 },
    { q: "Выберите правильный вопрос:", options: ["What you need help with?", "What do you need help with?", "What need you help with?"], a: 1 },
    { q: "Выберите правильно: «Я отправила это 5 минут назад».", options: ["I have sent it 5 minutes ago.", "I sent it 5 minutes ago.", "I send it 5 minutes ago."], a: 1 },
    { q: "Please ___ close this window.", options: ["not", "don't", "no"], a: 1 },
    { q: "___ you like me to cancel the order?", options: ["Do", "Would", "Will"], a: 1 },
    { q: "The button is ___ the top of the page.", options: ["at", "on", "in"], a: 0 },
    { q: "The app ___ open on my phone.", options: ["don't", "doesn't", "isn't"], a: 1 },
    { q: "I didn't ___ the verification code.", options: ["get", "got", "gets"], a: 0 },
    { q: "Have you received the email ___?", options: ["already", "yet", "ago"], a: 1 },
    { q: "Could you tell me ___?", options: ["what is your email", "what your email is", "what your email"], a: 1 }
  ],
  situations: [
    { q: "Клиент: «Your app is terrible! Nothing works!» Лучший первый ответ:", options: ["Our app is good. You are wrong.", "I'm sorry you're having trouble. I understand how frustrating this is. Let me help you.", "What?"], a: 1 },
    { q: "Вам нужно 3 минуты, чтобы проверить информацию. Что написать?", options: ["Wait.", "Could you please wait 2–3 minutes while I check this for you?", "I don't know."], a: 1 },
    { q: "Вы не знаете ответа на вопрос клиента. Лучший вариант:", options: ["I think yes, maybe.", "Let me check this with my team. One moment, please.", "Ask Google."], a: 1 },
    { q: "Клиент просит то, что запрещено правилами. Лучший вариант:", options: ["No.", "Unfortunately, I can't do that because of our policy. However, I can offer you...", "This is impossible, sorry, bye."], a: 1 },
    { q: "Как начать чат?", options: ["Hi! Thank you for contacting us. My name is Aikol. How can I help you today?", "Yes?", "Write your problem."], a: 0 },
    { q: "Как завершить чат?", options: ["Bye.", "Is there anything else I can help you with? Have a great day!", "Ok, chat closed."], a: 1 },
    { q: "Клиент не отвечает 5 минут. Что написать?", options: ["Hello?? Where are you?", "Are you still there? If I don't hear from you, I will close this chat. Feel free to contact us anytime.", "Ok, I'm leaving."], a: 1 },
    { q: "Вам нужен номер заказа. Как вежливо спросить?", options: ["Give me the order number.", "Order number!", "Could you please provide your order number?"], a: 2 },
    { q: "Вы не поняли сообщение клиента. Что написать?", options: ["I'm sorry, could you please explain it in more detail?", "Your English is bad.", "What do you want?"], a: 0 },
    { q: "Проблема сложная, её решит тех. команда. Что сказать?", options: ["I can't help you.", "I have created a ticket for our technical team. They will contact you within 24 hours.", "Try again tomorrow."], a: 1 },
    { q: "Клиент благодарит: «Thank you so much!» Ваш ответ:", options: ["Ok.", "You're welcome! I'm glad I could help.", "Yes."], a: 1 },
    { q: "Вы ждали ответа команды. Чем начать сообщение после ожидания?", options: ["Thank you for waiting!", "Finally.", "Sorry, I was busy."], a: 0 },
    { q: "Клиент пишет: «I was charged twice». Хороший вопрос-уточнение:", options: ["Are you sure?", "Could you tell me the date and the amount of the charges?", "Why?"], a: 1 },
    { q: "Как предложить клиенту выбор?", options: ["Refund or replacement. Choose.", "Would you like a refund or a replacement?", "You need a refund."], a: 1 },
    { q: "Клиент очень зол и требует менеджера. Первый шаг:", options: ["Stay calm, apologize and show empathy.", "Close the chat.", "Tell him to be polite."], a: 0 }
  ],
  // Письменные задания в формате чата (оцениваются по критериям)
  writing: [
    { customer: "Hi, I can't find my order confirmation email. I paid 2 hours ago.",
      task: "Начните чат: поздоровайтесь, представьтесь, проявите эмпатию и попросите email, на который сделан заказ.",
      checks: ["greet", "name", "empathy", "polite", ["email", "просите email"]],
      model: "Hi! Thank you for contacting us. My name is Aikol. I'm sorry you can't find the email. Could you please tell me the email address you used for the order?" },
    { customer: "The website shows an error when I try to pay. What should I do?",
      task: "Дайте инструкцию по шагам: очистить кэш, перезапустить браузер, попробовать снова. Спросите, помогло ли.",
      checks: [["cache", "очистить кэш"], ["restart|reopen|close", "перезапуск браузера"], ["first|then|after that", "шаги First/Then"], ["again", "попробовать снова"], "question"],
      model: "I'm sorry for the trouble. Please try these steps: First, clear your browser cache. Then, restart your browser. After that, try to pay again. Does it work now?" },
    { customer: "Can I get a refund? I bought the course 2 months ago.",
      task: "Возврат возможен только в течение 30 дней. Вежливо откажите и предложите альтернативу: скидку 50% на следующий курс.",
      checks: ["empathy", ["unfortunately|i'm afraid|i am afraid", "мягкий отказ"], ["30 days|policy", "правило 30 дней"], ["however|but|instead", "переход к альтернативе"], ["50|discount", "скидка 50%"]],
      model: "I understand your concern. Unfortunately, we can only give refunds within 30 days, according to our policy. However, I can offer you a 50% discount on your next course." },
    { customer: "Ok, I got it. Thanks for your help!",
      task: "Завершите чат: ответьте на благодарность, спросите, есть ли ещё вопросы, попрощайтесь.",
      checks: [["welcome|pleasure|glad|happy", "ответ на благодарность"], "closing", ["great day|nice day|good day|wonderful day|bye|take care", "прощание"]],
      model: "You're welcome! I'm glad I could help. Is there anything else I can help you with? Have a great day!" }
  ]
};

// ПЛАН НА 4 НЕДЕЛИ (1,5–2 часа в день)
window.PLAN = [
  { week: 1, title: "Неделя 1. Фундамент: знакомство с клиентом", goal: "Научиться начинать чат, задавать вопросы и рассказывать о себе.",
    days: [
      ["Лексика: «Основы работы в поддержке»", "Грамматика: to be и Present Simple", "Фразы: 1. Приветствие", "Собеседование: вопрос 1 — Tell me about yourself (выучить ответ)"],
      ["Лексика: «Аккаунт и вход»", "Грамматика: Вопросы — порядок слов", "Фразы: 2. Уточнение информации", "Печать: 1 тест скорости"],
      ["Повторить лексику дней 1–2 (карточки «Повторить»)", "Грамматика: Present Continuous", "Собеседование: вопрос 2 — Why customer support?"],
      ["Лексика: «Заказы и доставка»", "Фразы: 3. Эмпатия и извинения", "Ролевой чат: «Изменить адрес доставки»"],
      ["Грамматика: Past Simple", "Собеседование: вопросы 3–4 (опыт, хороший сервис)", "Печать: 1 тест"],
      ["Ролевой чат: «Где мой заказ?»", "Фразы: 4. Попросить подождать", "Повторить все карточки «Повторить»"],
      ["Мини-проверка: перевод предложений по 3 темам лексики", "Повторить вопросы 1–4 вслух (с микрофоном)", "Отдых 🙂"]
    ] },
  { week: 2, title: "Неделя 2. Решение проблем", goal: "Объяснять решение по шагам, сообщать результат, работать с оплатой.",
    days: [
      ["Лексика: «Оплата и возвраты»", "Грамматика: Present Perfect", "Фразы: 5. Решение и инструкции"],
      ["Лексика: «Технические проблемы»", "Грамматика: Инструкции и шаги", "Ролевой чат: «Не могу войти в аккаунт»"],
      ["Грамматика: Будущее will", "Собеседование: вопрос 5 — angry customer", "Ролевой чат: «Списали деньги дважды»"],
      ["Лексика: «Эмпатия и вежливость»", "Собеседование: вопросы 6–7", "Печать: 2 теста"],
      ["Ролевой чат: «Приложение вылетает»", "Фразы: тренировка перевода RU→EN (разделы 1–5)"],
      ["Собеседование: вопросы 8–9 (сильные/слабые стороны)", "Ролевой чат: «Пришёл не тот товар»"],
      ["Программы поддержки: платформы и термины", "Перевод предложений по всей лексике недели", "Upwork: заполнить профиль по шаблону", "Тренажёр хелпдеска: тикеты уровня ⭐"]
    ] },
  { week: 3, title: "Неделя 3. Сложные ситуации", goal: "Вежливый отказ, злые клиенты, передача специалистам, собеседование целиком.",
    days: [
      ["Лексика: «Главные глаголы»", "Грамматика: Вежливость — could, would, may", "Фразы: 6. Плохие новости и отказ"],
      ["Лексика: «Время и связки»", "Грамматика: Пассив", "Ролевой чат: «Промокод не работает»"],
      ["Грамматика: Предлоги времени", "Фразы: 7. Передача специалисту", "Ролевой чат: «Хочу отменить подписку»"],
      ["Ролевой чат: «Злой клиент требует менеджера»", "Собеседование: вопросы 10–13", "Печать: 2 теста"],
      ["Ролевой чат: «Вопрос, на который вы не знаете ответа»", "Фразы: 8. Завершение чата", "Собеседование: вопросы 14–18"],
      ["Пробный экзамен (цель — 60+ баллов)", "Разобрать ошибки и повторить слабые темы"],
      ["Программы поддержки: фразы для команды + квиз", "Зарегистрироваться в пробной версии Zendesk или Gorgias и попробовать ответить на тестовый тикет", "Upwork: 5 откликов по шаблону письма", "Выучить фразы-спасатели для собеседования", "Тренажёр хелпдеска: тикеты уровня ⭐⭐", "Смена под давлением: спокойная смена"]
    ] },
  { week: 4, title: "Неделя 4. Готовность к работе", goal: "Скорость, уверенность, отклики на вакансии, финальный экзамен.",
    days: [
      ["Пройти все ролевые чаты ещё раз без подсказок (цель 80%+)", "Печать: 2 теста"],
      ["Режим «Мок-интервью»: 5 случайных вопросов вслух", "Upwork: 3–5 откликов"],
      ["Повторить все карточки «Повторить»", "Перевод фраз RU→EN — все разделы", "Грамматика: Фразовые глаголы поддержки"],
      ["Мок-интервью ещё раз", "Ролевые чаты уровня 3", "Грамматика: Устойчивые выражения и сочетания"],
      ["Пробный экзамен", "Upwork: 3–5 откликов"],
      ["Слабые темы по результатам экзамена", "Мок-интервью (попросите друга задать вопросы)", "Тренажёр хелпдеска: тикеты уровня ⭐⭐⭐", "Смена под давлением: обычная смена (цель 70%)"],
      ["🎓 ФИНАЛЬНЫЙ ЭКЗАМЕН (цель 80+ баллов)", "Upwork: продолжать отклики 10–15 в неделю"]
    ] }
];
