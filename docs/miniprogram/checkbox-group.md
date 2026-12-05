# CheckboxGroup 复选框组

将多个复选框组成多选控件并统一管理选中值。

```xml
<apron-checkbox-group value="{{selected}}" bind:change="onSelectionChange">
  <apron-checkbox value="design">设计</apron-checkbox>
  <apron-checkbox value="dev">开发</apron-checkbox>
</apron-checkbox-group>
```

`change` 事件返回当前选中值数组。
