# RadioGroup 单选框组

统一管理一组选项的选中值。

```xml
<apron-radio-group value="{{plan}}" bind:change="onPlanChange">
  <apron-radio value="monthly">按月</apron-radio>
  <apron-radio value="yearly">按年</apron-radio>
</apron-radio-group>
```

选择变化时 `change` 事件返回选中值。
