export const SITE_ASSETS = {
  logo: '/assets/brand/treehouse-logo.png',
  emblem: '/assets/brand/treehouse-emblem.png',
  aboutImage: '/assets/hero/campus-students-main.webp',
  schoolLifeWide: '/assets/hero/school-life-wide.webp',
  vasaiHero: '/assets/hero/vasai-campus-hero.jpg',
  whatsappNumber: '918291116885',
};

export const NAV_ITEMS = [
  { label: 'Home', path: '/' },
  {
    label: 'About',
    children: [
      { label: 'Introduction', path: '/introduction', description: 'Mira Education Trust & our legacy since 1993' },
      { label: 'Our Aim', path: '/our-aim', description: 'Vision, mission & integral education philosophy' },
    ],
  },
  {
    label: 'Branches',
    children: [
      { label: 'Virar (CBSE) – Mumbai', path: '/branches/virar', board: 'CBSE' },
      { label: 'Vasai (ICSE) – Mumbai', path: '/branches/vasai', board: 'ICSE' },
      { label: 'Karvenagar (ICSE) – Pune', path: '/branches/karvenagar', board: 'ICSE' },
      { label: 'Kondhwa (IGCSE) – Pune', path: '/branches/kondhwa', board: 'IGCSE' },
      { label: 'Shewalewadi – Pune', path: '/branches/shewalewadi', board: 'Proposed ICSE' },
      { label: 'Baroda (GSEB) – Atladara', path: '/branches/baroda-gseb', board: 'GSEB & NIOS' },
      { label: 'Baroda (CBSE) – Atladara', path: '/branches/baroda-cbse', board: 'CBSE' },
    ],
  },
  { label: 'Admission', path: '/admission' },
  {
    label: 'Curriculum',
    children: [
      { label: 'Curriculum – ICSE', path: '/curriculum/icse', description: 'CISCE framework & spiral learning' },
      { label: 'Curriculum – IGCSE', path: '/curriculum/igcse', description: 'Cambridge International Pathway' },
      { label: 'Curriculum – CBSE', path: '/curriculum/cbse', description: 'Multidimensional child-centric approach' },
    ],
  },
  { label: 'News Articles', path: '/news-articles' },
  { label: 'Testimonials', path: '/testimonials' },
  { label: 'Contact Us', path: '/contact-us' },
];

export const HERO_SLIDES = [
  {
    id: 1,
    eyebrow: 'A NURTURING LEARNING ENVIRONMENT',
    badge: 'Admissions 2027–28',
    headlinePrefix: 'Roots to Grow, and ',
    headlineHighlight: 'Wings to Fly.',
    subtitle:
      'A CBSE school focused on academic excellence, character building and holistic development.',
    image: '/assets/hero/hero-slide-1.jpg',
    imageAlt: 'Smiling TreeHouse High School students in uniform on campus',
  },
  {
    id: 2,
    eyebrow: 'ACADEMIC EXCELLENCE • NURSERY TO GRADE XII',
    badge: 'Academic Excellence',
    headlinePrefix: 'Building Bright Minds for a ',
    headlineHighlight: 'Better Tomorrow.',
    subtitle:
      'Empowering learners through the CBSE curriculum, experienced mentors, smart classrooms, and consistent board achievements.',
    image: '/assets/hero/hero-slide-2.jpg',
    imageAlt: 'Student and teacher collaborating on a STEM project in a modern classroom',
  },
  {
    id: 3,
    eyebrow: 'BEYOND ACADEMICS • SPORTS, ARTS & CLUBS',
    badge: 'Beyond Academics',
    headlinePrefix: 'Discover, Learn, ',
    headlineHighlight: 'Explore & Achieve.',
    subtitle:
      'Inspiring creativity, teamwork, and confidence with 20+ biweekly activity clubs, sports grounds, robotics, and performing arts.',
    image: '/assets/hero/hero-slide-3.jpg',
    imageAlt: 'Students celebrating sports and robotics achievements on the school ground',
  },
];

