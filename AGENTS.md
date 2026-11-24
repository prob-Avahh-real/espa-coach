# Espa Coach (espa-coach)

西班牙语自学：闪卡、测验、动词变位。离线词库 + SRS。

## 目标平台

| 平台 | 方式 | 产出 |
|------|------|------|
| iOS | Capacitor → Xcode | IPA |
| Android | Capacitor → Gradle | APK |
| 手表 | 窄屏 `@media` 自适应 | 同 APK |
| 智能眼镜 | 窄 FOV 自动检测 + 语音口令 | 同 APK |
| 智能麦克风 | Web Speech API `es-ES` 跟读 | 同 APK |
| 智能耳机 | MediaSession 线控 | 同 APK |
| 智能戒指 | DeviceOrientation | 翻页/翻面/朗读 |
| 智能手杖 | DeviceMotion | 敲击翻面/朗读 |

## 命令

```bash
npm install
npm test
npm run build
npm start              # http://localhost:5181
npm run sync:android
npm run apk:debug
```

## 智能设备

逻辑在 `src/smart-devices.js`：

- **眼镜**：`isGlassesMode()` 窄屏检测，`body.glasses-mode` 大字号 UI，`SpeechRecognition` 连续监听
- **麦克风**：`getUserMedia` 授权 + `es-ES` 单次识别，`matchPronunciation()` 模糊匹配
- **耳机**：`navigator.mediaSession` 上一曲/下一曲/播放/暂停 + 静默音频保活

戒指/手杖见 `src/wearable-input.js`，回调 `window.onWearableGesture`。

HTML / `src/` 变更后先 `npm run build`，再 `npx cap sync`。

## Harness / Loop（助手）

- 遵循根 `/Users/skat/AGENTS.md`：**Harness Engineering** + **Loop Engineering**
- Guide = 本文件；Sensor = 下方验证命令；同类失误第二次须沉淀规则或测试（棘轮）
- 开干前写清 **Done**；每切片过验证环；显式停止（成功 / 上限 / 无进展 / 人审）
- 详解：`docs/HARNESS_ENGINEERING.md`、`docs/LOOP_ENGINEERING.md`

## 验证环 / Done

```bash
npm install
npm test          # 若有
npm run build     # 或 build:web
npx cap sync android   # 若有 android/
# 可选：JAVA_HOME=…/openjdk@17 npm run apk:debug
```

**Done 示例**：测试通过（若有）+ web 产物进 `www/`/`dist/` + `cap sync` 无报错。可选穿戴未做可搁置，不纳入强制 Done。
