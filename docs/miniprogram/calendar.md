# Calendar 日历

月视图日历，支持浏览月份、选择日期或日期范围，并可配置可选与禁用日期。

```xml
<apron-calendar mode="single" showToday bind:change="onCalendarChange" />
```

`mode` 支持 `none`、`single`、`range`；日期格式为 `YYYY-MM-DD`，范围值为 `{ start, end }`。`availableDates` 与 `disabledDates` 可限制日期，月份切换触发 `monthchange`，选择触发 `change`。
