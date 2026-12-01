#!/usr/bin/env bash
# Update the live site on the VPS (edscriptacademy.com).
# Run on the server:  cd /home/edscriptacademy.com/edscript && ./deploy.sh
# Only touches this site: pulls the latest code, rebuilds, restarts the "edscript" PM2 process.
# .env (mail password) and server/data (saved form submissions) are git-ignored, so they are kept.
set -euo pipefail

cd "$(dirname "$0")"

echo "==> Pulling latest code"
git pull --ff-only

echo "==> Installing packages"
npm run install:all --silent

echo "==> Building the site"
npm run build --silent

echo "==> Restarting edscript (other PM2 apps are not touched)"
pm2 restart edscript --update-env
pm2 save >/dev/null

echo "==> Health check"
sleep 2
if curl -fsS "http://localhost:${PORT:-5055}/api/health"; then
  echo
  echo "Done: https://edscriptacademy.com is updated."
else
  echo
  echo "Health check failed. See: pm2 logs edscript --lines 30 --nostream" >&2
  exit 1
fi
