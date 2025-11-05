import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { getEventContent, likeContent, unlikeContent, addComment, getComments } from '../services/api'
import { toast } from 'react-toastify'
import ContentCard from '../components/ContentCard'
import './EventGallery.css'

const EventGallery = () => {
  const { eventId } = useParams()
  const [content, setContent] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all') // all, photo, video, audio

  useEffect(() => {
    fetchContent()
  }, [eventId])

  const fetchContent = async () => {
    try {
      setLoading(true)
      const data = await getEventContent(eventId)
      setContent(data)
    } catch (error) {
      toast.error('İçerikler yüklenirken hata oluştu')
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  const handleLike = async (contentId, userId) => {
    try {
      await likeContent(contentId, userId)
      fetchContent()
      toast.success('Beğenildi!')
    } catch (error) {
      toast.error('Beğeni eklenirken hata oluştu')
    }
  }

  const handleUnlike = async (contentId, userId) => {
    try {
      await unlikeContent(contentId, userId)
      fetchContent()
    } catch (error) {
      toast.error('Beğeni kaldırılırken hata oluştu')
    }
  }

  const handleComment = async (contentId, userId, text) => {
    try {
      await addComment(contentId, userId, text)
      fetchContent()
      toast.success('Yorum eklendi!')
    } catch (error) {
      toast.error('Yorum eklenirken hata oluştu')
    }
  }

  const filteredContent = content.filter((item) => {
    if (filter === 'all') return true
    return item.type === filter
  })

  if (loading) {
    return <div className="loading">Yükleniyor...</div>
  }

  return (
    <div className="event-gallery">
      <header className="gallery-header">
        <div className="container">
          <h1>Etkinlik Galerileri</h1>
          <Link to={`/event/${eventId}/upload`} className="btn btn-primary">
            İçerik Yükle
          </Link>
        </div>
      </header>

      <div className="container">
        <div className="filter-bar">
          <button
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            Tümü
          </button>
          <button
            className={`filter-btn ${filter === 'photo' ? 'active' : ''}`}
            onClick={() => setFilter('photo')}
          >
            Fotoğraflar
          </button>
          <button
            className={`filter-btn ${filter === 'video' ? 'active' : ''}`}
            onClick={() => setFilter('video')}
          >
            Videolar
          </button>
          <button
            className={`filter-btn ${filter === 'audio' ? 'active' : ''}`}
            onClick={() => setFilter('audio')}
          >
            Ses Kayıtları
          </button>
        </div>

        <div className="content-grid">
          {filteredContent.length === 0 ? (
            <div className="no-content">
              <p>Henüz içerik yüklenmemiş</p>
              <Link to={`/event/${eventId}/upload`} className="btn btn-primary">
                İlk İçeriği Siz Yükleyin
              </Link>
            </div>
          ) : (
            filteredContent.map((item) => (
              <ContentCard
                key={item.id}
                content={item}
                onLike={handleLike}
                onUnlike={handleUnlike}
                onComment={handleComment}
              />
            ))
          )}
        </div>
      </div>
    </div>
  )
}

export default EventGallery
