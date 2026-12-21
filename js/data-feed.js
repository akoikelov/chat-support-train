// ЛЕНТА. Аккаунты и посты. Слайд: { label, big, ru, chat: [["c"|"a", текст]], emoji }
window.FEED_ACCOUNTS = {
  support: { name: "support.english", avatar: "💬", color: "#14a800" },
  mistakes: { name: "no.mistakes.en", avatar: "✏️", color: "#e11d48" },
  upwork: { name: "upwork.start", avatar: "🟢", color: "#0d7a00" },
  helpdesk: { name: "helpdesk.pro", avatar: "🖥️", color: "#2563eb" },
  grammar: { name: "grammar.bites", avatar: "🧩", color: "#7c3aed" },
  mindset: { name: "calm.agent", avatar: "🧘", color: "#d97706" }
};

window.FEED_POSTS = [
  // ---------- ОШИБКИ ----------
  { acc: "mistakes", theme: "rose", caption: "Самая частая ошибка русскоговорящих в чате 👇 Сохрани, чтобы не забыть!", tags: "#ошибки #грамматика",
    slides: [{ emoji: "❌", label: "Так НЕ пишем", big: "I am agree with you." }, { emoji: "✅", label: "Правильно", big: "I agree with you.", ru: "agree — уже глагол, am не нужен." }] },
  { acc: "mistakes", theme: "rose", caption: "Клиенту «Give me» звучит как приказ 😬", tags: "#вежливость",
    slides: [{ emoji: "❌", label: "Грубо", big: "Give me your order number." }, { emoji: "✅", label: "Вежливо", big: "Could you please send me your order number?", ru: "Could you please...? — ваша волшебная формула." }] },
  { acc: "mistakes", theme: "rose", caption: "Делаем возврат правильно 💸", tags: "#оплата",
    slides: [{ emoji: "❌", label: "Ошибка", big: "I made a return of money." }, { emoji: "✅", label: "Правильно", big: "I have refunded your payment.", ru: "refund — «вернуть деньги». return — вернуть товар." }] },
  { acc: "mistakes", theme: "rose", caption: "Да, это кажется логичным, но нет 🙈", tags: "#ошибки",
    slides: [{ emoji: "❌", label: "Ошибка", big: "Wait please 5 minutes." }, { emoji: "✅", label: "Правильно", big: "Could you please wait 5 minutes?", ru: "Или: Please wait a few minutes." }] },
  { acc: "mistakes", theme: "rose", caption: "«Через 2 дня» — запомни один раз и навсегда", tags: "#предлоги",
    slides: [{ emoji: "❌", label: "Ошибка", big: "It will arrive after 2 days." }, { emoji: "✅", label: "Правильно", big: "It will arrive in 2 days.", ru: "in + срок = «через». after — «после чего-то»." }] },
  { acc: "mistakes", theme: "rose", caption: "Did + глагол в начальной форме. Всегда!", tags: "#pastsimple",
    slides: [{ emoji: "❌", label: "Ошибка", big: "Did you received the email?" }, { emoji: "✅", label: "Правильно", big: "Did you receive the email?", ru: "Прошедшее время уже «сидит» в did." }] },
  { acc: "mistakes", theme: "rose", caption: "Клиенту не говорят «You are wrong» 🙅‍♀️", tags: "#эмпатия",
    slides: [{ emoji: "❌", label: "Так нельзя", big: "You are wrong. The item was delivered." }, { emoji: "✅", label: "Мягко", big: "I can see that the item was marked as delivered. Let me check this with our delivery team.", ru: "Факты — без обвинений. И сразу действие." }] },
  { acc: "mistakes", theme: "rose", caption: "Information — неисчисляемое!", tags: "#грамматика",
    slides: [{ emoji: "❌", label: "Ошибка", big: "Thank you for the informations." }, { emoji: "✅", label: "Правильно", big: "Thank you for the information.", ru: "Также без -s: advice, feedback, equipment." }] },
  { acc: "mistakes", theme: "rose", caption: "Ловушка для русскоговорящих: «объясните мне»", tags: "#ошибки",
    slides: [{ emoji: "❌", label: "Ошибка", big: "Could you explain me the problem?" }, { emoji: "✅", label: "Правильно", big: "Could you explain the problem to me?", ru: "explain something TO someone." }] },
  { acc: "mistakes", theme: "rose", caption: "Ещё одна классика 😅", tags: "#ошибки",
    slides: [{ emoji: "❌", label: "Ошибка", big: "I didn't understand you. Repeat." }, { emoji: "✅", label: "Правильно", big: "Sorry, I didn't quite understand. Could you explain it in a different way?", ru: "Не стесняйтесь переспрашивать — это профессионально." }] },

  // ---------- ДО / ПОСЛЕ ----------
  { acc: "support", theme: "green", caption: "Один и тот же ответ: до и после ✨ Листай →", tags: "#доипосле #chatsupport",
    slides: [{ label: "Клиент", chat: [["c", "My package didn't arrive!"]] }, { label: "❌ До", chat: [["c", "My package didn't arrive!"], ["a", "Order number?"]] },
      { label: "✅ После", chat: [["c", "My package didn't arrive!"], ["a", "I'm sorry to hear that! I'll help you find it. Could you please send me your order number?"]], ru: "Эмпатия + обещание помочь + вежливый вопрос." }] },
  { acc: "support", theme: "green", caption: "Отказ, после которого клиент не злится 🤝", tags: "#доипосле",
    slides: [{ label: "❌ До", chat: [["c", "Can I get a refund?"], ["a", "No. Refund is only 30 days."]] },
      { label: "✅ После", chat: [["c", "Can I get a refund?"], ["a", "I understand. Unfortunately, refunds are possible only within 30 days. However, I can offer you a 20% discount on your next order."]], ru: "Формула: эмпатия → Unfortunately → However + альтернатива." }] },
  { acc: "support", theme: "green", caption: "Не пропадай молча, пока проверяешь ⏳", tags: "#доипосле",
    slides: [{ label: "❌ До", chat: [["c", "Is my refund processed?"], ["a", "(молчание 5 минут)"]] },
      { label: "✅ После", chat: [["c", "Is my refund processed?"], ["a", "Let me check that for you. It will take about 2 minutes."], ["a", "Thank you for waiting! Yes, your refund was processed today."]] }] },
  { acc: "support", theme: "green", caption: "Завершение чата — то, что клиент запомнит 💚", tags: "#доипосле",
    slides: [{ label: "❌ До", chat: [["c", "Thanks!"], ["a", "Ok. Bye."]] },
      { label: "✅ После", chat: [["c", "Thanks!"], ["a", "You're welcome! Is there anything else I can help you with? Have a great day! 😊"]] }] },

  // ---------- КВИЗЫ ----------
  { acc: "grammar", theme: "violet", caption: "Проверь себя! Ответ на втором слайде 👉", tags: "#квиз", quiz: true,
    slides: [{ emoji: "🤔", label: "Квиз", big: "I ___ already sent you the link.", ru: "has / have / am ?" }, { emoji: "✅", label: "Ответ", big: "I have already sent you the link.", ru: "I → have. He/she/it → has." }] },
  { acc: "grammar", theme: "violet", caption: "Какой предлог? Пиши в уме, потом листай 👉", tags: "#квиз", quiz: true,
    slides: [{ emoji: "🤔", label: "Квиз", big: "We will reply ___ 24 hours.", ru: "in / within / on ?" }, { emoji: "✅", label: "Ответ", big: "within 24 hours", ru: "within — «в пределах», не позже чем через 24 часа." }] },
  { acc: "grammar", theme: "violet", caption: "Present Simple или Continuous?", tags: "#квиз", quiz: true,
    slides: [{ emoji: "🤔", label: "Квиз", big: "Please wait, I ___ your account right now.", ru: "check / am checking ?" }, { emoji: "✅", label: "Ответ", big: "I am checking", ru: "right now → Present Continuous." }] },
  { acc: "grammar", theme: "violet", caption: "Пассив в поддержке — везде!", tags: "#квиз", quiz: true,
    slides: [{ emoji: "🤔", label: "Квиз", big: "Your order has ___ shipped.", ru: "be / been / being ?" }, { emoji: "✅", label: "Ответ", big: "has been shipped", ru: "has been + V3 = «уже отправлен»." }] },
  { acc: "helpdesk", theme: "blue", caption: "Знаешь статусы тикетов? 🎫", tags: "#квиз #zendesk", quiz: true,
    slides: [{ emoji: "🤔", label: "Квиз", big: "You are waiting for the customer's screenshot. Status?", ru: "Open / Pending / Solved ?" }, { emoji: "✅", label: "Ответ", big: "Pending", ru: "Pending — ждём ответа клиента." }] },

  // ---------- СОВЕТЫ: UPWORK ----------
  { acc: "upwork", theme: "dark", caption: "5 вещей, которые повышают шанс получить первый заказ 🚀 Сохрани!", tags: "#upwork #фриланс",
    slides: [{ emoji: "📸", big: "1. Фото", ru: "Светлый фон, улыбка, лицо крупно. Без фото доверие падает в разы." },
      { emoji: "⚡", big: "2. Скорость", ru: "Откликайтесь на вакансии, которым меньше 24 часов." },
      { emoji: "🎯", big: "3. Первая строка", ru: "Начните отклик с ответа на задачу клиента, а не с «Hello, my name is»." },
      { emoji: "✂️", big: "4. Коротко", ru: "5–8 предложений. Клиенты читают 100 откликов в день." },
      { emoji: "🧪", big: "5. Тест", ru: "Предложите короткий тестовый чат — это снимает страх нанять новичка." }] },
  { acc: "upwork", theme: "dark", caption: "Ключевые слова, которые ищут клиенты 🔍", tags: "#upwork #профиль",
    slides: [{ emoji: "🔍", big: "Добавь в профиль", ru: "Customer Support · Live Chat · Email Support · Zendesk · Gorgias · Shopify · Ticketing · Data Entry" }, { emoji: "💡", big: "Почему?", ru: "Клиенты ищут исполнителей по навыкам. Нет слова в профиле — вас не найдут." }] },
  { acc: "upwork", theme: "dark", caption: "Первая строка отклика решает всё", tags: "#upwork #proposal",
    slides: [{ label: "❌ Скучно", big: "Hello, my name is Aikol and I am interested in your job." },
      { label: "✅ Цепляет", big: "Hi! I can reply to your Shopify customers in live chat during US hours, starting this week.", ru: "Сразу о пользе для клиента." }] },
  { acc: "upwork", theme: "dark", caption: "Вопросы, которые часто задают в тестовом задании 📝", tags: "#upwork #тест",
    slides: [{ emoji: "📝", big: "Тестовое задание", ru: "Клиент присылает 3–5 сообщений «злых» клиентов и просит ответить письменно." },
      { emoji: "✅", big: "Как сдать", ru: "Эмпатия в каждом ответе, вежливые вопросы, решение по шагам, завершение. Проверьте Grammarly перед отправкой!" }] },
  { acc: "upwork", theme: "dark", caption: "Часовые пояса — важно для смен 🌍", tags: "#upwork #смены",
    slides: [{ emoji: "🕐", big: "Бишкек = GMT+6", ru: "Нью-Йорк (EST) зимой = GMT−5 → разница 11 часов. 9:00 в Нью-Йорке = 20:00 в Бишкеке." }, { emoji: "💡", big: "Совет", ru: "Ночные смены по США — это меньше конкуренции и часто выше ставка." }] },

  // ---------- СОВЕТЫ: ХЕЛПДЕСК ----------
  { acc: "helpdesk", theme: "blue", caption: "Главная ошибка новичка в Zendesk 😱", tags: "#zendesk #helpdesk",
    slides: [{ emoji: "⚠️", big: "Public reply vs Internal note", ru: "Ответ клиенту — Public reply. Комментарий для коллег — Internal note." }, { emoji: "😱", big: "Что бывает", ru: "Клиент видит заметку «этот клиент опять жалуется». Всегда проверяйте вкладку перед отправкой!" }] },
  { acc: "helpdesk", theme: "blue", caption: "Метрики, о которых спросят на собеседовании 📊", tags: "#метрики",
    slides: [{ emoji: "⏱️", big: "FRT", ru: "First Response Time — как быстро вы ответили первый раз." },
      { emoji: "⭐", big: "CSAT", ru: "Customer Satisfaction — оценка клиента после чата." },
      { emoji: "🎯", big: "FCR", ru: "First Contact Resolution — решили с первого раза." },
      { emoji: "⌛", big: "AHT", ru: "Average Handle Time — средняя длина чата." }] },
  { acc: "helpdesk", theme: "blue", caption: "Сниппеты = скорость x2 ⚡", tags: "#продуктивность",
    slides: [{ emoji: "⌨️", big: "/hi", ru: "→ Hi! Thank you for contacting us. My name is Aikol. How can I help you today?" }, { emoji: "⌨️", big: "/bye", ru: "→ Is there anything else I can help you with? Have a great day!" }, { emoji: "💡", big: "Где сделать", ru: "Macros в Zendesk, Saved replies в Intercom или расширение Text Blaze." }] },
  { acc: "helpdesk", theme: "blue", caption: "Как написать баг-репорт, который поймут разработчики 🐞", tags: "#jira #bug",
    slides: [{ emoji: "🐞", big: "Bug report", ru: "1. Что случилось\n2. Steps to reproduce\n3. Устройство и браузер\n4. Скриншот\n5. Email клиента / номер тикета" }, { emoji: "✍️", label: "Пример", big: "App crashes on iPhone 12 (iOS 17) after tapping Profile. Screenshot attached. Ticket #4521." }] },

  // ---------- МАЙНДСЕТ ----------
  { acc: "mindset", theme: "amber", caption: "Клиент злится не на вас 🧘‍♀️", tags: "#злойклиент",
    slides: [{ emoji: "😤", big: "Он злится на ситуацию", ru: "Не принимайте на свой счёт. Вы — человек, который поможет." }, { emoji: "🧘", big: "Формула", ru: "Спокойствие → Извинение → «Я понимаю» → Решение → «Всё ли в порядке?»" }] },
  { acc: "mindset", theme: "amber", caption: "Elementary — это не приговор 💪", tags: "#мотивация",
    slides: [{ emoji: "💪", big: "Вам не нужен идеальный английский", ru: "В чате 80% ответов — это 50–100 готовых фраз. Выучите их — и вы уже работаете." }, { emoji: "📈", big: "Каждый день по чуть-чуть", ru: "20 минут ролевых чатов каждый день > 3 часа раз в неделю." }] },
  { acc: "mindset", theme: "amber", caption: "Не знаешь ответа? Это нормально!", tags: "#советы",
    slides: [{ emoji: "🤷‍♀️", big: "Never guess", ru: "Не выдумывайте ответ — ошибка стоит компании денег." }, { emoji: "✅", big: "Let me check this with my team.", ru: "Попросите подождать, спросите коллег, вернитесь с ответом." }] },
  { acc: "mindset", theme: "amber", caption: "Собеседование через 10 минут? Сделай это 👇", tags: "#собеседование",
    slides: [{ emoji: "🎧", big: "Проверь технику", ru: "Микрофон, камера, интернет, зарядка." }, { emoji: "🗣️", big: "Разогрей язык", ru: "Произнеси вслух ответ на «Tell me about yourself»." }, { emoji: "🆘", big: "Держи фразу-спасатель", ru: "Sorry, could you repeat that, please?" }] },

  // ---------- МИНИ-ДИАЛОГИ ----------
  { acc: "support", theme: "green", caption: "Реальный чат за 30 секунд: смена пароля 🔐", tags: "#диалог",
    slides: [{ chat: [["c", "I forgot my password 😩"], ["a", "No worries! Please click \"Forgot password?\" on the login page."], ["c", "Done!"], ["a", "Great! Now check your email for the reset link."]] }] },
  { acc: "support", theme: "green", caption: "Чат: клиент хочет поменять размер 👕", tags: "#диалог #ecommerce",
    slides: [{ chat: [["c", "Can I change the size? I ordered M, I need L."], ["a", "Of course! Your order hasn't been shipped yet, so I can change it now."], ["a", "Done! I've changed the size to L. 😊"]] }] },
  { acc: "support", theme: "green", caption: "Клиент не отвечает. Что писать? 👻", tags: "#диалог",
    slides: [{ chat: [["a", "Are you still there? 😊"], ["a", "Since I haven't heard from you, I'll close this chat now. Feel free to contact us anytime. Have a nice day!"]], ru: "Подождите 2–3 минуты между сообщениями." }] }
];
