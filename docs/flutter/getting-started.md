# Flutter 开始使用

Apron Design Flutter 是基于 Flutter Widget 的组件库。组件从 `package:apron_design/apron_design.dart` 统一导出，外观使用 Apron Design 主题令牌。

## Android 真机体验

[下载 Android APK](https://github.com/apron-design/dart/releases/download/v27.0.0-preview/apron.design-v27.0.0-preview.apk)

使用手机扫描下方二维码打开本页面，然后点击上方链接下载并安装 APK：

<img src="https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=https%3A%2F%2Fapron.design%2Fflutter%2Fgetting-started" alt="扫描后打开 Flutter 开始使用页面并下载 APK" width="220" height="220" />

## 环境与安装

当前包要求 Dart 3.6+、Flutter 3.27+。在应用的 `pubspec.yaml` 添加依赖后运行 `flutter pub get`：

```yaml
dependencies:
  apron_design: ^27.0.0
```

发布版本请以 pub.dev 当前信息为准。

## 配置主题

```dart
import 'package:flutter/material.dart';
import 'package:apron_design/apron_design.dart';

MaterialApp(
  theme: ThemeData(extensions: const [ApronDesignTheme.light]),
  darkTheme: ThemeData(extensions: const [ApronDesignTheme.dark]),
  themeMode: ThemeMode.system,
  home: const MyHomePage(),
)
```

更多令牌说明见[主题](/flutter/theme)。未配置扩展时，组件按当前 Material 主题亮度回退到内置主题。

## 使用组件

```dart
ApronButton(
  variant: ApronButtonVariant.primary,
  onPressed: () {},
  child: const Text('创建'),
)
```

组件按 Flutter 习惯组合 Widget。多数交互状态由调用方通过构造参数和回调维护。完整示例见 Dart 包的 `example/` 目录。
