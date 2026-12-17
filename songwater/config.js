// songw@ter settings — edit this file, not app.js.
window.SONGWATER = {
  // Beats: drop each mp3 in /beats and set `file`. Leave file empty to run the silent demo.
  beats: [
    { name: 'velvet hour',    mood: 'r&b',        bpm: 84,  len: '2:10', file: '' },
    { name: 'late checkout',  mood: 'lo-fi',      bpm: 78,  len: '1:54', file: '' },
    { name: 'after the rain', mood: 'piano soul', bpm: 72,  len: '2:22', file: '' },
    { name: 'gold hour',      mood: 'pop',        bpm: 104, len: '2:01', file: '' },
    { name: 'slow dance',     mood: 'r&b',        bpm: 68,  len: '2:30', file: '' },
    { name: 'first light',    mood: 'gospel',     bpm: 92,  len: '2:14', file: '' }
  ],

  songs: [
    { id: 'beat', name: 'custom beat', price: '$49',  length: 'about 2 minutes · instrumental',
      desc: 'an original beat built around the vibe. yours to keep or post.' },
    { id: 'song', name: 'full song',   price: '$149', length: 'about 2 minutes · lyrics + vocals',
      desc: 'a real song with the name and story in the lyrics, for anyone or anything. includes a lyric video.' }
  ],

  // Stripe Payment Links (Stripe dashboard → Payment Links). Empty = "checkout coming soon".
  checkout: { beat: 'https://buy.stripe.com/6oU5kwbokfqpbfsdO9dfG02', song: 'https://buy.stripe.com/bJe8wI0JGfqpgzM25rdfG01',
    // rush links: one Stripe Payment Link per price. the rush choice only shows once these are filled in.
    beat_48: '',  // custom beat · 48 hours · $79
    beat_24: '',  // custom beat · 24 hours · $99
    song_48: '',  // full song · 48 hours · $179
    song_24: ''   // full song · 24 hours · $199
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
