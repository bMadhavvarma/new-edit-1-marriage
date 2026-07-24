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
    name: 'హరిత',
    nameEnglish: 'Haritha',
    father: 'లెక్కల వెంకటేశ్వర్లు రెడ్డి(లేట్)',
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
    mapsUrl: 'https://maps.app.goo.gl/SWSmKMD2q3ACC6b86',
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

  // SECTION 11 — Family Details
  family: {
    bride: {
      title: 'వధువు కుటుంబం',
      subtitle: 'కుమారి హరిత వారి కుటుంబం',
      members: [
        { role: 'తండ్రి', name: 'లెక్కల వెంకటేశ్వర్లు రెడ్డి (లేట్)', detail: 'గుంటూరు' },
        { role: 'తల్లి', name: 'లెక్కల సుశీల', detail: 'గృహిణి' },
        { role: 'అన్న', name: 'లెక్కల రవికుమార్ రెడ్డి', detail: 'వ్యాపారవేత్త, హైదరాబాద్' },
        { role: 'వదిన', name: 'లెక్కల పద్మావతి', detail: 'గృహిణి' },
      ],
    },
    groom: {
      title: 'వరుని కుటుంబం',
      subtitle: 'శ్రీ వేణుగోపాల్ రెడ్డి వారి కుటుంబం',
      members: [
        { role: 'తండ్రి', name: 'సూరి శ్రీనివాసులు రెడ్డి', detail: 'వ్యాపారవేత్త, నెల్లూరు' },
        { role: 'తల్లి', name: 'సూరి సుశీల', detail: 'గృహిణి' },
        { role: 'అన్న', name: 'సూరి వెంకటేశ్', detail: 'ఇంజనీర్, బెంగళూరు' },
        { role: 'వదిన', name: 'సూరి మాలతి దేవి', detail: 'గృహిణి' },
      ],
    },
  },

  // SECTION 12 — Blessings Tree
  blessingsTree: [
    { name: 'ప్రసాద్ రావు', x: '48%', y: '22%', color: 'pink' },
    { name: 'సావిత్రి అమ్మ', x: '70%', y: '30%', color: 'blue' },
    { name: 'రమేష్ కుమార్', x: '18%', y: '42%', color: 'green' },
    { name: 'మాలతి దేవి', x: '82%', y: '42%', color: 'green' },
    { name: 'పద్మావతి', x: '28%', y: '60%', color: 'blue' },
    { name: 'వెంకటేశ్', x: '78%', y: '58%', color: 'pink' },
  ],
}

export type Wedding = typeof wedding
