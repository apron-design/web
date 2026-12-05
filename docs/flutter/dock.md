# 底部导航 ApronDock

带玻璃质感和弹性选中指示的导航 Dock。建议放入 Scaffold 的 `bottomNavigationBar`。

```dart
ApronDock(
  currentIndex: currentIndex,
  onChanged: (index) => setState(() => currentIndex = index),
  items: const [
    ApronDockItem(icon: Icon(Icons.home_outlined), label: '首页'),
    ApronDockItem(icon: Icon(Icons.person_outline), label: '我的'),
  ],
)
```

## ApronDock API

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| items | 导航项目，至少两个 | `List<ApronDockItem>` | -（必填） |
| currentIndex | 当前选中项目索引 | `int` | -（必填） |
| onChanged | 选择变化回调 | `ValueChanged<int>?` | -（必填） |
| fixedToBottom | 固定底部样式；false 时可内嵌展示 | `bool` | `true` |
| showLabels | 是否显示文字标签 | `bool` | `true` |
| maxWidth | Dock 最大宽度 | `double` | `520` |

### ApronDockItem

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| icon | 默认图标 | `Widget` | -（必填） |
| label | 导航标签 | `String` | -（必填） |
| activeIcon | 选中状态图标 | `Widget?` | `null` |
| badge | 徽标文本 | `String?` | `null` |
| enabled | 是否可选择 | `bool` | `true` |

选中索引由父级在 `onChanged` 后更新。
