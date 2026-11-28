# @code-apron/vue-next

Vue 3 barcode and QR-code component powered by `@bwip-js/browser`.

```sh
npm install @code-apron/vue-next
```

Register the component globally:

```ts
import { createApp } from 'vue'
import CodeApronVueNext from '@code-apron/vue-next'
import App from './App.vue'

createApp(App).use(CodeApronVueNext).mount('#app')
```

Or import it locally:

```vue
<script setup lang="ts">
import { AdBarcode } from '@code-apron/vue-next'
</script>

<template>
  <AdBarcode type="code128">12345678</AdBarcode>
  <AdBarcode type="qr-code">https://apron.design</AdBarcode>
</template>
```

The encoded value can be passed with `value` or as default-slot text. Supported types are `upc-a`, `upc-e`, `ean-13`, `ean-8`, `code128`, `code39`, `qrcode`/`qr-code`, `data-matrix`, `pdf417`, `aztec-code`, and `maxicode`.

Props: `type`, `value`, `width`, `height`, `color`, `background`, `full`/`fill`, and `errorCorrectionLevel` (QR codes).
