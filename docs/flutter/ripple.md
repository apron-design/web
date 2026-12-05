# 点击波纹 ApronRipple

为子组件包裹带裁剪区域的 Material InkWell 波纹。

```dart
ApronRipple(
  color: Colors.blue.withValues(alpha: 0.12),
  borderRadius: BorderRadius.circular(12),
  child: const Padding(
    padding: EdgeInsets.all(16),
    child: Text('点击区域'),
  ),
)
```

## API

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| color | 水波纹颜色 | `Color` | -（必填） |
| child | 波纹包裹内容 | `Widget` | -（必填） |
| enabled | 是否启用波纹 | `bool` | `true` |
| borderRadius | 波纹裁剪圆角 | `BorderRadius` | `BorderRadius.zero` |

该兼容封装的 InkWell 点击回调为空，若需业务点击动作，请在子树中放置自己的交互控件。
