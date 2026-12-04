export const MISSION_WINDOWS = [
  { date: '2031-03-14', month: 'March', range: '14 – 21 Mar 2031' },
  { date: '2031-05-09', month: 'May', range: '9 – 16 May 2031' },
  { date: '2031-07-18', month: 'July', range: '18 – 25 Jul 2031' },
  { date: '2031-09-12', month: 'September', range: '12 – 19 Sep 2031' },
  { date: '2031-11-07', month: 'November', range: '7 – 14 Nov 2031' },
] as const

export const CABINS = [
  {
    id: 'aurora',
    name: 'Aurora',
    description: 'A quiet suite with a single panoramic window that faces the sunrise.',
  },
  {
    id: 'meridian',
    name: 'Meridian',
    description: 'Two rooms and a cupola alcove for watching the Earth turn beneath you.',
  },
  {
    id: 'zenith',
    name: 'Zenith',
    description: 'The full-width observation suite, with the widest view on the station.',
  },
] as const

export const TIERS = [
  { id: 'voyager', name: 'Voyager', description: 'Seven nights on the station.' },
  { id: 'resident', name: 'Resident', description: 'Priority cabin choice and a private dining hour.' },
  { id: 'sovereign', name: 'Sovereign', description: 'A dedicated module and your own crew host.' },
] as const

export const CABIN_IDS = ['aurora', 'meridian', 'zenith'] as const
export const TIER_IDS = ['voyager', 'resident', 'sovereign'] as const
