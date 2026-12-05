# 验证码输入 ApronInputOtp

用于定长验证码或分段口令。星号定义输入位，格式中的其他字符作为固定分隔符。

```dart
ApronInputOtp(
  length: 6,
  type: ApronInputType.number,
  onChanged: (value) {},
  onFinish: submitCode,
)
```

## API

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| controller | 可选文本控制器 | `TextEditingController?` | `null` |
| value | 受控输入值 | `String?` | `null` |
| defaultValue | 非受控初始值 | `String` | `''` |
| length | 默认输入位数 | `int` | `6` |
| format | 槽位模板；`*` 表示输入位，至少包含一个 `*` | `String?` | `null`（按 length 生成） |
| size | 槽位尺寸：defaultSize 或 small | `ApronInputOtpSize` | `defaultSize` |
| square | 使用方形输入槽 | `bool` | `false` |
| type | 输入类型；number 仅接收数字 | `ApronInputType` | `number` |
| status | 状态：normal、success、error | `ApronInputOtpStatus` | `normal` |
| disabled | 禁用输入 | `bool` | `false` |
| autoFocus | 首次构建后自动聚焦 | `bool` | `false` |
| onChanged | 输入变化回调 | `ValueChanged<String>?` | `null` |
| onFinish / onComplete | 输入位填满时回调 | `ValueChanged<String>?` | `null` |
| onStatusReset | 错误状态下退格清空时通知外层 | `VoidCallback?` | `null` |

受控模式应在 `onChanged` 后同步更新 `value`。
