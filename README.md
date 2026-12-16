# 开口！合唱团 · Choir Cue

[在线试玩](https://fullstackinnoai.github.io/choir-cue/) · [八人加演](https://fullstackinnoai.github.io/choir-cue/octet.html)

## 人声合成技术致谢

《开口！合唱团》使用 Jameson Hodge 开发的开源人声合成器 [CHIMERA](https://github.com/jamesondh/chimera-vocal-synth)（0.2.3，MIT 许可），为八人加演曲目《唱亮夜空》和《谁还没张嘴？》离线合成人声与嘴鼓分轨。游戏在浏览器中通过 Web Audio API 实时控制各声部的进场、力度与收声。感谢 Jameson Hodge 和开源社区。

## Vocal synthesis credits

The eight-singer encore in *Choir Cue* uses [CHIMERA](https://github.com/jamesondh/chimera-vocal-synth) 0.2.3, an open-source vocal synthesizer by Jameson Hodge, to render vocal and beatbox tracks offline for “唱亮夜空” and “谁还没张嘴？”. The browser uses the Web Audio API to control entrances, dynamics and cutoffs during play. We thank Jameson Hodge and the open-source community.

[CHIMERA source and MIT license](https://github.com/jamesondh/chimera-vocal-synth/blob/7580c2d/LICENSE) · [Full acknowledgements and notices](./credits.txt)

The MIT license below applies to CHIMERA. It does not set the license for the game or its original artwork and music.

MIT License

Copyright (c) 2026 Jameson Hodge

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

## v018 · 指挥方式

建议用桌面 Chrome 直接打开试玩链接并开启声音。键鼠可独立游玩。选择「手机扫码」后用手机相机扫码，点名试音，回电脑开始。手机需要联网，体感模式需传感器授权。二维码含临时密钥，请勿转发。EMQX 公共中继转发加密的控制消息和舞台提示，网络延迟可能影响判定。也可用支持 Web Bluetooth 的浏览器连接已刷入 Choir Baton 兼容固件的 M5Stack StopWatch。

## v019 · 中文 / English

在主菜单或八人加演右上角切换语言。浏览器会记住选择，手机扫码后沿用舞台语言。歌曲和影片保留原声。

Choose 中文 or English at the top right of either menu. Your choice is saved in this browser and shared with the phone controller via the QR code. The encore keeps the original sung lyrics and adds English subtitles for Mandarin and Japanese lines.

[Play in English](https://fullstackinnoai.github.io/choir-cue/?lang=en) · [中文试玩](https://fullstackinnoai.github.io/choir-cue/?lang=zh)
