# 视频播放器 ApronVideo

播放器接收单个源或播放列表，支持播放控制、封面、字幕、倍速、音量和全屏模式。

```dart
ApronVideo(
  url: 'https://example.com/video.mp4',
  poster: 'https://example.com/poster.jpg',
  aspectRatio: 16 / 9,
  autoPlay: false,
  looping: false,
)
```

## API

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| url / src | 单个媒体源地址，至少与 source 之一提供 | `String?` | `null` |
| source | 播放列表；元素为 URL 字符串或 ApronVideoSource | `List<Object>?` | `null` |
| poster | 单源封面图片地址 | `String?` | `null` |
| cc | 字幕文件地址（SubRip） | `String?` | `null` |
| primaryColor | 播放控件主题色 | `Color?` | `null` |
| autoPlay | 初始化后自动播放 | `bool` | `false` |
| looping | 单项循环播放 | `bool` | `false` |
| aspectRatio | 播放区域宽高比 | `double` | `16 / 9` |

播放列表项 `ApronVideoSource` 必填 url，并可选 title、summary、poster、cc。网络权限、编解码器和字幕文件格式受平台约束。
