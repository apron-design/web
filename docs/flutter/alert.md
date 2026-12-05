# 警告 ApronAlert

页面内展示需要用户留意的信息，可选信息、成功、警告和错误类型。

```dart
const ApronAlert(
  message: '设置已保存',
  type: ApronAlertType.success,
  closable: true,
)
```

## API

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| message | 提示内容 | `String` | -（必填） |
| type | 提示类型：info、success、warning、error | `ApronAlertType` | `info` |
| closable | 是否显示关闭操作 | `bool` | `false` |

关闭后当前实例隐藏，重新展示需由外层重建。
