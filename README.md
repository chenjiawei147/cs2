# GLG CS2 Lab

Counter-Strike 2 攻略站，面向 `glg.cc.cd` 静态部署。

## 文件

- `index.html`：单页内容结构
- `styles.css`：响应式视觉与组件样式
- `script.js`：导航、武器筛选、地图与训练交互
- `assets/hero-tactics.png`：生成式首屏视觉资产
- `CNAME`：自定义域名 `glg.cc.cd`

## 本地预览

静态文件可直接打开，也可以用任意静态服务器预览：

```bash
python3 -m http.server 4173
```

然后访问 `http://localhost:4173`。

## 部署提示

如果部署到 GitHub Pages，保留仓库根目录的 `CNAME` 文件，并在 DNS 服务商处把 `glg.cc.cd` 指向 Pages 提供的目标。Cloudflare Pages、Vercel、Netlify 也可以直接部署本目录。
