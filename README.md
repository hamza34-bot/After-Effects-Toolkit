# After Effects Toolkit

Free MIT-licensed expressions and scripts for motion designers. **Development preview: not yet tested in After Effects.**

## Expressions

| Tool | Property | Purpose |
|---|---|---|
| [Animated-Counter](expressions/Animated-Counter.js) | Source Text | Smooth number counter |
| [Random-Digits-Freeze](expressions/Random-Digits-Freeze.js) | Source Text | Random digits then final text |
| [Auto-Bounce](expressions/Auto-Bounce.js) | Position, Scale, Rotation | Damped overshoot after keyframes |
| [Year-Counter](expressions/Year-Counter.js) | Source Text | Animate years |
| [Percentage-Counter](expressions/Percentage-Counter.js) | Source Text | Animate percentage |
| [Currency-Counter](expressions/Currency-Counter.js) | Source Text | Animate dollar amount |
| [Countdown](expressions/Countdown.js) | Source Text | Countdown in seconds |
| [Digital-Clock](expressions/Digital-Clock.js) | Source Text | Elapsed minutes and seconds |
| [Frame-Counter](expressions/Frame-Counter.js) | Source Text | Display elapsed frames |
| [Typewriter](expressions/Typewriter.js) | Source Text | Reveal text progressively |
| [Blinking-Cursor](expressions/Blinking-Cursor.js) | Source Text | Append blinking cursor |
| [Loop-Cycle](expressions/Loop-Cycle.js) | Keyframed numeric property | Repeat keyframes |
| [Loop-PingPong](expressions/Loop-PingPong.js) | Keyframed numeric property | Alternate keyframe direction |
| [Loop-Offset](expressions/Loop-Offset.js) | Keyframed numeric property | Repeat with accumulated offset |
| [Float-Position](expressions/Float-Position.js) | Position | Gentle vertical floating |
| [Horizontal-Sway](expressions/Horizontal-Sway.js) | Position | Horizontal oscillation |
| [Breathing-Scale](expressions/Breathing-Scale.js) | Scale | Subtle rhythmic scale |
| [Pulse-Scale](expressions/Pulse-Scale.js) | Scale | Rhythmic scale pulse |
| [Pendulum](expressions/Pendulum.js) | Rotation | Pendulum swing |
| [Continuous-Spin](expressions/Continuous-Spin.js) | Rotation | Constant rotation |
| [Stepped-Rotation](expressions/Stepped-Rotation.js) | Rotation | Ticking rotation |
| [Camera-Shake](expressions/Camera-Shake.js) | Camera Position | Subtle camera shake |
| [Camera-Drift](expressions/Camera-Drift.js) | Camera Position | Slow camera drift |
| [Smoke-Drift](expressions/Smoke-Drift.js) | Position | Upward drift with sideways sway |
| [Smoke-Expansion](expressions/Smoke-Expansion.js) | Scale | Gradual expansion |
| [Fade-In](expressions/Fade-In.js) | Opacity | Fade in from layer start |
| [Fade-Out](expressions/Fade-Out.js) | Opacity | Fade out near layer end |
| [Blink-Opacity](expressions/Blink-Opacity.js) | Opacity | Blink at regular intervals |
| [Map-Pin-Pulse](expressions/Map-Pin-Pulse.js) | Scale | Map marker pulse |
| [Progress-Bar](expressions/Progress-Bar.js) | Scale | Horizontal progress from zero |

## Scripts

- [Prefix-Selected-Layers](scripts/Prefix-Selected-Layers.jsx): Add a prefix to selected layer names
- [Number-Selected-Layers](scripts/Number-Selected-Layers.jsx): Number selected layers in timeline order
- [Set-Layer-Label](scripts/Set-Layer-Label.jsx): Set label color index 0–16
- [Select-All-Layers](scripts/Select-All-Layers.jsx): Select all layers in active composition
- [Stagger-Selected-Layers](scripts/Stagger-Selected-Layers.jsx): Offset selected unlocked layers by frame intervals

## Usage

Expressions: open the indicated property, Option/Alt-click its stopwatch and paste the code. Use the JavaScript expression engine. For bounce, use keyframes with nonzero incoming velocity. For progress bars, place the anchor at the left edge. Smoke expressions animate a layer, not a fluid simulation.

Scripts: save the JSX file locally, open a composition, select layers where needed, then File > Scripts > Run Script File. Test on a duplicate composition first.

## Status

Syntax checks only; runtime compatibility and visual results are unverified. Contributions and bug reports are welcome. See LICENSE in the repository.

## شرح بالعربية

الأكسبريشنات: افتح الخاصية المحددة في الجدول واضغط Option أو Alt مع الساعة ثم الصق الكود. السكربتات: افتح كومب وحدد اللايرات المطلوبة ثم File > Scripts > Run Script File. جرّب على نسخة من المشروع أولاً. الأدوات في مرحلة تجريبية ولم تختبر داخل أفتر إفكت بعد.
