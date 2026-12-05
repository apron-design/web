# Popconfirm 气泡确认

在执行操作前通过轻量弹出内容请求用户确认。

```xml
<apron-popconfirm title="确认删除此记录？" bind:confirm="removeItem" bind:cancel="cancelRemove">
  <apron-button danger>删除</apron-button>
</apron-popconfirm>
```

适用于上下文明确、无需占用整屏的确认操作。
