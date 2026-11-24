# Espa Coach · 西班牙语自学

离线闪卡 + 选择题测验 + 现在时动词变位，适合零基础自学西班牙语。

支持 **移动端 Web**（可打包 iOS/Android APK）、**手表**、**智能眼镜 / 麦克风 / 耳机**，以及戒指/手杖手势。

## 功能

| 模式 | 说明 |
|------|------|
| **闪卡** | 西班牙语 ↔ 中文，间隔重复（SRS）记录掌握度 |
| **测验** | 四选一，自动朗读题干 |
| **变位** | 现在时人称变位填空（ser / estar / hablar 等） |

### 内置课程（324 词条 · 12 主题 · 79 变位题）

- 👋 问候 · 🔢 数字 · 🕐 时间 · 👨‍👩‍👧 家庭 · 🍽️ 饮食 · ✈️ 旅行
- 🏠 居家 · 💼 工作学习 · 🏥 健康 · 🛍️ 购物 · 💬 常用句 · ⚡ 动词

### 智能设备

| 设备 | 能力 |
|------|------|
| 👓 **智能眼镜** | 窄屏自动启用；语音口令（中/西双语）翻页、翻面、朗读、跟读、切换模式 |
| 🎤 **智能麦克风** | 西语跟读识别，发音正确自动记为「记住」 |
| 🎧 **智能耳机** | MediaSession 线控：上一曲/下一曲翻页，播放/暂停朗读 |
| 💍 **智能戒指** | 左右倾翻页，上倾翻面，下倾朗读，晃动标记「记住」 |
| 🦯 **智能手杖** | 敲击翻面或朗读 |

## 快速开始

```bash
cd active/espa-coach
npm install
npm test
npm run build
npm start          # http://localhost:5181
```

点击 **「启用眼镜/麦克风/耳机」** 授权麦克风（跟读）并注册耳机线控。眼镜在窄 FOV 下自动开启语音监听。

## 眼镜语音命令

| 说（中/西） | 动作 |
|-------------|------|
| 下一个 / siguiente / next | 下一张 |
| 上一个 / anterior / prev | 上一张 |
| 翻面 / flip / voltear | 闪卡翻面 |
| 朗读 / leer / speak | 朗读当前词 |
| 跟读 / repetir / pronunciar | 开始麦克风跟读 |
| 记住 / correcto / bien | 标记「记住」 |
| 忘了 / olvidé / again | 标记「忘了」 |
| 闪卡 / tarjeta | 切换到闪卡 |
| 测验 / quiz / examen | 切换到测验 |
| 变位 / conjugación | 切换到变位 |
| 停 / stop / parar | 停止朗读 |

## 穿戴操作（戒指/手杖）

| 手势 | 闪卡模式 | 测验/变位 |
|------|----------|-----------|
| 戒指左/右倾 | 上一张 / 下一张 | 翻页 |
| 戒指上倾 | 翻面 | — |
| 戒指下倾 | 朗读 | — |
| 戒指晃动 | 翻面或标记「记住」 | 下一题 |
| 手杖敲击 | 翻面 | 朗读（测验） |

点击「启用戒指/手杖」授权传感器（iOS 需在用户点击后请求权限）。

## 移动端打包

```bash
npx cap add android    # 首次
npm run sync:android
npm run apk:debug      # debug APK
```

APK：`android/app/build/outputs/apk/debug/app-debug.apk`

iOS 需在 `Info.plist` 添加 `NSMicrophoneUsageDescription` 与 `NSSpeechRecognitionUsageDescription`（语音跟读）。

修改 `index.html` 或 `src/` 后先 `npm run build`，再 `npx cap sync`。

## 架构

```
src/
  data/
    categories.js    # 12 个主题
    vocab.js         # 324 闪卡词条
    conjugation.js   # 79 道现在时变位
  cards.js           # 聚合与筛选
  srs.js             # 间隔重复算法
  quiz.js            # 测验出题
  conjugation.js     # 变位练习
  smart-devices.js   # 眼镜语音 / 麦克风跟读 / 耳机线控
  app.js             # UI
  wearable-input.js  # 戒指/手杖
```
