# 复选框 ApronCheckbox

用于布尔选项。当前值由调用方控制，并通过 `onChanged` 更新。

```dart
ApronCheckbox(
  value: accepted,
  onChanged: (value) => setState(() => accepted = value),
  label: const Text('我已阅读条款'),
  labelClickable: true,
)
```

## API

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| value | 是否选中 | `bool` | -（必填） |
| onChanged | 选中状态变化回调；为空时禁用 | `ValueChanged<bool>?` | -（必填） |
| label | 可选标签 Widget | `Widget?` | `null` |
| enabled | 是否启用控件 | `bool` | `true` |
| labelClickable | 点击标签是否切换状态 | `bool` | `false` |
| indeterminate | 是否显示半选态；点击后回传 true | `bool` | `false` |