export const AWARDS = [
  {
    title: 'Best Active School Award',
    year: '2004',
    org: 'Kalabharti Child Art Development Centre, Pune',
    image: '/assets/gallery/virar-founders-day.webp',
  },
  {
    title: 'The Inclusive Education Programme',
    year: '2005',
    org: 'UNICEF India Report',
    image: '/assets/gallery/vasai-award-2022.webp',
  },
  {
    title: '12 Star Green School',
    year: '2006',
    org: 'Green Life Foundation',
    image: '/assets/gallery/virar-van-mahotsav.webp',
  },
  {
    title: 'Clean-Up The World Award',
    year: '2006',
    org: 'United Nations Environment Programme (UNEP)',
    image: '/assets/gallery/kondhwa-oxford-training.webp',
  },
  {
    title: 'Developmentally & Culturally Appropriate Learning Prog.',
    year: '2007',
    org: 'M.S. University, Vadodara',
    image: '/assets/gallery/vasai-award-2023.webp',
  },
  {
    title: 'Science Olympiad Foundation',
    year: '2007',
    org: '7th National Science Olympiad',
    image: '/assets/gallery/karvenagar-activity.jpg',
  },
  {
    title: 'Outstanding Performance Computer Science',
    year: '2007',
    org: 'International Informatics Olympiad, New Delhi',
    image: '/assets/facilities/virar-2.webp',
  },
  {
    title: 'Vibrant Gujarat VCCI Award',
    year: '2009',
    org: 'Vadodara Chamber of Commerce & Industry',
    image: '/assets/gallery/baroda-gseb-independence.webp',
  },
  {
    title: 'Humble Effort for Exemplary Contribution',
    year: '2009',
    org: 'J.C. Group, Baroda Institute of Management Studies',
    image: '/assets/gallery/shewalewadi-founders-day.webp',
  },
  {
    title: 'Dr. S. Radhakrishnan Award',
    year: '2010',
    org: 'Russian Centre of Science and Culture, New Delhi',
    image: '/assets/awards/award-2010-radhakrishnan.jpg',
  },
];

export const CURRICULUM_PILLARS = [
  {
    title: 'Primary Level',
    description:
      'Building strong foundational literacy, numeracy, and curiosity through experiential, joyful classroom discovery.',
    photo: '/assets/hero/school-life-wide.webp',
    iconImg: '/assets/curriculum/pillar-primary.svg',
    tag: 'Foundation',
  },
  {
    title: 'Beyond Academics',
    description:
      'Life skills, leadership, debate, and value-based education that prepare students for life beyond examinations.',
    photo: '/assets/gallery/shewalewadi-counselling.webp',
    iconImg: '/assets/curriculum/pillar-beyond-academics.png',
    tag: 'Holistic Growth',
  },
  {
    title: 'Sports Programme',
    description:
      'Dedicated playgrounds and structured coaching in basketball, skating, taekwondo, yoga, gymnastics, and chess.',
    photo: '/assets/gallery/kondhwa-yoga-day.jpeg',
    iconImg: '/assets/curriculum/pillar-sports.png',
    tag: 'Athletics',
  },
  {
    title: 'Activities & Clubs',
    description:
      '20+ biweekly activity clubs including drama, classical dance, music, robotics, photography, and cookery.',
    photo: '/assets/gallery/virar-founders-day.webp',
    iconImg: '/assets/curriculum/pillar-activities.png',
    tag: 'Co-Curricular',
  },
  {
    title: 'Safety & Security',
    description:
      '24×7 CCTV surveillance, verified campus staff, fire safety drills, and secure student supervision.',
    photo: '/assets/gallery/karvenagar-fire-drill-1.webp',
    iconImg: '/assets/curriculum/pillar-safety.png',
    tag: '24×7 CCTV',
  },
  {
    title: 'World-Class Facilities',
    description:
      'Spacious smart classrooms, modern teaching aids, audio-visual rooms, science & computer labs, and libraries.',
    photo: '/assets/facilities/virar-1.webp',
    iconImg: '/assets/curriculum/pillar-facilities.png',
    tag: 'Infrastructure',
  },
];

