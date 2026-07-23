// ─────────────────────────────────────────────────────────────
//  EDIT WEDDING DETAILS HERE
//  All text, names, timings, and links are placeholders you can
//  change freely without touching any component code.
// ─────────────────────────────────────────────────────────────

export const wedding = {
  blessing: 'శ్రీ వేంకటేశ్వర స్వామి వారి ఆశీస్సులతో',
  dateEnglish: '15 August 2026',
  dateTelugu: '15 ఆగస్టు 2026',
  dayEnglish: 'Saturday',
  dayTelugu: 'శనివారం',

  bride: {
    name: 'లెక్కల హారిత',
    nameEnglish: 'Lekkala Haritha',
    father: 'లెక్కల వెంకటేశ్వర్లు రెడ్డి',
    mother: 'లెక్కల సుశీల',
    photo: '/images/bride-placeholder.png',
  },

  groom: {
    name: 'వేణుగోపాల్ రెడ్డి',
    nameEnglish: 'Venugopal Reddy',
    father: 'సూరి శ్రీనివాసులు రెడ్డి',
    mother: 'సూరి సుశీల',
    photo: '/images/groom-placeholder.png',
  },

  // SECTION 2 — invitation paragraph
  invitationParagraph:
    'శ్రీ వేంకటేశ్వర స్వామి వారి కృపతో, మా కుటుంబ సభ్యుల ఆశీర్వాదంతో జరుగనున్న మా ముద్దుల బిడ్డల వివాహ శుభ వేడుకకు మీరు సకుటుంబ సమేతంగా విచ్చేసి, నూతన వధూవరులను ఆశీర్వదించవలసినదిగా సాదరంగా ఆహ్వానిస్తున్నాము.',

  // SECTION 4 — Muhurtham (editable time)
  muhurtham: {
    title: 'ముహూర్తం',
    time: '11:40 PM – 1:25 AM',
  },

  // Countdown target — the exact muhurtham date & time (ISO, local IST offset)
  countdownTarget: '2026-08-15T23:40:00+05:30',
  countdownTitle: 'ముహూర్తానికి మిగిలిన సమయం',

  // SECTION 5 — Lagna details (leave blank to show placeholder)
  lagna: {
    lagnam: 'కర్కాటక లగ్నం',
    nakshatram: 'రోహిణి నక్షత్రం',
    tithi: 'శుద్ధ పంచమి',
    samvatsaram: 'విశ్వావసు నామ సంవత్సరం',
  },

  // SECTION 6 — Venue
  venue: {
    name: 'శ్రీ అనంత కోదండరామస్వామి దేవస్థానము',
    village: 'బ్రాహ్మణక్రాక గ్రామము',
    mandal: 'జలదంకి మండలం',
    district: 'నెల్లూరు జిల్లా',
    state: 'ఆంధ్రప్రదేశ్',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Sri+Ananta+Kodandaramaswamy+Temple+Brahmanakraka+Jaladanki+Nellore',
  },

  // SECTION 7 — Programme (only events on the card)
  programme: [
    {
      title: 'పుష్కర కాలం',
      date: '15 ఆగస్టు 2026 (శనివారం)',
      items: [
        { label: 'రాత్రి', time: 'గం. 12.25 నిమిషాలకు' },
      ],
    },
    {
      title: 'గంధపు నలుగు',
      date: '15 ఆగస్టు 2026',
      items: [
        { label: 'ఉదయం', time: '10:35 గంటలకు' },
        { label: 'విందు', time: 'మధ్యాహ్నం 12:00 గంటలకు' },
      ],
    },
  ],

  // SECTION 9 — Blessings closing
  blessingsClosing: {
    line1: 'మీ రాక మా అదృష్టం',
    line2: 'మీ ఆశీస్సులు మా జీవితానికి శాశ్వత వరం',
  },

  // SECTION 10 — Footer
  footer: {
    contactNumber: '+91 78934 07402',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Sri+Ananta+Kodandaramaswamy+Temple+Brahmanakraka+Jaladanki+Nellore',
    thanks: 'ధన్యవాదాలు',
    auspicious: 'శుభమస్తు',
  },
}

export type Wedding = typeof wedding
