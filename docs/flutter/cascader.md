# 级联选择 ApronCascader

用于从两级或三级层级数据中选择路径，打开底部抽屉完成选择。

```dart
ApronCascader(
  options: const {
    '水果': ['苹果', '梨'],
    '蔬菜': ['白菜', '番茄'],
  },
  value: path,
  onChanged: (next) => setState(() => path = next),
)
```

## API

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| options | 两级数据：父级映射到子级列表 | `Map<String, List<String>>` | -（必填） |
| value | 当前选中路径 | `List<String>` | -（必填） |
| onChanged | 确认选择后的路径回调 | `ValueChanged<List<String>>` | -（必填） |
| hint | 空值提示，同时用作选择面板标题 | `String` | `请选择` |
| threeLevelOptions | 可选三级数据：一级映射二级映射三级列表 | `Map<String, Map<String, List<String>>>?` | `null` |

抽屉内取消不会提交草稿；确认时回调最终路径。
