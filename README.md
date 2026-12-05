# ✒️ PocketBrain-OS

> **抓住生活中每一个转瞬即逝的闪光点 · 接近 ¥0 成本 · 5 分钟极简部署的个人全维第二大脑**
>
> *Feishu Base (飞书多维表格) + DeepSeek Multimodal AI + Cloudflare Pages PWA*

![License](https://img.shields.io/badge/license-MIT-BC5215)
![Node](https://img.shields.io/badge/node-%3E%3D20-66800B)
![Zero Dependencies](https://img.shields.io/badge/dependencies-0-205EA6)
![Hosting Cost](https://img.shields.io/badge/hosting-%C2%A50%2Fmo-AD8301)

**PocketBrain-OS** 是一套专为备考学习者、独立开发者与终身思考者打造的轻量级个人知识操作系统。它旨在解决传统重型笔记软件最致命的通病：**「打开太慢错过灵感、整理太累半途而废、收藏太多从不复盘」**。

只需轻敲手机背面或按下 `N` 键，**打一段字、说一句话，或随手拍一张书页/试卷/白板照片**，`0.3 秒` 即记即走；AI 在云端自动识别图文并分流至四大生命周期空间，让零散闪念真正沉淀为可见的认知进化与商业落地。

---

## 💡 为什么选择 PocketBrain-OS，而不是 Notion / Obsidian？

Notion 与 Obsidian 都是伟大的文档工具，但当你想**在散步、通勤、刷题间隙抓住一闪而过的念头**时，它们往往显得过于沉重：

| 核心维度 | Notion | Obsidian | **PocketBrain-OS（本项目）** |
| :--- | :--- | :--- | :--- |
| **捕捉生活闪光点的速度** | 慢（冷启动数秒，需找页面、选属性，灵感早已消散） | 中（移动端启动较慢，多端同步需折腾插件或付费） | **极快（`/?capture=1` 独立纯净速记纸 `< 0.5s` 秒开，支持拍照识图 / 语音 / 文字 `0.3s` 离线兜底秒交，无需选分类）** |
| **整理与分类心智负担** | 重度“装修焦虑”（花 80% 精力搭模板、建数据库） | 重度“双链焦虑”（手动打标签、维护目录结构） | **零整理负担（单次多模态 AI 自动判别归入语料、灵感或随想，并补全深度结构化批注）** |
| **长期持有与同步成本** | Notion Plus + AI 约 **¥1,400+/年**，国内网络偶发抽风 | 官方多端同步 Obsidian Sync 约 **¥350/年**（或自建 WebDAV） | **接近 ¥0/月**（Cloudflare Pages + 飞书多维表格全免费，国内 5G 免代理秒开；**¥1 DeepSeek 额度可深度解析约 400 条闪念**，UI 实时显示精确到分的 API 余额） |
| **知识消化与复盘能力** | 静态表格/文档，极易沦为“只存不看的收藏坟场” | 擅长静态长文写作，缺乏原生艾宾浩斯闪卡与周期审计 | **主动内化闭环**：伦敦腔 `2×2` 翻转缩放闪卡（`0ms` 极速切卡）+ 语法死穴速查手账 + 灵感四栏拖拽看板 + **月/季/年 `Before ➔ After` 进化复盘报告** |
| **私有部署与数据主权** | 闭源托管，导出迁移繁琐 | 本地 Markdown，但缺乏开箱即用的云端 API 能力 | **零外部 NPM 依赖，5 分钟一键部署**；全部结构化数据与原图/录音 100% 存在你自己的飞书多维表格中，随时导出 Excel/CSV |

> **定位总结**：如果你需要写几万字的项目Wiki或长篇论文，请用 Notion / Obsidian；但如果你想**零成本、零阻力地接住每天脑海里的英语好词、搞钱脑洞、读书顿悟，并亲眼看见自己每个月的点滴进步**，PocketBrain-OS 就是为你量身定制的随身引擎。

---

## ✨ 四大核心空间（覆盖捕捉、内化到进化闭环）

| 空间模块 | 适用场景 | AI 多模态教练能力 | 专属交互与消化机制 |
| :--- | :--- | :--- | :--- |
| **语料闪卡 & 语法手账** | 六级/雅思词块、真题错句拍照、口语表达、顽固语法盲区 | 精准中文译文 + **对称 `2×2` 黄金四宫格**（地道升级、考场高频同义替换、伦敦腔连读记忆、同音/形近易混词辨析） | **`0ms` 零延迟乐观打卡** + **内部子卡片 3D 翻转放大（空格键缩回）** + **伦敦腔 British RP 自然语流朗读** + **技术文档式「语法死穴速查手账」**；语法错题卡自动分流为专属 `2×2` 四板块小卡片：①错误病因分析、②语法铁律归纳、③正误例句辨析、④考场防坑自检，支持点击 `3D` 放大与伦敦腔边缘神经语音跟读 |
| **灵感实验室** | 软件脚本点子、产品截图、副业搞钱思路 | Indie Hacker 视角：`1~10` 可行性打分、毒舌避坑评估、`48h` 最小验证行动（MVP） | **桌面端原生四栏拖拽看板**（刚冒头 ➔ 验证中 ➔ 实操推进 ➔ 已落地）+ 右侧详情检视器 + 状态流转时间轴留痕 |
| **随想复盘馆** | 书页金句拍照、人际博弈体会、情绪起伏、自我觉察 | 认知心理学视角：提炼本质命题、剥离情绪照见认知盲区、生成破局口诀 | **桌面杂志级双栏阅读器** + 核心人生信条星标 + **随机漫步重温过去的自己** |
| **周期进化复盘** | **月度 / 季度 / 年度**全维成长审计 | **双窗口对比（本期 vs 上一周期）**：提取 `Before ➔ After` 思想跃迁证据链、盲区消退追踪、商业落地转化漏斗与跨界洞察 | **双列 Bento 仪表盘** + 三维环比 `Δ` 指标卡 + 僵尸点子止损清单 + 下期 Carryover 自动核验 + 亲笔手记批注 |

### 🎨 细节体验打磨
* **📷 拍照上传 / 相册选图 / `⌘V` 粘贴截图直投**：不打一个字直接拍下试卷错题、书摘或白板草图，前端自动毫秒级压缩上传飞书归档原图，AI 同步完成识图提取与分类拆解。
* **🖥️ 桌面宽屏工作台 + 手机单手流双形态自适应**：电脑端配备常驻侧边栏、实时检索目录与 **`⌘K`（`Ctrl+K`）全局跨库搜索指令面板**；手机端保持紧凑单手操控。
* **🎨 5 套去 AI 味纸墨主题（`0ms` 瞬切）**：内置 `Flexoki 暖纸`、`Claude 羊皮纸`、`Flexoki 墨黑`、`Basecoat 纯黑白`、`Rosé Pine 松烟`，搭配深浅自适应「钢笔星盘」双色矢量徽标。
* **✏️ 全空间自由编辑与 AI 纠偏**：任何卡片若 AI 理解偏差，随时点「编辑」手动微调，或补充一句真实意图让 **AI 重新解析**。
* **🔌 多引擎零代码切换**：默认推荐高智商 **DeepSeek-V3**（¥1 可拆解约 400 条闪念），同时原生兼容**智谱 BigModel**（`glm-4-flash` + `glm-4v-flash` 永久 ¥0 免费文本与识图）、**硅基流动**、**Groq**，或通过 `AI_BASE_URL` 直连本机 Ollama 开源模型。

---

## 🔒 数据主权与隐私安全架构

1. **数据零流失**：所有结构化卡片、录音与原图 **100%** 存储在你**自己账号下的飞书多维表格**，随时一键导出 Excel/CSV，绝无小众 App 停服跑路风险。
2. **密钥零暴露**：API Key 与飞书授权码**仅存于 Cloudflare 服务端加密 Secrets 或本机 `.env`**，前端代码零硬编码，并受 `ACCESS_PIN` 口令保护。
3. **传输边界透明**：云端模式下仅在解析瞬间通过 **HTTPS** 加密请求所选大模型官方 API；需要 100% 物理断网不出本机时，可配置本机 **Ollama** 接口。

---

## 🚀 5 分钟极速部署指南

### 第一步：获取飞书多维表格授权码
1. 新建一个空白 [飞书多维表格](https://feishu.cn/product/base)，复制浏览器地址栏 `/base/` 后面的字符串作为 `FEISHU_APP_TOKEN`。
2. 点击多维表格右上角 **「插件」图标 ➔ 自定义插件 ➔ 获取授权码 ➔ 启用授权码**，复制生成的 `pt-...` 作为 `FEISHU_PERSONAL_BASE_TOKEN`。

### 第二步：3 秒一键建齐四表
克隆本仓库并在根目录创建 `.env`：

```bash
git clone https://github.com/TakaAubery/PocketBrain-OS.git
cd PocketBrain-OS
cp .env.example .env
# 编辑 .env 填入 FEISHU_PERSONAL_BASE_TOKEN、FEISHU_APP_TOKEN 与 DEEPSEEK_API_KEY
```

运行初始化脚本，**3 秒自动创建/幂等补齐全部 4 张数据表**：

```bash
npm run init-feishu
```
将终端输出的 `TABLE_ID_CORPUS`、`TABLE_ID_IDEAS`、`TABLE_ID_REFLECTIONS`、`TABLE_ID_REVIEWS` 粘贴回 `.env`。

### 第三步：本地运行或免费部署至 Cloudflare Pages

**本地启动预览：**
```bash
npm run dev
# 访问 http://localhost:8787
```

**免费部署全天候云端版（电脑关机、手机 5G 免代理随时可用）：**
```bash
npx wrangler pages project create pocketbrain-os --production-branch=main --force

# 注入加密环境变量（绝不写入代码仓库）
npx wrangler pages secret put FEISHU_PERSONAL_BASE_TOKEN --project-name=pocketbrain-os
npx wrangler pages secret put FEISHU_APP_TOKEN --project-name=pocketbrain-os
npx wrangler pages secret put TABLE_ID_CORPUS --project-name=pocketbrain-os
npx wrangler pages secret put TABLE_ID_IDEAS --project-name=pocketbrain-os
npx wrangler pages secret put TABLE_ID_REFLECTIONS --project-name=pocketbrain-os
npx wrangler pages secret put TABLE_ID_REVIEWS --project-name=pocketbrain-os
npx wrangler pages secret put DEEPSEEK_API_KEY --project-name=pocketbrain-os
npx wrangler pages secret put ACCESS_PIN --project-name=pocketbrain-os

# 构建并发布上线
npm run build
npx wrangler pages deploy pages-dist --project-name=pocketbrain-os --branch=main
```

---

## 📱 手机端黄金手势配置（1 秒抓闪念）

1. **添加到主屏幕**：使用 iPhone Safari 打开 `https://<你的项目>.pages.dev` ➔ 底部分享 ➔ **「添加到主屏幕」**，获得无地址栏全屏原生体验。
2. **绑定「轻敲背面两下 / 锁屏按钮」直达纯净速记纸**：
   * 打开 iOS **「快捷指令」** App ➔ 新建指令 ➔ 添加动作 **`打开 URL`**，填入：
     `https://<你的域名>.pages.dev/?capture=1`
   * 绑定至「辅助功能 ➔ 触控 ➔ 轻点背面」或锁屏控制中心，散步或刷题时灵感闪现，轻敲两下直接打字或拍照即走！

---

## 📄 License

MIT License
