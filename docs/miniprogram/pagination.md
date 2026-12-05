# Pagination 分页

在较长数据列表中切换页码。

```xml
<apron-pagination current="{{page}}" count="{{total}}" bind:change="onPageChange" />
```

`count` 表示数据总量，页码切换触发 `change`，页面应据此更新当前列表。
