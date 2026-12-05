# 抽屉 ApronDrawer

使用静态方法打开从屏幕边缘进入的抽屉，返回 Navigator 结果。

```dart
final result = await ApronDrawer.show<bool>(
  context: context,
  placement: ApronDrawerPlacement.bottom,
  title: '筛选',
  leadingButtonText: '取消',
  onLeadingPressed: (ctx) => Navigator.of(ctx).pop(false),
  trailingButtonText: '完成',
  onTrailingPressed: (ctx) => Navigator.of(ctx).pop(true),
  child: const FilterPanel(),
)
```

## API

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| context | 当前路由上下文 | `BuildContext` | -（必填） |
| child | 抽屉内容 | `Widget` | -（必填） |
| placement | 出现方向：left/right/top/bottom | `ApronDrawerPlacement` | `bottom` |
| title | 顶部标题 | `String?` | `null` |
| leadingButtonText / onLeadingPressed | 左侧头部按钮文案/回调 | `String?` / `ApronDrawerAction?` | `null` |
| trailingButtonText / onTrailingPressed | 右侧头部按钮文案/回调 | `String?` / `ApronDrawerAction?` | `null` |
| barrierDismissible | 点击遮罩是否关闭 | `bool` | `true` |
| width | 左右抽屉宽度 | `double` | `300` |
| height | 上下抽屉高度 | `double?` | `null` |
| horizontalContentPadding | 水平内容内边距 | `double` | `12` |
| keepScrollPlace | 重新打开时保留滚动位置 | `bool` | `false` |

纵向抽屉的可滚动子内容应使用默认 primary ScrollController，滚动位置保持功能才可工作。
