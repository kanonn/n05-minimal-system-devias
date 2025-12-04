# Minimal Free + Spring Boot 試作設通電子化システム

## 📋 项目概述

**前端**：React + TypeScript + Vite + MUI (Minimal Free风格)  
**后端**：Spring Boot (Java 21)  
**功能**：登录、Dashboard、設通管理（24列表格、所有按钮独立事件）

---

## 🎨 Minimal Free 框架特色

### 设计特点
- **主色调**：Teal绿 (#00A76F)
- **次色调**：Purple (#8E33FF)
- **字体**：Public Sans（现代简洁）
- **圆角**：16px卡片圆角，8px按钮圆角
- **阴影**：柔和的投影效果
- **整体风格**：清新、简约、专业

### 界面布局
- 登录页：左右分栏布局（左侧品牌展示+右侧登录表单）
- Dashboard：统计卡片 + 面积图 + 环形图 + 进度条
- 設通管理：左侧筛选条件 + 右侧数据表格

---

## 🚀 启动步骤

### 1. 启动后端 (Spring Boot)

```bash
cd minimal-settsu-system/backend

# 方法1：使用 Maven
./mvnw spring-boot:run

# 方法2：使用 IDEA
# 右键 SettsuApplication.java → Run
```

后端启动后运行在 http://localhost:8080

### 2. 启动前端 (React + Vite)

```bash
cd minimal-settsu-system

# 安装依赖
npm install

# 启动开发服务器
npm run dev
```

前端启动后访问 http://localhost:5173

### 3. 登录

使用以下测试账号：
- **用户名**: Admin
- **密码**: Admin

---

## 📁 项目结构

```
minimal-settsu-system/
├── src/                          # 前端源码
│   ├── api/                      # API调用
│   │   └── index.ts
│   ├── components/               # 组件
│   │   ├── Header.tsx            # 顶部导航
│   │   ├── Sidebar.tsx           # 侧边栏
│   │   └── MainLayout.tsx        # 主布局
│   ├── pages/                    # 页面
│   │   ├── LoginPage.tsx         # 登录页
│   │   ├── DashboardPage.tsx     # 仪表盘
│   │   └── SettsuSystemPage.tsx  # 設通管理
│   ├── theme/                    # 主题配置
│   │   └── index.ts
│   ├── App.tsx                   # 主应用
│   └── main.tsx                  # 入口
├── backend/                      # 后端源码
│   ├── src/main/java/com/example/settsu/
│   │   ├── SettsuApplication.java
│   │   ├── config/
│   │   │   └── CorsConfig.java
│   │   ├── controller/
│   │   │   ├── AuthController.java
│   │   │   └── SettsuController.java
│   │   └── model/
│   │       ├── ButtonActionResponse.java
│   │       ├── LoginRequest.java
│   │       └── LoginResponse.java
│   └── pom.xml
├── package.json
├── vite.config.ts
└── tsconfig.json
```

---

## 🔘 按钮事件设计

每个按钮都有**独立的处理函数**和**独立的API端点**：

| 按钮 | 前端函数 | 后端API |
|------|---------|---------|
| Q&A | `handleQA` | POST `/api/settsu/action/qa` |
| 受付 | `handleUketsuke` | POST `/api/settsu/action/uketsuke` |
| 手配起動 | `handleHaichiKido` | POST `/api/settsu/action/haichi_kido` |
| 2次配伝 | `handleNijiHaiden` | POST `/api/settsu/action/niji_haiden` |
| 作業指示 | `handleSagyoShiji` | POST `/api/settsu/action/sagyo_shiji` |
| 配信 | `handleHaishin` | POST `/api/settsu/action/haishin` |
| 転送 | `handleTensou` | POST `/api/settsu/action/tensou` |
| 再送 | `handleSaisou` | POST `/api/settsu/action/saisou` |
| 同一設通 | `handleDouitsuSettsu` | POST `/api/settsu/action/douitsu_settsu` |
| 印刷画面 | `handleInsatsu` | POST `/api/settsu/action/insatsu` |
| 増成 | `handleZousei` | POST `/api/settsu/action/zousei` |
| 複写 | `handleFukusha` | POST `/api/settsu/action/fukusha` |
| 移動 | `handleIdou` | POST `/api/settsu/action/idou` |
| キャンセル | `handleCancel` | POST `/api/settsu/action/cancel` |
| 削除 | `handleSakujo` | POST `/api/settsu/action/sakujo` |
| 表示更新 | `handleHyoujiKoushin` | POST `/api/settsu/action/hyouji_koushin` |
| チェッククリア | `handleCheckClear` | POST `/api/settsu/action/check_clear` |

点击按钮后：
1. 前端弹出Dialog显示 `{按钮名}が押下されました`
2. Spring Boot控制台输出日志

---

## 📊 Dashboard 功能

1. **统计卡片**（4个）
   - 総設通件数
   - 未受付
   - 配信済
   - 処理完了

2. **图表**
   - 月別設通件数推移（面积图）
   - 部門別分布（环形图）

3. **数据展示**
   - 最近の設通（表格）
   - 部門別処理進捗（进度条）

---

## 📋 表格列（24列）

| No. | 列名 |
|-----|------|
| 1 | チェック（选择框） |
| 2 | 項番 |
| 3 | 設通No. |
| 4 | ステータス |
| 5 | 手配コード |
| 6 | 緊急マーク |
| 7 | データ有無 |
| 8 | 図面枚数 |
| 9 | 別紙枚数 |
| 10 | 大判枚数 |
| 11 | 手配担当 |
| 12 | 件名 |
| 13 | 設担課 |
| 14 | 設計担当 |
| 15 | TEL |
| 16 | 現担当 |
| 17 | 結果 |
| 18 | メモ |
| 19 | リリース日 |
| 20 | 受付日 |
| 21 | 配信日 |
| 22 | 再送日 |
| 23 | 処理日時 |
| 24 | 版 |

---

## 🎨 框架对比

| 特征 | Minimal Free | Berry Free | Devias Kit | Refine |
|------|-------------|-----------|------------|--------|
| 主色调 | **Teal绿** | 蓝紫渐变 | Indigo紫蓝 | Ant蓝 |
| 字体 | **Public Sans** | 默认MUI | Inter | Ant字体 |
| 卡片圆角 | **16px** | 12px | 16px | 6px |
| 登录页 | **左右分栏** | 居中卡片 | 左右分栏 | 简洁 |
| 设计感 | **清新简约** | 柔和 | 商务现代 | 企业级 |

---

## ⚠️ 注意事项

1. 确保后端先启动再启动前端
2. 后端API和Berry Free版本完全相同，可复用
3. 如果已有Berry Free版本的后端，可以直接使用，无需修改

---

## 📝 许可证

MIT License - 可免费商用
