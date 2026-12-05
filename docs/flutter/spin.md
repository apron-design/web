# 加载指示 ApronSpin

表示局部或整个区域正在处理任务。

```dart
ApronSpin(loading: isSaving, tip: '正在保存…', child: form)
```

## API

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| loading | 是否显示加载状态 | `bool` | `true` |
| tip | 指示器下方的提示文字 | `String?` | `null` |
| child | 被遮罩的内容；为空时只显示指示器 | `Widget?` | `null` |

设 `loading: false` 后原样显示 child；没有 child 则为空。
