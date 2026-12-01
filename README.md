# 🧠 PocketBrain-OS

> **零服务器月租 · 手机秒开如原生 App · AI 自动分流与深度拆解的个人全维第二大脑**
>
> *Feishu Base (飞书多维表格) + DeepSeek API + Cloudflare Pages PWA*

![License](https://img.shields.io/badge/license-MIT-6366F1)
![Node](https://img.shields.io/badge/node-%3E%3D20-10B981)
![Zero Dependencies](https://img.shields.io/badge/dependencies-0-0EA5E9)
![Hosting Cost](https://img.shields.io/badge/hosting-%C2%A50%2Fmo-F59E0B)

**PocketBrain-OS** 是一套专为备考学习者、独立开发者与深度思考者打造的轻量级个人知识操作系统。摒弃臃肿缓慢的传统笔记软件，通过一个全屏渐进式 Web 应用（PWA），实现 **「一句话/一段录音随手记 ➔ AI 自动识别归类并深度批注 ➔ 按知识生命周期差异化消化」**。

---

## ✨ 三大核心空间（按信息生命周期分流）

| 空间模块 | 适用内容 | AI 专属教练能力 | 消化机制 |
| :--- | :--- | :--- | :--- |
| **🇬🇧 语料闪卡** | 六级/雅思/外刊词块、写译错句、听力糊音切片 | 五维拆解：触发意图、地道升级、语域边界、连读声音记忆、考场例句 | **3D 翻转闪卡** + 艾宾浩斯三键打卡 + `0.75x` 慢速盲听特训 + 零额度批量导入 |
| **💡 灵感实验室** | 软件/脚本点子、AI 工作流、副业搞钱脑洞 | Indie Hacker 视角：`1~10` 可行性打分、毒舌避坑评估、`48h` 最小验证行动（MVP） | **立项孵化看板**（刚冒头 ➔ 验证中 ➔ 实操推进 ➔ 已落地）+ 推进笔记 |
| **🪞 随想复盘馆** | 人际博弈体会、情感困惑、自我觉察、读书顿悟 | 认知心理学视角：提炼本质命题、剥离情绪照见认知盲区、生成破局口诀 | **时间轴沉淀** + `⭐ 核心人生信条` 星标 + **🎲 随机漫步重温过去的自己** |

### ⚡ 亮点特性
* **🤖 智能无感分流（`/?capture=1`）**：配合 iOS「快捷指令 / 轻敲背面两下」一键呼出录入框，无需手动选分类，直接打字或录音，单次 AI 请求同时完成**路由判别 + 结构化深层拆解**。
* **💸 零月租 & 零飞书自动化额度消耗**：托管于 Cloudflare Pages 全球边缘节点（国内手机 5G 免代理秒开），服务端直连 DeepSeek 预解析并写入飞书，**完全不消耗飞书免费版每月 200 次自动化限额**。
* **📦 零外部 NPM 依赖**：纯原生 Web Standards API 构建，代码极简透明，所有私人 Token 严格通过环境变量隔离。

---

## 🚀 5 分钟极速部署指南

### 第一步：获取飞书多维表格授权码
1. 新建一个空白 [飞书多维表格](https://feishu.cn/product/base)，复制浏览器地址栏 `/base/` 后面的字符串作为 `FEISHU_APP_TOKEN`。
2. 点击多维表格右上角 **「插件」图标 ➔ 自定义插件 ➔ 获取授权码 ➔ 启用授权码**，复制生成的 `pt-...` 作为 `FEISHU_PERSONAL_BASE_TOKEN`。

### 第二步：3 秒一键自动建表
克隆本仓库并在根目录创建 `.env`：

```bash
git clone https://github.com/TakaAubery/PocketBrain-OS.git
cd PocketBrain-OS
cp .env.example .env
# 编辑 .env 填入 FEISHU_PERSONAL_BASE_TOKEN、FEISHU_APP_TOKEN 与 DEEPSEEK_API_KEY
```

运行初始化脚本，**3 秒自动建齐全部 3 张数据表与 37 个结构化字段**：

```bash
npm run init-feishu
```
将终端输出的 `TABLE_ID_CORPUS`、`TABLE_ID_IDEAS`、`TABLE_ID_REFLECTIONS` 粘贴回 `.env`。

### 第三步：本地运行或一键部署至 Cloudflare Pages

**本地启动预览：**
```bash
npm run dev
# 访问 http://localhost:8787
```

**免费部署全天候云端版（电脑关机、手机 5G 随时可用）：**
```bash
npx wrangler pages project create pocketbrain-os --production-branch=main --force

# 注入加密环境变量（绝不写入代码仓库）
npx wrangler pages secret put FEISHU_PERSONAL_BASE_TOKEN --project-name=pocketbrain-os
npx wrangler pages secret put FEISHU_APP_TOKEN --project-name=pocketbrain-os
npx wrangler pages secret put TABLE_ID_CORPUS --project-name=pocketbrain-os
npx wrangler pages secret put TABLE_ID_IDEAS --project-name=pocketbrain-os
npx wrangler pages secret put TABLE_ID_REFLECTIONS --project-name=pocketbrain-os
npx wrangler pages secret put DEEPSEEK_API_KEY --project-name=pocketbrain-os
npx wrangler pages secret put ACCESS_PIN --project-name=pocketbrain-os

# 构建并发布上线
npm run build
npx wrangler pages deploy pages-dist --project-name=pocketbrain-os --branch=main
```

---

## 📱 手机端最佳体验配置

1. **装入主屏幕**：使用 iPhone Safari 打开你的 `https://<project>.pages.dev` ➔ 底部分享 ➔ **「添加到主屏幕」**，即可获得无地址栏的全屏原生 App 体验。
2. **绑定「轻敲背面 / 控制中心」极速闪念捕捉**：
   * 打开 iOS **「快捷指令」** App ➔ 新建指令 ➔ 添加动作 **`打开 URL`**，填入：
     `https://<你的域名>.pages.dev/?capture=1`
   * 在系统设置中绑定至「轻点背面两下」或锁屏快捷按钮，任何时刻灵感闪现，1 秒呼出即记即走！

---

## 📂 目录结构

```text
PocketBrain-OS/
├── public/                 # PWA 前端界面、Manifest 与图标资源
│   ├── index.html          # 三空间响应式单页应用
│   ├── manifest.json       # PWA 桌面安装与快捷菜单定义
│   ├── icon.svg            # 矢量应用图标
│   └── sw.js               # Service Worker
├── src/
│   └── router.mjs          # 零依赖核心路由、AI 教练提示词与飞书 API 适配层
├── scripts/
│   ├── init-feishu-tables.mjs  # 3 秒飞书三表自动初始化脚本
│   └── build-worker.mjs        # Cloudflare Pages / Workers 单文件打包器
├── server.mjs              # 本地 Node.js 开发服务器
├── wrangler.toml           # Cloudflare Pages 部署声明（不含任何密钥）
└── .env.example            # 环境变量配置模板
```

## 📄 License

MIT License
