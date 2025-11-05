import { supabase } from '../config/supabase.js'
import { uploadToS3, deleteFromS3, getFileType } from '../utils/s3Upload.js'

// Upload content
export const uploadContent = async (req, res, next) => {
  try {
    const { eventId } = req.params
    const { description } = req.body
    const file = req.file

    if (!file) {
      return res.status(400).json({ error: { message: 'No file uploaded' } })
    }

    // Upload to S3
    const { url, key } = await uploadToS3(file, `events/${eventId}`)

    // Save to database
    const { data, error } = await supabase
      .from('content')
      .insert([
        {
          event_id: eventId,
          url: url,
          s3_key: key,
          type: getFileType(file.mimetype),
          description: description || null,
          approved: false,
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

// Delete content
export const deleteContent = async (req, res, next) => {
  try {
    const { contentId } = req.params

    // Get content details
    const { data: content, error: fetchError } = await supabase
      .from('content')
      .select('s3_key')
      .eq('id', contentId)
      .single()

    if (fetchError) throw fetchError

    if (!content) {
      return res.status(404).json({ error: { message: 'Content not found' } })
    }

    // Delete from S3
    await deleteFromS3(content.s3_key)

    // Delete from database
    const { error: deleteError } = await supabase
      .from('content')
      .delete()
      .eq('id', contentId)

    if (deleteError) throw deleteError

    res.json({ message: 'Content deleted successfully' })
  } catch (error) {
    next(error)
  }
}

// Approve content
export const approveContent = async (req, res, next) => {
  try {
    const { contentId } = req.params

    const { data, error } = await supabase
      .from('content')
      .update({ approved: true })
      .eq('id', contentId)
      .select()
      .single()

    if (error) throw error

    res.json(data)
  } catch (error) {
    next(error)
  }
}

// Like content
export const likeContent = async (req, res, next) => {
  try {
    const { contentId } = req.params
    const { userId } = req.body

    const { data, error } = await supabase
      .from('content_likes')
      .insert([
        {
          content_id: contentId,
          user_id: userId,
        },
      ])
      .select()

    if (error) {
      // If already liked, ignore
      if (error.code === '23505') {
        return res.json({ message: 'Already liked' })
      }
      throw error
    }

    res.status(201).json(data)
  } catch (error) {
    next(error)
  }
}

// Unlike content
export const unlikeContent = async (req, res, next) => {
  try {
    const { contentId } = req.params
    const { userId } = req.body

    const { error } = await supabase
      .from('content_likes')
      .delete()
      .eq('content_id', contentId)
      .eq('user_id', userId)

    if (error) throw error

    res.json({ message: 'Like removed' })
  } catch (error) {
    next(error)
  }
}

// Add comment
export const addComment = async (req, res, next) => {
  try {
    const { contentId } = req.params
    const { userId, text } = req.body

    if (!text || text.trim().length === 0) {
      return res.status(400).json({ error: { message: 'Comment text is required' } })
    }

    const { data, error } = await supabase
      .from('content_comments')
      .insert([
        {
          content_id: contentId,
          user_id: userId,
          text: text.trim(),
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

// Get comments
export const getComments = async (req, res, next) => {
  try {
    const { contentId } = req.params

    const { data, error } = await supabase
      .from('content_comments')
      .select('*')
      .eq('content_id', contentId)
      .order('created_at', { ascending: false })

    if (error) throw error

    res.json(data)
  } catch (error) {
    next(error)
  }
}
