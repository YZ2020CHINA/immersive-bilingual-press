# 沉浸式双语译林 · Immersive Bilingual Press `v2.2.0`

[简体中文](#zh-cn) · [繁體中文](#zh-tw) · [English](#english) · [日本語](#japanese) · [下载最新版 ZIP / Download](https://github.com/YZ2020CHINA/immersive-bilingual-press/archive/refs/heads/main.zip)

选中一句话看译文，或按 `Alt + A` 对照阅读整页。支持本地模型和 Google 翻译。

Select text for a quick translation, or press `Alt + A` to read the whole page in two languages.

## 界面预览 · Screenshots

在 **外观与语言 → UI 视觉风格** 切换主题。主菜单、划词卡片、网页译文和悬浮球会一起切换。

| 液态玻璃 · Liquid Glass | 末日琥珀 · Wasteland Amber | 复古报刊书籍 · Vintage Press |
| :---: | :---: | :---: |
| ![液态玻璃主菜单，蓝粉渐变主键和磨砂玻璃导航](docs/screenshots/glass.webp) | ![末日琥珀主菜单，琥珀封存的电路与机械按键](docs/screenshots/amber.webp) | ![复古报刊主菜单，米色纸面和印刷风格图标](docs/screenshots/paper.webp) |
| 默认主题，适配深浅背景 | 短行程按压，松手快速归位 | 暖色纸面，衬线排版 |

### 划词翻译 · Text selection

选中文字后点击「译」。拖动卡片顶栏可移开译文，右上角可复制或关闭。

| 液态玻璃 · Liquid Glass | 末日琥珀 · Wasteland Amber |
| :---: | :---: |
| ![玻璃划词卡片，绿色复制键与红色关闭键](docs/screenshots/glass-selection.webp) | ![琥珀划词卡片，浅色顶栏与深色译文底板](docs/screenshots/amber-selection.webp) |

### 整页对照 · Bilingual reading

按 `Alt + A` 在原文下方显示译文，再按一次还原。下图是末日琥珀主题下的英文原段和中文译文。

![末日琥珀整页对照：保留英文原文，译文显示在下方的深色琥珀板上](docs/screenshots/amber-reading.webp)

### 悬浮球 · Floating button

在 **交互与快捷键 → 页面悬浮球** 开启。拖动到任意一边松手即可吸附，刷新后保留位置。

| 移开收起 · Collapsed | 悬停展开 · Expanded |
| :---: | :---: |
| ![悬浮球收起后仅在右侧留出一小段](docs/screenshots/glass-reading.webp) | ![悬停后露出圆形还原键，点击可恢复原文](docs/screenshots/glass-expanded.webp) |

> 截图来自 Brave 中运行的扩展。示例网页和译文使用本地测试数据，仅展示界面与交互。
>
> Captured in Brave with sample text and a simulated local translation service.

---

<a id="zh-cn"></a>

## 🇨🇳 简体中文说明

**沉浸式双语译林 (Immersive Bilingual Press)** 是一款基于 Chrome / Edge Manifest V3 标准开发的开源双语网页对照翻译扩展。支持**本地大模型 (Ollama / OpenAI 兼容接口)** 与**在线 Google 翻译**双引擎无缝切换，内置**「复古报刊书籍」「液态玻璃」「末日琥珀」**三套视觉主题，并提供**简体中文、繁體中文、English、日本語**四种插件界面语言。

**v2.2.0 更新**：整页、Alt 悬停和划词翻译的译文会逐字显现，长段落自动加快。划词卡片的「复制」会复制已收到的全部译文，不用等动画结束。可在「交互与快捷键 → 译文打字动效」关闭；系统开启「减少动态效果」时自动跳过。

### ✨ 核心特性

| 功能特性 | 详细说明 |
| :--- | :--- |
| **🌍 多语种自由互译** | 支持源语言自动检测及简中、繁中、英、日、韩、法、德、西、俄、葡、阿等 12 种语言任意互译，内置 `⇄` 一键互换与跨语种防复读校验（彻底解决中文译日语等场景不翻译的问题）。 |
| **⚡ 本地大模型 + Google 双引擎** | 既可调用本地 [Ollama](https://ollama.com/) 或 OpenAI 兼容服务（LM Studio / vLLM / llama.cpp），支持**手动输入添加任意本地模型**（如 `gemma3:4b`、`gemma4`、`qwen2.5:7b`、`deepseek-r1` 等）并自动过滤 `<think>` 思考标签；也可一键切换至免 API Key 的 **Google 在线神经网络翻译**。 |
| **三套视觉主题** | 新安装默认使用**「液态玻璃」**，可在「外观与语言」切换到**「复古报刊书籍」**或采用短行程机械按键的**「末日琥珀」**。默认开启鼠标划词翻译和译文打字动效；Alt 悬停翻译和右侧悬浮球可在「交互与快捷键」中开启。更新保留已有设置。 |
| **🧭 极简一级图标矩阵 + 二级菜单** | 一级主面板仅保留核心双语开关与 4 枚随主题变换风格的定制矢量图标（复古雕版印章 SVG / 液态折射高光 SVG），所有详细配置收纳于流畅的二级子菜单中。 |
| **🗣️ 四国插件界面语言** | 插件内置**简体中文、繁體中文、English、日本語**界面切换，弹窗与网页内划词卡片、悬浮书签实时同步。 |

### 🚀 快速安装与使用指南

1. [下载并解压最新版](https://github.com/YZ2020CHINA/immersive-bilingual-press/archive/refs/heads/main.zip)。已有用户请完整更新原目录（包括 `amber/` 文件夹），在扩展管理页重新加载插件，再刷新已打开的网页。
2. 在浏览器地址栏打开扩展管理页：
   - **Chrome**：`chrome://extensions/`
   - **Edge**：`edge://extensions/`
   - **Brave**：`brave://extensions/`
3. 开启右上角或左侧的 **「开发者模式 (Developer mode)」**。
4. 点击 **「加载已解压的扩展程序 (Load unpacked)」**，选择包含 `manifest.json` 的文件夹即可完成安装。
5. **三种翻译交互方式**：
   - **整页双语对照**：点击插件主按钮、网页悬浮球或按下快捷键 `Alt + A` 开启整页双语；再次点击**「还原网页原文」**按钮即可恢复原文。悬浮球默认停在右侧，悬停时展开，移开时收起。拖动后吸附到最近的边缘并记住位置。
   - **鼠标划词翻译**：选中网页任意词句，点击旁侧浮现的「译」图标弹出可拖拽流式译文卡片。
   - **Alt 悬停段落快译**：将鼠标指针悬停在任意网页段落上，按一下键盘 `Alt` 键即可单独翻译或还原该段落。

### 👨‍💻 关于我｜Azhou 独立游戏开发者 / AI 爱好者

- **Steam 主页**：[https://store.steampowered.com/curator/46288084](https://store.steampowered.com/curator/46288084)
- **GitHub 主页**：[https://github.com/YZ2020CHINA](https://github.com/YZ2020CHINA)
- **Bilibili**：[https://space.bilibili.com/404919238](https://space.bilibili.com/404919238)
- **YouTube**：[https://www.youtube.com/@ams-studio](https://www.youtube.com/@ams-studio)
- **X (Twitter)**：[https://x.com/johnvauk](https://x.com/johnvauk)

---

<a id="zh-tw"></a>

## 🇹🇼 繁體中文說明

**沉浸式雙語譯林 (Immersive Bilingual Press)** 是一款基於 Chrome / Edge Manifest V3 標準開發的雙語網頁對照翻譯擴充功能。支援**本地大型語言模型 (Ollama / OpenAI 相容介面)** 與**線上 Google 翻譯**雙引擎自由切換，內建**「復古報刊書籍」「液態玻璃」「末日琥珀」**三套主題風格，並支援**簡體中文、繁體中文、English、日本語**四種介面語言。

**v2.2.0 更新**：整頁、Alt 懸停和劃詞翻譯會逐字顯示譯文，長段落自動加快。劃詞卡片可直接複製已收到的全部譯文。可在「互動與快捷鍵 → 譯文打字動效」關閉；系統開啟「減少動態效果」時自動略過。

### ✨ 核心亮點

| 功能模組 | 詳細說明 |
| :--- | :--- |
| **🌍 多語種自由互譯** | 支援自動檢測來源語言及簡中、繁中、英、日、韓、法、德、西、俄、葡、阿等 12 種語言任意互譯，內建 `⇄` 一鍵互換與跨語種防複讀校驗。 |
| **⚡ 本地大模型 + Google 雙引擎** | 支援自動讀取本地 [Ollama](https://ollama.com/) 模型或**手動輸入新增任意本地模型**（如 `gemma3:4b`、`qwen2.5:7b`、`deepseek-r1` 等），自動相容 `/api/chat`、`/api/generate` 與 `/v1/chat/completions`；亦可一鍵切換為免設定的 **Google 線上翻譯**。 |
| **三套視覺主題** | 新安裝預設使用**「液態玻璃」**，可切換為**「復古報刊書籍」**或**「末日琥珀」**。預設開啟滑鼠劃詞翻譯和譯文打字動效，Alt 懸停翻譯和右側懸浮球可自行啟用。更新時保留已有設定。 |
| **🧭 一級圖示導覽 + 二級設定選單** | 一級頁面僅呈現核心開關與 4 枚隨整體 UI 風格切換的專屬向量圖示，所有進階設定均收納於二級選單。 |

### 🚀 安裝與使用說明

1. [下載最新版](https://github.com/YZ2020CHINA/immersive-bilingual-press/archive/refs/heads/main.zip) 並解壓縮至本地資料夾。更新後請重新載入擴充功能並重新整理網頁。
2. 開啟 `chrome://extensions/`、`edge://extensions/` 或 `brave://extensions/`。
3. 開啟 **「開發人員模式 (Developer mode)」**，點擊 **「載入未封裝項目 (Load unpacked)」** 並選擇外掛資料夾。
4. 點擊主按鈕、網頁懸浮球或按 `Alt + A` 開啟整頁雙語對照；懸浮球可拖曳至任一邊緣並記住位置。選取文字可進行劃詞翻譯；游標指著段落按一下 `Alt` 鍵可單獨翻譯該段落。

### 👨‍💻 關於我｜Azhou 獨立遊戲開發者 / AI 愛好者

- **Steam 主頁**：[https://store.steampowered.com/curator/46288084](https://store.steampowered.com/curator/46288084)
- **GitHub 主頁**：[https://github.com/YZ2020CHINA](https://github.com/YZ2020CHINA)
- **Bilibili**：[https://space.bilibili.com/404919238](https://space.bilibili.com/404919238)
- **YouTube**：[https://www.youtube.com/@ams-studio](https://www.youtube.com/@ams-studio)
- **X (Twitter)**：[https://x.com/johnvauk](https://x.com/johnvauk)

---

<a id="english"></a>

## 🇺🇸 English Documentation

**Immersive Bilingual Press** is a zero-build Chrome / Edge Manifest V3 browser extension for side-by-side bilingual webpage translation, text selection popups, and `Alt`-hover paragraph translation. It combines **Local LLMs (Ollama / OpenAI-compatible APIs)** and **Online Google Translate** with three visual themes: **Vintage Press**, **Liquid Glass**, and **Wasteland Amber**.

**New in v2.2.0:** Page, Alt-hover and selection translations appear character by character, speeding up for longer passages. Copy in the selection popup includes all text received so far. Disable the effect under **Shortcuts & Controls → Typewriter Effect**. Reduced motion skips it automatically.

### ✨ Key Features

| Feature | Description |
| :--- | :--- |
| **🌍 Multi-Language Any-to-Any Translation** | Translate seamlessly between 12+ languages (Simplified Chinese, Traditional Chinese, English, Japanese, Korean, French, German, Spanish, Russian, Portuguese, Arabic) with Auto-Detect and one-click language swap (`⇄`). |
| **⚡ Dual Engine: Local LLM + Google Translate** | Run completely locally via [Ollama](https://ollama.com/) (`/api/chat`, `/api/generate`, or OpenAI-compatible `/v1/chat/completions`), manually add any custom local model (`qwen2.5`, `deepseek-r1`, `llama3`, `gemma3:4b`, `gemma4`), or switch to zero-config **Google Translate** anytime. |
| **Three visual themes** | New installations use **Liquid Glass** with text selection and the typewriter effect enabled. You can switch to **Vintage Press** or **Wasteland Amber**, or enable Alt-hover and the floating badge. Updates preserve saved preferences. |
| **🧭 Clean 2-Level Menu Architecture** | The Level-1 main view stays clean with the primary action button and a 2×2 grid of theme-adaptive custom SVG icons, while detailed settings live neatly inside Level-2 sub-menus. |
| **🗣️ 4 UI Languages** | Full interface localization in **简体中文**, **繁體中文**, **English**, and **日本語**. |

### 🚀 Quick Start

1. [Download the latest ZIP](https://github.com/YZ2020CHINA/immersive-bilingual-press/archive/refs/heads/main.zip) and unzip it to a local folder. When updating, include the `amber/` folder, reload the extension and refresh open pages.
2. Open `chrome://extensions/`, `edge://extensions/` or `brave://extensions/` and enable **Developer mode**.
3. Click **Load unpacked** and select the folder containing `manifest.json`.
4. Press `Alt + A` (or click the main button / floating badge) to start full-page bilingual translation, select text to open the draggable translation popup, or hover over any paragraph and press `Alt` to translate a single block. Drag the auto-hiding badge to any edge to save its position.

### 👨‍💻 About the Developer｜Azhou Indie Game Developer / AI Enthusiast

- **Steam Curator**：[https://store.steampowered.com/curator/46288084](https://store.steampowered.com/curator/46288084)
- **GitHub**：[https://github.com/YZ2020CHINA](https://github.com/YZ2020CHINA)
- **Bilibili**：[https://space.bilibili.com/404919238](https://space.bilibili.com/404919238)
- **YouTube**：[https://www.youtube.com/@ams-studio](https://www.youtube.com/@ams-studio)
- **X (Twitter)**：[https://x.com/johnvauk](https://x.com/johnvauk)

---

<a id="japanese"></a>

## 🇯🇵 日本語ドキュメント

**没入型対訳プレス (Immersive Bilingual Press)** は、Chrome / Edge (Manifest V3) に対応したWebページ二言語対訳・選択テキスト翻訳拡張機能です。**ローカル LLM (Ollama / OpenAI 互換 API)** と **Google オンライン翻訳**のデュアルエンジンを搭載し、**「レトロ新聞・書籍」「リキッドガラス」「終末の琥珀」**の3種類のビジュアルテーマ、さらに**簡体字中国語・繁体字中国語・英語・日本語**の4言語UI切り替えに対応しています。

**v2.2.0 の変更点**：ページ全体・Alt ホバー・選択テキストの訳文を一文字ずつ表示し、長文では自動で加速します。選択翻訳では受信済みの訳文をすぐにコピーできます。「操作とショートカット → タイプライター効果」でオフにできます。システムで動きを減らす設定が有効な場合は即時表示します。

### ✨ 主な特徴

| 機能 | 詳細 |
| :--- | :--- |
| **🌍 多言語間の相互翻訳** | 自動検出および中国語（簡体字・繁体字）、日本語、英語、韓国語、フランス語、ドイツ語、スペイン語、ロシア語、ポルトガル語、アラビア語間の相互翻訳に対応。中国語から日本語への翻訳も自然かつ正確に出力します。 |
| **⚡ ローカル LLM + Google 翻訳のデュアルエンジン** | [Ollama](https://ollama.com/) の自動検出に加え、任意のローカルモデル（`gemma3:4b`、`qwen2.5:7b`、`deepseek-r1` など）の手動追加に対応。推論モデルの `<think>` タグも自動除去します。設定不要の **Google オンライン翻訳**へのワンクリック切り替えも可能です。 |
| **3種類のテーマ** | 初期設定は**「リキッドガラス」**で、選択テキスト翻訳とタイプライター効果が有効です。**「レトロ新聞・書籍」**や**「終末の琥珀」**への切り替えや、Alt ホバー翻訳とフローティングボタンの有効化も可能です。更新時には設定が保持されます。 |
| **🧭 2階層メニューとテーマ連動アイコン** | メイン画面には翻訳開始ボタンとテーマごとにデザインされた4つの機能アイコンのみを配置し、詳細設定はすべてサブメニューに整理しました。 |

### 🚀 インストールと使い方

1. [最新版をダウンロード](https://github.com/YZ2020CHINA/immersive-bilingual-press/archive/refs/heads/main.zip)し、任意のフォルダに解凍します。更新後は拡張機能を再読み込みし、開いているページを更新してください。
2. `chrome://extensions/`、`edge://extensions/` または `brave://extensions/` を開き、**「デベロッパー モード」**を有効にします。
3. **「パッケージ化されていない拡張機能を読み込む」**をクリックし、`manifest.json` が入ったフォルダを選択します。
4. `Alt + A` キー（またはメインボタン／フローティングボタン）でページ全体の対訳を開始し、「元のページに戻す」ボタンでいつでも原文に復元できます。フローティングボタンは画面の四辺にドラッグすると位置が保存されます。

### 👨‍💻 開発者について｜Azhou インディーゲーム開発者 / AI 愛好家

- **Steam ページ**：[https://store.steampowered.com/curator/46288084](https://store.steampowered.com/curator/46288084)
- **GitHub**：[https://github.com/YZ2020CHINA](https://github.com/YZ2020CHINA)
- **Bilibili**：[https://space.bilibili.com/404919238](https://space.bilibili.com/404919238)
- **YouTube**：[https://www.youtube.com/@ams-studio](https://www.youtube.com/@ams-studio)
- **X (Twitter)**：[https://x.com/johnvauk](https://x.com/johnvauk)
