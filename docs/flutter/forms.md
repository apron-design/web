# 表单组件

Apron Design 的表单控件通过 Flutter 风格的 value/callback 配对与页面状态交互。目录：

- [表单容器 ApronForm](/flutter/form)
- [输入框 ApronInput](/flutter/input)、[验证码输入 ApronInputOtp](/flutter/input-otp)、[选择器 ApronSelect](/flutter/select)
- [复选框 ApronCheckbox](/flutter/checkbox)、[单选框 ApronRadio](/flutter/radio)、[开关 ApronSwitch](/flutter/switch)
- [级联选择 ApronCascader](/flutter/cascader)
- [日历 ApronCalendar](/flutter/calendar)、[日期选择 ApronDatePicker](/flutter/date-picker)

除明确为内部管理状态的组件外，控件通常由调用方保存当前值，并在回调中更新。字段校验可组合 Flutter 的 Form、FormField 和 validator。
