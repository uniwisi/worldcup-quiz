# 部署到 GitHub Pages

## 一键推送（需先在 GitHub 网页创建空仓库）

1. 打开 https://github.com/new
2. 仓库名填：`worldcup-quiz`
3. 选 **Public**，不要勾选 README / .gitignore
4. 创建后在本目录执行：

```powershell
cd "f:\胡华健\explore\worldcup-quiz"
git remote add origin https://github.com/huajian0222/worldcup-quiz.git
git push -u origin main
```

> 若 GitHub 用户名不是 `huajian0222`，请把上面 URL 里的用户名改成你的。

## 开启 GitHub Pages

推送成功后：

1. 仓库 → **Settings** → **Pages**
2. **Source** 选 **GitHub Actions**
3. 等 Actions 跑完（约 1–2 分钟）

访问地址：**https://huajian0222.github.io/worldcup-quiz/**

## 若 push 时要登录

- 用户名：你的 GitHub 用户名
- 密码：使用 [Personal Access Token](https://github.com/settings/tokens)（不是账号密码）

Token 权限勾选：`repo`
