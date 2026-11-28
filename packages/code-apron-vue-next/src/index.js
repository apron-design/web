import { h, onMounted, onUpdated, ref } from 'vue'
import bwipjs from '@bwip-js/browser'

const barcodeTypes = {
  'upc-a': 'upca',
  'upc-e': 'upce',
  'ean-13': 'ean13',
  'ean-8': 'ean8',
  code128: 'code128',
  code39: 'code39',
  qrcode: 'qrcode',
  'qr-code': 'qrcode',
  'data-matrix': 'datamatrix',
  datamatrix: 'datamatrix',
  pdf417: 'pdf417',
  'aztec-code': 'azteccode',
  azteccode: 'azteccode',
  maxicode: 'maxicode',
}

function slotText(nodes = []) {
  return nodes.map((node) => {
    if (typeof node.children === 'string') return node.children
    if (Array.isArray(node.children)) return slotText(node.children)
    return ''
  }).join('').trim()
}

export const AdBarcode = {
  name: 'AdBarcode',
  props: {
    type: { type: String, default: 'code128' },
    value: { type: String, default: '' },
    full: { type: Boolean, default: false },
    fill: { type: Boolean, default: false },
    width: { type: Number, default: undefined },
    height: { type: Number, default: undefined },
    color: { type: String, default: '#000000' },
    background: { type: String, default: '#ffffff' },
    errorCorrectionLevel: { type: String, default: 'M' },
  },
  setup(props, { slots }) {
    const canvas = ref(null)
    const renderError = ref('')
    let contentText = ''

    const renderBarcode = () => {
      if (!canvas.value) return

      const text = props.value || contentText
      if (!text) {
        renderError.value = 'Barcode content is empty'
        return
      }

      const bcid = barcodeTypes[props.type.toLowerCase()]
      if (!bcid) {
        renderError.value = `Unsupported barcode type: ${props.type}`
        return
      }

      try {
        const isMatrix = ['qrcode', 'qr-code', 'data-matrix', 'datamatrix', 'pdf417', 'aztec-code', 'azteccode', 'maxicode'].includes(props.type.toLowerCase())
        bwipjs.toCanvas(canvas.value, {
          bcid,
          text,
          scale: 3,
          ...(isMatrix ? {} : { height: 15 }),
          includetext: !isMatrix,
          textxalign: 'center',
          barcolor: props.color.replace(/^#/, ''),
          backgroundcolor: props.background.replace(/^#/, ''),
          parse: false,
          ...(['qrcode', 'qr-code'].includes(props.type.toLowerCase())
            ? { eclevel: props.errorCorrectionLevel }
            : {}),
        })
        renderError.value = ''
      } catch (error) {
        renderError.value = error instanceof Error ? error.message : String(error)
      }
    }

    onMounted(renderBarcode)
    onUpdated(renderBarcode)

    return () => {
      const isMatrix = ['qrcode', 'qr-code', 'data-matrix', 'datamatrix', 'pdf417', 'aztec-code', 'azteccode', 'maxicode'].includes(props.type.toLowerCase())
      const fill = props.fill || props.full
      contentText = props.value || slotText(slots.default?.())
      return h('span', {
        class: 'ad-barcode',
        role: 'img',
        'aria-label': contentText || 'Barcode',
        'data-barcode-error': renderError.value || undefined,
        style: {
          display: fill ? 'block' : 'inline-block',
          width: fill ? '100%' : props.width ? `${props.width}px` : undefined,
          verticalAlign: 'middle',
        },
      }, [
        h('canvas', {
          ref: canvas,
          class: 'ad-barcode__canvas',
          style: {
            display: 'block',
            width: fill ? '100%' : props.width ? `${props.width}px` : 'auto',
            height: props.height ? `${props.height}px` : isMatrix ? 'auto' : '100px',
            maxWidth: '100%',
          },
        }),
        renderError.value
          ? h('span', { class: 'ad-barcode__error', role: 'status' }, renderError.value)
          : null,
      ])
    }
  },
}

const CodeApronVueNext = {
  install(app) {
    app.component('AdBarcode', AdBarcode)
    app.component('ad-barcode', AdBarcode)
  },
}

export default CodeApronVueNext
