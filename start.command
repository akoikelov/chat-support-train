#!/bin/bash
# Запуск тренажёра через локальный сервер (нужен для микрофона в некоторых браузерах)
cd "$(dirname "$0")"
PORT=8765
( sleep 1; open "http://localhost:$PORT/index.html" ) &
python3 -m http.server $PORT
