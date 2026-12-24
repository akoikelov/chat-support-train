# Chat Support English: тренажёр (Rails + React)

Тренажёр английского для работы в чат-поддержке и собеседований на Upwork: уровень Elementary, объяснения по-русски, практика на английском.

В папке две версии:

- **Веб-приложение** (`backend/` + `frontend/`): аккаунты, прогресс в базе (один и тот же на телефоне и компьютере), контент в базе с админкой, аналитика. Деплоится на Fly.io.
- **Офлайн-версия** (`index.html`, `js/`, `css/`): открывается двойным кликом, без интернета. Прогресс хранится только в браузере.

```
backend/    Rails 8.1 API: аккаунты, прогресс, контент, админка, события
frontend/   React 19 + TypeScript + Vite
  src/legacy/trainer.js   экраны тренажёра (перенесены из офлайн-версии)
  src/legacy/bridge.ts    подключает их к React: контент из базы, прогресс в аккаунте
js/ css/ index.html       офлайн-версия; js/data-*.js — исходный контент
tools/export-content.js   переносит js/data-*.js в backend/db/content/content.json
Dockerfile.fly, fly.toml  хостинг на Fly.io
docker-compose.yml        запуск в Docker на своём компьютере
```

## Интерфейс «Meow English»

Розовый интерфейс с Мими, девочкой в шапке-котике, которая учится вместе с учеником.

- `frontend/src/lib/pet.ts`: XP, серия дней, задания на сегодня, цены и подарки (`CATALOG`), реплики Мими. Всё хранится в прогрессе ученика (`pet`), поэтому синхронизируется между устройствами. За пропуски ничего не отнимается.
- `frontend/src/components/CatGirl.tsx`: рисунок Мими (SVG), эмоции и одежда. `Scene.tsx`: её комната. `Overlays.tsx`: реплики, окно награды, «I missed you».
- `frontend/src/screens/`: `Home`, `Lessons`, `Progress`, `Rewards`. Упражнения остались в `src/legacy/trainer.js` и сообщают Мими о результатах.
- `frontend/src/styles/meow.css`: цвета и стиль. `frontend/src/lib/wordArt.ts`: картинки для карточек слов.

## Разделы

План на 4 недели, лента в стиле Instagram, лексика (120 слов), фразы для чата, грамматика (12 тем с устойчивыми фразами), программы поддержки (Zendesk, Intercom, Gorgias…), ролевые чаты с клиентами (10), собеседование голосом и мок-интервью, скорость печати, шаблоны для Upwork, финальный экзамен на 100 баллов.

## Запуск для разработки

Нужны Ruby 3.3 (`brew install rbenv && rbenv install 3.3.6`) и Node.js 20+ (`brew install node`).

Двойной клик по `start-dev.command`: поставит зависимости, создаст базу, загрузит контент и откроет http://localhost:5173.

Вручную:

```bash
cd backend && bundle install && bin/rails db:prepare db:seed && bin/rails server -p 3000
cd frontend && npm install && npm run dev        # во втором окне терминала
```

Администратор: `cd backend && EMAIL=you@example.com PASSWORD=пароль bin/rails admin:create`. После входа появится пункт «🛠 Админка».

## Запуск в Docker

Нужен только Docker Desktop: Ruby и Node ставить не надо.

```bash
cp .env.example .env      # впишите SECRET_KEY_BASE (openssl rand -hex 64)
docker compose up --build -d --remove-orphans
```

Приложение откроется на http://localhost:8090 (порт меняется в `.env`, переменная `PORT`). База своя: аккаунты и прогресс с сайта сюда не попадают.

- `backend`: Rails, наружу не открыт. `frontend`: собранный React в nginx, который передаёт `/api` в backend. На Fly.io то же самое собрано в один образ (`Dockerfile.fly`).
- База хранится в томе `db` и переживает перезапуск и пересборку. `docker compose down -v` удалит её вместе с прогрессом.
- Администратор: впишите `ADMIN_EMAIL` и `ADMIN_PASSWORD` в `.env` и повторите `docker compose up -d`.
- Логи: `docker compose logs -f`. Консоль Rails: `docker compose exec backend bin/rails console`. Остановить: `docker compose down`.

## Хостинг на Fly.io

Один образ (`Dockerfile.fly`): Rails отдаёт и API, и собранное React-приложение. База SQLite лежит на диске Fly (`/app/storage`). Машина засыпает, когда никто не заходит, и просыпается за несколько секунд при первом заходе.

