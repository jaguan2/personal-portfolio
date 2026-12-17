import test from 'node:test'
import assert from 'node:assert/strict'
import { youtubeVideoId } from './cafeRadioTracks.js'

const id = 'mAR8giOH5NY'

test('accepts YouTube videos, share links, and live links', () => {
  for (const value of [
    id,
    `https://www.youtube.com/watch?v=${id}&t=10`,
    `https://youtube.com/watch?feature=shared&v=${id}`,
    `https://youtu.be/${id}?si=share`,
    `https://m.youtube.com/watch?v=${id}`,
    `https://music.youtube.com/watch?v=${id}`,
    `youtube.com/live/${id}`,
    `https://www.youtube-nocookie.com/embed/${id}`,
    `https://www.youtube.com/shorts/${id}`
  ]) assert.equal(youtubeVideoId(value), id, value)
})

test('rejects unrelated hosts, malformed IDs, and playlist-only links', () => {
  for (const value of [
    '', 'not a video',
    `https://example.com/watch?v=${id}`,
    `https://youtube.com.example.com/watch?v=${id}`,
    `https://youtube.com@example.com/watch?v=${id}`,
    `javascript:alert('${id}')`,
    'https://www.youtube.com/watch?v=short',
    `https://youtu.be/${id}extra`,
    'https://www.youtube.com/playlist?list=PL1234567890'
  ]) assert.equal(youtubeVideoId(value), null, value)
})
