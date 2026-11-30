# 主题

Apron Design Flutter 通过 `ApronDesignTheme` 为组件提供颜色令牌，并以 Flutter `ThemeExtension` 接入应用主题。

## 配置亮色与暗色主题

```dart
MaterialApp(
  theme: ThemeData(extensions: const [ApronDesignTheme.light]),
  darkTheme: ThemeData(extensions: const [ApronDesignTheme.dark]),
  home: const MyHomePage(),
)
```

Flutter 根据 `ThemeMode` 选择 `theme` 或 `darkTheme`。如需跟随系统外观，可设置 `themeMode: ThemeMode.system`；这也是 `MaterialApp` 的默认行为。

## 在自定义组件中读取令牌

```dart
final apronTheme = ApronDesignTheme.of(context);
final textColor = apronTheme.text;
```

`ApronDesignTheme.of(context)` 优先读取最近 `ThemeData.extensions` 中的配置；未找到扩展时，根据当前 Material 主题亮度回退到 Apron 亮色或暗色主题。

## 颜色令牌

基础色定义在 `ApronColors` 中，主题扩展提供组件常用的前景、背景、边框、禁用态和危险态颜色。若要对全应用统一换肤，可基于 `ApronDesignTheme.light` 或 `.dark` 创建扩展实例并按需覆盖令牌。
