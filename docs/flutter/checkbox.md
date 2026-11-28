# 复选框 ApronCheckbox

`ApronCheckbox` 用于选择/取消单个布尔选项，可附带文字标签。

```dart
ApronCheckbox(
  value: accepted,
  onChanged: (value) => setState(() => accepted = value),
  label: const Text('我已阅读'),
)
```

`value` 由调用方持有；设置 `enabled: false` 可禁用交互。
