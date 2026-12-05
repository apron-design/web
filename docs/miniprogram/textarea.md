# Textarea 多行输入

用于输入较长文本，支持标签、提示、禁用和错误状态。

```xml
<apron-textarea value="{{description}}" placeholder="请输入说明" bind:input="onInput" />
```

输入、聚焦、失焦事件为 `input`、`focus`、`blur`；清除内容会触发 `clear`。
