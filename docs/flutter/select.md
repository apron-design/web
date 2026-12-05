# 选择器 ApronSelect<T>

基于 Flutter `DropdownMenuItem<T>` 列表展示选择面板。选择器通过底部抽屉中的滚轮选择值。

```dart
ApronSelect<String>(
  value: selected,
  items: const [
    DropdownMenuItem(value: 'a', child: Text('选项 A')),
    DropdownMenuItem(value: 'b', child: Text('选项 B')),
  ],
  onChanged: (value) => setState(() => selected = value),
  hint: '请选择',
)
```

## API

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| value | 当前选中值 | `T?` | - |
| items | 选项列表 | `List<DropdownMenuItem<T>>` | -（必填） |
| onChanged | 值变化回调；为空或列表为空时不可选 | `ValueChanged<T?>?` | -（必填） |
| hint | 未选择时显示的占位文本 | `String?` | `null` |

受控使用时，在回调内更新父级状态以显示新值。
