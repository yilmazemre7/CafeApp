import { supabase } from '../config/supabase.js'
import { generateQRCode } from '../utils/qrGenerator.js'

// Get host events
export const getHostEvents = async (req, res, next) => {
  try {
    const { hostId } = req.params

    const { data, error } = await supabase
      .from('events')
      .select(`
        *,
        content(*)
      `)
      .eq('host_id', hostId)
      .order('created_at', { ascending: false })

    if (error) throw error

    res.json(data)
  } catch (error) {
    next(error)
  }
}

// Create event
export const createEvent = async (req, res, next) => {
  try {
    const { hostId, name, description, date } = req.body

    if (!name || !hostId) {
      return res.status(400).json({
        error: { message: 'Host ID and event name are required' }
      })
    }

    // Generate QR code
    const { qrCode, qrCodeImage } = await generateQRCode()

    const { data, error } = await supabase
      .from('events')
      .insert([
        {
          host_id: hostId,
          name,
          description: description || null,
          date: date || new Date().toISOString(),
          qr_code: qrCode,
          qr_code_image: qrCodeImage,
        },
      ])
      .select()
      .single()

    if (error) throw error

    res.status(201).json(data)
  } catch (error) {
    next(error)
  }
}

// Update event
export const updateEvent = async (req, res, next) => {
  try {
    const { eventId } = req.params
    const { name, description, date } = req.body

    const { data, error } = await supabase
      .from('events')
      .update({
        name,
        description,
        date,
      })
      .eq('id', eventId)
      .select()
      .single()

    if (error) throw error

    res.json(data)
  } catch (error) {
    next(error)
  }
}

// Delete event
export const deleteEvent = async (req, res, next) => {
  try {
    const { eventId } = req.params

    // Note: This will cascade delete all content associated with the event
    // Make sure to clean up S3 files first in production
    const { error } = await supabase
      .from('events')
      .delete()
      .eq('id', eventId)

    if (error) throw error

    res.json({ message: 'Event deleted successfully' })
  } catch (error) {
    next(error)
  }
}
