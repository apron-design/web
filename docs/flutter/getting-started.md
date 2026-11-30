# 开始使用

Apron Design Flutter 是基于 Flutter 原生 Widget 的组件库，提供与 Apron Design 设计语言一致的主题和常用界面组件。组件包目前仍在持续完善中，具体可用范围以当前版本的导出和示例为准。

## Android 真机体验

可在 Android 真机上安装体验 Flutter 示例应用。你也可以用手机扫描下方二维码打开本页面，再点击下载按钮获取 APK。

<div style="display:flex;align-items:center;gap:24px;flex-wrap:wrap;padding:20px;border:1px solid #e4e4e7;border-radius:12px">
  <div>
    <p><strong>下载 Android APK</strong></p>
    <p>APK 下载地址准备中，发布后可直接点击下方按钮安装体验。</p>
    <a href="#" aria-disabled="true" style="display:inline-block;padding:10px 16px;border-radius:8px;background:#a1a1aa;color:white;text-decoration:none;pointer-events:none">APK 即将提供</a>
  </div>
  <div style="text-align:center">
    <img src="https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=https%3A%2F%2Fapron.design%2Fflutter%2Fgetting-started" alt="扫描后打开 Flutter 开始使用页面的二维码" width="160" height="160" />
    <p>扫码打开本页面，再点击下载 APK</p>
  </div>
</div>

## 环境要求

- Flutter 3.27 或更高版本
- Dart 3.6 或更高版本

## 安装

在 `pubspec.yaml` 中添加依赖：

```yaml
dependencies:
  apron_design: ^27.0.0
```

然后运行 `flutter pub get`。

## 配置主题

在应用入口导入组件库，并将 Apron Design 的亮色和暗色主题扩展加入 `ThemeData`：

```dart
import 'package:apron_design/apron_design.dart';

MaterialApp(
  theme: ThemeData(extensions: const [ApronDesignTheme.light]),
  darkTheme: ThemeData(extensions: const [ApronDesignTheme.dark]),
  home: const MyHomePage(),
);
```

也可以只设置正在使用的主题。未显式配置扩展时，组件会根据 Flutter 当前的亮/暗色模式选择默认 Apron 主题。

## 使用组件

```dart
ApronButton(
  variant: ApronButtonVariant.primary,
  onPressed: () {},
  child: const Text('创建'),
)
```

布局组件可组合 Flutter 子组件，例如 `ApronGridRow` / `ApronGridCol` 和 `ApronSpace`。更多组件请从左侧目录进入；可运行示例位于 Flutter 包的 `example/` 目录。
