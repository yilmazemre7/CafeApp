import { useState } from 'react'
import { QrReader } from 'react-qr-reader'
import { useNavigate } from 'react-router-dom'
import { getEventByQR } from '../services/api'
import { toast } from 'react-toastify'
import './QRScanner.css'

const QRScanner = () => {
  const [scanning, setScanning] = useState(false)
  const [error, setError] = useState(null)
  const navigate = useNavigate()

  const handleScan = async (result) => {
    if (result) {
      try {
        setScanning(false)
        const qrCode = result.text
        const event = await getEventByQR(qrCode)

        if (event) {
          toast.success('Etkinlik bulundu!')
          navigate(`/event/${event.id}`)
        }
      } catch (err) {
        setError('QR kod geçersiz veya etkinlik bulunamadı')
        toast.error('QR kod geçersiz veya etkinlik bulunamadı')
        setScanning(false)
      }
    }
  }

  const handleError = (err) => {
    console.error(err)
    setError('Kamera erişimi başarısız. Lütfen izinleri kontrol edin.')
    toast.error('Kamera erişimi başarısız')
  }

  return (
    <div className="qr-scanner">
      <h2>QR Kod Tarayın</h2>
      <p>Etkinliğe katılmak için QR kodu kameranıza tutun</p>

      {!scanning ? (
        <button onClick={() => setScanning(true)} className="btn btn-primary">
          Taramayı Başlat
        </button>
      ) : (
        <div className="qr-reader-container">
          <QrReader
            onResult={handleScan}
            onError={handleError}
            constraints={{ facingMode: 'environment' }}
            className="qr-reader"
          />
          <button onClick={() => setScanning(false)} className="btn btn-danger">
            İptal
          </button>
        </div>
      )}

      {error && <div className="error-message">{error}</div>}
    </div>
  )
}

export default QRScanner
