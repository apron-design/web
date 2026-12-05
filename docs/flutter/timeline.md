# 时间线 ApronTimeline

按垂直顺序展示事件。每个节点用 `ApronTimelineItem` 声明。

```dart
ApronTimeline(items: const [
  ApronTimelineItem(title: '订单创建', subtitle: '今天 09:30'),
  ApronTimelineItem(title: '已发货', subtitle: '今天 14:10'),
])
```

条目 `title` 必填；`subtitle` 和 `color` 可选。时间线的 `items` 必填；节点颜色未指定时使用主题边框色。
