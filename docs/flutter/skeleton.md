# 骨架屏 ApronSkeleton

为加载中的内容提供占位轮廓，并带有渐变动画。

```dart
const Column(children: [
  ApronSkeleton(width: 180, height: 18),
  SizedBox(height: 8),
  ApronSkeleton(width: 260, height: 14),
  ApronSkeleton(circle: true, width: 40, height: 40),
])
```

## API

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| width | 占位宽度 | `double` | `double.infinity` |
| height | 单行占位高度 | `double` | `16` |
| circle | 是否渲染圆形；圆形直径使用 width | `bool` | `false` |
| lines | 文本占位行数 | `int` | `1` |
