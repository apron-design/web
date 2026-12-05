# 工具提示 ApronTooltip

为控件提供简短说明，底层采用 Flutter Tooltip 行为。

```dart
ApronTooltip(
  message: '查看帮助',
  child: const Icon(Icons.help_outline),
)
```

`message` 和 `child` 均必填。触发时机和平台表现遵循 Flutter Tooltip 的默认交互。