export const CURRICULA_DETAILS = {
  icse: {
    slug: 'icse',
    badge: 'CISCE • New Delhi',
    title: 'Curriculum – ICSE',
    subtitle: 'Indian Certificate of Secondary Education (Grade 10)',
    overview: [
      'The Indian Certificate of Secondary Education (ICSE) examination is conducted by the Council for the Indian School Certificate Examinations (CISCE), a premier non-governmental board of school education in India.',
      'Designed in accordance with the recommendations of the National Education Policy 1986, the medium of instruction is English. Formerly rooted in the Cambridge/French Board framework prior to 1986, the curriculum follows a spiral approach that continuously strengthens fundamental concepts.',
    ],
    objectivesTitle: 'Objectives of the Curriculum',
    objectivesText:
      'The ICSE framework balances rigorous academics with analytical thinking, language mastery, and practical application across sciences, humanities, and creative arts.',
    aimsTitle: 'The Curriculum aims to:',
    aims: [
      'Provide a balanced, comprehensive education that strengthens conceptual basics through a spiral learning progression.',
      'Develop fluency and precision in English alongside strong analytical and problem-solving skills.',
      'Encourage hands-on scientific inquiry through well-equipped laboratories and project work.',
      'Foster social responsibility, ethical values, and cultural appreciation in every learner.',
      'Prepare students thoroughly for national and international competitive academic pathways.',
    ],
    images: [
      '/assets/hero/vasai-campus-hero.jpg',
      '/assets/hero/school-life-wide.webp',
      '/assets/facilities/karvenagar-1.webp',
    ],
    branches: [
      { name: 'Vasai (ICSE) – Mumbai', path: '/branches/vasai' },
      { name: 'Karvenagar (ICSE) – Pune', path: '/branches/karvenagar' },
      { name: 'Shewalewadi (Proposed ICSE) – Pune', path: '/branches/shewalewadi' },
    ],
  },
  igcse: {
    slug: 'igcse',
    badge: 'Cambridge International • CAIE',
    title: 'Curriculum – IGCSE',
    subtitle: 'Cambridge Assessment International Education (Since 1988)',
    overview: [
      'Introduced by Cambridge Assessment International Education (CIE) in 1988, the IGCSE curriculum is globally recognized and focuses on five core pillars: intellectual enquiry, creative problem solving, cultural awareness, communication, and independent learning.',
      'At Tree House High School, the Cambridge pathway seamlessly connects Cambridge Primary (6 stages with Checkpoint assessments) into Cambridge Secondary 1 & IGCSE, combining a global outlook with strong local relevance.',
    ],
    objectivesTitle: 'Objectives of the Curriculum',
    objectivesText:
      'The Cambridge curriculum nurtures confident, responsible, reflective, innovative, and engaged learners equipped with the five Cambridge Learner Attributes.',
    aimsTitle: 'They help teachers to:',
    aims: [
      'Design engaging, inquiry-led learning programmes tailored to individual student curiosity.',
      'Build deep conceptual understanding rather than rote memorization.',
      'Encourage international-mindedness while honoring local culture and context.',
      'Track clear progression across Cambridge Primary and Secondary Checkpoint milestones.',
      'Develop critical thinking, synthesis, and effective global communication skills.',
    ],
    images: [
      '/assets/curriculum/igcse-prospectus-1.jpg',
      '/assets/curriculum/igcse-prospectus-2.jpg',
      '/assets/curriculum/igcse-prospectus-3.jpg',
      '/assets/curriculum/igcse-prospectus-4.jpg',
      '/assets/curriculum/igcse-prospectus-5.jpg',
    ],
    branches: [{ name: 'Kondhwa (IGCSE) – Pune', path: '/branches/kondhwa' }],
  },
  cbse: {
    slug: 'cbse',
    badge: 'Union Government of India • CBSE',
    title: 'Curriculum – CBSE',
    subtitle: 'Central Board of Secondary Education',
    overview: [
      'The Central Board of Secondary Education (CBSE) is a national Board of Education under the Union Government of India. It is designed with a multidimensional, child-centric approach that is both interactive and pragmatic.',
      'The CBSE curriculum nurtures children to be confident, self-sufficient, and inquisitive, equipping learners to respond to globalization and the demands of an emerging knowledge-based society.',
    ],
    objectivesTitle: 'Objectives of the Curriculum',
    objectivesText:
      'CBSE seeks to provide students with structured opportunities to achieve academic excellence aligned with global standards while encouraging holistic co-curricular participation.',
    aimsTitle: 'The Curriculum aims to:',
    aims: [
      'Foster an independent thought process and a lifelong urge for learning.',
      'Integrate experiential learning, projects, and technology-enabled classrooms.',
      'Promote physical fitness, arts, and value-based citizenship alongside academics.',
      'Prepare students seamlessly for national competitive examinations and higher education.',
      'Ensure continuous, stress-free assessment focused on conceptual clarity.',
    ],
    images: [
      '/assets/curriculum/cbse-campus.jpg',
      '/assets/curriculum/cbse-learning.png',
      '/assets/facilities/baroda-1.webp',
    ],
    branches: [
      { name: 'Virar (CBSE) – Mumbai', path: '/branches/virar' },
      { name: 'Baroda (CBSE) – Atladara', path: '/branches/baroda-cbse' },
    ],
  },
};

