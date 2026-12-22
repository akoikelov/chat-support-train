#!/bin/bash
# Запускает приложение (Rails API + React) для разработки.
# Бэкенд: http://localhost:3000, приложение: http://localhost:5173
cd "$(dirname "$0")"
set -e
( cd backend && bundle install --quiet && bin/rails db:prepare && bin/rails db:seed )
( cd frontend && [ -d node_modules ] || npm install )
( cd backend && bin/rails server -p 3000 ) &
RAILS=$!
trap 'kill $RAILS 2>/dev/null' EXIT
sleep 3
( sleep 2 && open http://localhost:5173 ) &
cd frontend && npm run dev
