# 日期选择 ApronDatePicker

通过按钮唤起日历抽屉，并在确认后返回日期或日期范围。它复用日历的约束和选择模式。

```dart
ApronDatePicker(
  label: '选择入住日期',
  selectionMode: ApronCalendarSelectionMode.single,
  value: selectedDate,
  onChanged: (next) => setState(() => selectedDate = next),
)
```

## API

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| value | 受控日期值，可为 DateTime 或日期区间 | `ApronCalendarValue` | `null` |
| defaultValue | 非受控初始值 | `ApronCalendarValue` | `null` |
| onChanged | 用户确认后的值回调 | `ValueChanged<ApronCalendarValue>` | -（必填） |
| label | 按钮和选择面板标题 | `String` | `选择日期` |
| selectionMode | single 或 range | `ApronCalendarSelectionMode` | `single` |
| availableDates | 可选日期/区间约束；列表外不可选 | `List<ApronCalendarConstraint>?` | `null` |
| disabledDates | 不可选日期/区间约束 | `List<ApronCalendarConstraint>` | `[]` |

用户点击“确定”后才提交；取消不会更新值。
