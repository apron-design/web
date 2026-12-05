# 单选框 ApronRadio<T>

`ApronRadio<T>` 表示一组选项中的单个候选值。通过相同的 `groupValue` 管理同组选择。

```dart
ApronRadio<String>(
  value: 'email',
  groupValue: channel,
  onChanged: (value) => setState(() => channel = value),
  label: const Text('电子邮件'),
  labelClickable: true,
)
```

## API

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| value | 当前选项值 | `T` | -（必填） |
| groupValue | 当前组的选中值 | `T?` | -（必填） |
| onChanged | 选项变化回调；为空时禁用 | `ValueChanged<T?>?` | -（必填） |
| label | 可选标签 Widget | `Widget?` | `null` |
| labelClickable | 点击标签是否选择此项 | `bool` | `false` |
