#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
岭南慢行 · 发布到 GitHub Pages（只依赖 Python 3.8+ 标准库）

用法：
    GITHUB_TOKEN=ghp_xxx python3 publish.py --owner 你的用户名 --repo lingnan-slow-walks

会做四件事：
    1. 创建公开仓库（已存在则复用）
    2. 通过 Git Data API 一次性上传全部文件
    3. 开启 GitHub Pages（main 分支 / 根目录）
    4. 打印访问地址
"""
import argparse, base64, json, os, sys, time, urllib.request, urllib.error

API = "https://api.github.com"


def req(method, path, token, body=None, raw=False):
    url = path if path.startswith("http") else API + path
    data = None
    headers = {
        "Authorization": "Bearer " + token,
        "Accept": "application/vnd.github+json",
        "X-GitHub-Api-Version": "2022-11-28",
        "User-Agent": "lingnan-slow-walks-publisher",
    }
    if body is not None:
        data = json.dumps(body).encode("utf-8")
        headers["Content-Type"] = "application/json"
    r = urllib.request.Request(url, data=data, headers=headers, method=method)
    try:
        with urllib.request.urlopen(r, timeout=90) as resp:
            payload = resp.read()
            return payload if raw else (json.loads(payload) if payload else {})
    except urllib.error.HTTPError as e:
        detail = e.read().decode("utf-8", "replace")[:400]
        raise SystemExit("HTTP %s %s\n%s" % (e.code, path, detail))


def collect(root, skip_dirs):
    files = []
    for dirpath, dirnames, filenames in os.walk(root):
        dirnames[:] = [d for d in dirnames if d not in skip_dirs]
        for fn in filenames:
            if fn == ".DS_Store":
                continue
            full = os.path.join(dirpath, fn)
            rel = os.path.relpath(full, root).replace(os.sep, "/")
            if rel in ("publish.sh", "publish.py"):
                continue
            files.append((rel, full))
    return sorted(files)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--owner", default="", help="GitHub 用户名（留空则自动从令牌推断）")
    ap.add_argument("--repo", default="lingnan-slow-walks")
    ap.add_argument("--branch", default="main")
    ap.add_argument("--dir", default=os.path.dirname(os.path.abspath(__file__)))
    ap.add_argument("--message", default="Publish: 岭南慢行 · 手帐版主站")
    args = ap.parse_args()

    token = os.environ.get("GITHUB_TOKEN") or os.environ.get("GH_TOKEN")
    if not token:
        raise SystemExit("缺少 GITHUB_TOKEN 环境变量")
    owner, repo, branch = args.owner, args.repo, args.branch
    if not owner:
        me = req("GET", "/user", token)
        owner = me.get("login", "")
        print("· 令牌所属账号:", owner)

    print("· 检查 / 创建仓库", owner + "/" + repo)
    try:
        info = req("GET", "/repos/%s/%s" % (owner, repo), token)
        print("  仓库已存在，沿用")
    except SystemExit:
        info = req("POST", "/user/repos", token, {
            "name": repo, "private": False, "auto_init": True,
            "description": "给岭南大学学生的反套路找饭搭子与散步地图（零依赖静态站）",
            "has_pages": True,
        })
        print("  已创建公开仓库")

    base = req("GET", "/repos/%s/%s/git/ref/heads/%s" % (owner, repo, branch), token)["object"]["sha"]
    tree = req("GET", "/repos/%s/%s/git/commits/%s" % (owner, repo, base), token)["tree"]

    files = collect(args.dir, {".git", "qa", "scripts", "__pycache__"})
    print("· 上传 %d 个文件" % len(files))
    entries = []
    for i, (rel, full) in enumerate(files, 1):
        with open(full, "rb") as f:
            blob = req("POST", "/repos/%s/%s/git/blobs" % (owner, repo), token,
                       {"content": base64.b64encode(f.read()).decode("ascii"), "encoding": "base64"})
        entries.append({"path": rel, "mode": "100644", "type": "blob", "sha": blob["sha"]})
        print("  [%d/%d] %s" % (i, len(files), rel))

    new_tree = req("POST", "/repos/%s/%s/git/trees" % (owner, repo), token,
                   {"base_tree": tree["sha"], "tree": entries})
    commit = req("POST", "/repos/%s/%s/git/commits" % (owner, repo), token,
                 {"message": args.message, "tree": new_tree["sha"], "parents": [base]})
    req("PATCH", "/repos/%s/%s/git/refs/heads/%s" % (owner, repo, branch), token,
        {"sha": commit["sha"]})
    print("· 提交完成", commit["sha"][:10])

    try:
        req("GET", "/repos/%s/%s/pages" % (owner, repo), token)
        print("· Pages 已开启")
    except SystemExit:
        req("POST", "/repos/%s/%s/pages" % (owner, repo), token,
            {"source": {"branch": branch, "path": "/"}})
        print("· Pages 已开启")

    url = "https://%s.github.io/%s/" % (owner, repo)
    print()
    print("完成。稍等 1–2 分钟部署后访问：")
    print("  " + url)


if __name__ == "__main__":
    main()
