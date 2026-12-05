# 音频播放器 ApronAudio

播放器支持音频播放列表、标题/摘要、封面、LRC 歌词同步和主色定制。

```dart
ApronAudio(
  url: 'https://example.com/audio.mp3',
  title: '示例音频',
  lyrics: '[00:01.20]第一句歌词',
)
```

## API

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| url / src | 单个媒体源地址，至少与 source 之一提供 | `String?` | `null` |
| source | 播放列表；元素为 URL 字符串或 ApronAudioSource | `List<Object>?` | `null` |
| title | 单源标题 | `String?` | `null` |
| summary | 单源说明 | `String?` | `null` |
| poster | 封面图片地址 | `String?` | `null` |
| lyrics | LRC 格式歌词 | `String?` | `null` |
| primaryColor | 播放控件主题色 | `Color?` | `null` |
| autoPlay | 初始化后自动播放 | `bool` | `false` |

播放列表项 `ApronAudioSource` 必填 url，并可选 title、summary、poster、lyrics。资源格式、网络访问及后台播放能力依目标平台而异。
