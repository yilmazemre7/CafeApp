import { Link } from 'react-router-dom'
import QRScanner from '../components/QRScanner'
import './LandingPage.css'

const LandingPage = () => {
  return (
    <div className="landing-page">
      <header className="hero">
        <div className="hero-content">
          <h1>MySweetHistories</h1>
          <p className="tagline">
            Anılarınızı paylaşın, hatıraları ölümsüzleştirin
          </p>
          <p className="description">
            Katıldığınız özel etkinliklerde QR kod tarayarak fotoğraf, video ve seslerinizi paylaşın.
            Misafir olarak üyelik gerekmeden anılarınızı bırakın!
          </p>
        </div>
      </header>

      <section className="qr-section">
        <div className="container">
          <QRScanner />
        </div>
      </section>

      <section className="features">
        <div className="container">
          <h2>Özellikler</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">📸</div>
              <h3>Fotoğraf & Video</h3>
              <p>Etkinlik anlarınızı fotoğraf ve video olarak paylaşın</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🎵</div>
              <h3>Ses Kayıtları</h3>
              <p>Özel mesajlarınızı ses kaydı olarak bırakın</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">❤️</div>
              <h3>Beğeni & Yorum</h3>
              <p>Diğer katılımcıların paylaşımlarını beğenin ve yorum yapın</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🔒</div>
              <h3>Güvenli Yönetim</h3>
              <p>Ev sahipleri içerikleri onaylayabilir ve yönetebilir</p>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <h2>Ev Sahibi misiniz?</h2>
          <p>Etkinliklerinizi oluşturun ve misafirlerinizin anılarını toplayın</p>
          <Link to="/host/dashboard" className="btn btn-primary btn-lg">
            Ev Sahibi Paneline Git
          </Link>
        </div>
      </section>

      <footer className="footer">
        <div className="container">
          <p>&copy; 2024 MySweetHistories. Tüm hakları saklıdır.</p>
        </div>
      </footer>
    </div>
  )
}

export default LandingPage