export const ADMISSION_PROCESS = {
  intro:
    'Tree House High School follows a transparent, interaction-based admission process with no conventional admission test. Enquiry forms are available year-round, and the Admission Form & Prospectus Kit can be obtained from the school office for INR 300/-.',
  documents: [
    'Birth Certificate (mandatory for Pre-primary to Grade 1)',
    'Previous Academic Report Card (Grade 2 and above)',
    'Original School Leaving Certificate (Grade 2 and above)',
    'Caste Certificate (if applicable)',
    'Medical Fitness Certificate',
    'Blood Group Report',
    'Transfer Certificate (wherever applicable)',
    'Aadhar Card of Child, Father & Mother',
    'Residential Address Proof',
  ],
};

export const FEE_RULES = [
  'Registration, admission, prospectus, event, and sports fees are strictly non-refundable.',
  'School fees are levied for all 12 months of the academic year.',
  'Non-payment of fees for 30 days beyond the due date may result in removal of the student’s name from the school register.',
  'Students with fee arrears may be barred from appearing in school examinations.',
  'A minimum of 1 month’s prior written notice is required for withdrawal from the school.',
  'If a student attends even 1 day of the academic term, 60% of the annual Term + Tuition fee becomes payable.',
  'For admission cancellation after commencement of the academic session, the 1st instalment remains payable.',
  'A structured 15% fee revision applies every two years to sustain infrastructure and faculty excellence.',
  'Parents are requested to retain all official fee receipts for future verification.',
  'Late fee charges apply automatically after the scheduled due date.',
  'Fee payments must be completed through authorized school channels only.',
  'All fee-related communications are issued officially by the respective branch administration.',
];

export const FEE_GENERAL_NOTES = [
  'Additional expenses apply separately for textbooks, notebooks, school uniforms, educational tours, transport, board examination fees, student insurance, and optional after-school/tuition programmes.',
  'The School Management reserves the right to modify or update fee rules and policies as required.',
];

export const TESTIMONIALS_DATA = {
  videos: [
    {
      title: 'Moments at TreeHouse',
      subtitle: 'Joyful classrooms, student energy & daily learning',
      embedUrl: 'https://www.youtube-nocookie.com/embed/QqG59AFVniY',
    },
    {
      title: 'Learning in Action',
      subtitle: 'Experiential workshops & collaborative discovery',
      embedUrl: 'https://www.youtube-nocookie.com/embed/qogCE2JtiTA',
    },
    {
      title: 'Creativity & Discovery',
      subtitle: 'Arts, science exhibitions & co-curricular expression',
      embedUrl: 'https://www.youtube-nocookie.com/embed/FOWSKG59-uw',
    },
  ],
  featuredVideo: {
    title: 'Discover the TreeHouse Experience',
    embedUrl: 'https://www.youtube-nocookie.com/embed/cKynYrEYNxI',
    youtubeUrl: 'https://www.youtube.com/watch?v=cKynYrEYNxI',
  },
  instagramReel: {
    embedUrl: 'https://www.instagram.com/reel/DeUiG-UIsP1/embed/',
    url: 'https://www.instagram.com/reel/DeUiG-UIsP1/',
  },
  instagramReels: [
    {
      id: 'Df32gLkMr5g',
      title: 'Campus Celebrations & Student Life',
      url: 'https://www.instagram.com/treehousehighschoolcbse/reel/Df32gLkMr5g/',
      embedUrl: 'https://www.instagram.com/reel/Df32gLkMr5g/embed/',
    },
    {
      id: 'Dfi1TNUK4fS',
      title: 'Classroom Learning & Activities',
      url: 'https://www.instagram.com/treehousehighschoolcbse/reel/Dfi1TNUK4fS/',
      embedUrl: 'https://www.instagram.com/reel/Dfi1TNUK4fS/embed/',
    },
    {
      id: 'DfcCxOJR7Ks',
      title: 'Co-Curricular & Creative Highlights',
      url: 'https://www.instagram.com/treehousehighschoolcbse/reel/DfcCxOJR7Ks/',
      embedUrl: 'https://www.instagram.com/reel/DfcCxOJR7Ks/embed/',
    },
    {
      id: 'De8u9tQMok8',
      title: 'Events & Achievements at TreeHouse',
      url: 'https://www.instagram.com/treehousehighschoolcbse/reel/De8u9tQMok8/',
      embedUrl: 'https://www.instagram.com/reel/De8u9tQMok8/embed/',
    },
  ],
  appreciationLetter: {
    title: 'Excellent Initiative by Tree House High School!',
    subtitle: 'Appreciation for the Science Exhibition — Karvenagar, Pune',
    author: 'Milind M. Deshpande',
    role: 'Parent & Community Member • Karvenagar, Pune',
    quote:
      'The Science Exhibition organized by Tree House High School, Karvenagar was an inspiring showcase of young scientific curiosity, practical models, and confident student presentations. Kudos to the teachers and management for encouraging hands-on innovation and critical thinking at such an early stage.',
  },
};

