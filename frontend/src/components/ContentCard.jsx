import { useState } from 'react'
import { FaHeart, FaRegHeart, FaComment } from 'react-icons/fa'
import './ContentCard.css'

const ContentCard = ({ content, onLike, onUnlike, onComment }) => {
  const [showComments, setShowComments] = useState(false)
  const [commentText, setCommentText] = useState('')
  const [isLiked, setIsLiked] = useState(false)

  const handleLikeClick = () => {
    const userId = 'guest-' + Date.now() // Temporary guest ID
    if (isLiked) {
      onUnlike(content.id, userId)
      setIsLiked(false)
    } else {
      onLike(content.id, userId)
      setIsLiked(true)
    }
  }

  const handleCommentSubmit = (e) => {
    e.preventDefault()
    if (commentText.trim()) {
      const userId = 'guest-' + Date.now()
      onComment(content.id, userId, commentText)
      setCommentText('')
    }
  }

  const renderMedia = () => {
    switch (content.type) {
      case 'photo':
        return <img src={content.url} alt="Content" className="content-media" />
      case 'video':
        return (
          <video controls className="content-media">
            <source src={content.url} type="video/mp4" />
            Tarayıcınız video oynatmayı desteklemiyor.
          </video>
        )
      case 'audio':
        return (
          <div className="audio-player">
            <audio controls className="content-audio">
              <source src={content.url} type="audio/mpeg" />
              Tarayıcınız ses oynatmayı desteklemiyor.
            </audio>
          </div>
        )
      default:
        return null
    }
  }

  return (
    <div className="content-card">
      <div className="content-media-container">{renderMedia()}</div>

      <div className="content-info">
        {content.description && <p className="content-description">{content.description}</p>}

        <div className="content-actions">
          <button className="action-btn" onClick={handleLikeClick}>
            {isLiked ? <FaHeart className="icon liked" /> : <FaRegHeart className="icon" />}
            <span>{content.likes || 0}</span>
          </button>

          <button className="action-btn" onClick={() => setShowComments(!showComments)}>
            <FaComment className="icon" />
            <span>{content.comments?.length || 0}</span>
          </button>
        </div>

        {showComments && (
          <div className="comments-section">
            <form onSubmit={handleCommentSubmit} className="comment-form">
              <input
                type="text"
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                placeholder="Yorum yazın..."
                className="comment-input"
              />
              <button type="submit" className="btn btn-primary btn-sm">
                Gönder
              </button>
            </form>

            <div className="comments-list">
              {content.comments?.map((comment, index) => (
                <div key={index} className="comment">
                  <strong>{comment.userName || 'Misafir'}</strong>
                  <p>{comment.text}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default ContentCard
