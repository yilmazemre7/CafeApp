import QRCode from 'qrcode'
import { v4 as uuidv4 } from 'uuid'

export const generateQRCode = async (eventId) => {
  try {
    // Generate unique QR code data
    const qrData = uuidv4()

    // Generate QR code as data URL
    const qrCodeDataURL = await QRCode.toDataURL(qrData, {
      errorCorrectionLevel: 'H',
      type: 'image/png',
      width: 512,
      margin: 2,
    })

    return {
      qrCode: qrData,
      qrCodeImage: qrCodeDataURL,
    }
  } catch (error) {
    console.error('QR Code Generation Error:', error)
    throw new Error('Failed to generate QR code')
  }
}
