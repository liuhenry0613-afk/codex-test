# 视频 AI 拆解加载动效设计稿（参考蓝色流体球）

## 1. 设计目标
- **场景**：内容管理平台中，用户上传视频后，系统进行 AI 拆解（镜头切分、语音识别、字幕提取、标签生成）。
- **目标**：通过一个“科技流体球”加载动效传达“正在被智能解析”，降低等待焦虑。
- **关键词**：流体、分层、扫描、分解重组、可信赖。

## 2. 视觉方向
### 2.1 主体形态
- 以 **蓝青渐变球体** 为核心（参考图风格）。
- 外层为柔和发光环，内层为 3~5 条弧形流体带，形成“数据轨道”视觉。
- 球体中心叠加半透明“播放三角形”轮廓，暗示视频语义。

### 2.2 色彩建议（Dark UI）
- 主色：`#2C5BFF`
- 高亮：`#33E6FF`
- 过渡：`#4BA3FF`
- 阴影：`#132A7A`
- 背景：`#0A1022`

## 3. 动效分镜（循环 2.4s）
### 阶段 A：启动扫描（0%~25%）
- 上方向下出现一条细扫描光（亮青色，透明度 0 -> 0.8 -> 0）。
- 球体外环轻微膨胀（scale 1.00 -> 1.05）。

### 阶段 B：流体旋转（25%~70%）
- 内部 3 条流体带反向慢速旋转（1 条顺时针，2 条逆时针）。
- 透明层叠带来“AI 正在拆分镜头层”的感受。

### 阶段 C：结果聚合（70%~100%）
- 球心出现 4~6 个小粒子向中心聚合并淡出。
- 外环恢复原始尺寸，形成循环闭环。

## 4. 状态文案（可选）
建议与动效下方文案联动，每 1.2s 切换：
1. 正在识别镜头结构...
2. 正在提取语音与字幕...
3. 正在生成标签与摘要...

## 5. 交互与体验规范
- 首屏出现时间 > 400ms 才展示加载动画，避免闪烁。
- 超过 10s 展示「继续后台处理」按钮。
- 超过 20s 增加「预计剩余时间」提示。
- 动效应支持 `prefers-reduced-motion`，降级为静态球体 + 进度条。

## 6. 产出规格
- 建议尺寸：`256x256`（主界面），`128x128`（列表行内）。
- 帧率：24fps。
- 时长：2.4s，**无缝循环**。
- 格式优先级：
  1. Lottie (`.json`)
  2. WebM (alpha)
  3. GIF（兜底）

## 7. CSS 原型（可直接给前端快速验证）
```html
<div class="ai-loader">
  <div class="orb"></div>
  <div class="ring"></div>
  <div class="band b1"></div>
  <div class="band b2"></div>
  <div class="band b3"></div>
  <div class="scan"></div>
</div>
```

```css
.ai-loader {
  position: relative;
  width: 220px;
  height: 220px;
  border-radius: 50%;
  background: radial-gradient(circle at 30% 25%, #7fd8ff 0%, #2c5bff 45%, #1635c7 100%);
  box-shadow: 0 0 30px rgba(51, 230, 255, 0.35), inset 0 -20px 40px rgba(0, 0, 0, 0.2);
  overflow: hidden;
}

.ring {
  position: absolute;
  inset: -4px;
  border-radius: 50%;
  border: 2px solid rgba(68, 222, 255, 0.5);
  animation: pulse 2.4s ease-in-out infinite;
}

.band {
  position: absolute;
  left: -8%;
  width: 116%;
  height: 34%;
  border-radius: 50%;
  background: linear-gradient(90deg, rgba(31,72,255,0.8), rgba(49,231,255,0.75));
  filter: blur(0.5px);
  mix-blend-mode: screen;
}

.b1 { top: 18%; transform: rotate(-12deg); animation: spinA 2.4s linear infinite; }
.b2 { top: 42%; transform: rotate(8deg);  animation: spinB 2.4s linear infinite; opacity: 0.85; }
.b3 { top: 66%; transform: rotate(-6deg); animation: spinA 2.8s linear infinite reverse; opacity: 0.72; }

.scan {
  position: absolute;
  left: -5%;
  width: 110%;
  height: 26%;
  background: linear-gradient(180deg, rgba(51,230,255,0), rgba(51,230,255,0.45), rgba(51,230,255,0));
  animation: scan 2.4s ease-in-out infinite;
}

@keyframes scan {
  0%   { top: -25%; opacity: 0; }
  18%  { opacity: .9; }
  50%  { top: 40%; opacity: .6; }
  82%  { opacity: .2; }
  100% { top: 110%; opacity: 0; }
}

@keyframes pulse {
  0%, 100% { transform: scale(1); opacity: .75; }
  35%      { transform: scale(1.05); opacity: 1; }
}

@keyframes spinA {
  0%   { transform: translateX(0) rotate(-12deg); }
  50%  { transform: translateX(4px) rotate(-5deg); }
  100% { transform: translateX(0) rotate(-12deg); }
}

@keyframes spinB {
  0%   { transform: translateX(0) rotate(8deg); }
  50%  { transform: translateX(-5px) rotate(15deg); }
  100% { transform: translateX(0) rotate(8deg); }
}

@media (prefers-reduced-motion: reduce) {
  .ring, .band, .scan { animation: none; }
}
```

## 8. 给动效设计师（AE/Figma）的制作指令
- 使用 4 层椭圆遮罩 + 3 层渐变流体路径。
- 主循环 2.4 秒，首尾关键帧严格一致。
- 扫描线采用 Add/Screen 混合模式，避免边缘硬切。
- 导出时准备两版：
  - 透明背景（用于深色面板悬浮）
  - 深色底版（用于普通页面直接显示）
