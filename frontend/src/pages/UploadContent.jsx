import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { uploadContent } from '../services/api'
import { toast } from 'react-toastify'
import { FaCloudUploadAlt } from 'react-icons/fa'
import './UploadContent.css'

const UploadContent = () => {
  const { eventId } = useParams()
  const navigate = useNavigate()
  const [file, setFile] = useState(null)
  const [description, setDescription] = useState('')
  const [uploading, setUploading] = useState(false)
  const [preview, setPreview] = useState(null)

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0]
    if (selectedFile) {
      setFile(selectedFile)

      // Create preview for images
      if (selectedFile.type.startsWith('image/')) {
        const reader = new FileReader()
        reader.onloadend = () => {
          setPreview(reader.result)
        }
        reader.readAsDataURL(selectedFile)
      } else {
        setPreview(null)
      }
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!file) {
      toast.error('Lütfen bir dosya seçin')
      return
    }

    // Validate file size (max 50MB)
    const maxSize = 50 * 1024 * 1024
    if (file.size > maxSize) {
      toast.error('Dosya boyutu çok büyük (maksimum 50MB)')
      return
    }

    try {
      setUploading(true)
      const formData = new FormData()
      formData.append('file', file)
      formData.append('description', description)

      await uploadContent(eventId, formData)
      toast.success('İçerik başarıyla yüklendi!')
      navigate(`/event/${eventId}`)
    } catch (error) {
      toast.error('İçerik yüklenirken hata oluştu')
      console.error(error)
    } finally {
      setUploading(false)
    }
  }

  const getFileType = () => {
    if (!file) return null
    if (file.type.startsWith('image/')) return 'photo'
    if (file.type.startsWith('video/')) return 'video'
    if (file.type.startsWith('audio/')) return 'audio'
    return 'other'
  }

  return (
    <div className="upload-content">
      <div className="container">
        <div className="upload-card">
          <h1>İçerik Yükle</h1>
          <p className="subtitle">Fotoğraf, video veya ses dosyası yükleyebilirsiniz</p>

          <form onSubmit={handleSubmit}>
            <div className="upload-area">
              <input
                type="file"
                id="file-input"
                onChange={handleFileChange}
                accept="image/*,video/*,audio/*"
                className="file-input"
              />
              <label htmlFor="file-input" className="file-label">
                {preview ? (
                  <img src={preview} alt="Preview" className="preview-image" />
                ) : (
                  <>
                    <FaCloudUploadAlt className="upload-icon" />
                    <p>Dosya seçmek için tıklayın</p>
                    <span className="file-types">Fotoğraf, Video veya Ses</span>
                  </>
                )}
              </label>
            </div>

            {file && (
              <div className="file-info">
                <p>
                  <strong>Dosya:</strong> {file.name}
                </p>
                <p>
                  <strong>Boyut:</strong> {(file.size / 1024 / 1024).toFixed(2)} MB
                </p>
                <p>
                  <strong>Tip:</strong> {getFileType()}
                </p>
              </div>
            )}

            <div className="form-group">
              <label htmlFor="description">Açıklama (İsteğe bağlı)</label>
              <textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Bu anı hakkında bir şeyler yazın..."
                rows="4"
              />
            </div>

            <div className="form-actions">
              <button
                type="button"
                onClick={() => navigate(`/event/${eventId}`)}
                className="btn btn-secondary"
                disabled={uploading}
              >
                İptal
              </button>
              <button type="submit" className="btn btn-primary" disabled={uploading || !file}>
                {uploading ? 'Yükleniyor...' : 'Yükle'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default UploadContent
