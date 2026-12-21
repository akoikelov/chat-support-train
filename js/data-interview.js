// СОБЕСЕДОВАНИЕ. keys — ключевые слова (регулярки), которые проверяются в вашем ответе
window.INTERVIEW = [
  {
    q: "Tell me about yourself.", ru: "Расскажите о себе.",
    tip: "Самый первый вопрос почти всегда. 4–5 предложений: имя, откуда, опыт/навыки, почему поддержка. Не рассказывайте о семье и хобби подробно.",
    model: "My name is Aikol. I'm from Kyrgyzstan. I'm a friendly and patient person, and I like helping people. I have good computer skills and I type fast. I want to work in customer support because I enjoy solving problems and talking with people.",
    template: "My name is ___. I'm from ___. I'm a ___ and ___ person. I have experience in ___. I want to work in customer support because ___.",
    keys: [["name|i'm|i am", "имя / кто вы"], ["from", "откуда вы"], ["experience|skills|work", "опыт или навыки"], ["support|help|customer", "почему поддержка"]]
  },
  {
    q: "Why do you want to work in customer support?", ru: "Почему вы хотите работать в поддержке клиентов?",
    tip: "Покажите, что вам нравится помогать людям и решать проблемы. Можно упомянуть удалённую работу как плюс, но не как главную причину.",
    model: "I like helping people and solving problems. When a customer is happy after our chat, I feel happy too. I'm patient and I like to learn new things. Customer support is a great job for me.",
    template: "I like ___. When a customer ___, I feel ___. I'm ___ and ___.",
    keys: [["help|helping", "помогать людям"], ["problem|solve|solving", "решать проблемы"], ["like|enjoy|love", "что вам нравится"]]
  },
  {
    q: "Do you have any experience in customer support?", ru: "У вас есть опыт в поддержке клиентов?",
    tip: "Если опыта нет — не говорите просто «No». Расскажите о похожем опыте: работа с людьми, продажи, помощь друзьям с техникой, обучение. Скажите, что быстро учитесь.",
    model: "I don't have official experience in customer support yet, but I have worked with people before. I often help my friends and family with apps and online problems. I learn fast, and I have studied customer service phrases and tools.",
    template: "I don't have official experience yet, but I ___. I often help ___. I learn fast and I have studied ___.",
    keys: [["experience", "слово experience"], ["but|however", "«но» — переход к плюсам"], ["learn|learning|fast|quickly", "быстро учитесь"], ["help|worked|work", "похожий опыт"]]
  },
  {
    q: "What is good customer service for you?", ru: "Что для вас хороший сервис?",
    tip: "Назовите 3–4 качества: быстро, вежливо, понятно, решить проблему, проявить эмпатию.",
    model: "Good customer service is fast, polite and clear. The agent listens to the customer, shows empathy and solves the problem. The customer should feel happy and respected after the chat.",
    template: "Good customer service is ___, ___ and ___. The agent ___ and ___.",
    keys: [["fast|quick", "скорость"], ["polite|friendly|kind", "вежливость"], ["solve|solution|help", "решение проблемы"], ["listen|empathy|understand", "эмпатия"]]
  },
  {
    q: "How do you deal with an angry customer?", ru: "Как вы работаете с рассерженным клиентом?",
    tip: "Очень важный вопрос! Формула: сохраняю спокойствие → слушаю → извиняюсь и показываю понимание → предлагаю решение → проверяю, доволен ли клиент.",
    model: "First, I stay calm and I don't take it personally. I listen to the customer carefully. Then I apologize and show that I understand the problem. After that, I find a solution or I ask my supervisor for help. Finally, I check that the customer is happy.",
    template: "First, I stay ___. I ___ carefully. Then I ___. After that, I ___. Finally, I ___.",
    keys: [["calm", "сохраняю спокойствие"], ["listen", "слушаю"], ["sorry|apologi|understand|empathy", "извинения / понимание"], ["solution|solve|fix|help", "решение"]]
  },
  {
    q: "What do you do if you don't know the answer to a customer's question?", ru: "Что вы делаете, если не знаете ответа на вопрос клиента?",
    tip: "Никогда не выдумывайте ответ! Скажите: проверю в базе знаний, спрошу коллегу/руководителя, попрошу клиента подождать, держу клиента в курсе.",
    model: "I never guess. I ask the customer to wait a moment, and I check our knowledge base. If I still can't find the answer, I ask my supervisor or my team. I keep the customer updated.",
    template: "I never ___. I ask the customer to ___. I check ___. If I can't find the answer, I ask ___.",
    keys: [["check|knowledge base|look", "проверю информацию"], ["ask|supervisor|team|colleague", "спрошу команду"], ["wait|moment", "попрошу подождать"]]
  },
  {
    q: "Can you handle several chats at the same time?", ru: "Можете ли вы вести несколько чатов одновременно?",
    tip: "Работодатели часто спрашивают про 2–3 чата одновременно и скорость печати. Узнайте свою скорость в разделе «Печать» и назовите её.",
    model: "Yes, I can. I'm organized and I type fast, about 40 words per minute. I use saved replies, and I always check the name and the problem before I answer, so I don't mix up customers.",
    template: "Yes, I can. I'm ___ and I type ___ words per minute. I use ___.",
    keys: [["yes|can", "да, могу"], ["type|typing|words per minute|wpm", "скорость печати"], ["organized|organised|focus|attention", "организованность"]]
  },
  {
    q: "What are your strengths?", ru: "Ваши сильные стороны?",
    tip: "Назовите 2–3 качества и коротко докажите каждое. Подходящие: patient, friendly, responsible, fast learner, attention to detail, good with computers.",
    model: "I'm patient and friendly. I'm also a fast learner. For example, I learn new apps very quickly. I'm responsible, and I always finish my work on time.",
    template: "I'm ___ and ___. I'm also ___. For example, ___.",
    keys: [["patient|friendly|responsible|learner|organized|kind|calm", "качества"], ["example|for example|because", "пример/доказательство"]]
  },
  {
    q: "What is your weakness?", ru: "Ваша слабая сторона?",
    tip: "Назовите реальную, но не критичную слабость и скажите, что вы с ней делаете. Для вас отличный честный вариант — английский, который вы активно улучшаете.",
    model: "My English is not perfect yet, but I'm working on it every day. I study customer service phrases and I practice with role-plays. My writing is better every week.",
    template: "My weakness is ___, but I'm working on it. I ___ every day.",
    keys: [["but", "«но» — переход к улучшению"], ["work|working|improve|practice|study|learn", "как вы работаете над этим"]]
  },
  {
    q: "Why should we hire you?", ru: "Почему мы должны нанять вас?",
    tip: "Коротко объедините свои плюсы: навыки + характер + мотивация + доступность.",
    model: "I'm patient, polite and I learn fast. I really want to grow in customer support. I'm available full-time, and I have a quiet place to work and fast internet. I will do my best for your customers.",
    template: "I'm ___, ___ and ___. I really want ___. I'm available ___.",
    keys: [["patient|polite|friendly|fast|responsible", "ваши качества"], ["available|time|hours", "доступность"], ["want|motivated|best", "мотивация"]]
  },
  {
    q: "What hours can you work? Can you work night shifts or weekends?", ru: "В какие часы вы можете работать? Ночные смены, выходные?",
    tip: "Клиенты на Upwork часто из США. Знайте разницу во времени: Бишкек (GMT+6) на 11 часов впереди Нью-Йорка зимой. Назовите конкретные часы.",
    model: "I'm available full-time, 40 hours per week. I can work in US time zones, including night shifts. I can also work on weekends if needed.",
    template: "I'm available ___ hours per week. I can work ___. I can also ___.",
    keys: [["hours|full-time|full time|part-time", "количество часов"], ["night|shift|weekend|time zone|timezone", "смены / часовой пояс"], ["can|available", "доступность"]]
  },
  {
    q: "How do you work under pressure?", ru: "Как вы работаете под давлением / в стрессе?",
    tip: "Покажите, что вы сохраняете спокойствие и умеете расставлять приоритеты.",
    model: "I stay calm and I focus on one task at a time. I make a list and start with the most important things. I also take short breaks to stay fresh.",
    template: "I stay ___ and I focus on ___. I start with ___.",
    keys: [["calm", "спокойствие"], ["focus|priorit|important|list", "приоритеты"]]
  },
  {
    q: "Tell me about a time you solved a difficult problem.", ru: "Расскажите о случае, когда вы решили сложную проблему.",
    tip: "Используйте Past Simple и схему: Ситуация → Что я сделала → Результат. Можно взять пример из жизни.",
    model: "Last year my friend couldn't log in to her bank app. She was very upset. I stayed calm, I asked her some questions, and we reset her password together. After that, the app worked and she was very happy.",
    template: "Last year ___. He/She was ___. I ___ and ___. After that, ___.",
    keys: [["was|were|had|couldn't|could not", "Past Simple — ситуация"], ["i (asked|helped|found|checked|reset|called|stayed|fixed|solved)", "что вы сделали"], ["after that|finally|result|happy|worked", "результат"]]
  },
  {
    q: "What tools or software do you know?", ru: "Какие программы и инструменты вы знаете?",
    tip: "Популярные в поддержке: Zendesk, Intercom, Freshdesk, LiveChat, HubSpot, Gorgias (e-commerce), Slack, Google Docs/Sheets, Trello. Посмотрите видео-обзоры 2–3 из них до собеседования.",
    model: "I know Google Docs, Google Sheets and Slack. I have also learned the basics of Zendesk and Intercom. I learn new tools very quickly.",
    template: "I know ___ and ___. I have also learned the basics of ___. I learn new tools ___.",
    keys: [["google|slack|zendesk|intercom|freshdesk|livechat|hubspot|excel|trello|gorgias", "названия программ"], ["learn|quick|fast", "быстро осваиваете"]]
  },
  {
    q: "What is your expected rate?", ru: "Какую ставку вы ожидаете?",
    tip: "На Upwork обычно ставка в час. Для старта новичку реально $4–8/час. Назовите цифру спокойно и добавьте, что вы открыты к обсуждению.",
    model: "My rate is 6 dollars per hour. But I'm open to discussing it, and I'm flexible for a long-term project.",
    template: "My rate is ___ dollars per hour. But I'm open to ___.",
    keys: [["dollar|\\$|\\d", "сумма"], ["hour", "в час"], ["open|flexible|discuss", "открыты к обсуждению"]]
  },
  {
    q: "Do you have any questions for us?", ru: "У вас есть к нам вопросы?",
    tip: "Всегда задавайте 1–2 вопроса — это показывает интерес. Хорошие вопросы ниже в модельном ответе.",
    model: "Yes, thank you. What does a typical day look like in this job? And which tools does your team use?",
    template: "Yes, thank you. What does ___? And which ___?",
    keys: [["\\?", "вопрос (со знаком ?)"], ["what|which|how|when|who", "вопросительное слово"]]
  },
  {
    q: "Tell me about your workplace and internet connection.", ru: "Расскажите о вашем рабочем месте и интернете.",
    tip: "Для удалённой работы это важно. Упомяните тихое место, ноутбук, стабильный интернет, наушники с микрофоном, резервный интернет.",
    model: "I have a quiet room, a laptop and a headset. My internet is fast and stable. I also have mobile internet as a backup.",
    template: "I have a quiet ___, a ___ and a ___. My internet is ___. I also have ___.",
    keys: [["quiet|room|office|desk", "рабочее место"], ["internet|connection", "интернет"], ["laptop|computer|headset|backup", "техника / резерв"]]
  },
  {
    q: "A customer asks for a refund, but company policy doesn't allow it. What do you do?", ru: "Клиент просит возврат, но правила компании не позволяют. Что вы сделаете?",
    tip: "Покажите вежливый отказ: эмпатия → объяснение правила → альтернатива.",
    model: "I show empathy first. Then I politely explain our policy. After that, I offer an alternative, for example a discount or a replacement. If the customer is still unhappy, I ask my supervisor.",
    template: "I show ___ first. Then I politely explain ___. After that, I offer ___.",
    keys: [["empathy|sorry|understand|apologi", "эмпатия"], ["explain|policy", "объяснение правил"], ["offer|alternative|discount|replacement|instead", "альтернатива"]]
  }
];

