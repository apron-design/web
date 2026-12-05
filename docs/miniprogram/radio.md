# Radio 单选框

用于在互斥选项中选择一个值。

```xml
<apron-radio value="monthly" checked="{{plan === 'monthly'}}" bind:change="onPlanChange">按月</apron-radio>
```

选中变化触发 `change`；一组选项建议放入 [RadioGroup](/miniprogram/radio-group)。
