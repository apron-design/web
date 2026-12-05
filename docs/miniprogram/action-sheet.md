# ActionSheet 操作菜单

从屏幕底部弹出操作列表，适合呈现一组互斥或相关操作。

```xml
<apron-action-sheet open="{{showActions}}" bind:select="onActionSelect" bind:cancel="closeActions" />
```

组件以 `open` 控制显示；选择操作触发 `select`（包含 `index` 与 `item`），关闭和取消分别触发 `close`、`cancel`。请通过页面状态控制显隐。
