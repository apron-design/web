# Select 选择器

从一组选项中选择一个值，适用于表单字段。

```xml
<apron-select options="{{options}}" value="{{value}}" placeholder="请选择" bind:change="onChange" />
```

`options` 提供选项，支持 `value` / `defaultValue`、禁用及加载状态；选择后 `change` 返回选项值和对象。
