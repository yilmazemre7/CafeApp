import express from 'express'
import { getEventByQR, getEventContent, getEventById } from '../controllers/eventController.js'

const router = express.Router()

// Get event by QR code
router.get('/qr/:qrCode', getEventByQR)

// Get event by ID
router.get('/:eventId', getEventById)

// Get event content
router.get('/:eventId/content', getEventContent)

export default router
