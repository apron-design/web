# 气泡 ApronPopover

点击触发器显示锚定的补充内容。

```dart
ApronPopover(
  label: '帮助信息',
  child: const Icon(Icons.info_outline),
  content: const Text('此处展示补充说明。'),
)
```

`child` 与 `content` 必填；`label` 默认“更多信息”，用于触发器提示。当前实现使用弹出菜单承载内容，不提供独立定位配置。
