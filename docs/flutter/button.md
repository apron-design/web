# 按钮 ApronButton

`ApronButton` 用于触发操作，支持多种视觉变体、尺寸、加载和禁用状态。此页面先提供组件入口；各参数的完整说明与演示将在 API 文档补齐后添加。

```dart
ApronButton(
  variant: ApronButtonVariant.primary,
  onPressed: () {},
  child: const Text('创建'),
)
```

当 `onPressed` 为 `null` 时按钮不可用；设置 `loading: true` 可显示加载状态并阻止重复操作。其他选项请以当前包中 `ApronButton` 的构造参数为准。
