# 开关 ApronSwitch

用于立即生效的布尔设置。状态由调用方传入并在回调中更新。

```dart
ApronSwitch(
  value: notificationsEnabled,
  size: ApronSwitchSize.small,
  variant: ApronSwitchVariant.secondary,
  onChanged: (value) => setState(() => notificationsEnabled = value),
  label: const Text('通知'),
)
```

## API

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| value | 当前开关状态 | `bool` | -（必填） |
| onChanged | 状态变化回调；为空时禁用 | `ValueChanged<bool>?` | -（必填） |
| label | 可选标签 Widget | `Widget?` | `null` |
| size | 尺寸：defaultSize、small、mini | `ApronSwitchSize` | `defaultSize` |
| variant | 选中态颜色：defaultVariant、primary、secondary | `ApronSwitchVariant` | `defaultVariant` |
