#!/usr/bin/env bash
# 一键发布到 GitHub Pages
#
# 用法 A（有 gh CLI，推荐）：
#     gh auth login
#     ./publish.sh 你的用户名 lingnan-slow-walks
#
# 用法 B（只有令牌）：
#     GITHUB_TOKEN=ghp_xxx ./publish.sh 你的用户名 lingnan-slow-walks
set -euo pipefail
cd "$(dirname "$0")"
OWNER="${1:-}"
REPO="${2:-lingnan-slow-walks}"

if [ -z "$OWNER" ]; then
  echo "用法: ./publish.sh <你的GitHub用户名> [仓库名，默认 lingnan-slow-walks]"
  exit 1
fi

if command -v gh >/dev/null 2>&1 && gh auth status >/dev/null 2>&1; then
  echo "· 使用 gh CLI"
  if gh repo view "$OWNER/$REPO" >/dev/null 2>&1; then
    echo "· 仓库已存在，沿用"
  else
    gh repo create "$OWNER/$REPO" --public --source=. --remote=origin \
      --description "给岭南大学学生的反套路找饭搭子与散步地图" >/dev/null
    echo "· 已创建公开仓库"
  fi
  git add -A
  git -c user.name="lingnan-publisher" -c user.email="noreply@github.com" \
      commit -q -m "Publish: 岭南慢行 · 手帐版主站" || true
  git push -q origin HEAD:main 2>/dev/null || git push -q "https://github.com/$OWNER/$REPO.git" HEAD:main
  gh api -X POST "repos/$OWNER/$REPO/pages" -f "source[branch]=main" -f "source[path]=/" >/dev/null 2>&1 || echo "· Pages 可能已开启"
  echo "完成：https://$OWNER.github.io/$REPO/"
else
  echo "· 使用 publish.py（需要 GITHUB_TOKEN 环境变量）"
  python3 publish.py --owner "$OWNER" --repo "$REPO"
fi