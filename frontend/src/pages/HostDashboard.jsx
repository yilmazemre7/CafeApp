import { useState, useEffect } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { getHostEvents, createEvent, deleteContent, approveContent } from '../services/api'
import { toast } from 'react-toastify'
import { FaPlus, FaQrcode, FaTrash, FaCheck } from 'react-icons/fa'
import './HostDashboard.css'

const HostDashboard = () => {
  const { user, signIn, signOut } = useAuth()
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [newEvent, setNewEvent] = useState({ name: '', description: '', date: '' })

  // Login state
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  useEffect(() => {
    if (user) {
      fetchEvents()
    } else {
      setLoading(false)
    }
  }, [user])

  const fetchEvents = async () => {
    try {
      setLoading(true)
      const data = await getHostEvents(user.id)
      setEvents(data)
    } catch (error) {
      toast.error('Etkinlikler yüklenirken hata oluştu')
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  const handleLogin = async (e) => {
    e.preventDefault()
    try {
      await signIn(email, password)
      toast.success('Giriş başarılı!')
    } catch (error) {
      toast.error('Giriş başarısız: ' + error.message)
    }
  }

  const handleCreateEvent = async (e) => {
    e.preventDefault()
    try {
      await createEvent({
        ...newEvent,
        hostId: user.id,
      })
      toast.success('Etkinlik oluşturuldu!')
      setShowCreateModal(false)
      setNewEvent({ name: '', description: '', date: '' })
      fetchEvents()
    } catch (error) {
      toast.error('Etkinlik oluşturulurken hata oluştu')
    }
  }

  const handleDeleteContent = async (contentId, eventId) => {
    if (window.confirm('Bu içeriği silmek istediğinizden emin misiniz?')) {
      try {
        await deleteContent(contentId)
        toast.success('İçerik silindi')
        fetchEvents()
      } catch (error) {
        toast.error('İçerik silinirken hata oluştu')
      }
    }
  }

  const handleApproveContent = async (contentId, eventId) => {
    try {
      await approveContent(contentId)
      toast.success('İçerik onaylandı')
      fetchEvents()
    } catch (error) {
      toast.error('İçerik onaylanırken hata oluştu')
    }
  }

  if (!user) {
    return (
      <div className="host-dashboard">
        <div className="login-container">
          <div className="login-card">
            <h1>Ev Sahibi Girişi</h1>
            <p>Etkinliklerinizi yönetmek için giriş yapın</p>
            <form onSubmit={handleLogin}>
              <div className="form-group">
                <label htmlFor="email">E-posta</label>
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="password">Şifre</label>
                <input
                  type="password"
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
              <button type="submit" className="btn btn-primary btn-block">
                Giriş Yap
              </button>
            </form>
          </div>
        </div>
      </div>
    )
  }

  if (loading) {
    return <div className="loading">Yükleniyor...</div>
  }

  return (
    <div className="host-dashboard">
      <header className="dashboard-header">
        <div className="container">
          <h1>Ev Sahibi Paneli</h1>
          <div className="header-actions">
            <button onClick={() => setShowCreateModal(true)} className="btn btn-primary">
              <FaPlus /> Yeni Etkinlik
            </button>
            <button onClick={signOut} className="btn btn-secondary">
              Çıkış Yap
            </button>
          </div>
        </div>
      </header>

      <div className="container">
        <div className="events-grid">
          {events.length === 0 ? (
            <div className="no-events">
              <p>Henüz etkinlik oluşturmadınız</p>
              <button onClick={() => setShowCreateModal(true)} className="btn btn-primary">
                İlk Etkinliği Oluşturun
              </button>
            </div>
          ) : (
            events.map((event) => (
              <div key={event.id} className="event-card">
                <div className="event-header">
                  <h3>{event.name}</h3>
                  <button className="btn-icon">
                    <FaQrcode />
                  </button>
                </div>
                <p className="event-description">{event.description}</p>
                <p className="event-date">{new Date(event.date).toLocaleDateString('tr-TR')}</p>

                <div className="event-stats">
                  <div className="stat">
                    <strong>{event.content?.length || 0}</strong>
                    <span>İçerik</span>
                  </div>
                  <div className="stat">
                    <strong>{event.content?.filter(c => !c.approved).length || 0}</strong>
                    <span>Bekleyen</span>
                  </div>
                </div>

                <div className="event-content">
                  {event.content?.map((content) => (
                    <div key={content.id} className="content-item">
                      <img src={content.thumbnailUrl || content.url} alt="Content" />
                      <div className="content-actions">
                        {!content.approved && (
                          <button
                            onClick={() => handleApproveContent(content.id, event.id)}
                            className="btn-icon success"
                            title="Onayla"
                          >
                            <FaCheck />
                          </button>
                        )}
                        <button
                          onClick={() => handleDeleteContent(content.id, event.id)}
                          className="btn-icon danger"
                          title="Sil"
                        >
                          <FaTrash />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {showCreateModal && (
        <div className="modal-overlay" onClick={() => setShowCreateModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>Yeni Etkinlik Oluştur</h2>
            <form onSubmit={handleCreateEvent}>
              <div className="form-group">
                <label htmlFor="name">Etkinlik Adı</label>
                <input
                  type="text"
                  id="name"
                  value={newEvent.name}
                  onChange={(e) => setNewEvent({ ...newEvent, name: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="description">Açıklama</label>
                <textarea
                  id="description"
                  value={newEvent.description}
                  onChange={(e) => setNewEvent({ ...newEvent, description: e.target.value })}
                  rows="3"
                />
              </div>
              <div className="form-group">
                <label htmlFor="date">Tarih</label>
                <input
                  type="date"
                  id="date"
                  value={newEvent.date}
                  onChange={(e) => setNewEvent({ ...newEvent, date: e.target.value })}
                  required
                />
              </div>
              <div className="form-actions">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="btn btn-secondary"
                >
                  İptal
                </button>
                <button type="submit" className="btn btn-primary">
                  Oluştur
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default HostDashboard
