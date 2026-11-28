# 条码 ApronBarcode

`ApronBarcode` 用于渲染一维条码或二维码预览。格式通过 `ApronBarcodeFormat` 或 `ApronBarcode2DFormat` 指定。

```dart
ApronBarcode(data: '123456789', format: ApronBarcodeFormat.code128)
```

条码数据应符合所选格式的编码要求；更多格式和尺寸选项以当前组件 API 为准。
