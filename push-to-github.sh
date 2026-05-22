#!/bin/bash
# Загрузка на GitHub. Токен вводится один раз в терминале (не сохраняется в файлах).
set -e
cd "$(dirname "$0")"

if [ -z "$GITHUB_TOKEN" ]; then
  echo "Вставь токен GitHub (ghp_... или github_pat_...) и нажми Enter:"
  read -rs GITHUB_TOKEN
  echo
fi

git push "https://tretyakovvv:${GITHUB_TOKEN}@github.com/tretyakovvv/Dream-Build.git" main --force

echo ""
echo "Готово: https://github.com/tretyakovvv/Dream-Build"
