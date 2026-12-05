# 单元格 ApronCellGroup / ApronCellItem

适合设置页或列表中的标题、说明和尾部值。

```dart
ApronCellGroup(
  title: '账户',
  children: const [
    ApronCellItem(
      title: '个人资料',
      description: '姓名与头像',
      icon: Icon(Icons.person_outline),
      link: true,
    ),
    ApronCellItem(title: '版本', content: Text('27.0')),
  ],
)
```

## API

### ApronCellGroup

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| children | 单元格条目列表 | `List<ApronCellItem>` | -（必填） |
| title | 分组标题 | `String?` | `null` |

### ApronCellItem

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| title | 主标题 | `String` | -（必填） |
| description | 辅助说明 | `String?` | `null` |
| icon | 前置图标 | `Widget?` | `null` |
| content | 右侧自定义内容 | `Widget?` | `null` |
| link | 显示右侧箭头 | `bool` | `false` |
| onTap | 点击回调；为空时不响应点击 | `VoidCallback?` | `null` |
