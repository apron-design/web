# 日历 ApronCalendar

内嵌月历，支持只读浏览、单日选择和日期区间选择。

```dart
ApronCalendar(
  month: DateTime(2026, 12),
  selectionMode: ApronCalendarSelectionMode.range,
  value: selectedRange,
  onChanged: (next) => setState(() => selectedRange = next),
)
```

## API

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| month | 初始/受控显示月份；为空时从当前月开始 | `DateTime?` | `null` |
| selectionMode | none（只浏览）、single 或 range | `ApronCalendarSelectionMode` | `none` |
| value | 受控日期值，可为 DateTime 或日期范围 | `ApronCalendarValue` | `null` |
| defaultValue | 非受控初始日期值 | `ApronCalendarValue` | `null` |
| availableDates | 可选日期/区间约束；列表外不可选 | `List<ApronCalendarConstraint>?` | `null` |
| disabledDates | 禁用日期/区间约束 | `List<ApronCalendarConstraint>` | `[]` |
| onChanged | 日期选择变化回调 | `ValueChanged<ApronCalendarValue>?` | `null` |
| onMonthChanged | 翻月回调 | `ValueChanged<DateTime>?` | `null` |
| showToday | 标记今天 | `bool` | `false` |
| showBorder | 显示外边框 | `bool` | `true` |
| padding | 日历内边距 | `EdgeInsetsGeometry` | `EdgeInsets.all(16)` |

区间用 `ApronCalendarDateRange(start:, end:, reason:, active:)` 表示。
