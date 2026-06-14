export const CATEGORIES = {
  'cultural-heritage': {
    id: 'cultural-heritage',
    name: 'Cultural & Heritage',
    subtitle: 'Ancient Temples · Mughal Grandeur · Living Traditions',
    desc: 'Journey through thousands of years of Indian civilization — Mughal monuments, Rajput forts, UNESCO temples, sacred rivers, and the warmth of communities that have preserved extraordinary traditions for centuries.',
    stats: [{n:'7',l:'Unique Tours'},{n:'28+',l:'Destinations'},{n:'UNESCO',l:'Heritage Sites'},{n:'Oct–Mar',l:'Best Season'}],
    bg: ['#2a1208','#140902'],
    tours: ['heritage-india-tiger-tour','discover-india','central-india-tour','indian-cultural-heritage-tour','cultural-india-tour','colorful-gujarat','buddhas-footsteps']
  },
  'wildlife': {
    id: 'wildlife',
    name: 'Wildlife Tours',
    subtitle: 'Bengal Tigers · Rhinos · Elephants · Rare Birds',
    desc: 'India is one of the world\'s greatest wildlife destinations — home to Bengal tigers, Asiatic lions, one-horned rhinos, and thousands of bird species across diverse ecosystems from mangrove deltas to Himalayan forests.',
    stats: [{n:'7',l:'Tours Available'},{n:'8',l:'Wildlife Reserves'},{n:'3200+',l:'Wild Tigers'},{n:'Oct–Jun',l:'Best Season'}],
    bg: ['#0a1e06','#050e03'],
    tours: ['best-of-india-wildlife-tour','rajasthan-wildlife-tour','tiger-tour-kanha-bandhavgarh','kanha-kiplings-country','birding-and-tigers-tour','corbett-adventure-tour','royal-bengal-tiger-tour']
  },
  'rajasthan': {
    id: 'rajasthan',
    name: 'Rajasthan Tours',
    subtitle: 'Palaces · Forts · Deserts · Royal Heritage',
    desc: 'The Land of Kings — Rajasthan is India at its most dramatic and colourful. Towering forts, opulent palaces, the golden Thar desert, tiger reserves, and a culture so rich it spills from every bazaar and haveli.',
    stats: [{n:'8',l:'Tours Available'},{n:'12',l:'Royal Cities'},{n:'Desert',l:'Adventure'},{n:'Oct–Apr',l:'Best Season'}],
    bg: ['#2a1404','#140a02'],
    tours: ['rajasthan-tour-tiger','rajasthan-cultural-tour','pushkar-fair-tour','rajasthan-heritage-tour','rajasthan-with-goa','rajasthan-village-tour','tale-of-beautiful-cities','history-and-the-wilds']
  },
  'north-india': {
    id: 'north-india',
    name: 'North India Tours',
    subtitle: 'Himalayas · Sacred Rivers · Ancient Temples',
    desc: 'From the ghats of Varanasi to the valleys of Kashmir, from Haridwar to the high passes of Ladakh — North India is a land of breathtaking diversity, spirituality, and natural grandeur.',
    stats: [{n:'5',l:'Tours Available'},{n:'15+',l:'Destinations'},{n:'Oct–Apr',l:'Best Season'},{n:'Year-round',l:'Open'}],
    bg: ['#1a1004','#0e0802'],
    tours: ['along-the-ganges','north-india-tour-with-goa','himalayas-golden-temple-tour','north-east-india-tour','beautiful-kashmir']
  },
  'south-india': {
    id: 'south-india',
    name: 'South India Tours',
    subtitle: 'Backwaters · Temples · Spice Hills · Beaches',
    desc: 'Kerala\'s emerald backwaters, Tamil Nadu\'s towering gopurams, Karnataka\'s Vijayanagara ruins, and Goa\'s sun-kissed shores — South India is a world apart, waiting to be discovered.',
    stats: [{n:'5',l:'Tours Available'},{n:'20+',l:'Destinations'},{n:'Nov–Mar',l:'Best Season'},{n:'Kerala',l:'God\'s Own Country'}],
    bg: ['#061a10','#030e08'],
    tours: ['south-india-beach-tour','golden-triangle-kerala-tour','the-southern-splendor','kerala-tour','south-india-cultural-heritage-tour']
  },
  'himalayan': {
    id: 'himalayan',
    name: 'Himalayan Tours',
    subtitle: 'Nepal · Bhutan · Sikkim · Ladakh · Darjeeling',
    desc: 'Journey to the roof of the world — azure mountain lakes, ancient monasteries, sweeping alpine meadows, Bhutan\'s ancient kingdom, and the raw, untamed grandeur of the Himalayas.',
    stats: [{n:'3',l:'Tours Available'},{n:'3',l:'Countries'},{n:'Jun–Sep',l:'Trekking Season'},{n:'Oct–Apr',l:'Sightseeing'}],
    bg: ['#060e1a','#02060e'],
    tours: ['india-nepal-bhutan-tour','india-with-nepal-tour','sikkims-best-kanchenjunga-trek']
  },
  'adventure': {
    id: 'adventure',
    name: 'Adventure Tours',
    subtitle: 'Trekking · River Rafting · Camping · Sikkim',
    desc: 'India is an adventure paradise — from Himalayan high-altitude treks in Sikkim to river rafting on the Teesta and Rangit, Markha Valley expeditions and Kanchenjunga base treks.',
    stats: [{n:'1',l:'Tour Available'},{n:'Sikkim',l:'Primary Region'},{n:'Oct–Jun',l:'Best Season'},{n:'More',l:'Coming Soon'}],
    bg: ['#060a1a','#02040e'],
    tours: ['himalayan-adventure-trekking-tour-packages']
  },
  'fairs-festivals': {
    id: 'fairs-festivals',
    name: 'Fairs & Festivals',
    subtitle: 'Pushkar · Desert Festival · Ellora · Khajuraho · Hemis',
    desc: 'Experience India at its most alive — Pushkar\'s camel fair, the Jaisalmer Desert Festival, the Ellora dance festival, Khajuraho\'s classical dance, and Ladakh\'s Hemis masked dance celebrations.',
    stats: [{n:'6',l:'Tours Available'},{n:'Year-round',l:'Festivals'},{n:'Nov–Jul',l:'Peak Season'},{n:'UNESCO',l:'Heritage Sites'}],
    bg: ['#1e0a08','#0e0502'],
    tours: ['pushkar-fair-package-tour','jaisalmer-desert-festival-tour','ellora-festival-tour','khajuraho-dance-festival-tour','hemis-festival-ladakh-tour','puri-rath-yatra-konark-tour']
  }
};