// Фразы-спасатели на собеседовании
window.SURVIVAL = [
  ["Sorry, could you repeat that, please?", "Извините, не могли бы вы повторить?"],
  ["Could you speak a little slower, please?", "Не могли бы вы говорить чуть медленнее?"],
  ["Sorry, I didn't catch that.", "Извините, я не расслышала."],
  ["Do you mean ...?", "Вы имеете в виду ...?"],
  ["That's a good question. Let me think for a second.", "Хороший вопрос. Дайте подумать секунду."],
  ["Could you write it in the chat, please?", "Не могли бы вы написать это в чат?"],
  ["Sorry, my internet connection is unstable. Can you hear me now?", "Извините, интернет нестабилен. Вы меня слышите?"],
  ["Thank you for your time. I look forward to hearing from you.", "Спасибо за ваше время. Жду вашего ответа."]
];

// Шаблоны для Upwork
window.UPWORK = {
  title: [
    "Customer Support Agent | Live Chat & Email Support",
    "Friendly Chat Support Specialist | Zendesk, Intercom",
    "Live Chat Agent | E-commerce Customer Service"
  ],
  overview: `Hi! I'm Aikol, a friendly and patient customer support agent.

I can help your business with:
- Live chat support
- Email support and tickets
- Order, shipping and refund questions
- Simple technical problems (login, passwords, app issues)

Why work with me:
- I reply fast and politely
- I type about 40 words per minute
- I'm available full-time, including US hours and weekends
- I have a quiet workplace and stable internet
- I learn new tools quickly (Zendesk, Intercom, Google Docs, Slack)

Let's talk about how I can help your customers!`,
  proposal: `Hi [Client name],

I read your job post, and I'm interested in the chat support position.

I'm a patient and friendly person, and I enjoy solving customer problems. I can handle [orders / refunds / technical questions] in live chat and email. I'm available [full-time / your hours], and I have stable internet and a quiet workplace.

I'm ready to start this week, and I'm happy to do a short test chat.

Thank you for your time!
Aikol`,
  tips: [
    "Фото профиля: светлый фон, улыбка, деловая одежда — это сильно повышает доверие.",
    "Подавайтесь на вакансии с пометкой «Entry level» и на свежие (до 24 часов) — там меньше конкурентов.",
    "Отвечайте на первый вопрос из вакансии в начале письма — это показывает, что вы прочитали пост.",
    "Пишите письмо коротко: 5–8 предложений. Клиенты не читают длинные письма.",
    "Многие клиенты дают тестовое задание: ответить на 3–5 сообщений клиента письменно. Тренируйтесь в разделе «Ролевые чаты».",
    "Пройдите в Upwork бесплатные «Skill tests» по английскому и customer service, если они доступны, и добавьте в профиль навыки: Customer Support, Live Chat, Email Support, Zendesk.",
    "Сделайте 10–15 откликов в неделю. Первый заказ — самый трудный; ставку можно поднять после 2–3 хороших отзывов."
  ]
};
