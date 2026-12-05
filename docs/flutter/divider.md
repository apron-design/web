# 分割线 ApronDivider

绘制水平分割线，可选标签和虚线。

```dart
const ApronDivider(
  dashed: true,
  align: ApronDividerAlign.center,
  child: Text('更多'),
)
```

## API

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| dashed | 是否使用虚线 | `bool` | `false` |
| align | 标签对齐位置：left、center、right | `ApronDividerAlign` | `left` |
| child | 可选标签；为空时显示完整横线 | `Widget?` | `null` |
| margin | 分割线外边距 | `EdgeInsetsGeometry` | 上下各 16 |

标签靠左时前方绘制短线；居中和靠右时根据位置分配两侧线段。