export const NEWS_DATA = {
  clippings: [
    '/assets/news/clipping-4.webp',
    '/assets/news/clipping-5.webp',
    '/assets/news/clipping-6.webp',
    '/assets/awards/award-2004-best-active-school.jpg',
    '/assets/awards/award-2010-radhakrishnan.jpg',
    '/assets/gallery/vasai-award-2022.webp',
    '/assets/gallery/vasai-award-2023.webp',
    '/assets/gallery/baroda-gseb-ppc.jpeg',
  ],
  mediaMentions: [
    {
      outlet: 'Pariksha Pe Charcha • National Feature',
      category: 'National Highlight',
      date: '2026',
      image: '/assets/gallery/baroda-gseb-ppc.jpeg',
      title: 'Kenny Patel (Class 10th, Baroda GSEB) Interacts with PM Shri Narendra Modi',
      summary:
        'A proud moment for the TreeHouse family as Class 10 student Kenny Patel asked Prime Minister Shri Narendra Modi about overcoming exam stress and effective revision strategies.',
      url: 'https://www.youtube.com/watch?v=fsZlCxShXvA',
      tag: 'National Highlight',
    },
    {
      outlet: 'ABP SmartEd Conclave 2026',
      category: 'Education Panel',
      date: '2026',
      image: '/assets/hero/campus-students-main.webp',
      title: 'The Future of Education | Expert Panel Discussion',
      summary:
        'TreeHouse Education leadership joined national educationists at the ABP SmartEd Conclave 2026 to discuss child-centric pedagogy and 21st-century skills.',
      url: 'https://www.youtube.com/watch?v=nHw-1UOu0qk',
      tag: 'Panel Discussion',
    },
    {
      outlet: 'News18',
      category: 'Press Coverage',
      date: '2025',
      image: '/assets/gallery/virar-founders-day.webp',
      title: 'World Youth Day & Holistic Student Initiatives',
      summary:
        'Coverage of TreeHouse High School initiatives empowering youth leadership, environmental awareness, and community engagement.',
      url: 'https://www.news18.com/',
      tag: 'Press Coverage',
    },
    {
      outlet: 'Republic Bharat',
      category: 'Media Mention',
      date: '2025',
      image: '/assets/hero/vasai-campus-hero.jpg',
      title: 'TreeHouse Education Expansion & Academic Excellence',
      summary:
        'Featured editorial coverage highlighting Mira Education Trust’s commitment to accessible quality schooling across Maharashtra and Gujarat.',
      url: 'https://www.republicworld.com/',
      tag: 'Media Mention',
    },
    {
      outlet: 'Pune Pulse',
      category: 'Pune Press',
      date: '2025',
      image: '/assets/campuses/karvenagar-icse.jpg',
      title: 'Tree House High School Pune Campuses Celebrate Annual & Science Events',
      summary:
        'Local Pune coverage spotlighting student exhibitions, sports meets, and cultural showcases across Karvenagar, Kondhwa, and Shewalewadi.',
      url: 'https://www.mypunepulse.com/',
      tag: 'Pune Press',
    },
    {
      outlet: 'Spark Today News Vadodara',
      category: 'Vadodara TV',
      date: '2025',
      image: '/assets/gallery/baroda-gseb-independence.webp',
      title: 'Annual Sports Meet at Tree House High School Vadodara',
      summary:
        'Regional broadcast highlighting athletic spirit, march-past, and student sportsmanship at Tree House High School, Vadodara.',
      url: 'https://www.instagram.com/sparktodaynews/',
      tag: 'Vadodara TV',
    },
  ],
};

