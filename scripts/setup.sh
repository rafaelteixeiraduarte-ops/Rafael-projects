#!/usr/bin/env bash
# Prepara o ambiente para criar vídeos: dependências do Node e FFmpeg.
set -e

cd "$(dirname "$0")/.."

if ! command -v ffmpeg >/dev/null 2>&1; then
  echo "Instalando FFmpeg..."
  if command -v sudo >/dev/null 2>&1; then
    sudo apt-get update -y && sudo apt-get install -y ffmpeg
  else
    apt-get update -y && apt-get install -y ffmpeg
  fi
fi

if [ ! -d node_modules ]; then
  echo "Instalando dependências do Node..."
  npm install
fi

echo "Pronto: $(ffmpeg -version | head -1)"
echo "Node $(node -v)"
