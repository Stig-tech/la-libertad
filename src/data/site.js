const wm = (path) => `https://upload.wikimedia.org/wikipedia/commons/${path}`

export const siteInfo = {
  name: 'La Libertad Restaurant',
  tagline: 'Authentic Salvadoran Flavor in the Heart of Pelham',
  subTagline:
    'Family traditions, handcrafted pupusas, and the rich flavors of El Salvador served fresh every day.',
  phone: '(205) 555-0123',
  phoneHref: 'tel:+12055550123',
  email: 'hola@lalibertadrestaurant.com',
  address: '123 Main Street, Pelham, AL 35124',
  directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=Pelham,+Alabama',
  mapEmbedUrl: 'https://www.google.com/maps?q=Pelham,+Alabama&output=embed',
  hours: [
    { days: 'Monday – Thursday', time: '11:00 AM – 9:00 PM' },
    { days: 'Friday – Saturday', time: '11:00 AM – 10:00 PM' },
    { days: 'Sunday', time: '11:00 AM – 8:00 PM' },
  ],
  social: {
    facebook: 'https://facebook.com',
    instagram: 'https://instagram.com',
    twitter: 'https://twitter.com',
  },
}

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Menu', href: '#menu' },
  { label: 'About Us', href: '#about' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
]

export const images = {
  hero: wm('thumb/b/b2/Pupusas_en_comal.JPG/1280px-Pupusas_en_comal.JPG'),
  about: wm('thumb/4/46/Haciendo_tortillas_a_mano.jpg/1280px-Haciendo_tortillas_a_mano.jpg'),
  culture: wm('thumb/1/10/Cerro_Verde_and_Izalco_Volcano.jpg/1280px-Cerro_Verde_and_Izalco_Volcano.jpg'),
}

export const menuItems = [
  {
    name: 'Pupusas Revueltas',
    description:
      'Our signature: thick corn tortillas stuffed with seasoned pork, cheese, and refried beans, griddled to order and served with curtido and salsa roja.',
    price: '$3.50',
    image: wm('thumb/4/47/Pupusa_con_salsa_y_curtido.jpg/1280px-Pupusa_con_salsa_y_curtido.jpg'),
    tag: 'House Favorite',
  },
  {
    name: 'Pupusas de Queso',
    description:
      'Handmade pupusas filled with melted quesillo cheese — simple, comforting, and made exactly the way abuela taught us.',
    price: '$3.25',
    image: wm('thumb/f/fd/Typical_serving_of_Pupusas_in_El_Salvador.jpg/1280px-Typical_serving_of_Pupusas_in_El_Salvador.jpg'),
  },
  {
    name: 'Yuca Frita con Chicharrón',
    description:
      'Golden fried cassava topped with crispy pork chicharrón, tangy curtido, and fresh tomato salsa. A true Salvadoran street classic.',
    price: '$9.95',
    image: wm('thumb/4/4d/Yuca_frita.jpg/1280px-Yuca_frita.jpg'),
  },
  {
    name: 'Tamales Salvadoreños',
    description:
      'Soft corn masa tamales steamed in banana leaves with tender chicken and a rich, savory recaudo sauce.',
    price: '$4.50',
    image: wm('thumb/2/23/Tamales_Salvadore%C3%B1os_1.jpg/1280px-Tamales_Salvadore%C3%B1os_1.jpg'),
  },
  {
    name: 'Empanadas de Leche',
    description:
      'Sweet fried plantain empanadas filled with creamy vanilla custard and dusted with sugar — the perfect Salvadoran dessert.',
    price: '$5.50',
    image: wm('thumb/8/89/Empanaditas_de_leche.JPG/1280px-Empanaditas_de_leche.JPG'),
    tag: 'Sweet Treat',
  },
  {
    name: 'Pollo Asado',
    description:
      'Marinated half chicken grilled over open flame, served with rice, beans, fresh tortillas, and chimol salsa.',
    price: '$13.95',
    image: wm('thumb/7/76/Pollo_a_la_brasa_con_arroz.jpg/1280px-Pollo_a_la_brasa_con_arroz.jpg'),
  },
  {
    name: 'Horchata',
    description:
      'House-made Salvadoran horchata de morro — creamy, lightly spiced, and served ice cold. Refreshingly different from any other.',
    price: '$3.75',
    image: wm('thumb/b/b2/Horchata_de_arroz.jpg/1280px-Horchata_de_arroz.jpg'),
  },
  {
    name: 'Salvadoran Coffee',
    description:
      'Single-origin coffee from the volcanic highlands of El Salvador, brewed fresh all day. Bold, smooth, and full of heritage.',
    price: '$2.95',
    image: wm('thumb/1/1e/ElSalvadorfairtradecoffee.jpg/1280px-ElSalvadorfairtradecoffee.jpg'),
  },
]

