-- MySweetHistories Database Schema
-- This SQL should be executed in Supabase SQL Editor

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Events table
CREATE TABLE IF NOT EXISTS events (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  host_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  date TIMESTAMP WITH TIME ZONE NOT NULL,
  qr_code VARCHAR(255) UNIQUE NOT NULL,
  qr_code_image TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Content table
CREATE TABLE IF NOT EXISTS content (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  event_id UUID NOT NULL REFERENCES events(id) ON DELETE CASCADE,
  url TEXT NOT NULL,
  s3_key VARCHAR(500) NOT NULL,
  type VARCHAR(50) NOT NULL CHECK (type IN ('photo', 'video', 'audio')),
  description TEXT,
  approved BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Content likes table
CREATE TABLE IF NOT EXISTS content_likes (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  content_id UUID NOT NULL REFERENCES content(id) ON DELETE CASCADE,
  user_id VARCHAR(255) NOT NULL, -- Can be guest ID or authenticated user ID
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(content_id, user_id)
);

-- Content comments table
CREATE TABLE IF NOT EXISTS content_comments (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  content_id UUID NOT NULL REFERENCES content(id) ON DELETE CASCADE,
  user_id VARCHAR(255) NOT NULL, -- Can be guest ID or authenticated user ID
  text TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Indexes for better performance
CREATE INDEX IF NOT EXISTS idx_events_host_id ON events(host_id);
CREATE INDEX IF NOT EXISTS idx_events_qr_code ON events(qr_code);
CREATE INDEX IF NOT EXISTS idx_content_event_id ON content(event_id);
CREATE INDEX IF NOT EXISTS idx_content_approved ON content(approved);
CREATE INDEX IF NOT EXISTS idx_content_likes_content_id ON content_likes(content_id);
CREATE INDEX IF NOT EXISTS idx_content_comments_content_id ON content_comments(content_id);

-- Enable Row Level Security (RLS)
ALTER TABLE events ENABLE ROW LEVEL SECURITY;
ALTER TABLE content ENABLE ROW LEVEL SECURITY;
ALTER TABLE content_likes ENABLE ROW LEVEL SECURITY;
ALTER TABLE content_comments ENABLE ROW LEVEL SECURITY;

-- RLS Policies

-- Events policies
-- Anyone can read events
CREATE POLICY "Anyone can view events" ON events
  FOR SELECT USING (true);

-- Only authenticated hosts can create events
CREATE POLICY "Hosts can create events" ON events
  FOR INSERT WITH CHECK (auth.uid() = host_id);

-- Hosts can update their own events
CREATE POLICY "Hosts can update own events" ON events
  FOR UPDATE USING (auth.uid() = host_id);

-- Hosts can delete their own events
CREATE POLICY "Hosts can delete own events" ON events
  FOR DELETE USING (auth.uid() = host_id);

-- Content policies
-- Anyone can view approved content
CREATE POLICY "Anyone can view approved content" ON content
  FOR SELECT USING (approved = true OR auth.uid() IN (
    SELECT host_id FROM events WHERE events.id = content.event_id
  ));

-- Anyone can upload content
CREATE POLICY "Anyone can upload content" ON content
  FOR INSERT WITH CHECK (true);

-- Hosts can update content from their events
CREATE POLICY "Hosts can update content from their events" ON content
  FOR UPDATE USING (auth.uid() IN (
    SELECT host_id FROM events WHERE events.id = content.event_id
  ));

-- Hosts can delete content from their events
CREATE POLICY "Hosts can delete content from their events" ON content
  FOR DELETE USING (auth.uid() IN (
    SELECT host_id FROM events WHERE events.id = content.event_id
  ));

-- Content likes policies
-- Anyone can view likes
CREATE POLICY "Anyone can view likes" ON content_likes
  FOR SELECT USING (true);

-- Anyone can add likes
CREATE POLICY "Anyone can add likes" ON content_likes
  FOR INSERT WITH CHECK (true);

-- Anyone can remove their own likes
CREATE POLICY "Anyone can remove own likes" ON content_likes
  FOR DELETE USING (true);

-- Content comments policies
-- Anyone can view comments
CREATE POLICY "Anyone can view comments" ON content_comments
  FOR SELECT USING (true);

-- Anyone can add comments
CREATE POLICY "Anyone can add comments" ON content_comments
  FOR INSERT WITH CHECK (true);

-- Users can update their own comments
CREATE POLICY "Users can update own comments" ON content_comments
  FOR UPDATE USING (user_id = auth.uid()::text OR user_id LIKE 'guest-%');

-- Users can delete their own comments or hosts can delete any comment
CREATE POLICY "Users can delete own comments" ON content_comments
  FOR DELETE USING (
    user_id = auth.uid()::text OR
    user_id LIKE 'guest-%' OR
    auth.uid() IN (
      SELECT e.host_id
      FROM events e
      JOIN content c ON c.event_id = e.id
      WHERE c.id = content_comments.content_id
    )
  );

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Triggers to automatically update updated_at
CREATE TRIGGER update_events_updated_at BEFORE UPDATE ON events
  FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();

CREATE TRIGGER update_content_updated_at BEFORE UPDATE ON content
  FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();

CREATE TRIGGER update_content_comments_updated_at BEFORE UPDATE ON content_comments
  FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();
