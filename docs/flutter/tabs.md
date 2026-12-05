# 标签页 ApronTabs

展示横向可选标签。当前组件负责标签选择，不负责渲染对应内容面板。

```dart
ApronTabs(
  tabs: const ['概览', '详情'],
  index: selectedIndex,
  onChanged: (index) => setState(() => selectedIndex = index),
)
```

`tabs`、`index`、`onChanged` 必填；`capsule` 默认 `false`，设为 `true` 使用胶囊样式。空标签列表渲染为空组件。
