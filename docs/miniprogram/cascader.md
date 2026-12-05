# Cascader 级联选择

按层级逐步选择选项，适用于地区、分类等树状数据。

```xml
<apron-cascader options="{{options}}" value="{{value}}" bind:change="onChange" />
```

`options` 提供树形选项；`value` / `defaultValue` 设置选择值。选择结果通过 `change` 事件返回，展开状态变化通过 `openchange` 通知页面。
