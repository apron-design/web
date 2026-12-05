# DatePicker 日期选择

通过弹层日历选择单个日期或日期范围。

```xml
<apron-date-picker value="{{date}}" label="预约日期" bind:change="onDateChange" />
```

`selectionMode` 支持 `single` 与 `range`，可配置可选日期、禁用日期、月份和禁用状态。打开选择器触发 `open`，选择完成触发 `change`。
