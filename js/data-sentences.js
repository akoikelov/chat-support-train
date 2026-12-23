// ПРЕДЛОЖЕНИЯ ДЛЯ ПЕРЕВОДА: по 3 (можно до 5) на каждое слово из data-vocab.js.
// Формат строки: русский = английский. В английском (a|b) — допустимые варианты
// (первый показываем как образец), [x] — слово, которое можно пропустить.
// {1,4} в начале — темы грамматики (g1, g4 из data-grammar.js), которые нужны для перевода:
// предложение появится, когда все они пройдены.
// Новые предложения дописывайте в конец слова: прогресс хранится по номеру строки.
// После второго «=» можно дописать своё пояснение.
window.SENTENCES_TEXT = `
# customer
{1} У клиента есть вопрос. = The customer has a question.
{1} Я каждый день помогаю клиентам. = I help customers every day. | Every day I help customers.
{3} Этот клиент ждёт ответа. = This customer is waiting for (an answer|a reply|a response). = Ждать кого-то или что-то — wait for.
{3} Я сейчас помогаю другому клиенту. = I am helping another customer [right] now. | I am currently helping another customer. | I am helping another customer at the moment.
# support agent
{1} Я сотрудник поддержки. = I am a support agent. = Перед профессией нужен артикль a: I am a support agent.
{6} Сотрудник поддержки скоро вам ответит. = A support agent will (reply to|answer) you soon.
{1} Наши сотрудники поддержки работают онлайн. = Our support agents work online.
{3} Наш сотрудник поддержки печатает ответ. = Our support agent is (typing|writing) (an answer|a reply|a response|the answer|the reply).
# support team
{1} Наша команда поддержки работает каждый день. = Our support team works every day.
{8} Пожалуйста, свяжитесь с нашей командой поддержки. = Please contact our support team. = После contact предлог не нужен: contact our team.
{6} Я спрошу команду поддержки. = I will ask the support team.
{3} Команда поддержки сейчас работает над этим. = The support team is working on (it|this) [right] now. | Our support team is working on (it|this) [right] now. | The support team is currently working on (it|this).
# ticket
{5} Я создал(а) для вас тикет. = I (have created|created) a ticket for you.
{1} Ваш тикет открыт. = Your ticket is open.
{2} Какой у вас номер тикета? = What is your ticket number?
{4} Клиент закрыл тикет вчера. = The customer closed the ticket yesterday. | Yesterday the customer closed the ticket.
# request
{1} Спасибо за ваш запрос. = (Thank you|Thanks) for your request.
{5} Мы получили ваш запрос. = We (have received|received|have got|got) your request.
{6} Я проверю ваш запрос сегодня. = I will check your request today. | Today I will check your request.
{4} Мы получили ваш запрос в понедельник. = We (received|got) your request on Monday. | On Monday we (received|got) your request.
# issue
{6} Я помогу вам с этой проблемой. = I will help you with this (issue|problem).
{1} Мы знаем об этой проблеме. = We know about this (issue|problem). | We are aware of this (issue|problem).
{2,9} Проблема решена? = Is the (issue|problem) (resolved|solved|fixed)?
# solution
{1} У меня есть решение. = I have a solution. | I have got a solution.
{3} Мы ищем решение. = We are looking for a solution. = Искать — look for. Действие идёт сейчас, поэтому are looking.
{1} Это лучшее решение для вас. = This is the best solution for you. | It is the best solution for you.
{4} Мы нашли решение вчера. = We found (a|the) solution yesterday. | Yesterday we found (a|the) solution.
# feedback
{1} Спасибо за ваш отзыв. = (Thank you|Thanks) for your feedback.
{1} Ваш отзыв очень важен для нас. = Your feedback is very important (to|for) us.
{6} Я передам ваш отзыв команде. = I will (share|pass) your feedback (with|to) the team. | I will send your feedback to the team. | I will pass on your feedback to the team.
{3} Мы собираем отзывы на этой неделе. = We are collecting feedback this week. | This week we are collecting feedback.
# shift
{1,10} Моя смена начинается в 9 утра. = My shift starts at 9 (am|a.m.|in the morning|o'clock in the morning). | My shift begins at 9 (am|a.m.|in the morning).
{7} Я могу работать в ночную смену. = I can work (the|a|) night shift. | I can work night shifts.
{4} Моя смена закончилась час назад. = My shift (ended|finished) (an|one) hour ago. = Есть ago (назад) — значит, Past Simple: ended.
# queue
{1} Вы следующий в очереди. = You are next in the queue. | You are the next in the queue. | You are next in queue.
{1} В очереди три клиента. = There are three customers in the queue. | Three customers are in the queue. = «Где-то есть что-то» — There is / There are.
{1} Очередь сегодня длинная. = The queue is long today. | Today the queue is long.
{3} Пять клиентов ждут в очереди. = (Five|5) customers are waiting in the queue.
# response time
{1} Наше время ответа — два часа. = Our response time is two hours.
{1} Время ответа очень важно. = Response time is very important. | The response time is very important.
{1} Сегодня время ответа больше, чем обычно. = (The|Our|) response time is longer than usual today. | Today (the|our|) response time is longer than usual.
# escalate
{6} Я передам эту проблему моему руководителю. = I will escalate this (issue|problem) to my (supervisor|manager).
{1} Мне нужно передать ваш тикет выше. = I need to escalate your ticket. | I have to escalate your ticket.
{5} Я уже передал(а) ваш запрос выше. = I (have already escalated|already escalated) your request.
# supervisor
{6} Я спрошу своего руководителя. = I will ask my supervisor.
{2,7} Могу я поговорить с руководителем? = (Can|Could|May) I (speak|talk) (to|with) (a|the|your) supervisor?
{6} Мой руководитель свяжется с вами завтра. = My supervisor will contact you tomorrow.
{4} Я спросил(а) своего руководителя. = I asked my supervisor.
# policy
{1} Это наша политика возврата. = This is our (refund|return) policy.
{6} Я объясню наши правила. = I will explain our (policy|policies).
{1} По нашим правилам, у вас есть 30 дней. = According to our policy, you have 30 days. | Under our policy, you have 30 days. | By our policy, you have 30 days.
# knowledge base
{7} Вы можете найти ответ в нашей базе знаний. = You can find the answer in our knowledge base.
{8} Пожалуйста, посмотрите нашу базу знаний. = Please (check|see|look at|visit) our knowledge base.
{1} В нашей базе знаний много статей. = There are (many|a lot of|lots of) articles in our knowledge base. | Our knowledge base has (many|a lot of|lots of) articles.
# account
{7} Я вижу ваш аккаунт. = I can see your account. | I see your account.
{7} Я не могу войти в свой аккаунт. = I cannot log (in to|into) my account. | I am not able to log (in to|into) my account.
{2} Вы хотите удалить свой аккаунт? = Do you want to delete your account? | Would you like to delete your account?
{1} Мой аккаунт новый. = My account is new.
{2} Почему ваш аккаунт закрыт? = Why is your account closed?
# username
{2} Какое у вас имя пользователя? = What is your username?
{9} Это имя пользователя уже занято. = This username is already taken. | This username is taken already.
{7} Вы можете изменить имя пользователя в настройках. = You can change your username in [the|your] settings.
{1} Это моё имя пользователя. = This is my username. | It is my username.
{3} Я меняю своё имя пользователя. = I am changing my username.
# password
{4} Я забыл(а) свой пароль. = I forgot my password. | I have forgotten my password.
{8} Пожалуйста, никому не говорите свой пароль. = Please do not (tell|share) your password (to|with) anyone. | Please do not tell anyone your password.
{1} Ваш новый пароль слишком короткий. = Your new password is too short.
{1} Мой пароль не работает. = My password does not work. | My password is not working.
{3} Вы используете старый пароль. = You are using (an|the|your) old password.
# log in
{8} Попробуйте войти ещё раз. = Try to log in again. | Try logging in again. | Try to log in one more time.
{2,7} Вы можете войти сейчас? = (Can|Could) you log in now? | Are you able to log in now?
{5,10} Она не может войти в систему со вчерашнего дня. = She has not been able to log in since yesterday. | She cannot log in since yesterday. = Since — «с какого-то момента».
{1} Я вхожу в систему каждый день. = I log in every day. | Every day I log in.
{3} Почему я не вхожу? Я ввожу свой пароль. = Why am I not logging in? I am (entering|typing) my password.
# log out
{8} Пожалуйста, выйдите и войдите снова. = Please log out and log in again. | Please log out and log back in. | Please log out and then log in again.
{8} Нажмите здесь, чтобы выйти. = Click here to log out. | Press here to log out.
{4} Я вышел из аккаунта. = I logged out of my account. | I have logged out of my account. | I logged out of the account. = Выйти из аккаунта — log out of.
{1} Она всегда выходит из аккаунта. = She always logs out [of her account]. | She always logs out of the account.
{3} Она сейчас выходит из аккаунта. = She is logging out [of her account] [right] now. | She is logging out of the account [right] now.
# sign up
{7} Вы можете зарегистрироваться бесплатно. = You can sign up for free. | You can sign up free.
{4} Я зарегистрировался(ась) вчера. = I signed up yesterday. | Yesterday I signed up.
{8} Чтобы зарегистрироваться, введите свой email. = To sign up, enter your email [address]. | Enter your email [address] to sign up.
{1} Новые клиенты регистрируются каждый день. = New customers sign up every day. | Every day new customers sign up.
# reset
{5} Я сбросил(а) ваш пароль. = I (have reset|reset) your password. = Reset не меняется в прошедшем времени: reset — reset — reset.
{2} Вы хотите сбросить пароль? = Do you want to reset your password? | Would you like to reset your password? | Do you want to reset the password?
{8} Нажмите на ссылку, чтобы сбросить пароль. = Click [on] the link to reset your password. | Click [on] the link to reset the password.
{1} Мы сбрасываем пароли каждый день. = We reset passwords every day. | Every day we reset passwords.
{3} Я сейчас сбрасываю ваш пароль. = I am resetting your password [right] now. | I am currently resetting your password.
# verify
{8} Пожалуйста, подтвердите ваш email. = Please verify your email [address].
{1} Нам нужно подтвердить ваш аккаунт. = We need to verify your account. | We have to verify your account.
{9} Ваш аккаунт подтверждён. = Your account is verified. | Your account has been verified.
{1} Мы всегда подтверждаем адрес почты. = We always verify the email address. | We always verify your email address. | We always verify email addresses.
{3} Мы подтверждаем ваш аккаунт. = We are verifying your account.
# verification code
{5} Я отправил(а) вам код подтверждения. = I (have sent|sent) you a verification code. | I (have sent|sent) a verification code to you.
{8} Введите код подтверждения. = Enter the verification code. | Enter your verification code.
{4} Я не получил(а) код подтверждения. = I did not (receive|get) (the|a|my) verification code. | I have not (received|got) (the|a|my) verification code.
{1} Код подтверждения неправильный. = The verification code is (wrong|incorrect|not correct).
{3} Я ввожу код подтверждения. = I am (entering|typing) the verification code.
# email address
{2} Какой у вас адрес электронной почты? = What is your email address?
{1} Этот адрес электронной почты неправильный. = This email address is (wrong|incorrect|not correct).
{1} Я хочу изменить свой адрес электронной почты. = I want to change my email address. | I would like to change my email address.
{1} У меня новый адрес электронной почты. = I have a new email address. | I have got a new email address.
{4} Она изменила свой адрес электронной почты вчера. = She changed her email address yesterday. | Yesterday she changed her email address.
# settings
{8} Откройте настройки. = Open [the|your] settings. | Go to [the|your] settings.
{7} Вы можете найти это в настройках. = You can find (it|this) in [the|your] settings.
{8} Проверьте настройки вашего аккаунта. = Check your account settings. | Check the settings of your account.
{1} Ваши настройки в порядке. = Your settings are (OK|fine|all right|good).
{2} Где настройки? = Where are the settings?
# profile
{9} Ваш профиль обновлён. = Your profile is updated. | Your profile has been updated.
{7} Я не вижу фото в своём профиле. = I (cannot|do not) see (the|a|my) photo (in|on) my profile.
{8} Нажмите на свой профиль. = Click [on] your profile.
{1} Ваш профиль пустой. = Your profile is empty.
{2} Почему мой профиль пустой? = Why is my profile empty?
# locked
{1} Ваш аккаунт заблокирован. = Your account is locked. | Your account has been locked.
{2} Почему мой аккаунт заблокирован? = Why is my account locked? = В вопросе is стоит перед подлежащим: Why is my account...?
{7} Я могу разблокировать ваш заблокированный аккаунт. = I can unlock your locked account.
{1} Дверь не заблокирована, но аккаунт заблокирован. = The door is not locked, but the account is locked. | The door is not locked, but the account is.
# update
{8} Пожалуйста, обновите приложение. = Please update the app.
{5} Я обновил(а) ваш адрес. = I (have updated|updated) your address.
{1} Есть новое обновление. = There is a new update.
{1} Мы обновляем приложение каждую неделю. = We update the app every week. | Every week we update the app.
{3} Мы сейчас обновляем приложение. = We are updating the app [right] now. | We are currently updating the app.
# security
{1} Это для вашей безопасности. = This is for your security. | It is for your security.
{1} Безопасность очень важна для нас. = Security is very important (to|for) us.
{6} Я задам вам один вопрос безопасности. = I will ask you (one|a) security question.
{1} Команда безопасности работает каждый день. = The security team works every day. | Our security team works every day.
{4} Я ответил(а) на вопрос безопасности. = I answered the security question.
# order
{2} Где мой заказ? = Where is my order?
{2,4} Когда вы сделали заказ? = When did you (place|make) (the|your|an) order? = Сделать заказ — place an order.
{4} Я заказал(а) платье на прошлой неделе. = I ordered a dress last week. | Last week I ordered a dress.
{1} У вас два заказа. = You have (two|2) orders. | You have got (two|2) orders.
{3} Мы упаковываем ваш заказ. = We are packing your order.
# order number
{2} Какой у вас номер заказа? = What is your order number?
{2,7} Не могли бы вы прислать мне номер заказа? = (Could|Can|Would) you [please] send me (your|the) order number? | (Could|Can) you send (your|the) order number to me?
{7} Я не могу найти номер своего заказа. = I cannot find my order number.
# item
{1} Этого товара нет на складе. = This item is out of stock. | This item is not in stock. | This item is not available.
{1} В вашем заказе два товара. = There are two items in your order. | Your order has two items. | You have two items in your order.
{4} Я получил(а) не тот товар. = I (received|got|have received) the wrong item. = «Не тот» — the wrong.
{3} Я ищу этот товар. = I am looking for this item. = Искать — look for.
# shipping
{1} Доставка бесплатная. = Shipping is free. | The shipping is free.
{2} Сколько стоит доставка? = How much is [the] shipping? | How much does [the] shipping cost?
{1} Доставка занимает пять дней. = Shipping takes (five|5) days. | The shipping takes 5 days. = Shipping — это it, поэтому takes с -s.
{3} Они сейчас меняют цену доставки. = They are changing the (shipping|delivery) price [right] now. | They are changing the price of (shipping|delivery) [right] now. | They are currently changing the (shipping|delivery) price.
# delivery
{4} Доставка была вчера. = The delivery was yesterday.
{2,6} Когда будет доставка? = When will the delivery be? | When is the delivery?
{1} Спасибо за быструю доставку. = (Thank you|Thanks) for the (fast|quick) delivery. | (Thank you|Thanks) for (fast|quick|your fast|your quick) delivery.
{1} Доставка бесплатная для вас. = (The delivery|Delivery) is free for you.
{3} Служба доставки ищет ваш дом. = The delivery (service|company) is looking for your (house|home). = Искать — look for.
# track
{7} Вы можете отследить свой заказ онлайн. = You can track your order online.
{2,7} Как я могу отследить посылку? = How can I track (my|the) (package|parcel)? | How do I track (my|the) (package|parcel)?
{3} Мы отслеживаем вашу посылку. = We are tracking your (package|parcel). = Действие идёт сейчас: are tracking.
{1} Клиенты отслеживают свои заказы онлайн. = Customers track their orders online.
# tracking number
{1} Вот ваш трек-номер. = Here is your tracking number.
{6} Я отправлю вам трек-номер сегодня. = I will send you (the|your|a) tracking number today. | Today I will send you (the|your) tracking number.
{1} Этот трек-номер не работает. = This tracking number does not work. | This tracking number is not working.
{1} У меня нет трек-номера. = I do not have (a|the|my) tracking number. | I have no tracking number.
{4} Мы отправили вам трек-номер вчера. = We sent you (the|a|your) tracking number yesterday. | Yesterday we sent you (the|a|your) tracking number. | We sent (the|a|your) tracking number to you yesterday.
# package / parcel
{1} Ваша посылка в пути. = Your (package|parcel) is on (the|its) way.
{4} Моя посылка не пришла. = My (package|parcel) (did not arrive|has not arrived|did not come|has not come).
{9} Посылка повреждена. = The (package|parcel) is damaged. | The (package|parcel) was damaged.
{3} Курьер везёт вашу посылку. = The (courier|driver) is (delivering|bringing) your (package|parcel).
# arrive
{6} Ваш заказ придёт завтра. = Your order will arrive tomorrow. | Tomorrow your order will arrive.
{4} Заказ прибыл вовремя. = The order arrived on time. | The order has arrived on time.
{5} Он ещё не пришёл (о заказе). = It has not arrived yet. | It did not arrive yet.
{1} Заказы обычно приходят вовремя. = Orders usually arrive on time. | Usually, orders arrive on time.
# delay
{1} Извините за задержку. = Sorry for the delay. | I am sorry for the delay. | We are sorry for the delay. | Sorry about the delay. | I am sorry about the delay.
{1} Есть небольшая задержка. = There is a (small|short|slight|little) delay.
{9} Ваш заказ задерживается. = Your order is delayed. | Your order has been delayed.
# address
{2} Какой у вас адрес доставки? = What is your (shipping|delivery) address?
{1} Я хочу изменить адрес. = I want to change (the|my) address. | I would like to change (the|my) address.
{2} Адрес правильный? = Is the address (correct|right)?
{3} Я сейчас проверяю ваш адрес. = I am checking your address [right] now. | I am currently checking your address.
# cancel
{1} Я хочу отменить свой заказ. = I want to cancel my order. | I would like to cancel my order.
{9} Ваш заказ отменён. = Your order is cancelled. | Your order has been cancelled. | Your order was cancelled.
{7,10} Вы можете отменить в любое время. = You can cancel [it] (at any time|any time|anytime).
{4} Я отменил(а) заказ вчера. = I cancelled (the|my) order yesterday. | Yesterday I cancelled (the|my) order.
# out of stock
{1} К сожалению, его нет в наличии. = Unfortunately, it is out of stock. | Unfortunately, it is not in stock.
{1} Чёрного размера M нет в наличии. = The black (size M|M size|M) is out of stock. | Black (size M|M size) is out of stock. | Size M in black is out of stock.
{1} Этот товар снова в наличии. = This item is back in stock. | This item is in stock again.
# warehouse
{1} Ваш заказ ещё на складе. = Your order is still (in|at) the warehouse.
{6} Я спрошу наш склад. = I will ask our warehouse.
{6} Склад отправит его завтра. = The warehouse will (send|ship) it tomorrow. | Tomorrow the warehouse will (send|ship) it.
{3} Склад готовит ваш заказ. = The warehouse is preparing your order.
# estimated delivery date
{2} Какая ожидаемая дата доставки? = What is the estimated delivery date?
{1} Ожидаемая дата доставки — понедельник. = The estimated delivery date is [on] Monday.
{5} Ожидаемая дата доставки изменилась. = The estimated delivery date (has changed|changed|was changed|has been changed).
# payment
{4} Ваша оплата прошла успешно. = Your payment was successful. | Your payment is successful. | Your payment went through [successfully].
{4} Мы не получили вашу оплату. = We (did not receive|have not received|did not get|have not got) your payment.
{2,4} Какой способ оплаты вы использовали? = (Which|What) payment method did you use?
{1} Оплата безопасная. = (The payment|Payment) is (safe|secure).
{5} Мы уже получили вашу оплату. = We (have already received|already received) your payment. | We have received your payment already.
# charge
{7} Я вижу два списания. = I can see (two|2) charges. | I see (two|2) charges.
{2,4} Почему вы списали с меня деньги дважды? = Why did you charge me twice? = Charge me — «списать с меня», без предлога.
{6} Мы не возьмём с вас деньги. = We will not charge you.
{1} Мы не берём деньги за доставку. = We do not charge for [the] (delivery|shipping).
{5} Мы ещё не списали с вас деньги. = We have not charged you yet. | We did not charge you yet.
# invoice / bill
{6} Я отправлю вам счёт. = I will send you (the|an|a|your) (invoice|bill). | I will send (the|an|a|your) (invoice|bill) to you.
{2,7} Где я могу найти свой счёт? = Where can I find my (invoice|bill)?
{1} Счёт на 20 долларов. = The (invoice|bill) is for (20 dollars|$20).
{1} Этот счёт неправильный. = This (invoice|bill) is (wrong|incorrect|not correct).
{5} Я только что отправил(а) счёт. = I have just sent (the|an|your) (invoice|bill). | I just sent (the|an|your) (invoice|bill).
# refund
{1} Я хочу вернуть деньги. = I want a refund. | I would like a refund. | I want to get a refund. | I would like to get a refund. = «Вернуть деньги» для клиента — get a refund.
{6} Возврат займёт 5 дней. = The refund will take 5 days. | The refund takes 5 days. | Your refund will take 5 days.
{4} Мы вернули вам деньги вчера. = We refunded you yesterday. | We refunded your money yesterday. | We refunded the money yesterday. | Yesterday we refunded you.
{5} Вы уже получили возврат? = Have you (received|got) (the|your|a) refund yet? | Have you already (received|got) (the|your|a) refund?
# subscription
{1} Ваша подписка активна. = Your subscription is active.
{2,7} Как отменить подписку? = How (can|do) I cancel my subscription? | How to cancel [my|the|a] subscription?
{1} Подписка стоит 10 долларов в месяц. = The subscription costs (10 dollars|$10) (a|per) month. | The subscription is (10 dollars|$10) (a|per) month.
{5} Я отменил(а) вашу подписку. = I (have cancelled|cancelled) your subscription.
# credit card
{1} Моя кредитная карта не работает. = My credit card does not work. | My credit card is not working.
{7} Вы можете оплатить кредитной картой. = You can pay (by|with a|with your) credit card.
{8} Пожалуйста, не присылайте номер вашей кредитной карты. = Please do not send [us|me] your credit card number.
# discount
{1} У нас есть скидка для вас. = We have a discount for you.
{6} Вы получите скидку 10%. = You will (get|receive|have) a 10% discount. | You will (get|receive) a discount of 10%.
{4} Скидка не сработала. = The discount did not work.
{5} Мы добавили скидку к вашему заказу. = We (have added|added) (a|the) discount to your order.
# promo code / coupon
{8} Введите промокод здесь. = Enter (the|your) (promo code|coupon|coupon code) here.
{1} Этот промокод больше не действует. = This (promo code|coupon) is no longer valid. | This (promo code|coupon) is not valid (any more|anymore). | This (promo code|coupon) has expired. | This (promo code|coupon) (does not work|is not working) (any more|anymore). | This (promo code|coupon) no longer works.
{2} У вас есть промокод? = Do you have a (promo code|coupon)? | Have you got a (promo code|coupon)?
{1} Промокод работает. = The (promo code|coupon) works. | The (promo code|coupon) is working.
# fee
{1} Дополнительной платы нет. = There is no (extra|additional) fee. | There are no (extra|additional) fees.
{2} Что это за комиссия? = What is this fee? | What is this fee for?
{1} Комиссия — 2 доллара. = The fee is (2 dollars|$2).
# receipt
{2,4} Вы сохранили чек? = Did you (keep|save) the receipt? | Have you (kept|saved) the receipt? | Do you have the receipt?
{4} Мы отправили чек на ваш email. = We (sent|have sent) (the|a|your) receipt to your email [address].
{1} Мне нужен чек. = I need (a|the) receipt.
{5} Я уже отправил(а) чек. = I (have already sent|already sent) (the|a|your) receipt. | I have sent (the|a|your) receipt already.
# transaction
{7} Я не вижу эту транзакцию. = I (cannot|do not) see this transaction.
{4} Транзакция не прошла. = The transaction failed. | The transaction did not go through. | The transaction has failed. | The transaction was not successful.
{2} Какая дата транзакции? = What is the transaction date? | What is the date of the transaction?
{1} Транзакция в порядке. = The transaction is (OK|fine|all right).
{5} Мы проверили эту транзакцию. = We (have checked|checked) this transaction.
# renew
{1} Я хочу продлить свою подписку. = I want to renew my subscription. | I would like to renew my subscription.
{6} Ваш план продлится завтра. = Your plan will renew tomorrow. | Your plan renews tomorrow. | Your plan will be renewed tomorrow.
{4} Она продлила свою подписку. = She (renewed|has renewed) her subscription.
# upgrade
{7,10} Вы можете перейти на тариф выше в любое время. = You can upgrade [your plan] (at any time|any time|anytime).
{1} Я хочу перейти на план Pro. = I want to upgrade to the Pro plan. | I would like to upgrade to the Pro plan. | I want to upgrade to Pro.
{2} Сколько стоит переход на тариф выше? = How much (is|does) (the|an) upgrade [cost]? | How much does it cost to upgrade?
{1} Клиенты часто переходят на тариф выше. = Customers often upgrade [their plan|their plans].
# downgrade
{1} Он хочет перейти на тариф ниже. = He wants to downgrade. | He wants to downgrade his plan. | He would like to downgrade [his plan].
{7} Вы можете перейти на бесплатный план. = You can downgrade to the free plan. | You can downgrade to a free plan.
{2} Почему вы хотите перейти на тариф ниже? = Why do you want to downgrade [your plan]? | Why would you like to downgrade [your plan]?
# balance
{1} Ваш баланс — ноль. = Your balance is (zero|0).
{7} Вы можете проверить свой баланс в приложении. = You can check your balance in the app.
{1} Деньги на вашем балансе. = The money is (on|in) your balance.
# bug
{4} Мы нашли баг. = We (found|have found) a bug.
{1} Спасибо, что сообщили об этом баге. = (Thank you|Thanks) for reporting this bug. | (Thank you|Thanks) for telling us about this bug. = После for глагол с -ing: for reporting.
{3} Наши разработчики исправляют этот баг. = Our developers are fixing this bug.
{1} Это известный баг. = This is a known bug. | It is a known bug.
{6} Мы исправим этот баг завтра. = We will fix this bug tomorrow. | Tomorrow we will fix this bug.
# error message
{7} Я вижу сообщение об ошибке. = I (can|) see an error message. = Error начинается с гласной, поэтому an.
{2} Что говорится в сообщении об ошибке? = What does the error message say? = В вопросе с does глагол без -s: does ... say.
{2,7} Вы можете прислать мне сообщение об ошибке? = (Can|Could) you send me the error message? | (Can|Could) you send the error message to me?
{1} Сообщение об ошибке очень длинное. = The error message is very long.
# app
{1} Приложение не открывается. = The app does not open. | The app is not opening. | The app will not open.
{2,3} Какую версию приложения вы используете? = (Which|What) version of the app (are you using|do you use)? | (Which|What) app version (are you using|do you use)?
{8} Удалите приложение и установите его снова. = Delete the app and install it again. | Uninstall the app and install it again. | Remove the app and install it again.
{1} Наше приложение бесплатное. = Our app is free.
{6} Новое приложение будет быстрее. = The new app will be faster.
# website
{3} Наш сайт сейчас не работает. = Our website (is not working|does not work|is down) [right] now. | Our website is currently down.
{7} Вы можете заказать на нашем сайте. = You can order [it] on our website. = На сайте — on the website.
{8} Откройте сайт в другом браузере. = Open the website in (another|a different) browser.
{1} Наш сайт новый. = Our website is new.
{6} Сайт скоро заработает. = The website will work soon. | The website will be working soon.
# browser
{2,3} Какой браузер вы используете? = (Which|What) browser (are you using|do you use)?
{8} Попробуйте другой браузер. = Try (another|a different) browser.
{8} Пожалуйста, обновите свой браузер. = Please update your browser.
{1} Ваш браузер старый. = Your browser is old.
# cache
{8} Пожалуйста, очистите кэш. = Please clear (your|the) cache.
{5} Я уже очистил(а) кэш. = I (have already cleared|already cleared) (the|my) cache.
{7} Кэш может быть проблемой. = The cache (can|may|might|could) be the problem.
{1} Проблема не в кэше. = The (problem|issue) is not (in the cache|the cache). | The cache is not the (problem|issue).
# clear
{8} Очистите историю браузера. = Clear (your|the) browser history. | Clear the history of your browser.
{2,4} Вы очистили кэш? = Did you clear (the|your) cache? | Have you cleared (the|your) cache?
{6} Очистка кэша поможет. = Clearing (the|your) cache will help. = Глагол в роли подлежащего получает -ing: Clearing.
{1} Я очищаю историю каждую неделю. = I clear (my|the) history every week. | I clear my browser history every week. | Every week I clear (my|the) history.
# restart
{8} Попробуйте перезапустить телефон. = Try to restart (your|the) phone. | Try restarting (your|the) phone.
{2,4} Вы перезапустили приложение? = Did you restart the app? | Have you restarted the app?
{6} Я перезапущу его сейчас. = I will restart it now. | I will restart it right now.
{1} Телефон перезапускается каждый день. = The phone restarts every day. | Every day the phone restarts.
# install / reinstall
{8} Пожалуйста, переустановите приложение. = Please reinstall the app.
{7} Я не могу установить приложение. = I cannot install the app.
{4} Она установила обновление вчера. = She installed the update yesterday. | Yesterday she installed the update.
{1} Приложение не устанавливается. = The app does not install.
# screenshot
{2,7} Не могли бы вы прислать скриншот? = (Could|Can|Would) you [please] send [me|us] a screenshot?
{1} Спасибо за скриншот. = (Thank you|Thanks) for the screenshot. | (Thank you|Thanks) for your screenshot.
{4} Я приложил(а) два скриншота. = I (attached|have attached) (two|2) screenshots.
{1} У меня есть скриншот. = I have a screenshot. | I have got a screenshot.
{6} Я пришлю вам скриншот. = I will send you a screenshot. | I will send a screenshot to you.
# crash
{1} Приложение постоянно вылетает. = The app keeps crashing. | The app crashes all the time. | The app always crashes. | The app is always crashing. = «Постоянно делает» — keeps + глагол с -ing.
{2} Когда приложение вылетает? = When does the app crash?
{4} Оно вылетело после обновления. = It crashed after the update.
{1} Приложение часто вылетает. = The app often crashes. | The app crashes often.
# slow
{1} Сайт очень медленный. = The website is very slow. | The site is very slow.
{2} Почему приложение такое медленное? = Why is the app so slow?
{1} Мой интернет сегодня медленный. = My internet is slow today. | Today my internet is slow. | My internet connection is slow today.
{1} Мой телефон не медленный. = My phone is not slow.
# connection
{8} Проверьте ваше интернет-соединение. = Check your internet connection.
{1} Соединение плохое. = The connection is (bad|poor).
{4} Я потерял(а) соединение. = I (lost|have lost) (the|my|) connection.
{1} У вас хорошее соединение? = Do you have a good connection? | Is your connection good? | Have you got a good connection?
# device
{2,3} Какое устройство вы используете? = (Which|What) device (are you using|do you use)?
{8} Попробуйте другое устройство. = Try (another|a different) device.
{1} Оно работает на всех устройствах. = It works on all devices.
{1} Это новое устройство. = This is a new device. | It is a new device.
# troubleshoot
{6} Я помогу вам устранить неисправность. = I will help you [to] troubleshoot [it|this|the issue|the problem|this issue|this problem].
{8} Давайте вместе разберёмся с этой проблемой. = Let's troubleshoot this (issue|problem) together. = «Давайте» — Let's.
{1} Нам нужно разобраться с этой ошибкой. = We need to troubleshoot this error. | We have to troubleshoot this error.
{1} Мы устраняем проблемы каждый день. = We troubleshoot (problems|issues) every day. | Every day we troubleshoot (problems|issues).
# apologize
{1} Я извиняюсь за ошибку. = I apologize for the (mistake|error). = Извиняться за что-то — apologize for.
{1} Мы извиняемся за задержку. = We apologize for the delay.
{4} Он извинился перед клиентом. = He apologized to the customer. | He has apologized to the customer. = Извиниться перед кем-то — apologize to.
{6} Он извинится перед клиентом. = He will apologize to the customer. = Извиниться перед кем-то — apologize to.
# inconvenience
{1} Извините за неудобство. = Sorry for the inconvenience. | I am sorry for the inconvenience. | We are sorry for the inconvenience. | Sorry for any inconvenience. | I apologize for the inconvenience. | We apologize for the inconvenience.
{1} Спасибо за терпение, извините за неудобство. = (Thank you|Thanks) for your patience, [and] [I am|we are] sorry for the inconvenience.
{1} Я понимаю, что это большое неудобство. = I understand [that] (this|it) is a (big|great|major|huge) inconvenience.
# understand
{1} Я понимаю вашу проблему. = I understand your (problem|issue).
{4} Я не понял(а) вопрос. = I did not understand the question. | I do not understand the question.
{1} Я понимаю, как вы себя чувствуете. = I understand how you feel. = В придаточном порядок прямой: how you feel.
{6} Вы скоро всё поймёте. = You will understand everything soon. | Soon you will understand everything.
# frustrating
{1} Я понимаю, это очень неприятно. = I understand [that] (this|it) is very frustrating. | I understand, (this|it) is very frustrating.
{1} Долго ждать — это неприятно. = It is frustrating to wait [for] [so] [a] long [time]. | Waiting [for] [a] long [time] is frustrating.
{7} Это, должно быть, неприятно. = (That|This|It) must be frustrating.
# appreciate
{1} Я ценю вашу помощь. = I appreciate your help.
{1} Мы ценим ваше терпение. = We appreciate your patience.
{1} Мы очень ценим ваш отзыв. = We really appreciate your feedback. | We appreciate your feedback very much. | We very much appreciate your feedback. | We greatly appreciate your feedback.
{6} Мы будем очень признательны за ваш отзыв. = We will really appreciate your feedback. | We will appreciate your feedback very much.
# patience
{1} Спасибо за ваше терпение. = (Thank you|Thanks) for your patience.
{1} Благодарим вас за терпение и понимание. = (Thank you|We thank you|Thanks) for your patience and understanding.
{1} Мне нужно немного вашего терпения. = I need a (little|bit) [of] your patience. | I need a little bit of your patience. | I need some of your patience.
# unfortunately
{7} К сожалению, мы не можем этого сделать. = Unfortunately, we cannot do (that|this|it).
{9} К сожалению, ваш заказ задерживается. = Unfortunately, your order is delayed. | Unfortunately, your order has been delayed.
{1} К сожалению, у меня нет этой информации. = Unfortunately, I do not have (this|that) information. | Unfortunately, I have no such information.
# happy to help
{1} Я рад(а) помочь. = I am happy to help [you].
{1} Мы всегда рады помочь вам. = We are always happy to help [you].
{6} Я буду рад(а) помочь вам с заказом. = I will be happy to help you with (your|the) order. | I would be happy to help you with (your|the) order.
# certainly
{7} Конечно, я могу это сделать. = Certainly, I can do (that|this|it). | I can certainly do (that|this|it).
{6} Конечно! Я сейчас проверю. = Certainly! I will check [it] [right] now. | Certainly! Let me check [it] [right] now. | Certainly! I am checking [it] [right] now.
{6} Мы, безусловно, поможем вам. = We will certainly help you. | Certainly, we will help you. = Certainly обычно стоит после will.
# of course
{6} Конечно, я помогу вам. = Of course, I will help you. | Of course I can help you.
{7} Конечно, вы можете изменить адрес. = Of course, you can change (the|your) address.
{1} Конечно! Одну минуту, пожалуйста. = Of course! (One|Just a|Just one) (minute|moment), please.
# glad
{1} Я рад(а) это слышать. = I am glad to hear (that|this|it).
{1} Я рад(а), что это работает. = I am glad [that] (it|this) works. | I am glad [that] (it|this) is working.
{1} Мы рады, что вы с нами. = We are glad [that] you are with us. | We are glad to have you with us.
{6} Она будет рада вам помочь. = She will be glad to help you.
# concern
{1} Я понимаю ваше беспокойство. = I understand your (concern|concerns).
{2} У вас есть другие вопросы или опасения? = Do you have any other questions or concerns? | Do you have other questions or concerns?
{1} Спасибо, что поделились своим беспокойством. = (Thank you|Thanks) for sharing your (concern|concerns). = После for глагол с -ing: for sharing.
# assure
{1} Я уверяю вас, что ваши деньги в безопасности. = I assure you [that] your money is safe. | I can assure you [that] your money is safe. = Money — единственное число: money is.
{3,7} Могу вас заверить, мы работаем над этим. = I can assure you [that] we are working on (it|this|that).
{4,7} Я заверил(а) клиента, что мы поможем. = I assured the customer [that] we (would|will) help.
# recommend
{1} Я рекомендую этот план. = I recommend this plan.
{2} Что вы рекомендуете? = What do you recommend? | What would you recommend?
{1} Мы рекомендуем обновить приложение. = We recommend updating the app. | We recommend [that] you update the app. | We recommend you to update the app. = После recommend глагол с -ing: recommend updating.
{6} Я порекомендую вам другой план. = I will recommend (another|a different) plan [to you]. | I will recommend you (another|a different) plan.
# kindly
{8} Будьте любезны, подождите минуту. = Kindly wait (a|one|for a|for one) (minute|moment).
{8} Будьте любезны, пришлите нам ваш чек. = Kindly send us your receipt. | Kindly send us the receipt. | Kindly send your receipt to us.
{8} Любезно просим проверить ваш email. = Kindly check your email. | We kindly ask you to check your email.
# check
{8} Позвольте мне проверить это для вас. = Let me check (that|this|it) for you. = После let me глагол без to.
{3} Я проверяю ваш заказ прямо сейчас. = I am checking your order right now. | I am checking your order now. | Right now I am checking your order.
{2,4} Вы проверили папку «Спам»? = Did you check (your|the) spam folder? | Have you checked (your|the) spam folder?
{1} Я проверяю почту каждое утро. = I check my email every morning. | Every morning I check my email. | I check email every morning.
{7} Не могли бы вы проверить вашу почту? = (Could|Can|Would) you [please] check your email?
# confirm
{2,7} Не могли бы вы подтвердить ваш адрес? = (Could|Can|Would) you [please] confirm your address?
{4} Я подтвердил(а) ваш заказ. = I (confirmed|have confirmed) your order.
{1} Он подтверждает оплату. = He confirms the payment. | He is confirming the payment.
{1} Мы всегда подтверждаем заказы. = We always confirm orders. | We always confirm the orders.
{12} Пожалуйста, подтвердите заказ заранее. = Please confirm (the|your) order in advance. = Заранее — in advance.
# provide
{8} Пожалуйста, предоставьте номер заказа. = Please provide (your|the|an) order number.
{2,7} Не могли бы вы предоставить больше информации? = (Could|Can|Would) you [please] provide [me with|us with] more (information|details)? = Information не бывает во множественном числе.
{1} Мы предоставляем поддержку 24/7. = We provide 24/7 support. | We provide support 24/7.
{1} Мы предоставляем бесплатную доставку. = We provide free (shipping|delivery).
{12} Мы предоставляем поддержку бесплатно. = We provide support (for free|free of charge). = Бесплатно — for free, free of charge.
# send
{6} Я отправлю вам ссылку. = I will send you (a|the) link. | I will send (a|the) link to you.
{4} Я отправил(а) вам email час назад. = I sent you an email (an|one) hour ago. | I sent an email to you (an|one) hour ago. = Send — sent: неправильный глагол.
{1} Они отправляют заказы каждый день. = They send orders every day. | They (send out|ship) orders every day.
{1} Она отправляет письма каждый день. = She sends emails every day. | Every day she sends emails.
{12} Вы отправили это по ошибке. = You sent (it|this) by mistake. = По ошибке — by mistake.
# resolve
{6} Мы решим эту проблему сегодня. = We will (resolve|solve|fix) this (issue|problem) today. | Today we will (resolve|solve|fix) this (issue|problem).
{9} Ваша проблема решена. = Your (issue|problem) is (resolved|solved|fixed). | Your (issue|problem) has been (resolved|solved|fixed).
{2} Сколько времени нужно, чтобы решить это? = How long (does|will) it take to (resolve|solve|fix) (this|it|that)?
{1} Наша команда решает проблемы. = Our team (resolves|solves|fixes) (issues|problems).
{6,11} Я разберусь с этим и решу проблему. = I will look into (it|this) and (resolve|solve|fix) the (problem|issue). = Look into — разобраться.
# contact
{1} Спасибо, что связались с нами. = (Thank you|Thanks) for contacting us. = После for глагол с -ing: for contacting.
{7,10} Вы можете связаться с нами в любое время. = You can contact us (at any time|any time|anytime).
{4} Он связался с банком вчера. = He contacted (the|his) bank yesterday. | Yesterday he contacted (the|his) bank.
{1} Клиенты часто связываются с нами. = Customers often contact us. | Our customers often contact us.
{11} Спасибо, что обратились! Я свяжусь с вами позже. = (Thank you|Thanks) for reaching out! I will contact you later. = Reach out — обратиться.
# explain
{6} Я объясню вам, как это работает. = I will explain [to you] how (it|this) works. = Explain to you, а не explain you.
{2,7} Не могли бы вы объяснить проблему? = (Could|Can|Would) you [please] explain the (problem|issue)?
{4} Она объяснила мне правила. = She explained the (rules|policy|policies) to me. = Объяснить кому-то — explain to me.
{1} Он всегда хорошо объясняет. = He always explains [everything|it|things] well.
{7} Могу я объяснить правила? = (May|Can|Could) I explain the (rules|policy|policies)? = В вопросе с may / can глагол без to: May I explain.
# follow
{8} Пожалуйста, следуйте этим шагам. = Please follow these steps.
{4} Я следовал(а) вашим инструкциям. = I followed your instructions. | I have followed your instructions.
{8} Перейдите по ссылке в письме. = Follow the link in the (email|letter|message). | Click [on] the link in the (email|message).
{1} Мы следуем правилам. = We follow the (rules|policy|policies). | We follow rules.
# attach
{4} Я прикрепил(а) файл. = I (attached|have attached) (the|a) file.
{2,7} Не могли бы вы прикрепить фото? = (Could|Can|Would) you [please] attach a (photo|picture)? | (Could|Can|Would) you [please] attach the (photo|picture)?
{9} Счёт прикреплён к этому письму. = The (invoice|bill) is attached to this (email|message|letter).
{1} Я всегда прикрепляю фото. = I always attach (a photo|photos|the photo|a picture|pictures).
# forward
{6} Я перешлю ваше письмо нашей команде. = I will forward your (email|message|letter) to our team.
{4} Он переслал мне ваше сообщение. = He forwarded me your message. | He forwarded your message to me. | He has forwarded your message to me.
{2,7} Не могли бы вы переслать этот email мне? = (Could|Can|Would) you [please] forward (this|that) email to me? | (Could|Can|Would) you [please] forward me (this|that) email?
{1} Мы пересылаем баги разработчикам. = We forward bugs to [the|our] developers. | We forward the bugs to [the|our] developers.
{6,11} Я узнаю ответ и перешлю его вам. = I will find out the answer and forward it to you. = Find out — узнать.
# receive
{2,4} Вы получили мой email? = Did you (receive|get) my email? | Have you (received|got) my email?
{6,10} Вы получите письмо через 5 минут. = You will (receive|get) an (email|message) in 5 minutes. | You will (receive|get) (a letter|the email) in 5 minutes. = «Через» о будущем — in: in 5 minutes.
{4} Она получила заказ сегодня. = She (received|got) (the|her) order today. | She has (received|got) (the|her) order today.
{1} Мы получаем много писем. = We (receive|get) (a lot of|many|lots of) emails.
# require
{1} Этот план не требует кредитной карты. = This plan does not require a credit card.
{1} Нам требуется ваш номер заказа. = We require your order number. | Your order number is required.
{1} Приложение требует обновления. = The app requires an update.
{1} Возврат требует времени. = A refund requires time. | Refunds require time. | The refund requires time.
# process
{3} Мы обрабатываем ваш возврат. = We are processing your refund.
{9} Ваш платёж обработан. = Your payment is processed. | Your payment has been processed. | Your payment was processed.
{1} Обработка заказа занимает 2 дня. = It takes 2 days to process (an|the|your) order. | Processing (an|the|your) order takes 2 days. | Order processing takes 2 days.
{1} Наша команда обрабатывает возвраты. = Our team processes refunds.
{12} Я оформлю ваш возврат сегодня. = I will process your refund today. | Today I will process your refund. = Оформить возврат — process a refund.
# replace
{6} Мы заменим сломанный товар. = We will replace the broken (item|product).
{2} Вы хотите вернуть деньги или заменить товар? = (Do you want|Would you like) (a refund|to get a refund) or [to] (replace the item|a replacement)? | (Do you want|Would you like) a refund or to replace the item?
{4} Они заменили мой телефон. = They (replaced|have replaced) my phone.
{1} Мы заменяем сломанные товары. = We replace broken (items|products).
{7} Мы можем заменить этот товар. = We can replace this item.
# notice
{4} Я заметил(а) ошибку в вашем адресе. = I (noticed|have noticed) (a mistake|an error|a typo) in your address.
{2,4} Когда вы заметили проблему? = When did you notice the (problem|issue)? = После did глагол в начальной форме: notice.
{4} Мы не заметили этого. = We did not notice (it|that|this).
{1} Клиенты замечают хороший сервис. = Customers notice good service.
{4,11} Вы заметили проблему, и мы разобрались с ней. = You noticed the (problem|issue), and we (sorted it out|looked into it|dealt with it). = Sort out — уладить.
# as soon as possible
{6} Мы ответим как можно скорее. = We will (reply|answer|respond) as soon as possible.
{8} Пожалуйста, пришлите это как можно скорее. = Please send (it|this|that) as soon as possible.
{6} Я решу это как можно скорее. = I will (resolve|solve|fix) (it|this|that) as soon as possible.
{1} Мне нужен ответ как можно скорее. = I need (an answer|a reply|a response) as soon as possible.
{9} Ваш заказ будет отправлен как можно скорее. = Your order will be (sent|shipped) as soon as possible.
# within 24 hours
{6,10} Мы ответим вам в течение 24 часов. = We will (reply to|answer|respond to) you within 24 hours. | We will get back to you within 24 hours.
{6,10} Вы получите возврат в течение 24 часов. = You will (receive|get) (a|the|your) refund within 24 hours.
{4,10} Он ответил в течение 24 часов. = He (replied|answered|responded) within 24 hours.
{1,10} Мы отвечаем в течение 24 часов. = We (reply|answer|respond) within 24 hours.
{10,12} Мы сообщим новости в течение 24 часов. = We will give you an update within 24 hours. | We will give an update within 24 hours. = Сообщить новости — give an update.
# business days
{6} Это займёт 3 рабочих дня. = It will take (3|three) business days. | This will take (3|three) business days.
{1} Доставка занимает 5–7 рабочих дней. = [The] (delivery|shipping) takes (5-7|5 to 7) business days.
{1} Суббота — не рабочий день. = Saturday is not a business day. = В единственном числе: a business day.
{1} Мы работаем только в рабочие дни. = We [only] work [only] on business days. | We work on business days only.
{9} Возвраты обрабатываются в рабочие дни. = Refunds are processed on business days.
# currently
{3} В данный момент мы проверяем ваш запрос. = We are currently checking your request. | Currently, we are checking your request. = Currently обычно стоит после am / is / are.
{1} Сейчас товара нет в наличии. = The item is currently out of stock. | Currently, the item is out of stock.
{3} Сейчас я работаю над вашим тикетом. = I am currently working on your ticket. | Currently, I am working on your ticket.
{1} Сейчас сайт медленный. = The website is currently slow. | Currently, the website is slow.
{9} Сейчас ваш заказ упакован. = Your order is currently packed. | Currently, your order is packed.
# already
{5} Я уже отправил(а) его. = I (have already sent|already sent) it. | I have sent it already.
{1} Ваш заказ уже в пути. = Your order is already on (the|its) way.
{2,5} Вы уже попробовали это? = Have you already tried (this|it|that)? | Did you already try (this|it|that)? | Have you tried (this|it|that) already?
{1} Я уже знаю ответ. = I already know the answer.
{9} Проблема уже решена. = The (problem|issue) (is|has|has been|was) already (resolved|solved|fixed). | The (problem|issue) has already been (resolved|solved|fixed).
# yet
{5} Я ещё не получил(а) ответ. = I (have not|did not) (received|receive|got|get) (an answer|a reply|a response|the answer|the reply) yet. = Yet ставим в конец отрицания.
{5,9} Ваш заказ ещё не отправлен. = Your order (has not been|is not|was not) (shipped|sent) yet.
{2,5} Вы уже проверили почту? = Have you checked your email yet? | Did you check your email yet? | Have you already checked your email? = «Уже» в вопросе — yet в конце.
{1} Заказ ещё не готов. = The order is not ready yet. | Your order is not ready yet.
{11} Я ещё не разобрался(лась) в этом. = I have not looked into (it|this) yet. | I have not figured (it|this) out yet. | I did not look into (it|this) yet. = Look into — разобраться.
# still
{3} Я всё ещё жду. = I am still waiting.
{2} Проблема всё ещё там? = Is the (problem|issue) still there?
{1} Это всё ещё не работает. = It still does not work. | It is still not working. | This still does not work. = Still стоит перед does not: still does not work.
{1} Он всё ещё в пути. = It is still on (the|its) way. | He is still on (the|his) way.
{9} Ваш аккаунт всё ещё закрыт. = Your account is still closed.
# meanwhile / in the meantime
{8} Тем временем попробуйте другой браузер. = (Meanwhile|In the meantime), try (another|a different) browser.
{6} Тем временем я проверю ваш заказ. = (Meanwhile|In the meantime), I will check your order.
{7} Тем временем вы можете использовать сайт. = (Meanwhile|In the meantime), you can use the website.
{1} Тем временем у меня есть вопрос. = (Meanwhile|In the meantime), I have a question.
{12} Тем временем я посмотрю. = (Meanwhile|In the meantime), I will take a look. = Посмотреть — take a look.
# however
{7} Однако мы можем предложить вам скидку. = However, we can (offer|give) you a discount.
{1} Доставка бесплатная. Однако она медленная. = Shipping is free. However, it is slow. | The shipping is free. However, it is slow. | Delivery is free. However, it is slow.
{7} Однако я могу помочь вам с этим. = However, I can help you with (that|this|it).
{1} Однако этот план дешевле. = However, this plan is cheaper.
{11} Однако платёж не прошёл. = However, the payment did not go through. | However, the payment has not gone through. = Go through — пройти (о платеже).
# also
{5} Я также отправил(а) вам email. = I (have also sent|also sent) you an email.
{7} Вы также можете позвонить нам. = You can also call us. = Also ставим после can: can also.
{1} Мне также нужен ваш номер телефона. = I also need your phone number.
{1} Он также говорит по-английски. = He also speaks English.
{9} Ваш адрес тоже обновлён. = Your address is also updated. | Your address has also been updated. | Your address was also updated.
# then
{8} Откройте приложение, затем нажмите «Настройки». = Open the app, [and] then (click|press|tap) [on] Settings.
{8} Сначала выйдите, затем войдите снова. = First, log out, [and] then log in again. | First log out, [and] then log back in.
{8} Затем введите код. = Then enter the code.
{1} Сначала я проверяю заказ, затем отвечаю клиенту. = First, I check the order, [and] then I (answer|reply to) the customer. | I check the order first, [and] then I (answer|reply to) the customer.
{12} Тогда вы можете сделать заказ. = Then you can place (an|your|the) order. = Сделать заказ — place an order.
# after that
{8} После этого перезапустите приложение. = After that, restart the app.
{6} После этого вы получите email. = After that, you will (receive|get) an email.
{4} Что случилось после этого? = What happened after that? = Вопрос к подлежащему, поэтому без did.
{1} После этого заказ готов. = After that, the order is ready.
{12} После этого всё готово. = After that, you are all set. | After that, everything is ready. = Всё готово — You're all set.
# right now
{3} Я проверяю это прямо сейчас. = I am checking (it|this|that) right now. | Right now I am checking (it|this|that).
{1} Прямо сейчас все операторы заняты. = All (agents|operators) are busy right now. | Right now all (agents|operators) are busy. | All our agents are busy right now.
{2,7} Вы можете сделать это прямо сейчас? = (Can|Could) you do (it|this|that) right now?
{1} Прямо сейчас я занят(а). = I am busy right now. | Right now I am busy.
{11} Я разбираюсь с этим прямо сейчас. = I am looking into (it|this) right now. | I am dealing with (it|this) right now. | Right now I am looking into (it|this).
# later
{6} Я напишу вам позже. = I will (write to|write|message|text) you later.
{8} Пожалуйста, попробуйте ещё раз позже. = Please try again later.
{2,7} Мы можем поговорить позже? = (Can|Could|May) we (talk|speak) later?
{1} Магазин открывается позже. = The (store|shop) opens later.
{11} Я вернусь к вам с ответом позже. = I will get back to you later. = Get back to — вернуться с ответом.
# by the end of the day
{6,10} Я отвечу к концу дня. = I will (reply|answer|respond) by the end of the day.
{6,10} Это будет готово к концу дня. = (It|This) will be ready by the end of the day. = «К какому-то сроку» — by.
{6,10} Мы исправим это к концу дня. = We will fix (it|this|that) by the end of the day. | We will (resolve|solve) (it|this|that) by the end of the day.
{1,10} Мне нужен отчёт к концу дня. = I need (the|a) report by the end of the day.
{9,10} Ваш тикет будет закрыт к концу дня. = Your ticket will be closed by the end of the day.
`;
window.SENTENCES = {};
{
  let word = null;
  for (const raw of window.SENTENCES_TEXT.split("\n")) {
    const line = raw.trim();
    if (!line) continue;
    if (line.startsWith("# ")) { word = line.slice(2); window.SENTENCES[word] = []; continue; }
    const m = line.match(/^\{([\d,]+)\} (.*)$/);
    if (!m) throw new Error("Нет темы грамматики: " + line);
    const p = m[2].split(" = ").map(s => s.trim()), g = m[1].split(",").map(n => "g" + n);
    window.SENTENCES[word].push(p[2] ? { ru: p[0], en: p[1], g, note: p[2] } : { ru: p[0], en: p[1], g });
  }
}
