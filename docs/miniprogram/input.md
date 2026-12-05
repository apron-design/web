# Input 输入框

用于单行文本输入，支持标签、提示、禁用和错误说明。

```xml
<apron-input label="用户名" placeholder="请输入用户名" value="{{value}}" bind:input="onInput" />
```

常用属性包含 `value`、`type`、`placeholder`、`label`、`disabled`、`maxlength`、`error`。输入、聚焦和失焦通过 `input`、`focus`、`blur` 事件通知。
