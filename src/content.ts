import type { ImageName } from './images.ts'

/** Each language is its own prerendered page: English at /, Kannada at /kn/. */
export const languages = { en: '/', kn: '/kn/' } as const
export type Lang = keyof typeof languages

export const business = {
  name: 'Nida Decore',
  nameKn: 'ನಿದಾ ಡೆಕೋರ್',
  phone: '99864 07633',
  phoneIntl: '+919986407633',
  email: 'Nidadecorofficeal@gmail.com',
  instagram: 'https://www.instagram.com/nidadecore/',
  street: 'Siddarama Nagara, Opp. I.B., Holalkere Road',
  pin: '577527',
  map: 'https://www.google.com/maps/search/?api=1&query=Nida+Decore+Siddarama+Nagara+Holalkere+Road+Hosadurga+577527',
}

export const whatsapp = (text: string) =>
  `https://wa.me/${business.phoneIntl.slice(1)}?text=${encodeURIComponent(text)}`

type Service = { title: string; text: string; image: ImageName; alt: string }
type Photo = { image: ImageName; caption: string }

const en = {
  meta: {
    title: 'Nida Decore | Wallpaper, False Ceiling & Interior Work in Hosadurga',
    description:
      'Nida Decore installs wallpaper, wall murals, false ceilings, wall panels, glass film and curtains for homes and offices in Hosadurga, Chitradurga district. Call 99864 07633.',
  },
  skip: 'Skip to content',
  home: 'Nida Decore, home',
  nav: { label: 'Main', footer: 'Footer', services: 'Services', work: 'Our work', process: 'How it works', contact: 'Contact' },
  call: 'Call',
  hero: {
    title: 'Wallpaper, ceilings and interiors in Hosadurga',
    text: 'Nida Decore finishes homes and offices with wall murals, lit ceilings, panels and curtains. Send us a photo of your room and we will tell you what can be done.',
    send: 'Send a photo on WhatsApp',
    see: 'See our work',
    message: 'Hello Nida Decore, I would like to ask about interior work.',
    bigAlt: 'Hanging willow leaf wallpaper on a wall beside a lit staircase',
    smallAlt: 'Entrance wall with a gold tree relief, Ganesha idol and warm backlighting',
  },
  servicesHead: {
    title: 'What we do',
    text: 'One team for the walls, the ceiling and the finishing touches, so the room comes out looking like one idea.',
    note: 'Some pictures in this section are design ideas, to help you choose a style.',
  },
  services: [
    {
      title: 'Wallpaper and wall murals',
      text: 'Patterned, textured and full-wall printed wallpaper for bedrooms, halls and stairways, cut and joined to fit your wall.',
      image: 'leaf-wallpaper-bedroom',
      alt: 'Bedroom with green leaf-pattern wallpaper behind the bed',
    },
    {
      title: 'False ceilings and lighting',
      text: 'Stepped ceilings with hidden LED strips, mirror panels, wood grids and space planned for your chandelier.',
      image: 'false-ceiling-cove-lighting',
      alt: 'False ceiling with warm cove lighting, bronze mirror panels and a chandelier',
    },
    {
      title: 'Wall panels and TV units',
      text: 'Fluted panels, backlit arches, headboard walls and TV units with storage.',
      image: 'backlit-arch-wall-panels',
      alt: 'Bedroom wall with two backlit arch panels in leaf wallpaper',
    },
    {
      title: 'Office interiors',
      text: 'Cabins, reception desks, feature walls and ceilings for shops and offices.',
      image: 'textured-office-wall',
      alt: 'Office wall in cream textured blocks beside a wood grid ceiling',
    },
    {
      title: 'Glass film',
      text: 'Frosted and patterned film that gives cabins and windows privacy and keeps the light.',
      image: 'glass-partition-film',
      alt: 'Glass office partition with geometric frosted film',
    },
    {
      title: 'Devotional walls',
      text: 'Murals, lit arches and relief panels for pooja rooms, prayer spaces and entrances.',
      image: 'kaaba-mural-arch',
      alt: 'Kaaba mural set in a lit, carved arch',
    },
    {
      title: 'Curtains and blinds',
      text: 'Sheer and heavy curtains or roller blinds, matched to the wall colour and hung for you.',
      image: 'living-room-curtains',
      alt: 'Living room with full-width sheer curtains and dark side drapes',
    },
    {
      title: 'Stairs and furniture finishes',
      text: 'Wood finishes for steps, desks, counters and cupboards that need a new surface.',
      image: 'wood-staircase-cladding',
      alt: 'Staircase with warm wood-finished steps',
    },
  ] as Service[],
  install: {
    title: 'Watch a mural being finished',
    lead: 'This Nandi mural covers the wall from floor to ceiling. In the video, our installer smooths the surface and wipes down the lower edge by hand.',
    text: 'A large print shows every bubble and crooked join, so the last hour of work matters as much as the design you pick.',
    button: 'Ask about a wall mural',
    message: 'Hello Nida Decore, I would like a wall mural. Here is a photo of my wall:',
    video: 'Installer smoothing down a full-height Nandi wall mural',
  },
  workHead: {
    title: 'Our work',
    text: 'Halls, cabins, pooja walls and staircases.',
    more: 'See more on Instagram',
    enlarge: 'View larger:',
    viewer: 'Photo viewer',
    previous: 'Previous',
    next: 'Next',
    close: 'Close',
  },
  // Order keeps the gallery columns level at both 2 and 3 columns.
  work: [
    { image: 'cow-lotus-pooja-wall', caption: 'Cow and lotus mural in a backlit arch' },
    { image: 'brick-tv-wall-living-room', caption: 'Brick-finish TV wall, curtains and ceiling' },
    { image: 'cushioned-headboard-wall', caption: 'Cushioned headboard with a backlit stone-look strip' },
    { image: 'office-cabin-grid-ceiling', caption: 'Office cabin with a wood and LED grid ceiling' },
    { image: 'tv-unit-led-panelling', caption: 'Hall with wood panelling and a lit TV unit' },
    { image: 'gold-glitter-ceiling-panel', caption: 'Gold glitter ceiling panel with cove light' },
    { image: 'radha-krishna-wall-mural', caption: 'Radha Krishna wall mural between glass screens' },
    { image: 'office-desk-textured-wallpaper', caption: 'Office with block-textured wallpaper' },
    { image: 'cow-mural-staircase', caption: 'Cow and calf mural on a staircase wall' },
  ] as Photo[],
  desk: {
    title: 'An old blue desk, given a new surface',
    text: 'You do not always need new furniture. This reception desk kept its frame and changed its finish.',
    before: 'Wood-grain finish going over the blue',
    wrapped: 'Fully covered',
    after: 'The finished look, with a marble-look top, LED edge and logo',
    beforeAlt: 'Blue reception desk partly covered in wood-grain finish',
    wrappedAlt: 'The same desk fully covered in wood-grain finish',
    afterAlt: 'Finished reception desk with marble-look top, LED edge and Nida Decore logo',
  },
  stepsTitle: 'How it works',
  steps: [
    ['Send a photo', 'WhatsApp a picture of the wall, ceiling or room, with a rough size if you have it.'],
    ['We visit and measure', 'We look at the surface, the light and the wiring points before suggesting anything.'],
    ['Choose the finish', 'Pick from samples and designs, then agree the price before work begins.'],
    ['We install it', 'Our team fits the work, finishes the edges and shows you the result.'],
  ],
  faqsTitle: 'Common questions',
  faqs: [
    ['How do I get a price?', 'Send a photo and the rough width and height of the wall or ceiling on WhatsApp. The final price depends on the measured size, the material and the condition of the surface.'],
    ['Can I use my own picture for a wall mural?', 'Send it to us on WhatsApp first. We will check whether it is sharp enough for the size of your wall.'],
    ['Do you work on offices and shops as well as homes?', 'Yes. We do cabins, reception desks, glass film, ceilings and feature walls for offices and shops.'],
    ['Where is Nida Decore?', 'In Siddarama Nagara, opposite the I.B. on Holalkere Road, Hosadurga 577527, Chitradurga district.'],
  ],
  contact: {
    title: 'Tell us about your room',
    address: ['Siddarama Nagara, Opp. I.B., Holalkere Road', 'Hosadurga 577527, Chitradurga district, Karnataka'],
    map: 'Find us on Google Maps',
    name: 'Your name',
    place: 'Town or village',
    service: 'What do you need?',
    other: 'Something else',
    details: 'Details',
    example: 'For example: bedroom wall, about 12 by 10 feet',
    submit: 'Continue on WhatsApp',
    note: 'Opens WhatsApp with your message filled in. You can add photos there.',
    greeting: (name: string) => `Hello Nida Decore, I am ${name}.`,
    needed: 'Work needed',
    from: 'Place',
  },
  tagline: 'Interior design and decor solutions, Hosadurga',
}

