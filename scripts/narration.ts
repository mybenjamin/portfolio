/**
 * Generates the voice-over clips in public/narration/<id>.m4a from
 * app/data/narration.ts.
 *
 *   npm run narration                      every clip (reads keys from .env)
 *   node scripts/narration.ts              every clip
 *   node scripts/narration.ts luno ioco    just these
 *
 * The voice, best first:
 *   ELEVENLABS_API_KEY  ElevenLabs (ELEVENLABS_VOICE_ID, default "Lily", a velvety British female narrator; free plans can only use premade voices)
 *   OPENAI_API_KEY      OpenAI TTS (OPENAI_VOICE, default "nova", a warm female voice)
 *   neither             macOS `say` (SAY_VOICE, default Samantha; Tessa is South African),
 *                       a stand-in until a key is set
 *
 * Every clip ends up as AAC in an .m4a (afconvert, macOS), which every browser plays.
 */
import { execFileSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { narration } from '../app/data/narration.ts'

const out = join(import.meta.dirname, '..', 'public', 'narration')
mkdirSync(out, { recursive: true })
const tmp = mkdtempSync(join(tmpdir(), 'narration-'))
const only = process.argv.slice(2)

async function viaElevenLabs(text: string, file: string) {
  const voice = process.env.ELEVENLABS_VOICE_ID || 'pFZP5JQG7iQjIQuC4Bku'
  const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voice}?output_format=mp3_44100_128`, {
    method: 'POST',
    headers: { 'xi-api-key': process.env.ELEVENLABS_API_KEY!, 'content-type': 'application/json' },
    body: JSON.stringify({ text, model_id: 'eleven_multilingual_v2', voice_settings: { stability: 0.55, similarity_boost: 0.75 } })
  })
  if (!res.ok) throw new Error(`ElevenLabs ${res.status}: ${await res.text()}`)
  writeFileSync(file, Buffer.from(await res.arrayBuffer()))
}

async function viaOpenAI(text: string, file: string) {
  const res = await fetch('https://api.openai.com/v1/audio/speech', {
    method: 'POST',
    headers: { 'authorization': `Bearer ${process.env.OPENAI_API_KEY}`, 'content-type': 'application/json' },
    body: JSON.stringify({
      model: 'gpt-4o-mini-tts',
      voice: process.env.OPENAI_VOICE || 'nova',
      input: text,
      instructions: 'A warm, unhurried documentary narrator. Calm and confident, a little smile in the voice.',
      response_format: 'mp3'
    })
  })
  if (!res.ok) throw new Error(`OpenAI ${res.status}: ${await res.text()}`)
  writeFileSync(file, Buffer.from(await res.arrayBuffer()))
}

function viaSay(text: string, file: string) {
  execFileSync('say', ['-v', process.env.SAY_VOICE || 'Samantha', '-r', '170', '-o', file, text])
}

for (const clip of narration) {
  if (only.length && !only.includes(clip.id)) continue
  const text = clip.lines.join(' ')
  const target = join(out, `${clip.id}.m4a`)
  let source: string
  if (process.env.ELEVENLABS_API_KEY) {
    source = join(tmp, `${clip.id}.mp3`)
    await viaElevenLabs(text, source)
  } else if (process.env.OPENAI_API_KEY) {
    source = join(tmp, `${clip.id}.mp3`)
    await viaOpenAI(text, source)
  } else {
    source = join(tmp, `${clip.id}.aiff`)
    viaSay(text, source)
  }
  execFileSync('afconvert', ['-f', 'm4af', '-d', 'aac', '-b', '64000', source, target])
  console.log(`✓ ${clip.id}`)
}

rmSync(tmp, { recursive: true, force: true })
