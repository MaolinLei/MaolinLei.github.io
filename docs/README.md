# Maolin Lei 个人学术主页

双击 `index.html` 即可在浏览器中预览。项目是静态网页，无需安装依赖。

- 在 `index.html` 修改简介、项目、论文及联系方式。新增论文时，在 `id="publications"` 的列表中复制一条 `<li>`，再修改文字和链接。
- 更新 News 时，在 `id="news"` 的列表顶部复制一条 `<li>`，修改 `datetime`、显示的日期和正文，并添加对应的论文或活动官网链接。
- 在 `styles.css` 顶部的 `:root` 调整配色和字体。页面会根据屏幕宽度切换双栏和单栏。
- 项目图片和本地演示视频放在 `assets/`。更换图片时，在 `index.html` 中一起更新图片路径、替代文字及来源署名。

线上版由 GitHub Pages 从 [MaolinLei.github.io 的 `master` 分支 `docs/` 目录](https://github.com/MaolinLei/MaolinLei.github.io/tree/master/docs)发布。更新线上版时，把修改同步到该目录，再提交并推送。
