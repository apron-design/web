# Rate 评分

通过星级交互录入或展示评分。

```xml
<apron-rate value="{{rating}}" bind:change="onRatingChange" />
```

评分变化会触发 `change` 并返回新值；可通过页面数据维护受控状态。
