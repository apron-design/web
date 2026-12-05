# ResponsiveModal 响应式模态框

根据设备显示环境呈现响应式对话框，适合需要集中展示内容的流程。

```xml
<apron-responsive-modal open="{{open}}" bind:close="closeModal" bind:ok="confirmModal">
  <view>设置内容</view>
</apron-responsive-modal>
```

使用 `open` 控制显示，关闭和确认触发 `close`、`ok`。
