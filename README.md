# 王汉杰的个人学术主页

使用 React 18、Vite、React Router 6 和 Tailwind CSS 3。

## 本地开发

在项目根目录运行 `npm ci`，然后运行 `npm run dev`。用 `npm run build` 生成 dist，运行 `npm run preview` 检查构建结果。

## 更新内容

- src/pages/Home.jsx 中的 sections 控制区块顺序、导航和中英文标题。
- src/components/Hero.jsx 管理山景、姓名和简介，About.jsx 管理教育背景和照片。图片放在 public/images。
- src/components/News.jsx 中的 updates 按年月倒序维护动态，默认展示前三条，可展开全部。
- src/components/Research.jsx 的 archive 按课题、论文和阅读笔记分组。向对应 items 数组添加 `{ title: ['中文标题', 'English title'], url: 'https://...' }`。url 可省略，没有条目时展示英文寄语，有内容后自动切换为研究目录。论文预留框与页脚共用 public/images/ridges.webp。
- Projects.jsx 中用 img 和 before 分别指定新版和旧版截图，省略 before 即显示单张图片。关于我到研究区的过渡图为 public/images/mist.webp。
- src/components/Contact.jsx 统一管理首屏和页脚的学校邮箱及 GitHub。
- src/assets/css/global.css 中的变量控制明暗主题。浏览器本地保存语言和配色偏好。

## GitHub Pages 发布

正式网址为 https://heyjwang.github.io/ 。公开仓库 heyjwang/heyjwang.github.io 的 main 保存源码，Pages 从 gh-pages 根目录发布。仅更新 main 不会更改线上内容。

在公开仓库的 main 工作区运行 npm ci 后，可以用以下命令在独立目录构建和发布。请选用尚不存在的临时目录，避免带入旧文件。

```sh
npm run build -- --outDir ../heyjwang-site-build
git clone --single-branch --branch gh-pages --no-checkout https://github.com/heyjwang/heyjwang.github.io.git ../heyjwang-site-publish
git -C ../heyjwang-site-publish restore --source=HEAD --worktree .nojekyll
git -C ../heyjwang-site-publish --work-tree=../heyjwang-site-build add -f -A
git -C ../heyjwang-site-publish add -f .nojekyll
git -C ../heyjwang-site-publish diff --cached --stat
git -C ../heyjwang-site-publish commit -m "Update homepage"
git -C ../heyjwang-site-publish push origin gh-pages
```

在 Actions 中查看 pages build and deployment 结果，随后检查首页、/#research 和 /#contact。预留的自定义工作流仅在 Pages 来源切换到 GitHub Actions 后手动运行。

## 部署至 Vercel

1. 将需要发布的版本推送到 GitHub。
2. 在 Vercel 选择 Add New → Project，授权并导入对应仓库。
3. 选择 Vite，根目录为仓库根目录，构建命令为 `npm run build`，输出目录为 `dist`，点击 Deploy。
4. 后续生产分支推送会触发正式部署，其他分支可用于预览。vercel.json 将 SPA 路由回退至首页。上线后检查 /#research、/blog 刷新和图片加载。
