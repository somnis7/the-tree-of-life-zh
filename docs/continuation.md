# 《生命树》续篇简体中文

这份译文按 2026 年 12 月 6 日发布的普通模式 2.071.2 核对，覆盖动物、分类学、染色体、细胞核、物种、生态系统，一直到植物与生物量。原游戏作者为 pg132，续篇由 tzh391 维护，汉化由 somnis7 独立维护。[对应上游源码](https://github.com/tzh391/The-Modding-Tree/tree/01773cec2ed3ce22a3eafaed30d65920aa30837b/next)

## 在续篇原站接着玩

汉化站首页已内置续篇和中文显示。此前在作者的域名游玩时，请从那边的设置导出存档，再到汉化站导入；两个网站各自保存进度。[中文版入口](https://somnis7.github.io/the-tree-of-life-zh/)

用浏览器的用户脚本管理器安装 `continuation.user.js`，然后刷新原来的游戏标签页即可显示中文。临时查看英文可在网址末尾加上 `?lang=en`，中文入口使用 `?lang=zh-CN`。字号可用浏览器缩放调整。[续篇原站](https://tzh391.github.io/The-Modding-Tree/next/)

## 使用离线版

完整解压压缩包，打开根目录的 `index.html`。首次转入进度时，在原站设置中导出存档，回到离线版的「设置」选择「导入」。也可以把导出的文本存为 .txt 文件，使用「从本地文件导入到新存档槽」。以后从同一浏览器、同一位置打开游戏。

## 从源码生成

运行 `node tools/build-userscript.cjs` 生成单文件安装脚本。下载上述上游提交后，运行 `python tools/package-continuation.py 路径/next life-tree-zh.zip` 即可生成离线游戏包。
