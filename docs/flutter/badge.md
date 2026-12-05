# 徽标 ApronBadge

在子组件右上方叠加数字、文字或圆点。

```dart
ApronBadge(
  count: 5,
  overflowCount: 99,
  child: const Icon(Icons.notifications_outlined),
)
```

## API

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| child | 被徽标标记的子组件 | `Widget` | -（必填） |
| dot | 显示圆点；不显示文本 | `bool` | `false` |
| count | 数字；小于等于 0 且无自定义内容时不展示 | `int?` | `null` |
| overflowCount | 超出后显示的上限数值，例如 `99+` | `int` | `99` |
| content | 自定义徽标文本，优先于 count | `String?` | `null` |
