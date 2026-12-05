# 标签 ApronTag

用于状态和分类标识，支持主要样式及关闭操作。

```dart
ApronTag(
  primary: true,
  closable: true,
  onClose: removeTag,
  child: const Text('进行中'),
)
```

## API

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| child | 标签内容 | `Widget` | -（必填） |
| primary | 使用主要样式 | `bool` | `false` |
| closable | 显示关闭入口 | `bool` | `false` |
| onClose | 关闭时回调 | `VoidCallback?` | `null` |

关闭后当前实例隐藏；需要恢复时由上层状态重建。
