# 下拉刷新 ApronPullDownRefresh

对纵向滚动内容添加 Flutter 标准下拉刷新指示器。

```dart
ApronPullDownRefresh(
  onRefresh: loadLatest,
  child: ListView.builder(
    physics: const AlwaysScrollableScrollPhysics(),
    itemCount: items.length,
    itemBuilder: (context, index) => ListTile(title: Text(items[index])),
  ),
)
```

## API

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| onRefresh | 下拉触发的异步刷新回调 | `Future<void> Function()` | -（必填） |
| child | 纵向可滚动内容 | `Widget` | -（必填） |
| color | 指示器前景色 | `Color?` | 主题次色 |
| backgroundColor | 指示器背景色 | `Color?` | 主题浮层背景 |
| displacement | 指示器停止位置 | `double` | `40` |
| edgeOffset | 指示器相对边缘偏移 | `double` | `0` |
| triggerMode | 触发模式 | `RefreshIndicatorTriggerMode` | `onEdge` |

空列表可使用 `AlwaysScrollableScrollPhysics`。