export const galleryImages = [
  {
    src: wm('thumb/4/4f/Traditional_Pupusas_over_wood_fire.jpg/1280px-Traditional_Pupusas_over_wood_fire.jpg'),
    alt: 'Traditional pupusas cooking over a wood fire comal',
  },
  {
    src: wm('thumb/2/2f/Pupusas_con_curtido_y_salsa_El_Salvador.JPG/1280px-Pupusas_con_curtido_y_salsa_El_Salvador.JPG'),
    alt: 'Pupusas served with curtido and salsa roja',
  },
  {
    src: wm('thumb/9/99/Lago_de_Coatepeque-El_Salvador.JPG/1280px-Lago_de_Coatepeque-El_Salvador.JPG'),
    alt: 'Lake Coatepeque, a volcanic crater lake in El Salvador',
  },
  {
    src: wm('thumb/a/a0/Empanada_y_yuca_frita_salvadore%C3%B1a.jpg/1280px-Empanada_y_yuca_frita_salvadore%C3%B1a.jpg'),
    alt: 'Salvadoran empanada and yuca frita platter',
  },
  {
    src: wm('thumb/a/a7/Hija_del_ma%C3%ADz.jpg/1280px-Hija_del_ma%C3%ADz.jpg'),
    alt: 'Making corn tortillas by hand, a generations-old tradition',
  },
  {
    src: wm('thumb/0/0f/Pupuser%C3%ADas_in_Olocuilta_at_night.jpg/1280px-Pupuser%C3%ADas_in_Olocuilta_at_night.jpg'),
    alt: 'Pupuserias glowing at night in Olocuilta, El Salvador',
  },
  {
    src: wm('thumb/6/60/Tamales_Salvadore%C3%B1os_2.jpg/1280px-Tamales_Salvadore%C3%B1os_2.jpg'),
    alt: 'Salvadoran tamales wrapped in banana leaves',
  },
  {
    src: wm('thumb/3/3e/Drying_coffee_on_a_plantation_in_El_Salvador%28GN03500%29.jpg/1280px-Drying_coffee_on_a_plantation_in_El_Salvador%28GN03500%29.jpg'),
    alt: 'Coffee drying on a plantation in El Salvador',
  },
  {
    src: wm('thumb/a/a6/Pupusa_and_yucca_frita_from_Guanaco_food_truck_%2811594529115%29.jpg/1280px-Pupusa_and_yucca_frita_from_Guanaco_food_truck_%2811594529115%29.jpg'),
    alt: 'Fresh pupusa and yuca frita ready to enjoy',
  },
  {
    src: wm('thumb/6/67/Sarita%27s_Pupuseria_-_February_2024_-_Sarah_Stierch_02.jpg/1280px-Sarita%27s_Pupuseria_-_February_2024_-_Sarah_Stierch_02.jpg'),
    alt: 'Warm and welcoming pupuseria dining room',
  },
]

export const reviews = [
  {
    name: 'Maria G.',
    rating: 5,
    text: 'The pupusas revueltas taste exactly like the ones my grandmother made in Santa Ana. The curtido is perfectly tangy and everything is made fresh. This place is a treasure.',
    date: 'March 2026',
  },
  {
    name: 'James T.',
    rating: 5,
    text: 'First time trying Salvadoran food and now I am hooked. The yuca frita con chicharron was incredible, and the staff treated us like family. Best new restaurant in Pelham!',
    date: 'April 2026',
  },
  {
    name: 'Sandra L.',
    rating: 5,
    text: 'Their horchata is unlike anything I have had before — creamy and full of flavor. We come every Sunday after church and the tamales never disappoint.',
    date: 'February 2026',
  },
  {
    name: 'Kevin R.',
    rating: 4,
    text: 'Authentic, generous portions, and fair prices. The pollo asado is smoky and juicy, and the Salvadoran coffee is the real deal. Gets busy on weekends — worth the wait.',
    date: 'May 2026',
  },
]

export const cultureHighlights = [
  {
    icon: 'volcano',
    title: 'Land of Volcanoes',
    text: 'El Salvador is shaped by more than twenty volcanoes. Their rich soil grows the corn, beans, and coffee at the heart of our kitchen.',
  },
  {
    icon: 'coffee',
    title: 'Coffee Heritage',
    text: 'Salvadoran coffee has been prized worldwide for over a century. We brew beans grown on those same volcanic highlands.',
  },
  {
    icon: 'family',
    title: 'Family First',
    text: 'In El Salvador, meals bring families together. Every recipe we serve has been passed down through generations of ours.',
  },
  {
    icon: 'cooking',
    title: 'Traditional Cooking',
    text: 'From hand-patted masa to slow-simmered recaudo, we cook the traditional way — no shortcuts, just time and care.',
  },
]
