# 气泡确认 ApronPopconfirm

`showApronPopconfirm` 展示确认对话框并以布尔值返回结果。

```dart
final confirmed = await showApronPopconfirm(
  context: context,
  title: '删除这条记录？',
);
```

用户取消或关闭对话框时返回 `false`；只有确认后才执行不可逆操作。
