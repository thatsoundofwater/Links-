// songw@ter settings — edit this file, not app.js.
window.SONGWATER = {
  // Beats: drop each mp3 in /beats and set `file`. Leave file empty to run the silent demo.
  beats: [
    { name: 'pacific',    mood: 'r&b',        bpm: 84,  len: '2:10', file: '', tint: '74,128,196' },
    { name: 'drift',  mood: 'lo-fi',      bpm: 78,  len: '1:54', file: '', tint: '168,160,210' },
    { name: 'blue river', mood: 'piano soul', bpm: 72,  len: '2:22', file: '', tint: '92,168,186' },
    { name: 'flow',      mood: 'pop',        bpm: 104, len: '2:01', file: '', tint: '104,178,226' },
    { name: 'low tide',     mood: 'r&b',        bpm: 68,  len: '2:30', file: '', tint: '196,150,172' },
    { name: 'still water',    mood: 'gospel',     bpm: 92,  len: '2:14', file: '', tint: '206,184,138' }
  ],

  // the lyric video demo (top of the page). when the real "ava" song is done:
  // drop it in /beats (or anywhere) and set file; words = the second each word starts, in order (48 words).
  // empty = the silent demo keeps running on its own.
  lyric: { file: '', words: [] },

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
