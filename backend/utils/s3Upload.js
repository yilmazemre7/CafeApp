import { s3, BUCKET_NAME } from '../config/s3.js'
import { v4 as uuidv4 } from 'uuid'
import path from 'path'

export const uploadToS3 = async (file, folder = 'content') => {
  const fileExtension = path.extname(file.originalname)
  const fileName = `${folder}/${uuidv4()}${fileExtension}`

  const params = {
    Bucket: BUCKET_NAME,
    Key: fileName,
    Body: file.buffer,
    ContentType: file.mimetype,
    ACL: 'public-read',
  }

  try {
    const result = await s3.upload(params).promise()
    return {
      url: result.Location,
      key: result.Key,
    }
  } catch (error) {
    console.error('S3 Upload Error:', error)
    throw new Error('Failed to upload file to S3')
  }
}

export const deleteFromS3 = async (key) => {
  const params = {
    Bucket: BUCKET_NAME,
    Key: key,
  }

  try {
    await s3.deleteObject(params).promise()
    return true
  } catch (error) {
    console.error('S3 Delete Error:', error)
    throw new Error('Failed to delete file from S3')
  }
}

export const getFileType = (mimetype) => {
  if (mimetype.startsWith('image/')) return 'photo'
  if (mimetype.startsWith('video/')) return 'video'
  if (mimetype.startsWith('audio/')) return 'audio'
  return 'other'
}
