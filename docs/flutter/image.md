# 图片 ApronImage

`ApronImage` 展示 `ImageProvider` 图片，提供加载占位、失败状态和可选预览。

```dart
ApronImage(
  image: const NetworkImage('https://example.com/photo.jpg'),
  width: 240,
  height: 160,
  fit: BoxFit.cover,
  preview: true,
)
```

## API

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| image | 图片源 | `ImageProvider<Object>` | -（必填） |
| width | 显示宽度 | `double?` | `null` |
| height | 显示高度 | `double?` | `null` |
| preview | 点击后启用预览层 | `bool` | `false` |
| fit | 图片填充方式 | `BoxFit` | `cover` |

预览支持缩放和拖动。网络图片需要设备联网。
