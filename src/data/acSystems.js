export const AC_SYSTEMS = [
  {
    id: 'split-ac',
    name: 'Split Air Conditioner',
    shortLabel: 'Split AC',
    image: '/images/split-ac-indoor.webp',
    alt: 'Modern wall-mounted split air conditioner indoor unit in a sunlit living space',
    description:
      'Common residential and light-commercial cooling-system concepts pairing a quiet wall-mounted indoor unit with an exterior condenser, requiring appropriate model-specific maintenance.',
    commonServices: [
      'General AC Servicing',
      'AC Deep Cleaning',
      'Water Leakage Assessment',
      'Installation & Relocation',
    ],
    applications: ['Bedrooms', 'Living Rooms', 'Apartments', 'Private Offices'],
    unitArchitecture: 'Indoor Evaporator + Outdoor Condenser',
  },
  {
    id: 'window-ac',
    name: 'Window Air Conditioner',
    shortLabel: 'Window AC',
    image: '/images/ac-unit-clean.webp',
    alt: 'Compact window-mounted air conditioner fitted cleanly inside a bright sunlit room frame',
    description:
      'Compact air-conditioning concepts integrating relevant cooling components into a single self-contained chassis suited to dedicated window frames or wall sleeves.',
    commonServices: [
      'General AC Servicing',
      'Filter & Coil Cleaning',
      'Window Unit Installation',
      'Window Unit Uninstallation',
    ],
    applications: ['Compact Bedrooms', 'Study Rooms', 'Rental Apartments', 'Guard Cabins'],
    unitArchitecture: 'Self-Contained Single Chassis',
  },
  {
    id: 'cassette-ac',
    name: 'Cassette Air Conditioner',
    shortLabel: 'Cassette AC',
    image: '/images/cassette-unit.webp',
    alt: 'Ceiling-mounted four-way cassette air conditioner recessed into a commercial false ceiling',
    description:
      'Cooling-system concepts often associated with commercial interiors and suspended ceiling arrangements, distributing conditioned air across multiple directions.',
    commonServices: [
      'Commercial Deep Cleaning',
      'Drain Pump & Pan Inspection',
      'Preventive Maintenance',
      'Multi-Unit AMC Concepts',
    ],
    applications: ['Retail Showrooms', 'Corporate Offices', 'Restaurants & Cafés', 'Hotel Lobbies'],
    unitArchitecture: 'Recessed Ceiling Grid + Outdoor Condenser',
  },
  {
    id: 'ducted-ac',
    name: 'Ducted Air Conditioning',
    shortLabel: 'Ducted AC',
    image: '/images/ducted-system.webp',
    alt: 'Concealed ducted air conditioning infrastructure and insulated distribution ducts',
    description:
      'Illustrative systems distributing conditioned air evenly across zones through concealed ceiling duct arrangements and architectural supply diffusers.',
    commonServices: [
      'Ducted System Inspection',
      'Airflow & Filter Review',
      'Commercial Preventive Care',
      'Control System Assessment',
    ],
    applications: ['Conference Halls', 'Open-Plan Offices', 'Showrooms', 'Multi-Room Residences'],
    unitArchitecture: 'Concealed Air Handler + Duct Network',
  },
  {
    id: 'central-cooling',
    name: 'Central Cooling Systems',
    shortLabel: 'Central Cooling',
    image: '/images/central-chiller.webp',
    alt: 'Commercial central cooling plant chiller equipment in an outdoor mechanical area',
    description:
      'Larger-scale cooling-system concepts built around central plant equipment and distribution loops, requiring specialised professional assessment and planned maintenance.',
    commonServices: [
      'Commercial HVAC Support',
      'Scheduled Condition Reviews',
      'Plant & Chiller Assessment',
      'Business Care Programmes',
    ],
    applications: ['Commercial Complexes', 'Hotels', 'Institutional Facilities', 'Large Workplaces'],
    unitArchitecture: 'Central Plant + Multi-Zone Distribution',
  },
  {
    id: 'inverter-ac',
    name: 'Inverter AC Concepts',
    shortLabel: 'Inverter AC',
    image: '/images/split-ac-wall.webp',
    alt: 'Contemporary wall-mounted inverter split air conditioner in a clean interior',
    description:
      'Variable-operation cooling technology concepts that modulate compressor speed according to room demand and require manufacturer-specific service considerations.',
    commonServices: [
      'Routine Filter & Coil Care',
      'Control & Sensor Assessment',
      'Preventive Maintenance',
      'Professional Installation',
    ],
    applications: ['Modern Homes', 'Master Bedrooms', 'Home Offices', 'Boutique Studios'],
    unitArchitecture: 'Variable-Speed Inverter Compressor + Indoor Unit',
  },
];
