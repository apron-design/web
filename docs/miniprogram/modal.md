# Modal 模态框

以对话框形式呈现重要信息或需要用户确认的操作。

```xml
<apron-modal visible="{{visible}}" bind:confirm="onConfirm" bind:cancel="onCancel">
  <view>确定要继续吗？</view>
</apron-modal>
```

通过 `visible` 控制显示；关闭、取消和确认分别触发对应事件。
