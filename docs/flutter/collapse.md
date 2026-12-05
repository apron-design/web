# 折叠面板 ApronCollapse

通过条目配置标题和内容，点击标题展开或收起。

```dart
ApronCollapse(
  accordion: true,
  items: const [
    ApronCollapseItem(
      title: Text('配送说明'),
      child: Text('工作日发货。'),
      initiallyExpanded: true,
    ),
    ApronCollapseItem(title: Text('退换政策'), child: Text('请联系客服。')),
  ],
)
```

## API

### ApronCollapseItem

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| title | 面板标题 | `Widget` | -（必填） |
| child | 展开后的面板内容 | `Widget` | -（必填） |
| initiallyExpanded | 初始是否展开 | `bool` | `false` |

### ApronCollapse

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| items | 面板条目 | `List<ApronCollapseItem>` | -（必填） |
| accordion | 是否同一时间只展开一个条目 | `bool` | `false` |
