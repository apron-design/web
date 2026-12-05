# 空状态 ApronEmpty

用于列表为空、搜索无结果或尚无内容的页面区域。

```dart
ApronEmpty(
  description: '暂无记录',
  action: TextButton(onPressed: reload, child: const Text('重新加载')),
)
```

## API

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| description | 空状态描述 | `String` | `暂无数据` |
| icon | 自定义图标 | `Widget?` | 收件箱图标 |
| action | 可选操作内容；操作由调用方实现 | `Widget?` | `null` |
