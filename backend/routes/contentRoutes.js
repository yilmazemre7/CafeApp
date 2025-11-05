import express from 'express'
import { upload } from '../middleware/upload.js'
import {
  uploadContent,
  deleteContent,
  approveContent,
  likeContent,
  unlikeContent,
  addComment,
  getComments,
} from '../controllers/contentController.js'

const router = express.Router()

// Upload content
router.post('/upload/:eventId', upload.single('file'), uploadContent)

// Delete content
router.delete('/:contentId', deleteContent)

// Approve content
router.patch('/:contentId/approve', approveContent)

// Like content
router.post('/:contentId/like', likeContent)

// Unlike content
router.delete('/:contentId/like', unlikeContent)

// Add comment
router.post('/:contentId/comment', addComment)

// Get comments
router.get('/:contentId/comments', getComments)

export default router
