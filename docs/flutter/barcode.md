# 条码 ApronBarcode / ApronQrCode

## 一维条码

```dart
ApronBarcode(
  value: 'APRON-DESIGN-27',
  format: ApronBarcodeFormat.code128,
  width: 240,
  height: 72,
)
```

`value` 默认 APRONDESIGN；`format` 默认 code128，可选 upca/upce/ean13/ean8/code128/code39；宽高默认 220×72。数值制式须符合编码长度/校验要求。

## 二维码

```dart
ApronQrCode(value: 'https://apron.design', size: 220)
```

二维码的 `value` 必填，`size` 默认 220。
