# 开关 ApronSwitch

`ApronSwitch` 用于立即生效的布尔状态切换，可附带标签。

```dart
ApronSwitch(
  value: enabled,
  onChanged: (value) => setState(() => enabled = value),
  label: const Text('启用通知'),
)
```

开关值由调用方维护，并通过 `onChanged` 接收新值。
