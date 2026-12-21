// РОЛЕВЫЕ ЧАТЫ. Проверки: готовые ("greet", "name", "empathy", "polite", "question", "hold", "closing", "thanks")
// или свои: [регулярное выражение, "что проверяем"]
window.ROLEPLAYS = [
  {
    id: "r1", title: "Где мой заказ?", level: 1, customer: "Emily", avatar: "👩",
    situation: "Клиентка ждёт заказ 10 дней. Обещали 5–7. В системе: заказ #5521 задержан на складе, отправят завтра, придёт через 3 дня.",
    steps: [
      { customer: "Hi, I ordered a dress 10 days ago and it still hasn't arrived. Where is my order??",
        goal: "Поздоровайтесь, представьтесь, проявите эмпатию и попросите номер заказа.",
        checks: ["greet", "empathy", "question", [ "order number|order id|number", "просите номер заказа" ]],
        model: "Hi Emily! My name is Aikol. I'm sorry to hear that your order hasn't arrived yet. Could you please send me your order number?" },
      { customer: "It's 5521.",
        goal: "Поблагодарите и попросите подождать, пока вы проверяете.",
        checks: ["thanks", "hold"],
        model: "Thank you! Let me check that for you. Could you please wait a moment?" },
      { customer: "Ok, I'm waiting.",
        goal: "Объясните: была задержка на складе, заказ отправят завтра, он придёт через 3 дня. Извинитесь.",
        checks: [["delay|delayed", "слово delay"], ["warehouse", "склад"], ["tomorrow", "отправят завтра"], ["3 days|three days|in 3|within 3", "срок 3 дня"], "empathy"],
        model: "Thank you for waiting. I checked your order. Unfortunately, there was a delay in our warehouse. Your order will be shipped tomorrow, and it will arrive in 3 days. I apologize for the inconvenience." },
      { customer: "Ok, thanks. Can I get the tracking number?",
        goal: "Скажите, что пришлёте трек-номер по email, как только заказ отправят. Спросите, есть ли ещё вопросы.",
        checks: [["tracking", "трек-номер"], ["email", "по email"], "closing"],
        model: "Of course! I will send you the tracking number by email as soon as your order is shipped. Is there anything else I can help you with?" },
      { customer: "No, that's all. Thank you!",
        goal: "Тепло попрощайтесь.",
        checks: ["thanks", [ "great day|nice day|good day|bye|take care|wonderful", "пожелание / прощание" ]],
        model: "You're welcome, Emily! Thank you for contacting us. Have a great day!" }
    ]
  },
  {
    id: "r2", title: "Не могу войти в аккаунт", level: 1, customer: "Mark", avatar: "👨",
    situation: "Клиент забыл пароль. Решение: нажать «Forgot password?» на странице входа, ввести email, открыть письмо и создать новый пароль.",
    steps: [
      { customer: "Hello. I can't log in to my account. It says my password is wrong.",
        goal: "Поздоровайтесь, проявите эмпатию и уточните email аккаунта.",
        checks: ["greet", "empathy", ["email", "спросите email"]],
        model: "Hi Mark! I'm sorry for the trouble. I'm happy to help. Could you please confirm the email address for your account?" },
      { customer: "mark.brown@gmail.com",
        goal: "Поблагодарите и дайте инструкцию по шагам (First... Then...): нажать Forgot password, ввести email, проверить почту.",
        checks: ["thanks", ["forgot password|reset", "Forgot password / reset"], ["first|then|after that|step", "шаги: First / Then"], ["click|tap|go to|enter|open", "глаголы-инструкции"]],
        model: "Thank you! Please follow these steps: First, go to the login page and click \"Forgot password?\". Then, enter your email address. After that, open the email from us and create a new password." },
      { customer: "I did it but I didn't get any email.",
        goal: "Посоветуйте проверить папку «Спам» и подождать пару минут. Предложите отправить ссылку ещё раз.",
        checks: [["spam|junk", "папка Спам"], ["minute|wait", "подождать"], ["send|resend|again", "отправить снова"]],
        model: "I understand. Please check your spam folder and wait 2–3 minutes. If the email is still not there, I can send the link again for you." },
      { customer: "Oh, it was in spam! It works now. Thanks a lot!",
        goal: "Порадуйтесь за клиента, спросите про другие вопросы и попрощайтесь.",
        checks: [["glad|great|happy|good news|awesome|perfect", "радость за клиента"], "closing"],
        model: "I'm glad it works now! Is there anything else I can help you with? Have a nice day, Mark!" }
    ]
  },
  {
    id: "r3", title: "Списали деньги дважды", level: 2, customer: "Sarah", avatar: "👩‍💼",
    situation: "С карты клиентки списали $29 два раза. Вы видите двойное списание. Вы оформляете возврат одного платежа, деньги придут за 3–5 рабочих дней.",
    steps: [
      { customer: "I was charged twice for my subscription this month! $29 two times. This is not ok.",
        goal: "Поздоровайтесь, извинитесь, проявите понимание и скажите, что проверите.",
        checks: ["greet", "empathy", ["check|look", "скажите, что проверите"]],
        model: "Hi Sarah! I'm really sorry about this, and I understand your concern. Let me check your account right now." },
      { customer: "Ok please be quick.",
        goal: "Подтвердите, что видите двойное списание, и скажите, что уже оформили возврат (Present Perfect: I have...).",
        checks: [["twice|two charges|double|charged", "подтверждение двойного списания"], ["refund", "возврат"], ["have|'ve|has been", "Present Perfect (I have refunded...)"]],
        model: "Thank you for waiting. I can see that you were charged twice. I have already refunded one payment of $29." },
      { customer: "When will I get my money back?",
        goal: "Назовите срок: 3–5 рабочих дней. Скажите, что пришлёте подтверждение на email.",
        checks: [["business days|working days|3-5|3–5|3 to 5", "срок 3–5 рабочих дней"], ["email|confirmation", "подтверждение"]],
        model: "The money will be back on your card in 3–5 business days. I will also send you a confirmation email." },
      { customer: "Fine. Thank you.",
        goal: "Ещё раз извинитесь за неудобство и завершите чат.",
        checks: [["sorry|apologi|inconvenience", "извинение"], "closing"],
        model: "You're welcome! Again, I apologize for the inconvenience. Is there anything else I can help you with?" }
    ]
  },
  {
    id: "r4", title: "Хочу отменить подписку", level: 2, customer: "David", avatar: "🧔",
    situation: "Клиент хочет отменить подписку, потому что дорого. Правило: сначала предложите скидку 30% на 3 месяца. Если откажется — отмените, доступ остаётся до конца оплаченного периода (до 30-го числа).",
    steps: [
      { customer: "Hi. I want to cancel my subscription. It's too expensive for me.",
        goal: "Поздоровайтесь, покажите понимание и предложите скидку 30% на 3 месяца (Would you like...?).",
        checks: ["greet", "empathy", ["30|discount", "скидка 30%"], ["would you like|do you want|are you interested", "предложение (Would you like...?)"]],
        model: "Hi David! I understand. Before you cancel, I can offer you a 30% discount for the next 3 months. Would you like to try it?" },
      { customer: "No thanks, I just want to cancel.",
        goal: "Скажите, что без проблем, и подтвердите отмену. Объясните, что доступ остаётся до 30-го.",
        checks: [["no problem|of course|sure|certainly|okay|ok", "согласие"], ["cancel", "отмена"], ["30|end of|until", "доступ до 30-го"]],
        model: "No problem, I have cancelled your subscription. You can still use your account until the 30th of this month." },
      { customer: "Will you charge me again?",
        goal: "Заверьте, что больше списаний не будет. Предложите вернуться в любое время. Завершите вежливо.",
        checks: [["won't|will not|no more|not be charged|no charge", "больше не спишем"], "closing"],
        model: "No, you won't be charged again. You are welcome back anytime! Is there anything else I can help you with?" }
    ]
  },
  {
    id: "r5", title: "Приложение вылетает", level: 2, customer: "Tom", avatar: "🧑",
    situation: "Приложение закрывается при открытии. Шаги: обновить приложение, перезагрузить телефон. Если не помогло — создать заявку для техкоманды (ответ в течение 24 часов).",
    steps: [
      { customer: "your app keeps crashing every time i open it",
        goal: "Поздоровайтесь, извинитесь и задайте уточняющие вопросы: какое устройство и версия приложения.",
        checks: ["greet", "empathy", ["device|phone|iphone|android", "вопрос об устройстве"], "question"],
        model: "Hi Tom! I'm sorry the app is not working. Could you tell me what device you are using and which version of the app you have?" },
      { customer: "iPhone 12. I don't know the version.",
        goal: "Дайте шаги: обновить приложение в App Store, перезапустить телефон. Спросите, помогло ли.",
        checks: [["update", "обновить"], ["restart|reboot|turn off", "перезапуск"], ["first|then|after that", "шаги"], "question"],
        model: "Thank you! Please try these steps: First, update the app in the App Store. Then, restart your phone. After that, open the app again. Is it working now?" },
      { customer: "No, still crashing.",
        goal: "Извинитесь, скажите, что передадите проблему тех. команде (ticket / forward / escalate), назовите срок 24 часа.",
        checks: ["empathy", ["ticket|forward|escalate|technical team|tech team", "передача тех. команде"], ["24 hours|within", "срок ответа"]],
        model: "I'm sorry the problem is still there. I have created a ticket for our technical team. They will contact you by email within 24 hours." },
      { customer: "ok",
        goal: "Поблагодарите за терпение и завершите чат.",
        checks: [["patience|understanding|waiting", "благодарность за терпение"], "closing"],
        model: "Thank you for your patience, Tom. Is there anything else I can help you with? Have a nice day!" }
    ]
  },
  {
    id: "r6", title: "Пришёл не тот товар", level: 2, customer: "Linda", avatar: "👵",
    situation: "Клиентка заказала синюю кофту размера M, пришла красная размера L. Решение: бесплатная замена, курьер заберёт неправильный товар, новый придёт за 5 рабочих дней.",
    steps: [
      { customer: "Hello, I ordered a blue sweater, size M. But I got a red one, size L!",
        goal: "Поздоровайтесь, извинитесь за ошибку, попросите номер заказа и фото товара.",
        checks: ["greet", "empathy", ["order number|order", "номер заказа"], ["photo|picture|screenshot|image", "фото"]],
        model: "Hello Linda! I'm so sorry for this mistake. Could you please send me your order number and a photo of the item?" },
      { customer: "Order 7834. Here is the photo.",
        goal: "Поблагодарите и предложите выбор: замена или возврат денег (Would you like...?).",
        checks: ["thanks", ["replace|replacement|exchange", "замена"], ["refund|money back", "возврат"], "question"],
        model: "Thank you, Linda. I can see the mistake. Would you like a replacement or a refund?" },
      { customer: "A replacement, please.",
        goal: "Объясните: замена бесплатная, курьер заберёт неправильный товар, новый придёт за 5 рабочих дней.",
        checks: [["free", "бесплатно"], ["courier|pick up|collect|return", "курьер заберёт товар"], ["5|five", "срок 5 дней"]],
        model: "Of course! The replacement is free. Our courier will pick up the red sweater, and your blue sweater in size M will arrive in 5 business days." },
      { customer: "Great, thank you so much!",
        goal: "Завершите чат вежливо.",
        checks: ["closing"],
        model: "You're welcome! Is there anything else I can help you with? Have a wonderful day!" }
    ]
  },
  {
    id: "r7", title: "Злой клиент требует менеджера", level: 3, customer: "Robert", avatar: "😠",
    situation: "Клиент в третий раз пишет о неработающей доставке и требует менеджера. Действия: сохранить спокойствие, извиниться, не спорить, предложить решение — бесплатная экспресс-доставка + передать руководителю, если клиент настаивает.",
    steps: [
      { customer: "THIS IS THE THIRD TIME I'M WRITING TO YOU!!! Your service is terrible. I want to talk to a manager NOW.",
        goal: "Сохраняйте спокойствие. Извинитесь, покажите, что понимаете его чувства, и попросите шанс помочь.",
        checks: [["sorry|apologi", "извинение"], ["understand|frustrat|upset", "понимание чувств"], ["help|resolve|fix|chance", "предложение помочь"]],
        model: "I'm really sorry, Robert. I understand that this is very frustrating, especially after writing three times. I want to help you and resolve this today. Could you please give me a chance?" },
      { customer: "Fine. My order 3390 is two weeks late.",
        goal: "Поблагодарите, скажите, что проверите (попросите подождать).",
        checks: ["thanks", "hold"],
        model: "Thank you, Robert. Let me check your order right now. One moment, please." },
      { customer: "...",
        goal: "Скажите, что вы отправили новый заказ бесплатной экспресс-доставкой, он придёт завтра.",
        checks: [["free", "бесплатно"], ["express|fast|priority", "экспресс-доставка"], ["tomorrow", "завтра"]],
        model: "Thank you for waiting. I have sent a new order with free express shipping. It will arrive tomorrow." },
      { customer: "Ok. But I still want a manager to know about this.",
        goal: "Согласитесь и скажите, что передадите случай руководителю. Завершите чат.",
        checks: [["supervisor|manager", "руководитель"], ["forward|share|tell|report|escalate|inform", "передадите информацию"], "closing"],
        model: "Of course. I will forward your case to my supervisor. Thank you for your patience. Is there anything else I can help you with?" }
    ]
  },
  {
    id: "r8", title: "Изменить адрес доставки", level: 1, customer: "Kate", avatar: "👱‍♀️",
    situation: "Клиентка хочет поменять адрес доставки. Заказ ещё не отправлен — адрес можно поменять.",
    steps: [
      { customer: "Hi! Can I change my delivery address? I moved last week.",
        goal: "Поздоровайтесь и попросите номер заказа и новый адрес.",
        checks: ["greet", ["order", "номер заказа"], ["address", "новый адрес"], "polite"],
        model: "Hi Kate! Sure, I can help with that. Could you please send me your order number and your new address?" },
      { customer: "Order 2210. New address: 45 Green Street, Boston.",
        goal: "Скажите, что обновили адрес (Present Perfect), и повторите новый адрес для подтверждения.",
        checks: [["updated|changed", "адрес обновлён"], ["have|'ve|has been", "Present Perfect"], ["45 green", "повтор адреса"]],
        model: "Thank you! I have updated your address. Your order will be delivered to 45 Green Street, Boston." },
      { customer: "Perfect, thanks!",
        goal: "Завершите чат.",
        checks: ["closing"],
        model: "You're welcome! Is there anything else I can help you with? Have a great day!" }
    ]
  },
  {
    id: "r9", title: "Промокод не работает", level: 2, customer: "Alex", avatar: "🧑‍🦱",
    situation: "Промокод SUMMER20 закончился вчера. По правилам его применить нельзя, но вы можете дать новый код WELCOME10 на 10%.",
    steps: [
      { customer: "Hey, your promo code SUMMER20 doesn't work!",
        goal: "Поздоровайтесь, извинитесь и скажите, что проверите.",
        checks: ["greet", "empathy", ["check|look", "проверю"]],
        model: "Hi Alex! I'm sorry for the trouble. Let me check this code for you." },
      { customer: "ok",
        goal: "Вежливо сообщите плохую новость (Unfortunately...): код закончился вчера. Предложите альтернативу (However...): код WELCOME10 на 10%.",
        checks: [["unfortunately|i'm afraid|i am afraid", "мягкий отказ (Unfortunately)"], ["expired|ended|yesterday|not valid", "код закончился"], ["however|but|instead", "переход к альтернативе"], ["welcome10", "новый код"], ["10", "10%"]],
        model: "Thank you for waiting. Unfortunately, the code SUMMER20 expired yesterday. However, I can give you a new code: WELCOME10. It gives you 10% off your order." },
      { customer: "Better than nothing. Thanks.",
        goal: "Завершите чат.",
        checks: ["closing"],
        model: "You're welcome! Is there anything else I can help you with? Have a nice day!" }
    ]
  },
  {
    id: "r10", title: "Вопрос, на который вы не знаете ответа", level: 3, customer: "Maria", avatar: "👩‍🦰",
    situation: "Клиентка спрашивает, можно ли подключить аккаунт к их CRM-системе. Вы не знаете. Нужно: не выдумывать, попросить подождать, спросить коллег. Ответ команды: да, интеграция есть в тарифе Pro.",
    steps: [
      { customer: "Hi, can I connect my account to my CRM system? We use Salesforce.",
        goal: "Поздоровайтесь. Не выдумывайте ответ: скажите, что уточните у команды, и попросите подождать пару минут.",
        checks: ["greet", ["check|ask|confirm|find out", "уточните"], ["team|colleague|specialist|supervisor", "у команды"], ["wait|minute|moment", "попросите подождать"]],
        model: "Hi Maria! That's a great question. Let me check this with our technical team. Could you please wait 2–3 minutes?" },
      { customer: "Sure, no problem.",
        goal: "Поблагодарите за ожидание и ответьте: да, интеграция с Salesforce есть в тарифе Pro. Предложите перейти на него.",
        checks: [["thank you for waiting|thanks for waiting|thank you for your patience", "спасибо за ожидание"], ["pro", "тариф Pro"], ["upgrade|would you like|switch", "предложение перейти"]],
        model: "Thank you for waiting! Yes, you can connect Salesforce, but this feature is available in the Pro plan. Would you like to upgrade?" },
      { customer: "Maybe later. Thanks for the info!",
        goal: "Скажите, что всегда рады помочь, и завершите чат.",
        checks: ["closing"],
        model: "You're welcome! Feel free to contact us anytime. Is there anything else I can help you with?" }
    ]
  }
];
