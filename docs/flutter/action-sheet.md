# 操作菜单 ApronActionSheet

以底部抽屉形式呈现一组菜单或链接操作。

```dart
await ApronActionSheet.show(
  context: context,
  items: [
    ApronActionSheetItem(
      title: '编辑',
      icon: Icons.edit_outlined,
      onPressed: edit,
    ),
    ApronActionSheetItem(
      title: '删除',
      type: ApronActionSheetItemType.menu,
      destructive: true,
      onPressed: remove,
    ),
  ],
)
```

## API

### ApronActionSheet.show

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| context | 当前路由上下文 | `BuildContext` | -（必填） |
| items | 操作菜单项 | `List<ApronActionSheetItem>` | -（必填） |
| cancelText | 取消操作文案 | `String` | `取消` |
| onCancel | 取消回调 | `VoidCallback?` | `null` |

### ApronActionSheetItem

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| title | 操作名称 | `String` | -（必填） |
| type | 菜单或链接样式 | `ApronActionSheetItemType` | `menu` |
| icon | 前置图标 | `IconData?` | `null` |
| destructive | 危险操作样式 | `bool` | `false` |
| onPressed | 操作回调 | `VoidCallback?` | `null` |

选择项目会关闭菜单并调用对应回调。
