# 步骤 ApronSteps

展示流程中的阶段、标题和可选副标题。状态可根据当前索引自动推导，也可在条目中显式指定。

```dart
ApronSteps(
  current: 1,
  items: const [
    ApronStep(title: '填写资料', subtitle: '基本信息'),
    ApronStep(title: '确认订单', subtitle: '检查内容'),
    ApronStep(title: '完成'),
  ],
  labelPlacement: ApronStepLabelPlacement.both,
)
```

## ApronSteps API

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| steps | 步骤列表（兼容旧名称） | `List<ApronStep>` | `[]` |
| items | 步骤列表；设置时优先于 steps | `List<ApronStep>?` | `null` |
| current | 当前步骤索引，用于推导未显式设置的状态 | `int` | `0` |
| labelPlacement | 标签位置：top、bottom、both | `ApronStepLabelPlacement` | `bottom` |

### ApronStep

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| title | 步骤标题 | `String` | -（必填） |
| subtitle | 副标题 | `String?` | `null` |
| description | 兼容旧 API 的副标题别名 | `String?` | `null` |
| status | 显式状态：completed、current、pending | `ApronStepStatus?` | `null`（按 current 推导） |
| width | 自定义步骤宽度；为空时均分 | `double?` | `null` |
