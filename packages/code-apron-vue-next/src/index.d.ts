import type { App, DefineComponent } from 'vue'

export interface AdBarcodeProps {
  /** Supported types include linear barcodes and QR/2D codes. */
  type?:
    | 'upc-a' | 'upc-e' | 'ean-13' | 'ean-8' | 'code128' | 'code39'
    | 'qrcode' | 'qr-code' | 'data-matrix' | 'datamatrix' | 'pdf417'
    | 'aztec-code' | 'azteccode' | 'maxicode'
  /** Encoded value. If omitted, the default slot text is used. */
  value?: string
  /** Stretch to the parent width. */
  full?: boolean
  /** Alias for full. */
  fill?: boolean
  width?: number
  height?: number
  color?: string
  background?: string
  errorCorrectionLevel?: 'L' | 'M' | 'Q' | 'H'
}

export declare const AdBarcode: DefineComponent<AdBarcodeProps>

declare const CodeApronVueNext: {
  install(app: App): void
}

export default CodeApronVueNext
