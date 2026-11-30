# 日历 Calendar

`Calendar` 用于按月展示日期，可配置为只读展示、单日选择或日期区间选择，并支持可选日期白名单与不可选日期说明。

## 展示模式

默认展示当前月份且不可选择。使用 `month` 指定显示月份，`show-today` 强调今天，`full-width` 让日历铺满父容器。

:::demo
```vue
<template>
  <ad-calendar :month="new Date(2026, 10, 1)" show-today full-width />
</template>
```
:::

## 单日选择

设置 `selection-mode="single"` 开启单日选择。可以通过 `default-value` 设置非受控初始值，或使用 `value` 与 `@change` 控制选择状态。

:::demo
```vue
<script setup>
import { ref } from 'vue'

const selected = ref(new Date(2026, 10, 16))
</script>

<template>
  <ad-calendar
    :month="new Date(2026, 10, 1)"
    selection-mode="single"
    :value="selected"
    @change="selected = $event"
  />
</template>
```
:::

## 日期区间与限制

`selection-mode="range"` 允许选择起止日期。`available-dates` 设置可选白名单；`disabled-dates` 设置不可选日期。两者都可以使用单个 `Date` 或 `{ start, end }` 日期范围。禁用范围可附带 `reason`，`active` 可用来标记与当前用户有关的状态。

:::demo
```vue
<template>
  <ad-calendar
    :month="new Date(2026, 10, 1)"
    selection-mode="range"
    :default-value="{ start: new Date(2026, 10, 16), end: new Date(2026, 10, 18) }"
    :available-dates="[
      { start: new Date(2026, 10, 5), end: new Date(2026, 10, 26) },
    ]"
    :disabled-dates="[
      { start: new Date(2026, 10, 11), end: new Date(2026, 10, 13), reason: '已约满' },
      { start: new Date(2026, 10, 20), end: new Date(2026, 10, 20), reason: '已预约', active: true },
    ]"
  />
</template>
```
:::

范围首尾日期均包含在选择中；如果所选范围中间经过不可选日期，该次区间选择不会完成。

## API

### Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| month | 当前展示月份；变化时触发 `month-change` | `Date` | 当前月份 |
| selection-mode | 选择模式：`none` 只读、`single` 单选、`range` 区间 | `'none' \| 'single' \| 'range'` | `'none'` |
| value | 受控选择值：`Date`、`{ start, end }` 或 `null` | `CalendarValue` | - |
| default-value | 非受控初始选择值 | `CalendarValue` | `null` |
| available-dates | 可选日期白名单；设置后仅范围内日期可选 | `CalendarDateConstraint[]` | - |
| disabled-dates | 不可选日期或范围，可附加原因及 `active` 状态 | `CalendarDateConstraint[]` | `[]` |
| show-today | 是否强调今天 | `boolean` | `false` |
| full-width | 是否铺满父容器宽度 | `boolean` | `false` |
| class | 日历根节点类名 | `string` | - |

### Events

| 事件 | 说明 | 参数 |
| --- | --- | --- |
| change | 选择值变化 | `CalendarValue` |
| month-change | 展示月份变化 | `Date` |

### 日期类型

```ts
interface CalendarDateRange {
  start: Date
  end: Date
  reason?: string
  active?: boolean
}

type CalendarDateConstraint = Date | CalendarDateRange
type CalendarValue = Date | { start: Date; end: Date } | null
```
