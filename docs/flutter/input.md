# 输入框 ApronInput

文本输入组件支持标签、提示、辅助/错误信息、清除操作、前后缀和密码可见性切换。

```dart
ApronInput(
  label: '邮箱',
  type: ApronInputType.email,
  hintText: 'name@example.com',
  required: true,
  clearable: true,
  onChanged: (value) {},
)
```

## API

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| controller | 外部文本控制器；不传时组件管理内部控制器 | `TextEditingController?` | `null` |
| initialValue | 初始文本 | `String?` | `null` |
| type | 输入语义/键盘类型：text、password、email、number、tel、url、search | `ApronInputType` | `text` |
| clearable | 显示清除按钮 | `bool` | `false` |
| onClear | 点击清除时回调 | `VoidCallback?` | `null` |
| hintText | 占位提示 | `String?` | `null` |
| label | 字段标签 | `String?` | `null` |
| required | 普通标签后显示必填标记 | `bool` | `false` |
| floatingLabel | 使用输入框浮动标签 | `bool` | `false` |
| errorText | 错误文本；同时显示错误样式 | `String?` | `null` |
| helperText | 辅助说明 | `String?` | `null` |
| enabled | 是否可编辑 | `bool` | `true` |
| obscureText | 隐藏输入文本 | `bool` | `false` |
| maxLines | 可见输入行数；密码模式固定单行 | `int` | `1` |
| onChanged | 文本变化回调 | `ValueChanged<String>?` | `null` |
| prefix / suffix | 前置/后置 Widget | `Widget?` | `null` |
| keyboardType | 覆盖默认键盘类型 | `TextInputType?` | `null` |

密码类型会提供可见性切换；`controller` 由调用方创建时也应由调用方负责释放。
