# 评分 ApronRate

使用星形图标展示评分。传入 `onChanged` 后可点击或拖动修改；不传则为只读状态。

```dart
ApronRate(
  value: rating,
  count: 5,
  allowHalf: true,
  onChanged: (next) => setState(() => rating = next),
)
```

## API

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| value | 当前评分 | `double` | -（必填） |
| onChanged | 评分变化回调；不传时只读 | `ValueChanged<double>?` | `null` |
| count | 星星数量，必须大于 0 | `int` | `5` |
| allowHalf | 拖动评分时是否支持半星 | `bool` | `false` |
