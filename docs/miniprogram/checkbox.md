# Checkbox 复选框

用于切换单个布尔选项，也可与 CheckboxGroup 组合为多选列表。

```xml
<apron-checkbox checked="{{checked}}" bind:change="onCheckedChange">同意条款</apron-checkbox>
```

选择状态变化时触发 `change`，事件详情包含 `checked`。多项选择见 [CheckboxGroup](/miniprogram/checkbox-group)。
