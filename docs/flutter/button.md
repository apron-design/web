# 按钮 ApronButton

用于提交、确认、导航等操作。按钮变体由 `ApronButtonVariant` 控制：`primary`、`secondary`、`standard`、`text`、`link`。

```dart
ApronButton(
  variant: ApronButtonVariant.primary,
  size: ApronButtonSize.md,
  onPressed: save,
  leadingIcon: const Icon(Icons.save_outlined),
  child: const Text('保存'),
)
```

## API

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| onPressed | 点击回调；为 `null` 时禁用 | `VoidCallback?` | -（必填） |
| child | 按钮内容 | `Widget` | -（必填） |
| variant | 按钮视觉变体 | `ApronButtonVariant` | `primary` |
| size | 按钮尺寸；`sm` 高 30，`md` 高 40 | `ApronButtonSize` | `md` |
| dashed | 使用虚线边框 | `bool` | `false` |
| danger | 使用危险态颜色 | `bool` | `false` |
| loading | 显示进度并禁用交互；加载时隐藏前后图标 | `bool` | `false` |
| block | 填满父级可用宽度 | `bool` | `false` |
| leadingIcon | 前置图标 | `Widget?` | `null` |
| trailingIcon | 后置图标 | `Widget?` | `null` |
| semanticLabel | 可访问性标签 | `String?` | `null` |

加载状态应与异步操作生命周期同步；完成后由调用方关闭。
