# 栅格 ApronGridRow / ApronGridCol

栅格将行宽划分为 6 个单位。列宽通过 `span` 或断点参数声明。

```dart
ApronGridRow(
  gutter: 12,
  verticalGutter: 12,
  children: const [
    ApronGridCol(span: 3, child: Text('左')),
    ApronGridCol(span: 3, child: Text('右')),
  ],
)
```

## ApronGridRow API

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| children | 行内子组件 | `List<Widget>` | -（必填） |
| gutter | 列间水平间距 | `double` | `0` |
| verticalGutter | 换行后的行间距 | `double` | `0` |
| justify | 主轴对齐方式 | `ApronGridJustify` | `start` |
| align | 交叉轴对齐方式 | `ApronGridAlign` | `top` |
| wrap | 是否换行 | `bool` | `true` |

## ApronGridCol API

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| child | 列内容 | `Widget` | -（必填） |
| span | 占用列数，范围 0–6 | `int` | `6` |
| offset | 偏移列数，范围 0–6 | `int` | `0` |
| xs / sm / md / lg / xl | 对应断点下覆盖 span | `int?` | `null` |

断点以行容器宽度判断：576、768、992、1200 逻辑像素。未指定的断点回退到 `span`。
