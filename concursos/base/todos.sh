#!/bin/bash
# Gera de novo todos os PDFs. Uso: bash concursos/base/todos.sh
cd "$(dirname "$0")/../.." && for m in concursos/*/*/modulo.html; do node concursos/base/gerar.cjs "$(dirname "$m")" || falhou=1; done; exit ${falhou:-0}
