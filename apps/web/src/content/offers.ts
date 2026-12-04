export const CABIN_IDS = ['aurora', 'meridian', 'zenith'] as const
export const TIER_IDS = ['voyager', 'resident', 'sovereign'] as const

export type CabinId = (typeof CABIN_IDS)[number]
export type TierId = (typeof TIER_IDS)[number]

type Cabin = {
  id: CabinId
  name: string
  description: string
  sleeps: string
  size: string
  view: string
}

type Tier = {
  id: TierId
  name: string
  description: string
  price: string
  features: readonly string[]
  featured?: boolean
}

// Single source for the landing page and the reserve form. IDs match the API enums.
export const CABINS: readonly Cabin[] = [
  {
    id: 'aurora',
    name: 'Aurora',
    description: 'A quiet suite with a single panoramic window that faces the sunrise.',
    sleeps: '1 – 2 guests',
    size: '28 m²',
    view: 'Sunrise window',
  },
  {
    id: 'meridian',
    name: 'Meridian',
    description: 'Two rooms and a cupola alcove for watching the Earth turn beneath you.',
    sleeps: '2 – 3 guests',
    size: '46 m²',
    view: 'Cupola alcove',
  },
  {
    id: 'zenith',
    name: 'Zenith',
    description: 'The full-width observation suite, with the widest view on the station.',
    sleeps: '3 – 4 guests',
    size: '72 m²',
    view: 'Full observation wall',
  },
]

export const TIERS: readonly Tier[] = [
  {
    id: 'voyager',
    name: 'Voyager',
    description: 'Seven nights on the station.',
    price: '$1.8M',
    features: [
      'Seven nights in your chosen cabin',
      'Shared salon and observation ring',
      'Three-week preparation programme',
      'Launch, return and landing recovery',
    ],
  },
  {
    id: 'resident',
    name: 'Resident',
    description: 'Priority cabin choice and a private dining hour.',
    price: '$3.2M',
    featured: true,
    features: [
      'Everything in Voyager',
      'First choice of cabin and departure window',
      'A private dining hour with the crew chef',
      'A daily window hour in the cupola',
    ],
  },
  {
    id: 'sovereign',
    name: 'Sovereign',
    description: 'A dedicated module and your own crew host.',
    price: '$7.5M',
    features: [
      'Everything in Resident',
      'A dedicated module with its own cupola',
      'A personal crew host throughout',
      'Priority on every future mission',
    ],
  },
]
