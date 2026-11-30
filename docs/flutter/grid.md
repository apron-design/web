# 栅格 ApronGrid

`ApronGridRow` 与 `ApronGridCol` 用于把内容组织在六列栅格中。列宽由 `span` 指定，`gutter` 用于设置列间距。

```dart
ApronGridRow(
  gutter: 12,
  children: const [
    ApronGridCol(span: 3, child: Text('左侧')),
    ApronGridCol(span: 3, child: Text('右侧')),
  ],
)
```

此示例展示两个等宽列。响应式断点及边界行为请以当前实现为准，完整 API 说明待补充。
