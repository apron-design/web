# 步骤 ApronSteps

`ApronSteps` 用于展示流程进度，步骤由 `ApronStep` 描述。

```dart
ApronSteps(
  current: 1,
  steps: const [ApronStep(title: '填写信息'), ApronStep(title: '确认')],
)
```

`current` 表示当前步骤索引；完成或跳转流程由业务逻辑负责。
