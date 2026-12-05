# 头像 ApronAvatar

支持图片源、图标/文字回退，以及圆形或方形外观。

```dart
const ApronAvatar(
  size: ApronAvatarSize.middle,
  child: Text('AD'),
)
```

## API

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| size | 头像尺寸：mini/small/middle/large 对应 28/34/40/64 | `ApronAvatarSize` | `middle` |
| square | 使用 8 像素圆角方形 | `bool` | `false` |
| image | 图片源；加载失败时回退默认人像图标 | `ImageProvider<Object>?` | `null` |
| alt | 可访问性图片标签 | `String?` | `null` |
| child | 无图片时显示的图标或文字 | `Widget?` | 默认人像图标 |

### ApronAvatarGroup

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| children | 要重叠展示的头像 | `List<Widget>` | -（必填） |
| overlap | 相邻头像的重叠量 | `double` | `12` |
