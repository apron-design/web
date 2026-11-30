# 输入框 ApronInput

`ApronInput` 用于单行或多行文本输入，可设置标签、提示语、前后缀及内容变化回调。

```dart
ApronInput(
  label: '昵称',
  hintText: '请输入昵称',
  onChanged: (value) {},
)
```

受控场景可提供 `TextEditingController`；密码场景可启用 `obscureText`。
