#!/usr/bin/env bash
# Baixa o OpenMontage (AGPL-3.0) em openmontage/, fora do Git deste projeto, e liga a voz grátis nele.
set -euo pipefail
cd "$(dirname "$0")/.."
VERSAO=cdf36a075870201b164c1d865c00dbf7243c9ac0   # versão testada
if [ ! -d openmontage/.git ]; then
  git init -q openmontage
  git -C openmontage remote add origin https://github.com/OpenMontageInc/OpenMontage.git
fi
if [ "$(git -C openmontage rev-parse -q --verify HEAD || true)" != "$VERSAO" ]; then
  git -C openmontage fetch -q --depth 1 origin "$VERSAO"
  git -C openmontage checkout -q FETCH_HEAD
fi
bash .claude/skills/voz-gratis/scripts/instalar.sh &
VOZ=$!
( cd openmontage
  [ -x .venv/bin/python ] || python3 -m venv .venv
  .venv/bin/pip install -q --disable-pip-version-check -r requirements.txt ) &
PY=$!
[ -d openmontage/remotion-composer/node_modules ] || ( cd openmontage/remotion-composer && npm ci --no-audit --no-fund --silent )
wait $VOZ; wait $PY
cp .claude/skills/openmontage/kokoro_tts.py openmontage/tools/audio/kokoro_tts.py
echo "OpenMontage pronto em openmontage/"
