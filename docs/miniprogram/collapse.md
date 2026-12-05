# Collapse 折叠面板

展开或收起一组内容，可配置手风琴模式。

```xml
<apron-collapse accordion bind:change="onExpandedChange">
  <apron-collapse-item item-key="intro" title="简介">详细内容</apron-collapse-item>
</apron-collapse>
```

`accordion` 开启时同一时间仅展开一项；展开项变化通过 `change` 事件返回。
