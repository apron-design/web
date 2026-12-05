# 链接 ApronLink

提供带 Apron 样式的可点击文本。组件不处理 URL 或路由，跳转逻辑放在 `onPressed` 中。

```dart
ApronLink(
  variant: ApronLinkVariant.secondary,
  underline: ApronLinkUnderline.hover,
  onPressed: openDetails,
  child: const Text('查看详情'),
)
```

## API

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| onPressed | 点击回调；为 `null` 时禁用 | `VoidCallback?` | -（必填） |
| child | 链接内容 | `Widget` | -（必填） |
| variant | 链接变体 | `ApronLinkVariant` | `secondary` |
| underline | 下划线显示时机：always、hover、never | `ApronLinkUnderline` | `never` |
| danger | 使用危险色 | `bool` | `false` |

组件提供 link 语义；桌面端支持悬停态。
