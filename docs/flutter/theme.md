# 主题与设计令牌

`ApronDesignTheme` 是 Flutter `ThemeExtension`。组件通过 `ApronDesignTheme.of(context)` 读取颜色令牌。

## 接入亮色和暗色模式

```dart
MaterialApp(
  theme: ThemeData(extensions: const [ApronDesignTheme.light]),
  darkTheme: ThemeData(extensions: const [ApronDesignTheme.dark]),
  themeMode: ThemeMode.system,
)
```

`themeMode` 可设为 `system`、`light` 或 `dark`。自定义主题时，将新的 `ApronDesignTheme` 实例加入 `ThemeData.extensions`。

## 在自定义 Widget 中读取令牌

```dart
final apronTheme = ApronDesignTheme.of(context);
Container(color: apronTheme.backgroundElevated)
```

查找不到扩展时，`of(context)` 按 Material 主题亮度返回内置亮色或暗色配置。令牌覆盖主色、次色、文本层级、背景、边框、禁用和危险操作颜色。基础色板由 `ApronColors` 提供；组件自身的尺寸和间距规则不随主题改变。