export const FACILITIES_TILES = [
  { label: 'Smart Classrooms', image: '/assets/hero/hero-slide-2.jpg' },
  { label: 'Science Labs', image: '/assets/facilities/science-lab.jpg' },
  { label: 'Computer Lab', image: '/assets/facilities/computer-lab.jpg' },
  { label: 'Library & Reading', image: '/assets/hero/school-life-wide.webp' },
  { label: 'Sports & Grounds', image: '/assets/gallery/kondhwa-yoga-day.jpeg' },
  { label: 'Music & Dance', image: '/assets/gallery/virar-founders-day.webp' },
  { label: 'Art & Craft Studio', image: '/assets/gallery/baroda-cbse-matki.webp' },
  { label: 'Safe Campus & CCTV', image: '/assets/gallery/karvenagar-fire-drill-1.webp' },
];

export const ACCREDITATIONS = [
  { name: 'CBSE', sub: 'Central Board of Secondary Education' },
  { name: 'CISCE (ICSE)', sub: 'Council for the Indian School Certificate Examinations' },
  { name: 'Cambridge CAIE', sub: 'Cambridge Assessment International Education' },
  { name: 'GSEB', sub: 'Gujarat Secondary Education Board' },
  { name: 'NIOS', sub: 'National Institute of Open Schooling' },
  { name: 'UNICEF', sub: 'Inclusive Education Recognition' },
  { name: 'UNEP', sub: 'Clean-Up The World Award' },
];

export const GALLERY_SHOWCASE = [
  { title: 'Virar Campus Life', category: 'Campus', image: '/assets/campuses/virar-cbse.jpg' },
  { title: 'Founder’s Day Celebration', category: 'Events', image: '/assets/gallery/virar-founders-day.webp' },
  { title: 'Yoga Day Practice', category: 'Sports', image: '/assets/gallery/kondhwa-yoga-day.jpeg' },
  { title: 'Matki Decoration Activity', category: 'Activities', image: '/assets/gallery/baroda-cbse-matki.webp' },
  { title: 'Karvenagar Campus', category: 'Campus', image: '/assets/campuses/karvenagar-icse.jpg' },
  { title: 'Independence Day Parade', category: 'Events', image: '/assets/gallery/virar-independence-day.webp' },
  { title: 'Fire Safety Drill', category: 'Activities', image: '/assets/gallery/karvenagar-fire-drill-1.webp' },
  { title: 'Van Mahotsav Plantation', category: 'Activities', image: '/assets/gallery/virar-van-mahotsav.webp' },
  { title: 'Investiture Ceremony', category: 'Events', image: '/assets/gallery/shewalewadi-investiture.webp' },
  { title: 'Kondhwa Cambridge Campus', category: 'Campus', image: '/assets/campuses/kondhwa-igcse.jpg' },
];

export const FAQ_ITEMS = [
  {
    q: 'What is the admission age criteria?',
    a: 'Admissions are open from Nursery to Grade XI. Exact age cut-offs follow state and board norms — please contact the campus office for the specific grade.',
  },
  {
    q: 'Which documents are needed for admission?',
    a: '9 documents are required: Birth Certificate (Pre-primary to Grade 1), Previous Report Card (Grade 2+), Original School Leaving Certificate (Grade 2+), Caste Certificate (if applicable), Medical Fitness Certificate, Blood Group Report, Transfer Certificate, Aadhar Card of Child/Father/Mother, and Residential Address Proof.',
  },
  {
    q: 'What is the difference between CBSE, ICSE, IGCSE, and GSEB at Tree House?',
    a: 'Tree House High School offers CBSE (Virar, Baroda CBSE), CISCE ICSE (Vasai, Karvenagar, and proposed Shewalewadi), Cambridge IGCSE (Kondhwa), and GSEB & NIOS (Baroda GSEB), allowing families to choose national, international, or state board pathways.',
  },
  {
    q: 'How can I get the fee structure?',
    a: 'Admission forms and the prospectus kit are available at the school office for INR 300/-. For campus-wise fee schedules, please submit the Request Fee Structure form or contact the campus office.',
  },
  {
    q: 'Is school transport available?',
    a: 'Please contact the campus office directly for current bus routes and transport availability.',
  },
  {
    q: 'What are the school timings?',
    a: 'School timings vary slightly by grade and campus. Please contact the campus office for exact session hours.',
  },
  {
    q: 'Can parents visit the campus before applying?',
    a: 'Yes. Parents are welcome to meet school authorities and tour the campus with a prior appointment.',
  },
  {
    q: 'How do I apply for admission?',
    a: 'Submit an online enquiry on our website, visit the school office to collect the Admission Form & Prospectus Kit (INR 300/-), and attend the student-parent interaction.',
  },
];
