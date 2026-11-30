# 徽标 ApronBadge

`ApronBadge` 在子组件上叠加数字、文字或圆点标记。

```dart
ApronBadge(count: 5, child: Icon(Icons.notifications))
ApronBadge(dot: true, child: Icon(Icons.mail))
```

`count` 默认超过 `overflowCount` 时显示上限加号；也可使用 `content` 自定义标记文字。该组件必须提供 `child`。
