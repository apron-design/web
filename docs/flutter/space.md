# 间距 ApronSpace

在一组 Widget 之间增加一致间距，支持横向、纵向和横向换行。

```dart
ApronSpace(
  size: ApronSpaceSize.middle,
  spacing: 12,
  children: const [Text('取消'), Text('保存')],
)
```

## API

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| children | 子组件列表 | `List<Widget>` | -（必填） |
| orientation | 排列方向：horizontal 或 vertical | `ApronSpaceOrientation` | `horizontal` |
| size | 预设间距：small/middle/large 对应 8/16/24 | `ApronSpaceSize` | `middle` |
| spacing | 显式间距；未设置时使用 size 对应值 | `double?` | `null` |
| align | 交叉轴对齐方式：start/end/center/baseline | `ApronSpaceAlign?` | `null`（center） |
| wrap | 横向布局是否换行；换行间距与 spacing 相同 | `bool` | `false` |

纵向布局使用 Column；横向不换行使用 Row。baseline 适用于横向不换行布局。
