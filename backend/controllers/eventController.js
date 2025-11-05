import { supabase } from '../config/supabase.js'
import { generateQRCode } from '../utils/qrGenerator.js'

// Get event by QR code
export const getEventByQR = async (req, res, next) => {
  try {
    const { qrCode } = req.params

    const { data, error } = await supabase
      .from('events')
      .select('*')
      .eq('qr_code', qrCode)
      .single()

    if (error) throw error

    if (!data) {
      return res.status(404).json({ error: { message: 'Event not found' } })
    }

    res.json(data)
  } catch (error) {
    next(error)
  }
}

// Get event content (approved only for guests)
export const getEventContent = async (req, res, next) => {
  try {
    const { eventId } = req.params

    const { data, error } = await supabase
      .from('content')
      .select(`
        *,
        likes:content_likes(count),
        comments:content_comments(*)
      `)
      .eq('event_id', eventId)
      .eq('approved', true)
      .order('created_at', { ascending: false })

    if (error) throw error

    // Transform data to include like counts
    const transformedData = data.map((item) => ({
      ...item,
      likes: item.likes[0]?.count || 0,
    }))

    res.json(transformedData)
  } catch (error) {
    next(error)
  }
}

// Get single event by ID
export const getEventById = async (req, res, next) => {
  try {
    const { eventId } = req.params

    const { data, error } = await supabase
      .from('events')
      .select('*')
      .eq('id', eventId)
      .single()

    if (error) throw error

    if (!data) {
      return res.status(404).json({ error: { message: 'Event not found' } })
    }

    res.json(data)
  } catch (error) {
    next(error)
  }
}
