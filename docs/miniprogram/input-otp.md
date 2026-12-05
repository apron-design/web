# InputOtp 验证码输入

用于短信或邮箱验证码等定长字符输入。

```xml
<apron-input-otp format="******" bind:change="onCodeChange" bind:finish="onCodeFinish" />
```

`format` 决定输入位数和占位格式；输入变化触发 `change`，输入完成触发 `finish` 与 `complete`。
