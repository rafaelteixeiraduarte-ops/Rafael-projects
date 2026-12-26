#!/usr/bin/env bash
# Instala a voz grátis Kokoro (Apache 2.0) fora do repositório, em ~/.cache/kokoro-voz (~400 MB).
set -euo pipefail
DIR="${KOKORO_VOZ_DIR:-$HOME/.cache/kokoro-voz}"; NOME=kokoro-multi-lang-v1_0
mkdir -p "$DIR"; cd "$DIR"
[ -x venv/bin/python ] || python3 -m venv venv
venv/bin/python -c "import pkg_resources,onnxruntime,phonemizer,espeakng_loader,pyworld,scipy" 2>/dev/null || \
  venv/bin/pip install -q numpy scipy onnxruntime phonemizer-fork espeakng-loader pyworld "setuptools<81"
if [ ! -f "$NOME/voices.bin" ] || [ ! -f "$NOME/.ok" ]; then
  curl -fSL --retry 3 -sS -o modelo.tar.bz2 "https://github.com/k2-fsa/sherpa-onnx/releases/download/tts-models/$NOME.tar.bz2"
  tar xjf modelo.tar.bz2 && rm modelo.tar.bz2 && touch "$NOME/.ok"
fi
echo "Voz pronta em $DIR"