export type Content = typeof en

const kn: Content = {
  meta: {
    title: 'ನಿದಾ ಡೆಕೋರ್ | ಹೊಸದುರ್ಗದಲ್ಲಿ ವಾಲ್‌ಪೇಪರ್, ಫಾಲ್ಸ್ ಸೀಲಿಂಗ್, ಇಂಟೀರಿಯರ್ ಕೆಲಸ',
    description:
      'ಹೊಸದುರ್ಗ, ಚಿತ್ರದುರ್ಗ ಜಿಲ್ಲೆಯಲ್ಲಿ ಮನೆ ಮತ್ತು ಕಚೇರಿಗಳಿಗೆ ವಾಲ್‌ಪೇಪರ್, ಗೋಡೆ ಚಿತ್ರಗಳು, ಫಾಲ್ಸ್ ಸೀಲಿಂಗ್, ವಾಲ್ ಪ್ಯಾನೆಲ್, ಗ್ಲಾಸ್ ಫಿಲ್ಮ್ ಮತ್ತು ಪರದೆಗಳು. ಕರೆ ಮಾಡಿ: 99864 07633.',
  },
  skip: 'ಮುಖ್ಯ ವಿಷಯಕ್ಕೆ ಹೋಗಿ',
  home: 'ನಿದಾ ಡೆಕೋರ್, ಮುಖಪುಟ',
  nav: { label: 'ಮುಖ್ಯ ಮೆನು', footer: 'ಕೆಳಗಿನ ಮೆನು', services: 'ಸೇವೆಗಳು', work: 'ನಮ್ಮ ಕೆಲಸ', process: 'ಕೆಲಸದ ವಿಧಾನ', contact: 'ಸಂಪರ್ಕ' },
  call: 'ಕರೆ ಮಾಡಿ',
  hero: {
    title: 'ಹೊಸದುರ್ಗದಲ್ಲಿ ವಾಲ್‌ಪೇಪರ್, ಸೀಲಿಂಗ್ ಮತ್ತು ಇಂಟೀರಿಯರ್ ಕೆಲಸ',
    text: 'ಗೋಡೆ ಚಿತ್ರಗಳು, ಲೈಟಿಂಗ್ ಇರುವ ಸೀಲಿಂಗ್, ಪ್ಯಾನೆಲ್ ಮತ್ತು ಪರದೆಗಳಿಂದ ನಿಮ್ಮ ಮನೆ ಮತ್ತು ಕಚೇರಿಯನ್ನು ಅಂದಗೊಳಿಸುತ್ತೇವೆ. ನಿಮ್ಮ ಕೋಣೆಯ ಫೋಟೋ ಕಳುಹಿಸಿ, ಏನು ಮಾಡಬಹುದು ಎಂದು ತಿಳಿಸುತ್ತೇವೆ.',
    send: 'WhatsApp ನಲ್ಲಿ ಫೋಟೋ ಕಳುಹಿಸಿ',
    see: 'ನಮ್ಮ ಕೆಲಸ ನೋಡಿ',
    message: 'ನಮಸ್ಕಾರ ನಿದಾ ಡೆಕೋರ್, ಇಂಟೀರಿಯರ್ ಕೆಲಸದ ಬಗ್ಗೆ ಮಾಹಿತಿ ಬೇಕು.',
    bigAlt: 'ಮೆಟ್ಟಿಲಿನ ಪಕ್ಕದ ಗೋಡೆಯ ಮೇಲೆ ಹಸಿರು ಎಲೆಗಳ ವಾಲ್‌ಪೇಪರ್',
    smallAlt: 'ಚಿನ್ನದ ಬಣ್ಣದ ಮರದ ಕಲಾಕೃತಿ ಮತ್ತು ಗಣೇಶ ಮೂರ್ತಿ ಇರುವ ಪ್ರವೇಶ ಗೋಡೆ',
  },
  servicesHead: {
    title: 'ನಮ್ಮ ಸೇವೆಗಳು',
    text: 'ಗೋಡೆ, ಸೀಲಿಂಗ್ ಮತ್ತು ಕೊನೆಯ ಅಲಂಕಾರದವರೆಗೆ ಎಲ್ಲವೂ ಒಂದೇ ತಂಡದಿಂದ. ಹಾಗಾಗಿ ಇಡೀ ಕೋಣೆ ಒಂದಕ್ಕೊಂದು ಹೊಂದಿಕೊಳ್ಳುತ್ತದೆ.',
    note: 'ಈ ವಿಭಾಗದ ಕೆಲವು ಚಿತ್ರಗಳು ವಿನ್ಯಾಸ ಆಯ್ಕೆಗೆ ಸಹಾಯವಾಗುವ ಮಾದರಿ ಚಿತ್ರಗಳು.',
  },
  services: [
    {
      title: 'ವಾಲ್‌ಪೇಪರ್ ಮತ್ತು ಗೋಡೆ ಚಿತ್ರಗಳು',
      text: 'ಮಲಗುವ ಕೋಣೆ, ಹಾಲ್ ಮತ್ತು ಮೆಟ್ಟಿಲಿನ ಗೋಡೆಗಳಿಗೆ ಡಿಸೈನ್, ಟೆಕ್ಸ್ಚರ್ ಮತ್ತು ಪೂರ್ಣ ಗೋಡೆಯ ಪ್ರಿಂಟೆಡ್ ವಾಲ್‌ಪೇಪರ್. ನಿಮ್ಮ ಗೋಡೆಯ ಅಳತೆಗೆ ತಕ್ಕಂತೆ ಅಂಟಿಸುತ್ತೇವೆ.',
      image: 'leaf-wallpaper-bedroom',
      alt: 'ಹಾಸಿಗೆಯ ಹಿಂದೆ ಹಸಿರು ಎಲೆಗಳ ವಾಲ್‌ಪೇಪರ್ ಇರುವ ಮಲಗುವ ಕೋಣೆ',
    },
    {
      title: 'ಫಾಲ್ಸ್ ಸೀಲಿಂಗ್ ಮತ್ತು ಲೈಟಿಂಗ್',
      text: 'LED ಸ್ಟ್ರಿಪ್, ಕನ್ನಡಿ ಪ್ಯಾನೆಲ್, ಮರದ ಗ್ರಿಡ್ ಮತ್ತು ತೂಗುದೀಪಕ್ಕೆ ಜಾಗ ಇರುವ ಸೀಲಿಂಗ್ ವಿನ್ಯಾಸಗಳು.',
      image: 'false-ceiling-cove-lighting',
      alt: 'LED ಬೆಳಕು, ಕನ್ನಡಿ ಪ್ಯಾನೆಲ್ ಮತ್ತು ತೂಗುದೀಪ ಇರುವ ಫಾಲ್ಸ್ ಸೀಲಿಂಗ್',
    },
    {
      title: 'ವಾಲ್ ಪ್ಯಾನೆಲ್ ಮತ್ತು ಟಿವಿ ಯೂನಿಟ್',
      text: 'ಫ್ಲೂಟೆಡ್ ಪ್ಯಾನೆಲ್, ಬೆಳಕಿನ ಕಮಾನುಗಳು, ಹೆಡ್‌ಬೋರ್ಡ್ ಗೋಡೆ ಮತ್ತು ಸ್ಟೋರೇಜ್ ಇರುವ ಟಿವಿ ಯೂನಿಟ್.',
      image: 'backlit-arch-wall-panels',
      alt: 'ಎಲೆ ವಿನ್ಯಾಸದ ಎರಡು ಬೆಳಕಿನ ಕಮಾನುಗಳು ಇರುವ ಮಲಗುವ ಕೋಣೆಯ ಗೋಡೆ',
    },
    {
      title: 'ಕಚೇರಿ ಇಂಟೀರಿಯರ್',
      text: 'ಅಂಗಡಿ ಮತ್ತು ಕಚೇರಿಗಳಿಗೆ ಕ್ಯಾಬಿನ್, ರಿಸೆಪ್ಷನ್ ಡೆಸ್ಕ್, ವಿಶೇಷ ಗೋಡೆ ಮತ್ತು ಸೀಲಿಂಗ್.',
      image: 'textured-office-wall',
      alt: 'ಕೆನೆ ಬಣ್ಣದ ಟೆಕ್ಸ್ಚರ್ ಗೋಡೆ ಮತ್ತು ಮರದ ಗ್ರಿಡ್ ಸೀಲಿಂಗ್ ಇರುವ ಕಚೇರಿ',
    },
    {
      title: 'ಗ್ಲಾಸ್ ಫಿಲ್ಮ್',
      text: 'ಕ್ಯಾಬಿನ್ ಮತ್ತು ಕಿಟಕಿಗಳಿಗೆ ಫ್ರಾಸ್ಟೆಡ್ ಮತ್ತು ಡಿಸೈನ್ ಫಿಲ್ಮ್. ಖಾಸಗಿತನ ಸಿಗುತ್ತದೆ, ಬೆಳಕೂ ಬರುತ್ತದೆ.',
      image: 'glass-partition-film',
      alt: 'ಡಿಸೈನ್ ಫಿಲ್ಮ್ ಅಂಟಿಸಿದ ಕಚೇರಿಯ ಗಾಜಿನ ಗೋಡೆ',
    },
    {
      title: 'ದೇವರ ಚಿತ್ರಗಳ ಗೋಡೆ',
      text: 'ಪೂಜಾ ಕೋಣೆ, ಪ್ರಾರ್ಥನಾ ಸ್ಥಳ ಮತ್ತು ಪ್ರವೇಶ ದ್ವಾರಕ್ಕೆ ಗೋಡೆ ಚಿತ್ರಗಳು, ಬೆಳಕಿನ ಕಮಾನು ಮತ್ತು ಉಬ್ಬು ಕಲಾಕೃತಿಗಳು.',
      image: 'kaaba-mural-arch',
      alt: 'ಬೆಳಕಿನ ಕಮಾನಿನೊಳಗೆ ಕಾಬಾ ಚಿತ್ರ',
    },
    {
      title: 'ಪರದೆ ಮತ್ತು ಬ್ಲೈಂಡ್ಸ್',
      text: 'ಗೋಡೆಯ ಬಣ್ಣಕ್ಕೆ ಹೊಂದುವ ತೆಳು ಮತ್ತು ದಪ್ಪ ಪರದೆಗಳು, ರೋಲರ್ ಬ್ಲೈಂಡ್ಸ್. ನಾವೇ ಅಳವಡಿಸಿ ಕೊಡುತ್ತೇವೆ.',
      image: 'living-room-curtains',
      alt: 'ಅಗಲವಾದ ತೆಳು ಪರದೆ ಮತ್ತು ಗಾಢ ಬಣ್ಣದ ಪರದೆ ಇರುವ ಹಾಲ್',
    },
    {
      title: 'ಮೆಟ್ಟಿಲು ಮತ್ತು ಪೀಠೋಪಕರಣ ಫಿನಿಶ್',
      text: 'ಹಳೆಯ ಮೆಟ್ಟಿಲು, ಡೆಸ್ಕ್, ಕೌಂಟರ್ ಮತ್ತು ಕಪಾಟುಗಳಿಗೆ ಮರದ ವಿನ್ಯಾಸದ ಹೊಸ ಫಿನಿಶ್.',
      image: 'wood-staircase-cladding',
      alt: 'ಮರದ ಫಿನಿಶ್ ಇರುವ ಮೆಟ್ಟಿಲುಗಳು',
    },
  ],
  install: {
    title: 'ಗೋಡೆ ಚಿತ್ರ ಅಂಟಿಸುವುದನ್ನು ನೋಡಿ',
    lead: 'ಈ ನಂದಿ ಚಿತ್ರ ನೆಲದಿಂದ ಸೀಲಿಂಗ್‌ವರೆಗೆ ಇಡೀ ಗೋಡೆಯನ್ನು ತುಂಬಿದೆ. ವಿಡಿಯೋದಲ್ಲಿ ನಮ್ಮ ಕೆಲಸಗಾರರು ಮೇಲ್ಮೈಯನ್ನು ಸಮ ಮಾಡಿ, ಕೆಳಗಿನ ಅಂಚನ್ನು ಕೈಯಿಂದ ಒರೆಸುತ್ತಿದ್ದಾರೆ.',
    text: 'ದೊಡ್ಡ ಚಿತ್ರದಲ್ಲಿ ಸಣ್ಣ ಗುಳ್ಳೆ ಅಥವಾ ಸೊಟ್ಟ ಜೋಡಣೆಯೂ ಎದ್ದು ಕಾಣುತ್ತದೆ. ಹಾಗಾಗಿ ಒಳ್ಳೆಯ ವಿನ್ಯಾಸದಷ್ಟೇ ಕೊನೆಯ ಹಂತದ ಕೆಲಸವೂ ಮುಖ್ಯ.',
    button: 'ಗೋಡೆ ಚಿತ್ರದ ಬಗ್ಗೆ ಕೇಳಿ',
    message: 'ನಮಸ್ಕಾರ ನಿದಾ ಡೆಕೋರ್, ನನಗೆ ಗೋಡೆ ಚಿತ್ರ ಬೇಕು. ನಮ್ಮ ಗೋಡೆಯ ಫೋಟೋ ಇಲ್ಲಿದೆ:',
    video: 'ನಂದಿ ಗೋಡೆ ಚಿತ್ರವನ್ನು ಸಮ ಮಾಡುತ್ತಿರುವ ಕೆಲಸಗಾರ',
  },
  workHead: {
    title: 'ನಮ್ಮ ಕೆಲಸ',
    text: 'ಹಾಲ್, ಕ್ಯಾಬಿನ್, ಪೂಜಾ ಗೋಡೆ ಮತ್ತು ಮೆಟ್ಟಿಲುಗಳು.',
    more: 'Instagram ನಲ್ಲಿ ಇನ್ನಷ್ಟು ನೋಡಿ',
    enlarge: 'ದೊಡ್ಡದಾಗಿ ನೋಡಿ:',
    viewer: 'ಫೋಟೋ ವೀಕ್ಷಣೆ',
    previous: 'ಹಿಂದಿನದು',
    next: 'ಮುಂದಿನದು',
    close: 'ಮುಚ್ಚಿ',
  },
  work: [
    { image: 'cow-lotus-pooja-wall', caption: 'ಬೆಳಕಿನ ಕಮಾನಿನಲ್ಲಿ ಹಸು ಮತ್ತು ಕಮಲದ ಚಿತ್ರ' },
    { image: 'brick-tv-wall-living-room', caption: 'ಇಟ್ಟಿಗೆ ವಿನ್ಯಾಸದ ಟಿವಿ ಗೋಡೆ, ಪರದೆ ಮತ್ತು ಸೀಲಿಂಗ್' },
    { image: 'cushioned-headboard-wall', caption: 'ಕುಶನ್ ಹೆಡ್‌ಬೋರ್ಡ್ ಮತ್ತು ಬೆಳಕಿನ ಕಲ್ಲಿನ ವಿನ್ಯಾಸ' },
    { image: 'office-cabin-grid-ceiling', caption: 'ಮರ ಮತ್ತು LED ಗ್ರಿಡ್ ಸೀಲಿಂಗ್ ಇರುವ ಕಚೇರಿ ಕ್ಯಾಬಿನ್' },
    { image: 'tv-unit-led-panelling', caption: 'ಮರದ ಪ್ಯಾನೆಲ್ ಮತ್ತು ಲೈಟಿಂಗ್ ಟಿವಿ ಯೂನಿಟ್ ಇರುವ ಹಾಲ್' },
    { image: 'gold-glitter-ceiling-panel', caption: 'ಚಿನ್ನದ ಬಣ್ಣದ ಗ್ಲಿಟರ್ ಸೀಲಿಂಗ್ ಪ್ಯಾನೆಲ್' },
    { image: 'radha-krishna-wall-mural', caption: 'ಗಾಜಿನ ಪರದೆಗಳ ನಡುವೆ ರಾಧಾಕೃಷ್ಣ ಗೋಡೆ ಚಿತ್ರ' },
    { image: 'office-desk-textured-wallpaper', caption: 'ಟೆಕ್ಸ್ಚರ್ ವಾಲ್‌ಪೇಪರ್ ಇರುವ ಕಚೇರಿ' },
    { image: 'cow-mural-staircase', caption: 'ಮೆಟ್ಟಿಲಿನ ಗೋಡೆಯ ಮೇಲೆ ಹಸು ಮತ್ತು ಕರುವಿನ ಚಿತ್ರ' },
  ],
  desk: {
    title: 'ಹಳೆಯ ನೀಲಿ ಡೆಸ್ಕ್‌ಗೆ ಹೊಸ ರೂಪ',
    text: 'ಯಾವಾಗಲೂ ಹೊಸ ಪೀಠೋಪಕರಣ ಬೇಕಾಗಿಲ್ಲ. ಈ ರಿಸೆಪ್ಷನ್ ಡೆಸ್ಕ್‌ನ ಚೌಕಟ್ಟು ಹಳೆಯದೇ, ಮೇಲಿನ ಫಿನಿಶ್ ಮಾತ್ರ ಹೊಸದು.',
    before: 'ನೀಲಿ ಬಣ್ಣದ ಮೇಲೆ ಮರದ ಫಿನಿಶ್ ಅಂಟಿಸುತ್ತಿರುವುದು',
    wrapped: 'ಪೂರ್ತಿ ಮುಚ್ಚಿದ ನಂತರ',
    after: 'ಮಾರ್ಬಲ್ ವಿನ್ಯಾಸದ ಮೇಲ್ಭಾಗ, LED ಅಂಚು ಮತ್ತು ಲೋಗೋ ಇರುವ ಅಂತಿಮ ರೂಪ',
    beforeAlt: 'ಭಾಗಶಃ ಮರದ ಫಿನಿಶ್ ಅಂಟಿಸಿದ ನೀಲಿ ರಿಸೆಪ್ಷನ್ ಡೆಸ್ಕ್',
    wrappedAlt: 'ಪೂರ್ತಿ ಮರದ ಫಿನಿಶ್ ಅಂಟಿಸಿದ ಅದೇ ಡೆಸ್ಕ್',
    afterAlt: 'ಮಾರ್ಬಲ್ ವಿನ್ಯಾಸ, LED ಅಂಚು ಮತ್ತು ನಿದಾ ಡೆಕೋರ್ ಲೋಗೋ ಇರುವ ರಿಸೆಪ್ಷನ್ ಡೆಸ್ಕ್',
  },
  stepsTitle: 'ಕೆಲಸದ ವಿಧಾನ',
  steps: [
    ['ಫೋಟೋ ಕಳುಹಿಸಿ', 'ಗೋಡೆ, ಸೀಲಿಂಗ್ ಅಥವಾ ಕೋಣೆಯ ಫೋಟೋವನ್ನು WhatsApp ಮಾಡಿ. ಅಂದಾಜು ಅಳತೆ ಇದ್ದರೆ ತಿಳಿಸಿ.'],
    ['ನಾವು ಬಂದು ಅಳತೆ ತೆಗೆಯುತ್ತೇವೆ', 'ಗೋಡೆಯ ಸ್ಥಿತಿ, ಬೆಳಕು ಮತ್ತು ವೈರಿಂಗ್ ನೋಡಿದ ನಂತರ ಸಲಹೆ ನೀಡುತ್ತೇವೆ.'],
    ['ವಿನ್ಯಾಸ ಆಯ್ಕೆ ಮಾಡಿ', 'ಮಾದರಿಗಳನ್ನು ನೋಡಿ ಆಯ್ಕೆ ಮಾಡಿ. ಕೆಲಸ ಶುರುವಾಗುವ ಮೊದಲೇ ಬೆಲೆ ನಿಗದಿ ಮಾಡಿಕೊಳ್ಳಿ.'],
    ['ನಾವು ಕೆಲಸ ಮುಗಿಸುತ್ತೇವೆ', 'ನಮ್ಮ ತಂಡ ಕೆಲಸ ಮಾಡಿ, ಅಂಚುಗಳನ್ನು ಸರಿಪಡಿಸಿ, ನಿಮಗೆ ತೋರಿಸುತ್ತದೆ.'],
  ],
  faqsTitle: 'ಸಾಮಾನ್ಯ ಪ್ರಶ್ನೆಗಳು',
  faqs: [
    ['ಬೆಲೆ ತಿಳಿಯುವುದು ಹೇಗೆ?', 'ಗೋಡೆ ಅಥವಾ ಸೀಲಿಂಗ್‌ನ ಫೋಟೋ ಮತ್ತು ಅಂದಾಜು ಅಗಲ, ಎತ್ತರವನ್ನು WhatsApp ಮಾಡಿ. ಅಂತಿಮ ಬೆಲೆ ಅಳತೆ, ಸಾಮಗ್ರಿ ಮತ್ತು ಗೋಡೆಯ ಸ್ಥಿತಿಯನ್ನು ಅವಲಂಬಿಸಿದೆ.'],
    ['ನನ್ನದೇ ಫೋಟೋವನ್ನು ಗೋಡೆ ಚಿತ್ರವಾಗಿ ಮಾಡಬಹುದೇ?', 'ಮೊದಲು ಅದನ್ನು WhatsApp ನಲ್ಲಿ ಕಳುಹಿಸಿ. ನಿಮ್ಮ ಗೋಡೆಯ ಅಳತೆಗೆ ಅದು ಸ್ಪಷ್ಟವಾಗಿ ಬರುತ್ತದೆಯೇ ಎಂದು ನೋಡಿ ಹೇಳುತ್ತೇವೆ.'],
    ['ಮನೆಗಳ ಜೊತೆಗೆ ಕಚೇರಿ, ಅಂಗಡಿಗಳ ಕೆಲಸವನ್ನೂ ಮಾಡುತ್ತೀರಾ?', 'ಹೌದು. ಕಚೇರಿ ಮತ್ತು ಅಂಗಡಿಗಳಿಗೆ ಕ್ಯಾಬಿನ್, ರಿಸೆಪ್ಷನ್ ಡೆಸ್ಕ್, ಗ್ಲಾಸ್ ಫಿಲ್ಮ್, ಸೀಲಿಂಗ್ ಮತ್ತು ವಿಶೇಷ ಗೋಡೆಗಳನ್ನು ಮಾಡುತ್ತೇವೆ.'],
    ['ನಿದಾ ಡೆಕೋರ್ ಎಲ್ಲಿದೆ?', 'ಸಿದ್ದರಾಮ ನಗರ, ಐ.ಬಿ. ಎದುರು, ಹೊಳಲ್ಕೆರೆ ರಸ್ತೆ, ಹೊಸದುರ್ಗ 577527, ಚಿತ್ರದುರ್ಗ ಜಿಲ್ಲೆ.'],
  ],
  contact: {
    title: 'ನಿಮ್ಮ ಕೋಣೆಯ ಬಗ್ಗೆ ತಿಳಿಸಿ',
    address: ['ಸಿದ್ದರಾಮ ನಗರ, ಐ.ಬಿ. ಎದುರು, ಹೊಳಲ್ಕೆರೆ ರಸ್ತೆ', 'ಹೊಸದುರ್ಗ 577527, ಚಿತ್ರದುರ್ಗ ಜಿಲ್ಲೆ, ಕರ್ನಾಟಕ'],
    map: 'Google Maps ನಲ್ಲಿ ನೋಡಿ',
    name: 'ನಿಮ್ಮ ಹೆಸರು',
    place: 'ಊರು',
    service: 'ಯಾವ ಕೆಲಸ ಬೇಕು?',
    other: 'ಬೇರೆ ಕೆಲಸ',
    details: 'ವಿವರ',
    example: 'ಉದಾಹರಣೆ: ಮಲಗುವ ಕೋಣೆಯ ಗೋಡೆ, ಸುಮಾರು 12 x 10 ಅಡಿ',
    submit: 'WhatsApp ನಲ್ಲಿ ಮುಂದುವರಿಸಿ',
    note: 'ನಿಮ್ಮ ಸಂದೇಶದೊಂದಿಗೆ WhatsApp ತೆರೆಯುತ್ತದೆ. ಅಲ್ಲಿ ಫೋಟೋಗಳನ್ನೂ ಸೇರಿಸಬಹುದು.',
    greeting: (name) => `ನಮಸ್ಕಾರ ನಿದಾ ಡೆಕೋರ್, ನನ್ನ ಹೆಸರು ${name}.`,
    needed: 'ಬೇಕಾದ ಕೆಲಸ',
    from: 'ಊರು',
  },
  tagline: 'ಇಂಟೀರಿಯರ್ ಡಿಸೈನ್ ಮತ್ತು ಡೆಕೋರ್, ಹೊಸದುರ್ಗ',
}

export const content: Record<Lang, Content> = { en, kn }