// NOTE: Image paths used to live here in a scattered `BANNER_IMAGES` map.
// All image management is now centralized in `src/data/photoConfig.js`.
// Use `getPhoto(id | slug | name)` to resolve any tour / category / card image.

export const catData = [
  {name:"Cultural & Heritage", slug:"cultural-heritage", tours:[
    {name:"Golden Triangle Splendour",dur:"8 Days",dest:"Delhi · Agra · Jaipur",hl:"Taj Mahal · Qutub Minar · Hawa Mahal",price:"₹35,000",bg:["#3a2808","#1a0e02"]},
    {name:"Khajuraho & Orchha",dur:"5 Days",dest:"Khajuraho · Orchha · Jabalpur",hl:"Temple Art · River Ghats · Fort",price:"₹22,000",bg:["#2a1a08","#120a02"]},
    {name:"Rajputana Heritage",dur:"10 Days",dest:"Jaipur · Jodhpur · Udaipur",hl:"Forts · Havelis · Royal Palaces",price:"₹45,000",bg:["#3a1a08","#1a0a02"]}
  ]},
  {name:"Wildlife", slug:"wildlife", tours:[
    {name:"Tiger Trail — Kanha",dur:"5 Days",dest:"Kanha · Jabalpur",hl:"Bengal Tigers · Core Zone Safari",price:"₹28,000",bg:["#08200e","#021006"]},
    {name:"Bandhavgarh Safari",dur:"4 Days",dest:"Bandhavgarh · Umaria",hl:"Highest Tiger Density · Fort Ruins",price:"₹24,000",bg:["#062006","#021002"]},
    {name:"Ranthambhore Circuit",dur:"6 Days",dest:"Ranthambhore · Bharatpur",hl:"Tigers & Mughal Ruins · Birds",price:"₹32,000",bg:["#081a06","#040e02"]}
  ]},
  {name:"Rajasthan", slug:"rajasthan", tours:[
    {name:"Royal Rajasthan",dur:"12 Days",dest:"Jaipur · Jodhpur · Udaipur · Jaisalmer",hl:"Complete Rajasthan Loop",price:"₹55,000",bg:["#3a1e04","#1a0e02"]},
    {name:"Desert Dunes",dur:"4 Days",dest:"Jaisalmer · Sam Dunes",hl:"Camel Safari · Folk Music · Stars",price:"₹18,000",bg:["#381a04","#180e02"]},
    {name:"Lakeside Udaipur",dur:"4 Days",dest:"Udaipur · Chittorgarh",hl:"City of Lakes · Palace Hotels",price:"₹20,000",bg:["#2a1808","#120c02"]}
  ]},
  {name:"North India", slug:"north-india", tours:[
    {name:"Spiritual North India",dur:"9 Days",dest:"Varanasi · Bodh Gaya · Sarnath",hl:"Ganga Aarti · Bodhi Tree",price:"₹38,000",bg:["#2a1404","#140a02"]},
    {name:"Himalayan Foothills",dur:"7 Days",dest:"Rishikesh · Haridwar · Dehradun",hl:"Yoga · Ganga Valley · Ashrams",price:"₹30,000",bg:["#082014","#020e08"]},
    {name:"Agra & Mathura",dur:"3 Days",dest:"Agra · Mathura · Vrindavan",hl:"Taj Mahal · Lord Krishna's Birthplace",price:"₹15,000",bg:["#2a1004","#140802"]}
  ]},
  {name:"South India", slug:"south-india", tours:[
    {name:"Kerala Backwaters",dur:"8 Days",dest:"Kochi · Alleppey · Munnar",hl:"Houseboat · Spice Hills · Beaches",price:"₹36,000",bg:["#062016","#020e08"]},
    {name:"Tamil Nadu Temples",dur:"10 Days",dest:"Madurai · Thanjavur · Chennai",hl:"Dravidian Architecture · Temples",price:"₹40,000",bg:["#1a0e06","#0e0602"]},
    {name:"Karnataka Heritage",dur:"7 Days",dest:"Hampi · Mysore · Coorg",hl:"Vijayanagara Ruins · Palaces",price:"₹32,000",bg:["#1a1206","#0e0a02"]}
  ]},
  {name:"Himalayan", slug:"himalayan", tours:[
    {name:"Ladakh Expedition",dur:"10 Days",dest:"Leh · Nubra · Pangong",hl:"Monasteries · Azure Lakes · Passes",price:"₹52,000",bg:["#06101a","#02080e"]},
    {name:"Spiti Valley",dur:"12 Days",dest:"Spiti · Kaza · Key Monastery",hl:"High-Altitude Desert · Gompas",price:"₹58,000",bg:["#080e18","#04080e"]},
    {name:"Shimla & Manali",dur:"7 Days",dest:"Shimla · Manali · Rohtang",hl:"Colonial Hill Stations · Alps",price:"₹28,000",bg:["#061218","#02080e"]}
  ]},
  {name:"Adventure", slug:"adventure", tours:[
    {name:"Roopkund Trek",dur:"10 Days",dest:"Uttarakhand · 5000m",hl:"Skeleton Lake · Himalayan Trek",price:"₹35,000",bg:["#060e18","#02060e"]},
    {name:"Valley of Flowers",dur:"8 Days",dest:"Chamoli · Uttarakhand",hl:"UNESCO · 300+ Flower Species",price:"₹28,000",bg:["#081a08","#04100a"]},
    {name:"Rishikesh Rafting",dur:"4 Days",dest:"Rishikesh · Ganga",hl:"Grade III-IV Rapids · Adventure",price:"₹15,000",bg:["#061420","#02080e"]}
  ]},
  {name:"Fairs & Festivals", slug:"fairs-festivals", tours:[
    {name:"Pushkar Camel Fair",dur:"5 Days",dest:"Pushkar · Ajmer",hl:"Largest Camel Fair on Earth",price:"₹22,000",bg:["#3a2004","#1a1002"]},
    {name:"Holi in Vrindavan",dur:"4 Days",dest:"Vrindavan · Mathura",hl:"Most Joyful Festival on Earth",price:"₹18,000",bg:["#2a0c04","#140602"]},
    {name:"Kumbh Mela",dur:"6 Days",dest:"Prayagraj",hl:"Largest Human Gathering",price:"₹25,000",bg:["#1a1004","#0e0802"]}
  ]}
];
