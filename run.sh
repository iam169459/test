#!/bin/bash

# ─────────────────────────────────────────────
#  Rifah Software House — Dev Server Runner
# ─────────────────────────────────────────────

HOST=${HOST:-"0.0.0.0"}
PORT=${PORT:-3000}

echo ""
echo "  🚀 Starting Rifah Software House Dev Server"
echo "  ─────────────────────────────────────────"
echo "  Host : $HOST"
echo "  Port : $PORT"
echo "  URL  : http://localhost:$PORT"
echo "  ─────────────────────────────────────────"
echo ""

# Change to project directory (in case script is run from elsewhere)
cd "$(dirname "$0")"

# Install dependencies if node_modules is missing
if [ ! -d "node_modules" ]; then
  echo "  📦 node_modules not found. Running npm install..."
  npm install
fi

# Start Vite dev server
HOST=$HOST PORT=$PORT npx vite --port=$PORT --host=$HOST
