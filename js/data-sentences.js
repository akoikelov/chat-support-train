// ПРЕДЛОЖЕНИЯ ДЛЯ ПЕРЕВОДА: по 3 (можно до 5) на каждое слово из data-vocab.js.
// Формат строки: русский = английский. В английском (a|b) — допустимые варианты
// (первый показываем как образец), [x] — слово, которое можно пропустить.
// После второго «=» можно дописать своё пояснение.
window.SENTENCES_TEXT = `
# customer
У клиента есть вопрос. = The customer has a question.
Я каждый день помогаю клиентам. = I help customers every day. | Every day I help customers.
Этот клиент ждёт ответа. = This customer is waiting for (an answer|a reply|a response). = Ждать кого-то или что-то — wait for.
# support agent
Я сотрудник поддержки. = I am a support agent. = Перед профессией нужен артикль a: I am a support agent.
Сотрудник поддержки скоро вам ответит. = A support agent will (reply to|answer) you soon.
Наши сотрудники поддержки работают онлайн. = Our support agents work online.
# support team
Наша команда поддержки работает каждый день. = Our support team works every day.
Пожалуйста, свяжитесь с нашей командой поддержки. = Please contact our support team. = После contact предлог не нужен: contact our team.
Я спрошу команду поддержки. = I will ask the support team.
# ticket
Я создал(а) для вас тикет. = I (have created|created) a ticket for you.
Ваш тикет открыт. = Your ticket is open.
Какой у вас номер тикета? = What is your ticket number?
# request
Спасибо за ваш запрос. = (Thank you|Thanks) for your request.
Мы получили ваш запрос. = We (have received|received|have got|got) your request.
Я проверю ваш запрос сегодня. = I will check your request today. | Today I will check your request.
# issue
Я помогу вам с этой проблемой. = I will help you with this (issue|problem).
Мы знаем об этой проблеме. = We know about this (issue|problem). | We are aware of this (issue|problem).
Проблема решена? = Is the (issue|problem) (resolved|solved|fixed)?
# solution
У меня есть решение. = I have a solution. | I have got a solution.
Мы ищем решение. = We are looking for a solution. = Искать — look for. Действие идёт сейчас, поэтому are looking.
Это лучшее решение для вас. = This is the best solution for you. | It is the best solution for you.
# feedback
Спасибо за ваш отзыв. = (Thank you|Thanks) for your feedback.
Ваш отзыв очень важен для нас. = Your feedback is very important (to|for) us.
Я передам ваш отзыв команде. = I will (share|pass) your feedback (with|to) the team. | I will send your feedback to the team. | I will pass on your feedback to the team.
# shift
Моя смена начинается в 9 утра. = My shift starts at 9 (am|a.m.|in the morning|o'clock in the morning). | My shift begins at 9 (am|a.m.|in the morning).
Я могу работать в ночную смену. = I can work (the|a|) night shift. | I can work night shifts.
Моя смена закончилась час назад. = My shift (ended|finished) (an|one) hour ago. = Есть ago (назад) — значит, Past Simple: ended.
# queue
Вы следующий в очереди. = You are next in the queue. | You are the next in the queue. | You are next in queue.
В очереди три клиента. = There are three customers in the queue. | Three customers are in the queue. = «Где-то есть что-то» — There is / There are.
Очередь сегодня длинная. = The queue is long today. | Today the queue is long.
# response time
Наше время ответа — два часа. = Our response time is two hours.
Время ответа очень важно. = Response time is very important. | The response time is very important.
Сегодня время ответа больше, чем обычно. = (The|Our|) response time is longer than usual today. | Today (the|our|) response time is longer than usual.
# escalate
Я передам эту проблему моему руководителю. = I will escalate this (issue|problem) to my (supervisor|manager).
Мне нужно передать ваш тикет выше. = I need to escalate your ticket. | I have to escalate your ticket.
Я уже передал(а) ваш запрос выше. = I (have already escalated|already escalated) your request.
# supervisor
Я спрошу своего руководителя. = I will ask my supervisor.
Могу я поговорить с руководителем? = (Can|Could|May) I (speak|talk) (to|with) (a|the|your) supervisor?
Мой руководитель свяжется с вами завтра. = My supervisor will contact you tomorrow.
# policy
Это наша политика возврата. = This is our (refund|return) policy.
Я объясню наши правила. = I will explain our (policy|policies).
По нашим правилам, у вас есть 30 дней. = According to our policy, you have 30 days. | Under our policy, you have 30 days. | By our policy, you have 30 days.
# knowledge base
Вы можете найти ответ в нашей базе знаний. = You can find the answer in our knowledge base.
Пожалуйста, посмотрите нашу базу знаний. = Please (check|see|look at|visit) our knowledge base.
В нашей базе знаний много статей. = There are (many|a lot of|lots of) articles in our knowledge base. | Our knowledge base has (many|a lot of|lots of) articles.
# account
Я вижу ваш аккаунт. = I can see your account. | I see your account.
Я не могу войти в свой аккаунт. = I cannot log (in to|into) my account. | I am not able to log (in to|into) my account.
Вы хотите удалить свой аккаунт? = Do you want to delete your account? | Would you like to delete your account?
# username
Какое у вас имя пользователя? = What is your username?
Это имя пользователя уже занято. = This username is already taken. | This username is taken already.
Вы можете изменить имя пользователя в настройках. = You can change your username in [the|your] settings.
# password
Я забыл(а) свой пароль. = I forgot my password. | I have forgotten my password.
Пожалуйста, никому не говорите свой пароль. = Please do not (tell|share) your password (to|with) anyone. | Please do not tell anyone your password.
Ваш новый пароль слишком короткий. = Your new password is too short.
# log in
Попробуйте войти ещё раз. = Try to log in again. | Try logging in again. | Try to log in one more time.
Вы можете войти сейчас? = (Can|Could) you log in now? | Are you able to log in now?
Она не может войти в систему со вчерашнего дня. = She has not been able to log in since yesterday. | She cannot log in since yesterday. = Since — «с какого-то момента».
# log out
Пожалуйста, выйдите и войдите снова. = Please log out and log in again. | Please log out and log back in. | Please log out and then log in again.
Нажмите здесь, чтобы выйти. = Click here to log out. | Press here to log out.
Я вышел из аккаунта. = I logged out of my account. | I have logged out of my account. | I logged out of the account. = Выйти из аккаунта — log out of.
# sign up
Вы можете зарегистрироваться бесплатно. = You can sign up for free. | You can sign up free.
Я зарегистрировался(ась) вчера. = I signed up yesterday. | Yesterday I signed up.
Чтобы зарегистрироваться, введите свой email. = To sign up, enter your email [address]. | Enter your email [address] to sign up.
# reset
Я сбросил(а) ваш пароль. = I (have reset|reset) your password. = Reset не меняется в прошедшем времени: reset — reset — reset.
Вы хотите сбросить пароль? = Do you want to reset your password? | Would you like to reset your password? | Do you want to reset the password?
Нажмите на ссылку, чтобы сбросить пароль. = Click [on] the link to reset your password. | Click [on] the link to reset the password.
# verify
Пожалуйста, подтвердите ваш email. = Please verify your email [address].
Нам нужно подтвердить ваш аккаунт. = We need to verify your account. | We have to verify your account.
Ваш аккаунт подтверждён. = Your account is verified. | Your account has been verified.
# verification code
Я отправил(а) вам код подтверждения. = I (have sent|sent) you a verification code. | I (have sent|sent) a verification code to you.
Введите код подтверждения. = Enter the verification code. | Enter your verification code.
Я не получил(а) код подтверждения. = I did not (receive|get) (the|a|my) verification code. | I have not (received|got) (the|a|my) verification code.
# email address
Какой у вас адрес электронной почты? = What is your email address?
Этот адрес электронной почты неправильный. = This email address is (wrong|incorrect|not correct).
Я хочу изменить свой адрес электронной почты. = I want to change my email address. | I would like to change my email address.
# settings
Откройте настройки. = Open [the|your] settings. | Go to [the|your] settings.
Вы можете найти это в настройках. = You can find (it|this) in [the|your] settings.
Проверьте настройки вашего аккаунта. = Check your account settings. | Check the settings of your account.
# profile
Ваш профиль обновлён. = Your profile is updated. | Your profile has been updated.
Я не вижу фото в своём профиле. = I (cannot|do not) see (the|a|my) photo (in|on) my profile.
Нажмите на свой профиль. = Click [on] your profile.
# locked
Ваш аккаунт заблокирован. = Your account is locked. | Your account has been locked.
Почему мой аккаунт заблокирован? = Why is my account locked? = В вопросе is стоит перед подлежащим: Why is my account...?
Я могу разблокировать ваш заблокированный аккаунт. = I can unlock your locked account.
# update
Пожалуйста, обновите приложение. = Please update the app.
Я обновил(а) ваш адрес. = I (have updated|updated) your address.
Есть новое обновление. = There is a new update.
# security
Это для вашей безопасности. = This is for your security. | It is for your security.
Безопасность очень важна для нас. = Security is very important (to|for) us.
Я задам вам один вопрос безопасности. = I will ask you (one|a) security question.
# order
Где мой заказ? = Where is my order?
Когда вы сделали заказ? = When did you (place|make) (the|your|an) order? = Сделать заказ — place an order.
Я заказал(а) платье на прошлой неделе. = I ordered a dress last week. | Last week I ordered a dress.
# order number
Какой у вас номер заказа? = What is your order number?
Не могли бы вы прислать мне номер заказа? = (Could|Can|Would) you [please] send me (your|the) order number? | (Could|Can) you send (your|the) order number to me?
Я не могу найти номер своего заказа. = I cannot find my order number.
# item
Этого товара нет на складе. = This item is out of stock. | This item is not in stock. | This item is not available.
В вашем заказе два товара. = There are two items in your order. | Your order has two items. | You have two items in your order.
Я получил(а) не тот товар. = I (received|got|have received) the wrong item. = «Не тот» — the wrong.
# shipping
Доставка бесплатная. = Shipping is free. | The shipping is free.
Сколько стоит доставка? = How much is [the] shipping? | How much does [the] shipping cost?
Доставка занимает пять дней. = Shipping takes (five|5) days. | The shipping takes 5 days. = Shipping — это it, поэтому takes с -s.
# delivery
Доставка была вчера. = The delivery was yesterday.
Когда будет доставка? = When will the delivery be? | When is the delivery?
Спасибо за быструю доставку. = (Thank you|Thanks) for the (fast|quick) delivery. | (Thank you|Thanks) for (fast|quick|your fast|your quick) delivery.
# track
Вы можете отследить свой заказ онлайн. = You can track your order online.
Как я могу отследить посылку? = How can I track (my|the) (package|parcel)? | How do I track (my|the) (package|parcel)?
Мы отслеживаем вашу посылку. = We are tracking your (package|parcel). = Действие идёт сейчас: are tracking.
# tracking number
Вот ваш трек-номер. = Here is your tracking number.
Я отправлю вам трек-номер сегодня. = I will send you (the|your|a) tracking number today. | Today I will send you (the|your) tracking number.
Этот трек-номер не работает. = This tracking number does not work. | This tracking number is not working.
# package / parcel
Ваша посылка в пути. = Your (package|parcel) is on (the|its) way.
Моя посылка не пришла. = My (package|parcel) (did not arrive|has not arrived|did not come|has not come).
Посылка повреждена. = The (package|parcel) is damaged. | The (package|parcel) was damaged.
# arrive
Ваш заказ придёт завтра. = Your order will arrive tomorrow. | Tomorrow your order will arrive.
Заказ прибыл вовремя. = The order arrived on time. | The order has arrived on time.
Он ещё не пришёл (о заказе). = It has not arrived yet. | It did not arrive yet.
# delay
Извините за задержку. = Sorry for the delay. | I am sorry for the delay. | We are sorry for the delay. | Sorry about the delay. | I am sorry about the delay.
Есть небольшая задержка. = There is a (small|short|slight|little) delay.
Ваш заказ задерживается. = Your order is delayed. | Your order has been delayed.
# address
Какой у вас адрес доставки? = What is your (shipping|delivery) address?
Я хочу изменить адрес. = I want to change (the|my) address. | I would like to change (the|my) address.
Адрес правильный? = Is the address (correct|right)?
# cancel
Я хочу отменить свой заказ. = I want to cancel my order. | I would like to cancel my order.
Ваш заказ отменён. = Your order is cancelled. | Your order has been cancelled. | Your order was cancelled.
Вы можете отменить в любое время. = You can cancel [it] (at any time|any time|anytime).
# out of stock
К сожалению, его нет в наличии. = Unfortunately, it is out of stock. | Unfortunately, it is not in stock.
Чёрного размера M нет в наличии. = The black (size M|M size|M) is out of stock. | Black (size M|M size) is out of stock. | Size M in black is out of stock.
Этот товар снова в наличии. = This item is back in stock. | This item is in stock again.
# warehouse
Ваш заказ ещё на складе. = Your order is still (in|at) the warehouse.
Я спрошу наш склад. = I will ask our warehouse.
Склад отправит его завтра. = The warehouse will (send|ship) it tomorrow. | Tomorrow the warehouse will (send|ship) it.
# estimated delivery date
Какая ожидаемая дата доставки? = What is the estimated delivery date?
Ожидаемая дата доставки — понедельник. = The estimated delivery date is [on] Monday.
Ожидаемая дата доставки изменилась. = The estimated delivery date (has changed|changed|was changed|has been changed).
# payment
Ваша оплата прошла успешно. = Your payment was successful. | Your payment is successful. | Your payment went through [successfully].
Мы не получили вашу оплату. = We (did not receive|have not received|did not get|have not got) your payment.
Какой способ оплаты вы использовали? = (Which|What) payment method did you use?
# charge
Я вижу два списания. = I can see (two|2) charges. | I see (two|2) charges.
Почему вы списали с меня деньги дважды? = Why did you charge me twice? = Charge me — «списать с меня», без предлога.
Мы не возьмём с вас деньги. = We will not charge you.
# invoice / bill
Я отправлю вам счёт. = I will send you (the|an|a|your) (invoice|bill). | I will send (the|an|a|your) (invoice|bill) to you.
Где я могу найти свой счёт? = Where can I find my (invoice|bill)?
Счёт на 20 долларов. = The (invoice|bill) is for (20 dollars|$20).
# refund
Я хочу вернуть деньги. = I want a refund. | I would like a refund. | I want to get a refund. | I would like to get a refund. = «Вернуть деньги» для клиента — get a refund.
Возврат займёт 5 дней. = The refund will take 5 days. | The refund takes 5 days. | Your refund will take 5 days.
Мы вернули вам деньги вчера. = We refunded you yesterday. | We refunded your money yesterday. | We refunded the money yesterday. | Yesterday we refunded you.
# subscription
Ваша подписка активна. = Your subscription is active.
Как отменить подписку? = How (can|do) I cancel my subscription? | How to cancel [my|the|a] subscription?
Подписка стоит 10 долларов в месяц. = The subscription costs (10 dollars|$10) (a|per) month. | The subscription is (10 dollars|$10) (a|per) month.
# credit card
Моя кредитная карта не работает. = My credit card does not work. | My credit card is not working.
Вы можете оплатить кредитной картой. = You can pay (by|with a|with your) credit card.
Пожалуйста, не присылайте номер вашей кредитной карты. = Please do not send [us|me] your credit card number.
# discount
У нас есть скидка для вас. = We have a discount for you.
Вы получите скидку 10%. = You will (get|receive|have) a 10% discount. | You will (get|receive) a discount of 10%.
Скидка не сработала. = The discount did not work.
# promo code / coupon
Введите промокод здесь. = Enter (the|your) (promo code|coupon|coupon code) here.
Этот промокод больше не действует. = This (promo code|coupon) is no longer valid. | This (promo code|coupon) is not valid (any more|anymore). | This (promo code|coupon) has expired. | This (promo code|coupon) (does not work|is not working) (any more|anymore). | This (promo code|coupon) no longer works.
У вас есть промокод? = Do you have a (promo code|coupon)? | Have you got a (promo code|coupon)?
# fee
Дополнительной платы нет. = There is no (extra|additional) fee. | There are no (extra|additional) fees.
Что это за комиссия? = What is this fee? | What is this fee for?
Комиссия — 2 доллара. = The fee is (2 dollars|$2).
# receipt
Вы сохранили чек? = Did you (keep|save) the receipt? | Have you (kept|saved) the receipt? | Do you have the receipt?
Мы отправили чек на ваш email. = We (sent|have sent) (the|a|your) receipt to your email [address].
Мне нужен чек. = I need (a|the) receipt.
# transaction
Я не вижу эту транзакцию. = I (cannot|do not) see this transaction.
Транзакция не прошла. = The transaction failed. | The transaction did not go through. | The transaction has failed. | The transaction was not successful.
Какая дата транзакции? = What is the transaction date? | What is the date of the transaction?
# renew
Я хочу продлить свою подписку. = I want to renew my subscription. | I would like to renew my subscription.
Ваш план продлится завтра. = Your plan will renew tomorrow. | Your plan renews tomorrow. | Your plan will be renewed tomorrow.
Она продлила свою подписку. = She (renewed|has renewed) her subscription.
# upgrade
Вы можете перейти на тариф выше в любое время. = You can upgrade [your plan] (at any time|any time|anytime).
Я хочу перейти на план Pro. = I want to upgrade to the Pro plan. | I would like to upgrade to the Pro plan. | I want to upgrade to Pro.
Сколько стоит переход на тариф выше? = How much (is|does) (the|an) upgrade [cost]? | How much does it cost to upgrade?
# downgrade
Он хочет перейти на тариф ниже. = He wants to downgrade. | He wants to downgrade his plan. | He would like to downgrade [his plan].
Вы можете перейти на бесплатный план. = You can downgrade to the free plan. | You can downgrade to a free plan.
Почему вы хотите перейти на тариф ниже? = Why do you want to downgrade [your plan]? | Why would you like to downgrade [your plan]?
# balance
Ваш баланс — ноль. = Your balance is (zero|0).
Вы можете проверить свой баланс в приложении. = You can check your balance in the app.
Деньги на вашем балансе. = The money is (on|in) your balance.
# bug
Мы нашли баг. = We (found|have found) a bug.
Спасибо, что сообщили об этом баге. = (Thank you|Thanks) for reporting this bug. | (Thank you|Thanks) for telling us about this bug. = После for глагол с -ing: for reporting.
Наши разработчики исправляют этот баг. = Our developers are fixing this bug.
# error message
Я вижу сообщение об ошибке. = I (can|) see an error message. = Error начинается с гласной, поэтому an.
Что говорится в сообщении об ошибке? = What does the error message say? = В вопросе с does глагол без -s: does ... say.
Вы можете прислать мне сообщение об ошибке? = (Can|Could) you send me the error message? | (Can|Could) you send the error message to me?
# app
Приложение не открывается. = The app does not open. | The app is not opening. | The app will not open.
Какую версию приложения вы используете? = (Which|What) version of the app (are you using|do you use)? | (Which|What) app version (are you using|do you use)?
Удалите приложение и установите его снова. = Delete the app and install it again. | Uninstall the app and install it again. | Remove the app and install it again.
# website
Наш сайт сейчас не работает. = Our website (is not working|does not work|is down) [right] now. | Our website is currently down.
Вы можете заказать на нашем сайте. = You can order [it] on our website. = На сайте — on the website.
Откройте сайт в другом браузере. = Open the website in (another|a different) browser.
# browser
Какой браузер вы используете? = (Which|What) browser (are you using|do you use)?
Попробуйте другой браузер. = Try (another|a different) browser.
Пожалуйста, обновите свой браузер. = Please update your browser.
# cache
Пожалуйста, очистите кэш. = Please clear (your|the) cache.
Я уже очистил(а) кэш. = I (have already cleared|already cleared) (the|my) cache.
Кэш может быть проблемой. = The cache (can|may|might|could) be the problem.
# clear
Очистите историю браузера. = Clear (your|the) browser history. | Clear the history of your browser.
Вы очистили кэш? = Did you clear (the|your) cache? | Have you cleared (the|your) cache?
Очистка кэша поможет. = Clearing (the|your) cache will help. = Глагол в роли подлежащего получает -ing: Clearing.
# restart
Попробуйте перезапустить телефон. = Try to restart (your|the) phone. | Try restarting (your|the) phone.
Вы перезапустили приложение? = Did you restart the app? | Have you restarted the app?
Я перезапущу его сейчас. = I will restart it now. | I will restart it right now.
# install / reinstall
Пожалуйста, переустановите приложение. = Please reinstall the app.
Я не могу установить приложение. = I cannot install the app.
Она установила обновление вчера. = She installed the update yesterday. | Yesterday she installed the update.
# screenshot
Не могли бы вы прислать скриншот? = (Could|Can|Would) you [please] send [me|us] a screenshot?
Спасибо за скриншот. = (Thank you|Thanks) for the screenshot. | (Thank you|Thanks) for your screenshot.
Я приложил(а) два скриншота. = I (attached|have attached) (two|2) screenshots.
# crash
Приложение постоянно вылетает. = The app keeps crashing. | The app crashes all the time. | The app always crashes. | The app is always crashing. = «Постоянно делает» — keeps + глагол с -ing.
Когда приложение вылетает? = When does the app crash?
Оно вылетело после обновления. = It crashed after the update.
# slow
Сайт очень медленный. = The website is very slow. | The site is very slow.
Почему приложение такое медленное? = Why is the app so slow?
Мой интернет сегодня медленный. = My internet is slow today. | Today my internet is slow. | My internet connection is slow today.
# connection
Проверьте ваше интернет-соединение. = Check your internet connection.
Соединение плохое. = The connection is (bad|poor).
Я потерял(а) соединение. = I (lost|have lost) (the|my|) connection.
# device
Какое устройство вы используете? = (Which|What) device (are you using|do you use)?
Попробуйте другое устройство. = Try (another|a different) device.
Оно работает на всех устройствах. = It works on all devices.
# troubleshoot
Я помогу вам устранить неисправность. = I will help you [to] troubleshoot [it|this|the issue|the problem|this issue|this problem].
Давайте вместе разберёмся с этой проблемой. = Let's troubleshoot this (issue|problem) together. = «Давайте» — Let's.
Нам нужно разобраться с этой ошибкой. = We need to troubleshoot this error. | We have to troubleshoot this error.
# apologize
Я извиняюсь за ошибку. = I apologize for the (mistake|error). = Извиняться за что-то — apologize for.
Мы извиняемся за задержку. = We apologize for the delay.
Он извинился перед клиентом. = He apologized to the customer. | He has apologized to the customer. = Извиниться перед кем-то — apologize to.
# inconvenience
Извините за неудобство. = Sorry for the inconvenience. | I am sorry for the inconvenience. | We are sorry for the inconvenience. | Sorry for any inconvenience. | I apologize for the inconvenience. | We apologize for the inconvenience.
Спасибо за терпение, извините за неудобство. = (Thank you|Thanks) for your patience, [and] [I am|we are] sorry for the inconvenience.
Я понимаю, что это большое неудобство. = I understand [that] (this|it) is a (big|great|major|huge) inconvenience.
# understand
Я понимаю вашу проблему. = I understand your (problem|issue).
Я не понял(а) вопрос. = I did not understand the question. | I do not understand the question.
Я понимаю, как вы себя чувствуете. = I understand how you feel. = В придаточном порядок прямой: how you feel.
# frustrating
Я понимаю, это очень неприятно. = I understand [that] (this|it) is very frustrating. | I understand, (this|it) is very frustrating.
Долго ждать — это неприятно. = It is frustrating to wait [for] [so] [a] long [time]. | Waiting [for] [a] long [time] is frustrating.
Это, должно быть, неприятно. = (That|This|It) must be frustrating.
# appreciate
Я ценю вашу помощь. = I appreciate your help.
Мы ценим ваше терпение. = We appreciate your patience.
Мы очень ценим ваш отзыв. = We really appreciate your feedback. | We appreciate your feedback very much. | We very much appreciate your feedback. | We greatly appreciate your feedback.
# patience
Спасибо за ваше терпение. = (Thank you|Thanks) for your patience.
Благодарим вас за терпение и понимание. = (Thank you|We thank you|Thanks) for your patience and understanding.
Мне нужно немного вашего терпения. = I need a (little|bit) [of] your patience. | I need a little bit of your patience. | I need some of your patience.
# unfortunately
К сожалению, мы не можем этого сделать. = Unfortunately, we cannot do (that|this|it).
К сожалению, ваш заказ задерживается. = Unfortunately, your order is delayed. | Unfortunately, your order has been delayed.
К сожалению, у меня нет этой информации. = Unfortunately, I do not have (this|that) information. | Unfortunately, I have no such information.
# happy to help
Я рад(а) помочь. = I am happy to help [you].
Мы всегда рады помочь вам. = We are always happy to help [you].
Я буду рад(а) помочь вам с заказом. = I will be happy to help you with (your|the) order. | I would be happy to help you with (your|the) order.
# certainly
Конечно, я могу это сделать. = Certainly, I can do (that|this|it). | I can certainly do (that|this|it).
Конечно! Я сейчас проверю. = Certainly! I will check [it] [right] now. | Certainly! Let me check [it] [right] now. | Certainly! I am checking [it] [right] now.
Мы, безусловно, поможем вам. = We will certainly help you. | Certainly, we will help you. = Certainly обычно стоит после will.
# of course
Конечно, я помогу вам. = Of course, I will help you. | Of course I can help you.
Конечно, вы можете изменить адрес. = Of course, you can change (the|your) address.
Конечно! Одну минуту, пожалуйста. = Of course! (One|Just a|Just one) (minute|moment), please.
# glad
Я рад(а) это слышать. = I am glad to hear (that|this|it).
Я рад(а), что это работает. = I am glad [that] (it|this) works. | I am glad [that] (it|this) is working.
Мы рады, что вы с нами. = We are glad [that] you are with us. | We are glad to have you with us.
# concern
Я понимаю ваше беспокойство. = I understand your (concern|concerns).
У вас есть другие вопросы или опасения? = Do you have any other questions or concerns? | Do you have other questions or concerns?
Спасибо, что поделились своим беспокойством. = (Thank you|Thanks) for sharing your (concern|concerns). = После for глагол с -ing: for sharing.
# assure
Я уверяю вас, что ваши деньги в безопасности. = I assure you [that] your money is safe. | I can assure you [that] your money is safe. = Money — единственное число: money is.
Могу вас заверить, мы работаем над этим. = I can assure you [that] we are working on (it|this|that).
Я заверил(а) клиента, что мы поможем. = I assured the customer [that] we (would|will) help.
# recommend
Я рекомендую этот план. = I recommend this plan.
Что вы рекомендуете? = What do you recommend? | What would you recommend?
Мы рекомендуем обновить приложение. = We recommend updating the app. | We recommend [that] you update the app. | We recommend you to update the app. = После recommend глагол с -ing: recommend updating.
# kindly
Будьте любезны, подождите минуту. = Kindly wait (a|one|for a|for one) (minute|moment).
Будьте любезны, пришлите нам ваш чек. = Kindly send us your receipt. | Kindly send us the receipt. | Kindly send your receipt to us.
Любезно просим проверить ваш email. = Kindly check your email. | We kindly ask you to check your email.
# check
Позвольте мне проверить это для вас. = Let me check (that|this|it) for you. = После let me глагол без to.
Я проверяю ваш заказ прямо сейчас. = I am checking your order right now. | I am checking your order now. | Right now I am checking your order.
Вы проверили папку «Спам»? = Did you check (your|the) spam folder? | Have you checked (your|the) spam folder?
# confirm
Не могли бы вы подтвердить ваш адрес? = (Could|Can|Would) you [please] confirm your address?
Я подтвердил(а) ваш заказ. = I (confirmed|have confirmed) your order.
Он подтверждает оплату. = He confirms the payment. | He is confirming the payment.
# provide
Пожалуйста, предоставьте номер заказа. = Please provide (your|the|an) order number.
Не могли бы вы предоставить больше информации? = (Could|Can|Would) you [please] provide [me with|us with] more (information|details)? = Information не бывает во множественном числе.
Мы предоставляем поддержку 24/7. = We provide 24/7 support. | We provide support 24/7.
# send
Я отправлю вам ссылку. = I will send you (a|the) link. | I will send (a|the) link to you.
Я отправил(а) вам email час назад. = I sent you an email (an|one) hour ago. | I sent an email to you (an|one) hour ago. = Send — sent: неправильный глагол.
Они отправляют заказы каждый день. = They send orders every day. | They (send out|ship) orders every day.
# resolve
Мы решим эту проблему сегодня. = We will (resolve|solve|fix) this (issue|problem) today. | Today we will (resolve|solve|fix) this (issue|problem).
Ваша проблема решена. = Your (issue|problem) is (resolved|solved|fixed). | Your (issue|problem) has been (resolved|solved|fixed).
Сколько времени нужно, чтобы решить это? = How long (does|will) it take to (resolve|solve|fix) (this|it|that)?
# contact
Спасибо, что связались с нами. = (Thank you|Thanks) for contacting us. = После for глагол с -ing: for contacting.
Вы можете связаться с нами в любое время. = You can contact us (at any time|any time|anytime).
Он связался с банком вчера. = He contacted (the|his) bank yesterday. | Yesterday he contacted (the|his) bank.
# explain
Я объясню вам, как это работает. = I will explain [to you] how (it|this) works. = Explain to you, а не explain you.
Не могли бы вы объяснить проблему? = (Could|Can|Would) you [please] explain the (problem|issue)?
Она объяснила мне правила. = She explained the (rules|policy|policies) to me. = Объяснить кому-то — explain to me.
# follow
Пожалуйста, следуйте этим шагам. = Please follow these steps.
Я следовал(а) вашим инструкциям. = I followed your instructions. | I have followed your instructions.
Перейдите по ссылке в письме. = Follow the link in the (email|letter|message). | Click [on] the link in the (email|message).
# attach
Я прикрепил(а) файл. = I (attached|have attached) (the|a) file.
Не могли бы вы прикрепить фото? = (Could|Can|Would) you [please] attach a (photo|picture)? | (Could|Can|Would) you [please] attach the (photo|picture)?
Счёт прикреплён к этому письму. = The (invoice|bill) is attached to this (email|message|letter).
# forward
Я перешлю ваше письмо нашей команде. = I will forward your (email|message|letter) to our team.
Он переслал мне ваше сообщение. = He forwarded me your message. | He forwarded your message to me. | He has forwarded your message to me.
Не могли бы вы переслать этот email мне? = (Could|Can|Would) you [please] forward (this|that) email to me? | (Could|Can|Would) you [please] forward me (this|that) email?
# receive
Вы получили мой email? = Did you (receive|get) my email? | Have you (received|got) my email?
Вы получите письмо через 5 минут. = You will (receive|get) an (email|message) in 5 minutes. | You will (receive|get) (a letter|the email) in 5 minutes. = «Через» о будущем — in: in 5 minutes.
Она получила заказ сегодня. = She (received|got) (the|her) order today. | She has (received|got) (the|her) order today.
# require
Этот план не требует кредитной карты. = This plan does not require a credit card.
Нам требуется ваш номер заказа. = We require your order number. | Your order number is required.
Приложение требует обновления. = The app requires an update.
# process
Мы обрабатываем ваш возврат. = We are processing your refund.
Ваш платёж обработан. = Your payment is processed. | Your payment has been processed. | Your payment was processed.
Обработка заказа занимает 2 дня. = It takes 2 days to process (an|the|your) order. | Processing (an|the|your) order takes 2 days. | Order processing takes 2 days.
# replace
Мы заменим сломанный товар. = We will replace the broken (item|product).
Вы хотите вернуть деньги или заменить товар? = (Do you want|Would you like) (a refund|to get a refund) or [to] (replace the item|a replacement)? | (Do you want|Would you like) a refund or to replace the item?
Они заменили мой телефон. = They (replaced|have replaced) my phone.
# notice
Я заметил(а) ошибку в вашем адресе. = I (noticed|have noticed) (a mistake|an error|a typo) in your address.
Когда вы заметили проблему? = When did you notice the (problem|issue)? = После did глагол в начальной форме: notice.
Мы не заметили этого. = We did not notice (it|that|this).
# as soon as possible
Мы ответим как можно скорее. = We will (reply|answer|respond) as soon as possible.
Пожалуйста, пришлите это как можно скорее. = Please send (it|this|that) as soon as possible.
Я решу это как можно скорее. = I will (resolve|solve|fix) (it|this|that) as soon as possible.
# within 24 hours
Мы ответим вам в течение 24 часов. = We will (reply to|answer|respond to) you within 24 hours. | We will get back to you within 24 hours.
Вы получите возврат в течение 24 часов. = You will (receive|get) (a|the|your) refund within 24 hours.
Он ответил в течение 24 часов. = He (replied|answered|responded) within 24 hours.
# business days
Это займёт 3 рабочих дня. = It will take (3|three) business days. | This will take (3|three) business days.
Доставка занимает 5–7 рабочих дней. = [The] (delivery|shipping) takes (5-7|5 to 7) business days.
Суббота — не рабочий день. = Saturday is not a business day. = В единственном числе: a business day.
# currently
В данный момент мы проверяем ваш запрос. = We are currently checking your request. | Currently, we are checking your request. = Currently обычно стоит после am / is / are.
Сейчас товара нет в наличии. = The item is currently out of stock. | Currently, the item is out of stock.
Сейчас я работаю над вашим тикетом. = I am currently working on your ticket. | Currently, I am working on your ticket.
# already
Я уже отправил(а) его. = I (have already sent|already sent) it. | I have sent it already.
Ваш заказ уже в пути. = Your order is already on (the|its) way.
Вы уже попробовали это? = Have you already tried (this|it|that)? | Did you already try (this|it|that)? | Have you tried (this|it|that) already?
# yet
Я ещё не получил(а) ответ. = I (have not|did not) (received|receive|got|get) (an answer|a reply|a response|the answer|the reply) yet. = Yet ставим в конец отрицания.
Ваш заказ ещё не отправлен. = Your order (has not been|is not|was not) (shipped|sent) yet.
Вы уже проверили почту? = Have you checked your email yet? | Did you check your email yet? | Have you already checked your email? = «Уже» в вопросе — yet в конце.
# still
Я всё ещё жду. = I am still waiting.
Проблема всё ещё там? = Is the (problem|issue) still there?
Это всё ещё не работает. = It still does not work. | It is still not working. | This still does not work. = Still стоит перед does not: still does not work.
# meanwhile / in the meantime
Тем временем попробуйте другой браузер. = (Meanwhile|In the meantime), try (another|a different) browser.
Тем временем я проверю ваш заказ. = (Meanwhile|In the meantime), I will check your order.
Тем временем вы можете использовать сайт. = (Meanwhile|In the meantime), you can use the website.
# however
Однако мы можем предложить вам скидку. = However, we can (offer|give) you a discount.
Доставка бесплатная. Однако она медленная. = Shipping is free. However, it is slow. | The shipping is free. However, it is slow. | Delivery is free. However, it is slow.
Однако я могу помочь вам с этим. = However, I can help you with (that|this|it).
# also
Я также отправил(а) вам email. = I (have also sent|also sent) you an email.
Вы также можете позвонить нам. = You can also call us. = Also ставим после can: can also.
Мне также нужен ваш номер телефона. = I also need your phone number.
# then
Откройте приложение, затем нажмите «Настройки». = Open the app, [and] then (click|press|tap) [on] Settings.
Сначала выйдите, затем войдите снова. = First, log out, [and] then log in again. | First log out, [and] then log back in.
Затем введите код. = Then enter the code.
# after that
После этого перезапустите приложение. = After that, restart the app.
После этого вы получите email. = After that, you will (receive|get) an email.
Что случилось после этого? = What happened after that? = Вопрос к подлежащему, поэтому без did.
# right now
Я проверяю это прямо сейчас. = I am checking (it|this|that) right now. | Right now I am checking (it|this|that).
Прямо сейчас все операторы заняты. = All (agents|operators) are busy right now. | Right now all (agents|operators) are busy. | All our agents are busy right now.
Вы можете сделать это прямо сейчас? = (Can|Could) you do (it|this|that) right now?
# later
Я напишу вам позже. = I will (write to|write|message|text) you later.
Пожалуйста, попробуйте ещё раз позже. = Please try again later.
Мы можем поговорить позже? = (Can|Could|May) we (talk|speak) later?
# by the end of the day
Я отвечу к концу дня. = I will (reply|answer|respond) by the end of the day.
Это будет готово к концу дня. = (It|This) will be ready by the end of the day. = «К какому-то сроку» — by.
Мы исправим это к концу дня. = We will fix (it|this|that) by the end of the day. | We will (resolve|solve) (it|this|that) by the end of the day.
`;
window.SENTENCES = {};
{
  let word = null;
  for (const raw of window.SENTENCES_TEXT.split("\n")) {
    const line = raw.trim();
    if (!line) continue;
    if (line.startsWith("# ")) { word = line.slice(2); window.SENTENCES[word] = []; continue; }
    const p = line.split(" = ").map(s => s.trim());
    window.SENTENCES[word].push(p[2] ? { ru: p[0], en: p[1], note: p[2] } : { ru: p[0], en: p[1] });
  }
}
