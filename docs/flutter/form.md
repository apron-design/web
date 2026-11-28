# 表单 ApronForm

`ApronForm` 是 Flutter `Form` 的轻量封装，可承载标准表单字段并监听表单变化。

```dart
ApronForm(
  onChanged: () {},
  child: Column(children: const [Text('在此放置表单项')]),
)
```

表单校验仍可配合 Flutter 的 `Form` 与 `FormField` 机制使用。
