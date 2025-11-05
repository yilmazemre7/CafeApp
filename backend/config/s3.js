import AWS from 'aws-sdk'
import dotenv from 'dotenv'

dotenv.config()

// Configure AWS
AWS.config.update({
  region: process.env.AWS_REGION,
  accessKeyId: process.env.AWS_ACCESS_KEY_ID,
  secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
})

export const s3 = new AWS.S3()
export const BUCKET_NAME = process.env.S3_BUCKET_NAME
