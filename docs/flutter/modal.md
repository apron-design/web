# 模态框 ApronModal

`showApronModal<T>` 以 Flutter 对话框形式展示标题、内容和操作按钮，并返回用户操作结果。

```dart
final result = await showApronModal<bool>(
  context: context,
  title: const Text('确认操作'),
  child: const Text('是否继续？'),
  actions: [TextButton(onPressed: () => Navigator.pop(context, true), child: const Text('确定'))],
);
```

对话框应聚焦必要决策；取消和确认语义由调用方定义。
