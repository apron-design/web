# Drawer 抽屉

从页面边缘滑出的临时内容面板，可放置说明或操作。

```xml
<apron-drawer open="{{drawerOpen}}" bind:close="closeDrawer" bind:ok="confirmDrawer">
  <view>抽屉内容</view>
</apron-drawer>
```

通过 `open` 控制显示，关闭和确认分别触发 `close`、`ok`。
