# 验证码输入 ApronInputOtp

`ApronInputOtp` 用于输入短信或邮箱验证码等定长字符。

```dart
ApronInputOtp(length: 6, onChanged: (value) {})
```

输入位数和完成回调请按当前 API 配置；提交验证码前仍应由业务逻辑完成校验。
