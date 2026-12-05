# 卡片 ApronCard

卡片容器提供主题背景、边框和圆角。头部、主体和尾部是可组合的辅助 Widget。

```dart
ApronCard(
  child: Column(mainAxisSize: MainAxisSize.min, children: const [
    ApronCardHeader(title: Text('账户信息')),
    ApronCardBody(child: Text('卡片内容')),
    ApronCardFooter(child: Text('最近更新：今天')),
  ]),
)
```

## API

### ApronCard

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| child | 卡片内容 | `Widget` | -（必填） |
| padding | 内容内边距 | `EdgeInsetsGeometry` | `EdgeInsets.zero` |

### 卡片子组件

| 组件 | 参数 | 类型 | 默认值 |
| --- | --- | --- | --- |
| ApronCardHeader | title、extra、child（均可选） | `Widget?` | `null` |
| ApronCardBody | child（必填） | `Widget` | - |
| ApronCardFooter | child（必填） | `Widget` | - |

尾部区域带顶部边框。
