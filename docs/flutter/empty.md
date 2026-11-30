# 空状态 ApronEmpty

当列表、搜索或页面没有可展示内容时，使用 `ApronEmpty` 提示用户。

```dart
ApronEmpty(
  description: '暂无记录',
  action: TextButton(onPressed: () {}, child: const Text('重新加载')),
)
```

可设置 `description`、`icon` 和 `action`；默认文案为“暂无数据”。
