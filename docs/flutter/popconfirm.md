# 气泡确认 ApronPopconfirm

在触发控件附近打开确认面板。确认和取消动作由回调提供。

```dart
ApronPopconfirm(
  title: '删除记录？',
  content: '此操作无法撤销。',
  danger: true,
  onConfirm: deleteRecord,
  child: const Text('删除'),
)
```

## API

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| title | 确认标题 | `String` | -（必填） |
| child | 打开确认面板的触发组件 | `Widget` | -（必填） |
| content | 补充说明 | `String?` | `null` |
| confirmText | 确认按钮文案 | `String` | `确定` |
| cancelText | 取消按钮文案 | `String` | `取消` |
| onConfirm | 确认回调 | `VoidCallback?` | `null` |
| onCancel | 取消回调 | `VoidCallback?` | `null` |
| placement | 首选位置：top 或 bottom；空间不足时自动翻转 | `ApronPopconfirmPlacement` | `top` |
| danger | 危险操作样式 | `bool` | `false` |

点击外部会关闭面板。
