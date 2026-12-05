# Alert 警告提示

在页面内展示需要用户关注的信息，支持信息、成功、警告和错误类型。

```xml
<apron-alert type="warning" bind:close="handleClose">请检查填写内容</apron-alert>
```

点击关闭操作会触发 `close` 事件，由页面决定是否移除或隐藏提示。
