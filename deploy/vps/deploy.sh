#!/usr/bin/env bash
# Déploie (ou met à jour) le site sur le VPS derrière le proxy Caddy commun.
# Usage, depuis la racine du projet :  bash deploy/vps/deploy.sh [hôte-ssh] [url-publique]
set -euo pipefail

HOST="${1:-mohvps}"
SITE_URL="${2:-https://peka.baarasoftbymoh.com}"
REMOTE_DIR=/opt/peka-web

echo "→ Build pour $SITE_URL"
VITE_SITE_URL="$SITE_URL" npm run build

echo "→ Envoi des fichiers vers $HOST:$REMOTE_DIR"
ssh "$HOST" "mkdir -p $REMOTE_DIR/dist.nouveau"
tar -C build/client -czf - . | ssh "$HOST" "tar -C $REMOTE_DIR/dist.nouveau -xzf -"
scp -q deploy/vps/compose.yml deploy/vps/nginx.conf "$HOST:$REMOTE_DIR/"

echo "→ Bascule de la version (l'ancienne est gardée dans dist.precedent)"
ssh "$HOST" "cd $REMOTE_DIR && rm -rf dist.precedent && { [ -d dist ] && mv dist dist.precedent || true; } && mv dist.nouveau dist && docker compose up -d && docker compose restart peka-web >/dev/null"

echo "→ Proxy Caddy (validé avant rechargement ; en cas d'erreur l'ancien fichier est remis)"
CADDY="docker compose -f /opt/proxy/compose.yml exec -T caddy caddy"
scp -q deploy/vps/peka-web.caddy "$HOST:/tmp/peka-web.caddy"
ssh "$HOST" "set -e; S=/opt/proxy/sites/peka-web.caddy
  [ -f \$S ] && cp \$S /tmp/peka-web.caddy.precedent || rm -f /tmp/peka-web.caddy.precedent
  install -m 644 /tmp/peka-web.caddy \$S
  if $CADDY validate --config /etc/caddy/Caddyfile >/dev/null 2>&1; then
    $CADDY reload --config /etc/caddy/Caddyfile
  else
    if [ -f /tmp/peka-web.caddy.precedent ]; then mv /tmp/peka-web.caddy.precedent \$S; else rm -f \$S; fi
    echo 'Configuration Caddy invalide : fichier précédent restauré.' >&2; exit 1
  fi"

echo "✓ En ligne : $SITE_URL"
