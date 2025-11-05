import express from 'express'
import {
  getHostEvents,
  createEvent,
  updateEvent,
  deleteEvent,
} from '../controllers/hostController.js'

const router = express.Router()

// Get host events
router.get('/:hostId/events', getHostEvents)

// Create event
router.post('/events', createEvent)

// Update event
router.patch('/events/:eventId', updateEvent)

// Delete event
router.delete('/events/:eventId', deleteEvent)

export default router
