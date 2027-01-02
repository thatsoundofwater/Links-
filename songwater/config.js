// songw@ter settings — edit this file, not app.js.
window.SONGWATER = {
  // Beats: drop each mp3 in /beats and set `file`. Leave file empty to run the silent demo.
  beats: [
    { name: 'current',  len: '2:00', bpm: 90, file: 'beats/current.mp3',  tint: '110,176,168' },
    // bpm is never shown; it only paces the soft mist pulse
    { name: 'tide',     len: '1:53', bpm: 89, file: 'beats/tide.mp3',     tint: '122,170,200' },
    { name: 'rainfall', len: '2:00', bpm: 86, file: 'beats/rainfall.mp3', tint: '150,160,196' },
    { name: 'lagoon',   len: '2:00', bpm: 108, file: 'beats/lagoon.mp3', tint: '96,140,170' },
    { name: 'ripple',   len: '2:00', bpm: 80, file: 'beats/ripple.mp3',   tint: '176,196,206' },
    { name: 'the ocean', len: '2:00', bpm: 80, file: 'beats/ocean.mp3', tint: '90,150,196' },
    { name: 'firewater', len: '2:00', bpm: 136, file: 'beats/firewater.mp3', tint: '214,160,120' },
  ],

  // the lyric video demo (top of the page). when the real "ava" song is done:
  // drop it in /beats (or anywhere) and set file; words = the second each word starts, in order (48 words).
  // empty = the silent demo keeps running on its own.
  // example songs in the lyric phone (it switches between them)
  lyric: [
  {
    file: 'beats/pause-cafe.mp3', name: 'pause café',
    lines: [
      'pause café',
      'pause café my favorite',
      'on my way to work',
      'i need my latte',
      'so i\'m stopping at',
      'pause café',
      'to get my caffeine',
      'now i',
      'i\'m running out of time',
      'i need my latte',
      'and it\'s so good',
      'so good',
      'so good',
      'i need my',
      'pause café',
      'pause café',
      'pause café',
      'give me my',
      'give me my',
      'give me my',
      'pause café',
      'pause café my favorite',
      'pause café',
      'need my',
      'give me my',
      'give me my',
      'give me my',
      'pause café',
      'pause café',
      'give me my',
      'give me my pause café'
    ],
    words: [14.58, 15.08, 17.94, 18.54, 19.48, 19.74, 23.34, 23.54, 24.84, 25.06, 25.3, 26.4, 26.6, 28.02, 28.26, 29.56, 29.76, 29.94, 30.5, 31.7, 32.18, 33.2, 33.46, 33.84, 35.98, 36.88, 37.16, 39.26, 39.46, 39.92, 40.12, 40.32, 41.84, 42.02, 42.22, 42.46, 43.32, 43.52, 44.14, 44.7, 45.88, 46.4, 47.6, 48.46, 50.44, 50.64, 51.04, 52.32, 52.76, 55.76, 56.2, 59.2, 59.76, 60.94, 61.14, 61.36, 63.5, 63.72, 63.94, 64.36, 64.58, 64.8, 66.08, 66.52, 69.5, 69.96, 71.0, 71.24, 72.96, 73.42, 78.12, 78.54, 88.42, 88.62, 88.84, 90.14, 90.34, 90.48, 90.98, 91.22, 91.4, 93.66, 94.06, 96.98, 97.5, 100.4, 100.76, 101.2, 104.56, 104.62, 104.68, 104.9, 105.2]
  },
  {
    file: 'beats/bentley.mp3', name: 'bentley',
    lines: [
      'my dog bentley',
      'i know he loves me so',
      'so much',
      'when i get home',
      'from work',
      'he\'s waiting by the door',
      'my dog bentley',
      'he loves, loves me so much',
      'i know',
      'when i get home',
      'he\'s waiting by the door',
      'when i\'m at work',
      'all i do is',
      'think about my puppy',
      'that\'s my puppy',
      'i just got him',
      'from the neighbor',
      'my dog bentley',
      'i know he loves me so',
      'so much',
      'when i get out',
      'from work',
      'he\'s waiting by the door',
      'my bentley',
      'i know he loves me so',
      'so much',
      'when i get out',
      'from work',
      'he\'s waiting by the door',
      'for me to walk in'
    ],
    words: [18.16, 18.42, 18.98, 21.42, 21.44, 22.56, 22.84, 23.38, 23.9, 25.54, 25.88, 27.0, 27.4, 27.82, 28.38, 30.18, 30.28, 31.4, 31.92, 32.46, 32.78, 33.0, 35.78, 36.02, 36.58, 38.78, 39.06, 40.16, 40.48, 40.96, 41.52, 43.2, 43.46, 44.58, 45.0, 45.44, 45.98, 47.92, 48.46, 48.98, 49.3, 49.52, 53.38, 53.56, 53.7, 53.92, 55.6, 56.0, 56.16, 56.8, 57.2, 57.64, 58.06, 58.32, 60.0, 60.28, 60.52, 64.58, 64.7, 64.96, 65.24, 65.48, 65.82, 66.04, 71.06, 71.32, 71.84, 74.22, 74.34, 75.44, 75.74, 76.28, 76.8, 78.44, 78.76, 79.86, 80.54, 80.7, 81.3, 82.84, 83.18, 84.28, 84.82, 85.34, 85.66, 85.88, 88.66, 89.48, 91.84, 91.96, 93.04, 93.34, 93.9, 94.42, 96.06, 96.38, 97.48, 97.98, 98.28, 98.9, 100.48, 100.8, 101.9, 102.44, 102.96, 103.26, 103.48, 103.76, 104.06, 104.34, 104.6, 104.96]
  }
  ],

  // leasing a beat from the list as-is (no song). you keep ownership and can lease it again.
  lease: { price: '$29' },

  songs: [
    { id: 'beat', name: 'custom beat', price: '$49',  length: 'about 2 minutes · instrumental',
      desc: 'an original beat built around the vibe. yours to keep or post.' },
    { id: 'song', name: 'full song',   price: '$149', length: 'about 2 minutes · lyrics + vocals',
      desc: 'a real song with the name and story in the lyrics, for anyone or anything. includes a lyric video.' }
  ],

  // Stripe Payment Links (Stripe dashboard → Payment Links). Empty = "checkout coming soon".
  checkout: { beat: 'https://buy.stripe.com/6oU5kwbokfqpbfsdO9dfG02', song: 'https://buy.stripe.com/bJe8wI0JGfqpgzM25rdfG01',
    // rush links: one Stripe Payment Link per price. the rush choice only shows once these are filled in.
    lease: 'https://buy.stripe.com/eVq9AM8c8eml4R4dO9dfG07',    // just the beat, as-is (lease) · $29 — the "just the beat" button shows once this is filled in
    beat_48: 'https://buy.stripe.com/aFafZa3VS6TTcjwbG1dfG03',  // custom beat · 48 hours · $79
    beat_24: 'https://buy.stripe.com/6oUcMY4ZWcedcjwaBXdfG04',  // custom beat · 24 hours · $99
    song_48: 'https://buy.stripe.com/dRm7sE784dih2IWdO9dfG05',  // full song · 48 hours · $179
    song_24: 'https://buy.stripe.com/fZudR2bok2DDaboaBXdfG06'   // full song · 24 hours · $199
  },

  // rush delivery add-ons
  rush: [
    { id: '',   label: '5–7 days',  add: 0 },
    { id: '48', label: '48 hours', short: '48 hrs', add: 30 },
    { id: '24', label: '24 hours', short: '24 hrs', add: 50 }
  ],

  // Where order details + contact messages are sent (e.g. a Supabase edge function URL). Empty = not sent.
  formEndpoint: 'https://dhwhclnebodoespzzwok.supabase.co/functions/v1/songwater-order'
};
