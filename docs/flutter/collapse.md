# 折叠面板 ApronCollapse

`ApronCollapse` 用于展开或收起分组内容。面板项通过 `ApronCollapseItem` 描述标题与内容。

```dart
ApronCollapse(items: const [
  ApronCollapseItem(title: '说明', child: Text('这里是详细内容')),
])
```

多个面板的展开策略和默认状态以当前构造参数为准；示例展示基本结构。
