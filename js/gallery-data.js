/*
  GALLERY DATA: one entry per field excursion.

  To add a photo:
    1. Put the image file in img/gallery/<trip-id>/  (for example img/gallery/iceland-2024/02.jpg)
    2. Add a line to that trip's photos list:
         { src: 'img/gallery/iceland-2024/02.jpg', alt: 'Short description for screen readers', caption: 'Caption shown under the photo' },
    3. Commit and push.

  - Photos show in the order listed.
  - "alt" is optional; if you leave it out, the caption is used.
  - A trip with an empty photos list stays hidden until you add its first photo.
  - To add a new trip, copy any entry, change the id, and fill in the details.
  - Keep a comma after every photo except (optionally) the last one in a list.
*/
window.GALLERIES = [
  {
    id: 'stretch-2026',
    title: 'The Stretch 2026',
    when: '2026',
    where: 'Flagstaff, AZ',
    blurb: 'Guest lectured about plantetary analogs for Dartmouth EAPS 2026 "The Stretch" educational program.',
    photos: [
      // { src: 'img/gallery/stretch-2026/01.jpeg', alt: 'Photo 1', caption: 'Stretch Photo 1' },
         { src: 'img/gallery/stretch-2026/02.jpeg', alt: 'Photo 2', caption: 'Stretch Photo 2' },
         { src: 'img/gallery/stretch-2026/03.jpeg', alt: 'Photo 3', caption: 'Stretch Photo 3' },
         { src: 'img/gallery/stretch-2026/04.jpeg', alt: 'Photo 4', caption: 'Stretch Photo 4' },
         { src: 'img/gallery/stretch-2026/05.jpeg', alt: 'Photo 5', caption: 'Stretch Photo 5' },
    ]
  },
  {
    id: 'greenland-2025',
    title: 'Greenland',
    when: '2025',
    where: 'Nuuk and Kangerlussuaq',
    blurb: 'Collected data on glacial and periglacial geomorphology for the Joint Science Education Project (JSEP) educational program.',
    photos: [
      // { src: 'img/gallery/greenland-2025/01.jpg', alt: '', caption: '' },
         { src: 'img/gallery/greenland-2025/02.jpeg', alt: 'Photo 2', caption: ' Photo 2' },
         { src: 'img/gallery/greenland-2025/03.jpeg', alt: 'Photo 3', caption: ' Photo 3' },
         { src: 'img/gallery/greenland-2025/04.jpeg', alt: 'Photo 4', caption: ' Photo 4' },
         { src: 'img/gallery/greenland-2025/05.jpeg', alt: 'Photo 5', caption: ' Photo 5' },
         { src: 'img/gallery/greenland-2025/06.jpeg', alt: 'Photo 6', caption: ' Photo 6' },
         { src: 'img/gallery/greenland-2025/07.jpeg', alt: 'Photo 7', caption: ' Photo 7' },
         { src: 'img/gallery/greenland-2025/08.jpeg', alt: 'Photo 8', caption: ' Photo 8' },
    ]
  },
  {
    id: 'stretch-2025',
    title: 'The Stretch',
    when: 'Fall 2025',
    where: 'Western U.S. and Canada',
    blurb: 'Dartmouth\u2019s traverse field course, where I was a teaching assistant and field instructor.',
    photos: [
      // { src: 'img/gallery/stretch-2025/01.jpg', alt: '', caption: '' },
         { src: 'img/gallery/stretch-2025/02.jpeg', alt: 'Photo 2', caption: ' Photo 2' },
         { src: 'img/gallery/stretch-2025/03.jpeg', alt: 'Photo 3', caption: ' Photo 3' },
         { src: 'img/gallery/stretch-2025/04.jpeg', alt: 'Photo 4', caption: ' Photo 4' },
         { src: 'img/gallery/stretch-2025/05.jpeg', alt: 'Photo 5', caption: ' Photo 5' },
         { src: 'img/gallery/stretch-2025/06.jpeg', alt: 'Photo 6', caption: ' Photo 6' },
         { src: 'img/gallery/stretch-2025/07.jpeg', alt: 'Photo 7', caption: ' Photo 7' },
         { src: 'img/gallery/stretch-2025/08.jpeg', alt: 'Photo 8', caption: ' Photo 8' },
         { src: 'img/gallery/stretch-2025/09.jpeg', alt: 'Photo 9', caption: ' Photo 9' },
         { src: 'img/gallery/stretch-2025/10.jpeg', alt: 'Photo 10', caption: ' Photo 10' },
         { src: 'img/gallery/stretch-2025/11.jpeg', alt: 'Photo 11', caption: ' Photo 11' },
    ]
  },
  {
    id: 'atacama-2024',
    title: 'Atacama Desert, Chile',
    when: 'December 2024',
    where: 'Pica and San Pedro de Atacama',
    blurb: 'Alluvial fan stratigraphy, ground-penetrating radar, UAV imagery, and geochronology samples in a hyperarid Martian analog.',
    photos: [
      // { src: 'img/gallery/atacama-2024/01.jpg', alt: '', caption: '' },
    ]
  },
  {
    id: 'iceland-2024',
    title: 'Iceland',
    when: 'July 2024',
    where: '\u00DEingvellir and H\u00F6fn',
    blurb: 'A cold and icy Martian analog. Pebble counts, GPR, and drone imagery to measure sediment flux and basalt abrasion on alluvial fans.',
    photos: [
      { src: 'img/IMG_8352.jpeg', alt: 'Emma doing field work on alluvial fans in a U-shaped valley in Iceland', caption: 'Field work on alluvial fans in a U-shaped valley in Iceland.' },
      // { src: 'img/gallery/iceland-2024/02.jpg', alt: '', caption: '' },
    ]
  },
  {
    id: 'mojave-2024',
    title: 'Mojave Desert',
    when: 'March 2024',
    where: 'Primm, California and Nevada',
    blurb: 'Pebble counts, GPS transects, and UAV imagery on granitic and basaltic alluvial fans, for comparison with laboratory abrasion experiments.',
    photos: [
      // { src: 'img/gallery/mojave-2024/01.jpg', alt: '', caption: '' },
    ]
  },
  {
    id: 'svalbard-2023',
    title: 'Svalbard',
    when: 'October\u2013December 2023',
    where: 'Longyearbyen',
    blurb: 'UNIS course AG-826, Arctic Quaternary Environments: raised beaches, moraines, and varves.',
    photos: [
      // { src: 'img/gallery/svalbard-2023/01.jpg', alt: '', caption: '' },
    ]
  },
  {
    id: 'mojave-2023',
    title: 'Mojave Desert',
    when: 'February 2023',
    where: 'Primm, California and Nevada',
    blurb: 'Pebble counts, GPS transects, and UAV imagery on alluvial fans, led as field lead.',
    photos: [
      // { src: 'img/gallery/mojave-2023/01.jpg', alt: '', caption: '' },
    ]
  },
  {
    id: 'atacama-2023',
    title: 'Atacama Desert, Chile',
    when: 'January 2023',
    where: 'Pica',
    blurb: 'Mudflow depths, stratigraphic sections, GPR profiles, and alluvial fan mapping.',
    photos: [
      // { src: 'img/gallery/atacama-2023/01.jpg', alt: '', caption: '' },
    ]
  },
  {
    id: 'wasatch-2021',
    title: 'Wasatch-Uinta Field Camp',
    when: 'June\u2013July 2021',
    where: 'Park City, Utah',
    blurb: 'Six weeks of stratigraphic sections, rock descriptions, geologic maps, and bedrock cross sections.',
    photos: [
      // { src: 'img/gallery/wasatch-2021/01.jpg', alt: '', caption: '' },
    ]
  },
  {
    id: 'designs',
    title: 'Designs',
    when: '',
    where: '',
    blurb: 'Mission patches and graphics for field expeditions, lab groups, and organizations. I am open to design inquiries.',
    photos: [
      { src: 'img/AtacamaMissionPatch.png', alt: 'Mission patch for the Atacama Desert field work', caption: 'Mission patch for Atacama Desert field work, January 2023.' },
      { src: 'img/Iceland_Patch.png', alt: 'Mission patch for the Iceland field work', caption: 'Mission patch for Iceland field work, July 2024.' },
      { src: 'img/Matt_Patch.png', alt: 'Design for a master\u2019s thesis on the Old Man of the Mountain', caption: 'Design for Matt Maclay\u2019s master\u2019s thesis on the Old Man of the Mountain.' },
      { src: 'img/2023_AGU_EPSP_Sticker.png', alt: 'AGU EPSP sticker design', caption: 'Sticker for AGU\u2019s Earth and Planetary Surface Processes section, AGU 2023.' }
    ]
  }
];
