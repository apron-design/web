# 卡片 ApronCard

卡片由容器和可选的头部、内容、尾部组成，适合组织相关信息。

```dart
ApronCard(
  child: Column(children: const [
    ApronCardHeader(title: Text('账户信息')),
    ApronCardBody(child: Text('卡片内容')),
  ]),
)
```

`ApronCard` 支持 `padding`；不传时默认不额外增加内边距。
