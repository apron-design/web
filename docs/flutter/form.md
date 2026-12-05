# 表单 ApronForm

`ApronForm` 是 Flutter `Form` 的轻量封装，接受一个表单子树。

```dart
ApronForm(
  autovalidateMode: AutovalidateMode.onUserInteraction,
  onChanged: () => setState(() {}),
  child: Column(children: [
    ApronInput(label: '邮箱', type: ApronInputType.email),
  ]),
)
```

## API

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| child | 表单内容 | `Widget` | -（必填） |
| onChanged | 表单字段变化时回调 | `VoidCallback?` | `null` |
| autovalidateMode | 自动校验模式 | `AutovalidateMode?` | `null` |

校验和提交仍通过 Flutter 的 FormState/表单字段机制处理。
