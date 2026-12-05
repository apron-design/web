# PullDownRefresh 下拉刷新

包裹可滚动内容，提供下拉刷新交互。

```xml
<apron-pull-down-refresh refreshing="{{refreshing}}" bind:refresh="loadLatest">
  <view>列表内容</view>
</apron-pull-down-refresh>
```

触发刷新时发出 `refresh` 事件；请求完成后由页面将 `refreshing` 设回 `false`。
