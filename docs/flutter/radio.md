# 单选 ApronRadio

`ApronRadio<T>` 用于在一组选项中选择一个值。

```dart
ApronRadio<String>(
  value: 'a',
  groupValue: selected,
  onChanged: (value) => setState(() => selected = value),
  label: const Text('选项 A'),
)
```

当前值由 `groupValue` 提供，选择变化通过 `onChanged` 返回。