```bash
brew install flyctl
fly auth login
fly apps create chat-support-train            # имя → chat-support-train.fly.dev
fly volumes create data --size 1 --region fra -a chat-support-train
fly secrets set -a chat-support-train SECRET_KEY_BASE=$(openssl rand -hex 64) \
  ADMIN_EMAIL=you@example.com ADMIN_PASSWORD=пароль
fly deploy
```

- Обновить сайт: `fly deploy` из этой папки. Или через GitHub: при пуше в `master` workflow `.github/workflows/deploy.yml` деплоит сам, нужен секрет репозитория `FLY_API_TOKEN` (`fly tokens create deploy -a chat-support-train -x 8760h`).
- Логи: `fly logs`. Консоль: `fly ssh console -C "bin/rails console"`.
- Резервная копия базы: `fly ssh sftp get /app/storage/production.sqlite3`.
- При каждом старте сервер сам применяет миграции, загружает исходный контент и создаёт администратора из `ADMIN_EMAIL` / `ADMIN_PASSWORD`.

## Контент

Весь учебный материал хранится в таблице `content_items` (вид, ключ, порядок, JSON). Ученики видят только опубликованное.

- Править: Админка → «Контент» → ✏️. Сервер проверяет, что в JSON есть нужные поля.
- `bin/rails db:seed` можно запускать повторно: он обновит исходный контент, но не тронет то, что изменено в админке.
- Тренажёр хелпдеска: `js/data-helpdesk.js` (тикеты, шаблоны, база знаний), экран в `frontend/src/legacy/helpdesk.js`.
- Смена под давлением: `js/data-shift.js` (уровни, фразы клиентов, чаты), экран в `frontend/src/legacy/shift.js`.
- Подробные объяснения грамматики: `js/data-lessons.js` (формат описан в начале файла), поле `steps` у темы (`grammar`). Краткая `theory` из `js/data-grammar.js` и `js/data-chunks.js` показывается в конце урока как шпаргалка.
- Комиксы: `js/data-comics.js` (формат описан в начале файла), по одному на каждый день плана с новой лексикой или грамматикой. Экран — `frontend/src/screens/Comics.tsx`, картинки — `frontend/src/components/ComicArt.tsx`: если есть страница `frontend/src/comics/c01.png` … `c14.png` (промпты для них — `comics/prompts.md`), берутся её кадры, иначе позы героини из `frontend/src/comics/art`. `tools/export-content.js` не даст использовать слово или тему, которых к этому дню ещё не было.
- Мини-чаты к главам фраз: `js/data-minichats.js` (формат описан в начале файла). Попадают в главу (`phrases`, поле `chats`); экран — `miniChat` в `frontend/src/legacy/trainer.js`, ответы проверяет тот же `checkTranslation.ts`.
- Предложения для перевода: `js/data-sentences.js`, 3–5 на каждое слово, с темами грамматики в `{}` (предложение открывается, когда план дошёл до этих тем; день и грамматику дня считает `frontend/src/lib/plan.ts`) и допустимыми вариантами ответа. Проверяет их `frontend/src/lib/checkTranslation.ts` без внешних сервисов: сравнивает ответ с ближайшим вариантом и объясняет разницу. Ответы, которые ученик засчитал сам, приходят в аналитику событием `vocab.sentence_accept`: по ним можно дополнять варианты.
- Если вы поменяли `js/data-*.js`: `node tools/export-content.js && cp backend/db/content/content.json frontend/public/content-fallback.json && cd backend && bin/rails db:seed`.

## Прогресс и аналитика

- Вход по email и паролю обязателен. Прогресс сохраняется на сервере через 3 секунды после изменения и при закрытии вкладки. Без интернета приложение работает с копией на устройстве и досылает изменения позже.
- В профиле: смена имени и пароля, скачать / загрузить копию прогресса (можно перенести прогресс из офлайн-версии), выход на всех устройствах.
- Действия учеников (экраны, ответы, ролевые чаты, экзамены, лайки в ленте) сохраняются в таблицу `events`. Админка → «Аналитика»: ученики, активность по дням, удержание D1/D2/D7/D30, результаты экзаменов, выгрузка CSV.

## Проверка

```bash
cd backend && bin/rails test     # тесты API
cd frontend && npm run build     # проверка типов и сборка
```
