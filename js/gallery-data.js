/*
  GALLERY DATA: one entry per field excursion.

  To change a caption: edit the text after  caption:  and  alt:  on that photo's line.
    - caption is shown under the photo.
    - alt is a short description for screen readers (and if you leave it out, the caption is used).

  To add a photo: put the file in img/gallery/<trip-id>/ and add a line like
    { src: 'img/gallery/iceland-2024/12.jpg', alt: '...', caption: '...' },
  File names are case-sensitive: .JPG and .jpg are different on the web.

  To hide a trip: delete its photos, or leave its photos list empty.
  Keep a comma after every photo except (optionally) the last one in a list.
*/
window.GALLERIES = [
  {
    id: 'greenland-2025',
    title: 'Greenland',
    when: '2025',
    where: 'Nuuk and Kangerlussuaq',
    blurb: 'Collected data on glacial and periglacial geomorphology for the Joint Science Education Project (JSEP) educational program.',
    photos: [
      { src: 'img/gallery/greenland-2025/01.JPG', alt: 'Greenland, 2025.', caption: 'Emma photographing some cool periglacial geomorphology!' },
      { src: 'img/gallery/greenland-2025/02.jpg', alt: 'Greenland, 2025.', caption: 'Garnets preserved in ancient terminal moraines of Russel Glacier.' },
      { src: 'img/gallery/greenland-2025/03.jpg', alt: 'Greenland, 2025.', caption: 'Nuuk, Greenland.' },
      { src: 'img/gallery/greenland-2025/04.jpg', alt: 'Greenland, 2025.', caption: 'The terminus of Russel Glacier, near Kangerlussuaq, Greenland.' },
      { src: 'img/gallery/greenland-2025/05.jpeg', alt: 'Greenland, 2025.', caption: 'Walking on the Greenland Ice Sheet at Point 660.' },
      { src: 'img/gallery/greenland-2025/06.jpeg', alt: 'Greenland, 2025.', caption: 'Kettle lakes and patterned ground.' },
      { src: 'img/gallery/greenland-2025/07.jpeg', alt: 'Greenland, 2025.', caption: 'Emma at Russel Glacier with her trusty Nikon.' },
      { src: 'img/gallery/greenland-2025/08.jpg', alt: 'Greenland, 2025.', caption: 'All layered up and protecting against the ice-glare on the ice sheet.' }
    ]
  },
  {
    id: 'stretch-2026',
    title: 'The Stretch: Flagstaff',
    when: 'November 2026',
    where: 'Flagstaff, Arizona',
    blurb: 'Invited instructor for Dartmouth\u2019s traverse field course.',
    photos: [
      { src: 'img/gallery/stretch-2026/01.jpeg', alt: 'The Stretch: Flagstaff, November 2026.', caption: 'Emma on the top of SP Crater, teaching students about cinder cone mapping.' },
      { src: 'img/gallery/stretch-2026/02.jpeg', alt: 'The Stretch: Flagstaff, November 2026.', caption: 'The lava flow of SP Crater.' },
      { src: 'img/gallery/stretch-2026/03.jpeg', alt: 'The Stretch: Flagstaff, November 2026.', caption: 'Hiking down into the Grand Canyon.' },
      { src: 'img/gallery/stretch-2026/04.jpeg', alt: 'The Stretch: Flagstaff, November 2026.', caption: 'A quick pit stop at some Lava Tubes near Flagstaff, AZ to teach students about using Lava Tubes for space exploration.' },
      { src: 'img/gallery/stretch-2026/05.jpeg', alt: 'The Stretch: Flagstaff, November 2026.', caption: 'A necessary alpine start to hike down to the Colorado River and back in one day.' }
    ]
  },
  {
    id: 'stretch-2025',
    title: 'The Stretch',
    when: 'Fall 2025',
    where: 'Western U.S. and Canada',
    blurb: 'Dartmouth\u2019s traverse field course, where I was a teaching assistant and field instructor.',
    photos: [
      { src: 'img/gallery/stretch-2025/01.jpeg', alt: 'The Stretch, Fall 2025.', caption: 'Emma teaching the students about the history of sedimentation and incision near Mono Lake, CA.' },
      { src: 'img/gallery/stretch-2025/02.jpeg', alt: 'The Stretch, Fall 2025.', caption: 'Lunch Time at Convict Lake, learning about roof pendants and granitic plutons.' },
      { src: 'img/gallery/stretch-2025/03.jpeg', alt: 'The Stretch, Fall 2025.', caption: 'Scouting the geologic mapping area at Henderson Mountain, WY.' },
      { src: 'img/gallery/stretch-2025/04.jpeg', alt: 'The Stretch, Fall 2025.', caption: 'Teaching students about igneous mapping and porphyry rocks at a road cut in the Beartooth Mountains.' },
      { src: 'img/gallery/stretch-2025/05.jpeg', alt: 'The Stretch, Fall 2025.', caption: 'Students enjoying colorful aspen fall foliage in Wyoming.' },
      { src: 'img/gallery/stretch-2025/06.jpeg', alt: 'The Stretch, Fall 2025.', caption: 'Some shy Tetons near Jackson, WY.' },
      { src: 'img/gallery/stretch-2025/07.jpeg', alt: 'The Stretch, Fall 2025.', caption: 'The Tetons revealed!' },
      { src: 'img/gallery/stretch-2025/08.jpeg', alt: 'The Stretch, Fall 2025.', caption: 'Learning about the history of water resource management on the Green River.' },
      { src: 'img/gallery/stretch-2025/09.jpeg', alt: 'The Stretch, Fall 2025.', caption: 'Teaching the students about glacial erratics in Yosemite National Park.' },
      { src: 'img/gallery/stretch-2025/10.jpeg', alt: 'The Stretch, Fall 2025.', caption: 'Really neat bedding at the Wilson Creek Formation near Mono Lake, CA.' },
      { src: 'img/gallery/stretch-2025/11.JPG', alt: 'The Stretch, Fall 2025.', caption: 'Emma and a student making a controlled descent down a muddy field area.' }
    ]
  },
  {
    id: 'atacama-2024',
    title: 'Atacama Desert, Chile',
    when: 'December 2024',
    where: 'Pica and San Pedro de Atacama',
    blurb: 'Alluvial fan stratigraphy, ground-penetrating radar, UAV imagery, and geochronology samples in a hyperarid Martian analog.',
    photos: [
      { src: 'img/gallery/atacama-2024/01.jpg', alt: 'Atacama Desert, Chile, December 2024.', caption: 'Geo-Tourism near the Salar de Atacama, Chile.' },
      { src: 'img/gallery/atacama-2024/02.jpeg', alt: 'Atacama Desert, Chile, December 2024.', caption: 'Selfie during some fixed-wing UAV mapping of a fossil salar in the Atacama Desert.' },
      { src: 'img/gallery/atacama-2024/03.jpeg', alt: 'Atacama Desert, Chile, December 2024.', caption: 'The active salar study site for our Exobiology study.' },
      { src: 'img/gallery/atacama-2024/04.jpeg', alt: 'Atacama Desert, Chile, December 2024.', caption: 'Marisa Palucis, Wil Leavitt, and Chilean collaborator Max Amenabar doing some in-situ chemistry of the salar samples.' },
      { src: 'img/gallery/atacama-2024/05.jpeg', alt: 'Atacama Desert, Chile, December 2024.', caption: 'Emma doing some stratigraphic logging of an ephemeral alluvial fan channel near Pica, Chile.' },
      { src: 'img/gallery/atacama-2024/06.jpeg', alt: 'Atacama Desert, Chile, December 2024.', caption: 'Cracked dragon eggs (boulders) among sand ripples on an ancient gravel bar near Pica, Chile.' },
      { src: 'img/gallery/atacama-2024/07.jpeg', alt: 'Atacama Desert, Chile, December 2024.', caption: 'A view from above as Emma gets up close to analyze the sedimentary features of a stratigraphic section on the alluvial fan.' },
      { src: 'img/gallery/atacama-2024/08.JPG', alt: 'Atacama Desert, Chile, December 2024.', caption: 'A bubbling hot spring in El Tatio, Chile.' }
    ]
  },
  {
    id: 'iceland-2024',
    title: 'Iceland',
    when: 'July 2024',
    where: '\u00DEingvellir and H\u00F6fn',
    blurb: 'A cold and icy Martian analog. Pebble counts, GPR, and drone imagery to measure sediment flux and basalt abrasion on alluvial fans.',
    photos: [
      { src: 'img/gallery/iceland-2024/01.jpeg', alt: 'Iceland, July 2024.', caption: 'Looking at some really cool alluvial fans in a U-shaped valley near Hofn, Iceland.' },
      { src: 'img/gallery/iceland-2024/02.jpeg', alt: 'Iceland, July 2024.', caption: 'Up on a ridge in Fjallabak National Park, looking at the catchment of an alluvial fan.' },
      { src: 'img/gallery/iceland-2024/03.jpg', alt: 'Iceland, July 2024.', caption: 'Running out to the field across the lava flow at Fjallabak' },
      { src: 'img/gallery/iceland-2024/04.jpeg', alt: 'Iceland, July 2024.', caption: 'Setting up the Emild to measure the channels on our Icelandic outwash plain.' },
      { src: 'img/gallery/iceland-2024/05.jpeg', alt: 'Iceland, July 2024.', caption: 'Looking towards the ice cap melting onto the measured outwash plain.' },
      { src: 'img/gallery/iceland-2024/06.jpeg', alt: 'Iceland, July 2024.', caption: 'Pebble counts on a tributary alluvial fan!' },
      { src: 'img/gallery/iceland-2024/07.jpeg', alt: 'Iceland, July 2024.', caption: 'Glacial outwash on the plain.' },
      { src: 'img/gallery/iceland-2024/08.jpeg', alt: 'Iceland, July 2024.', caption: 'Loving life in the field!' },
      { src: 'img/gallery/iceland-2024/09.jpeg', alt: 'Iceland, July 2024.', caption: 'Beautiful views of Fjallabak.' },
      { src: 'img/gallery/iceland-2024/10.jpeg', alt: 'Iceland, July 2024.', caption: 'Scree-skiing down the ridgeline to the valley below.' },
      { src: 'img/gallery/iceland-2024/11.jpeg', alt: 'Iceland, July 2024.', caption: 'Volcanic intrusions galore!' }
    ]
  },
  {
    id: 'mojave-2024',
    title: 'Mojave Desert',
    when: 'March 2024',
    where: 'Globe Fan, California and Lucy Gray Fan, Nevada',
    blurb: 'Pebble counts, GPS transects, and UAV imagery on granitic and basaltic alluvial fans, for comparison with laboratory abrasion experiments.',
    photos: [
      { src: 'img/gallery/mojave-2024/01.jpeg', alt: 'Mojave Desert, March 2024.', caption: 'Emma setting up the table for some more pebble counts on Globe Fan.' },
      { src: 'img/gallery/mojave-2024/02.jpeg', alt: 'Mojave Desert, March 2024.', caption: 'Pebble counts, Emlid GPS cross section of the channel, and some drone imagery coverage of Lucy Gray Fan.' },
      { src: 'img/gallery/mojave-2024/03.jpeg', alt: 'Mojave Desert, March 2024.', caption: 'Eva (undergraduate researcher) conducting a pebble count in the ephemeral channels of Globe Fan.' },
      { src: 'img/gallery/mojave-2024/04.jpeg', alt: 'Mojave Desert, March 2024.', caption: 'More pebble counts! Umbrella used to manage shadows in the pebble count photos.' },
      { src: 'img/gallery/mojave-2024/05.jpeg', alt: 'Mojave Desert, March 2024.', caption: 'A desert storm rolling in on Lucy Gray Fan.' }
    ]
  },
  {
    id: 'svalbard-2023',
    title: 'Svalbard',
    when: 'October\u2013December 2023',
    where: 'Longyearbyen',
    blurb: 'UNIS course AG-826, Arctic Quaternary Environments: raised beaches, moraines, and glacial geomorphology.',
    photos: [
      { src: 'img/gallery/svalbard-2023/01.jpg', alt: 'Svalbard, October\u2013December 2023.', caption: 'Emma admiring the aurora over the fjord in Longyearbyen.' },
      { src: 'img/gallery/svalbard-2023/02.jpeg', alt: 'Svalbard, October\u2013December 2023.', caption: 'Using sleds to carry our gear to an off-grid cabin, where we stayed for a weekend field trip.' },
      { src: 'img/gallery/svalbard-2023/03.jpeg', alt: 'Svalbard, October\u2013December 2023.', caption: 'More stunning northern lights above the city.' },
      { src: 'img/gallery/svalbard-2023/04.jpeg', alt: 'Svalbard, October\u2013December 2023.', caption: 'Hiking on Longyearbyen glacier back towards the city after studying the glacier.' },
      { src: 'img/gallery/svalbard-2023/05.JPG', alt: 'Svalbard, October\u2013December 2023.', caption: 'Beautiful ice scallops and stalactites inside the ice caves of Longyearbyen glacier.' },
      { src: 'img/gallery/svalbard-2023/06.jpeg', alt: 'Svalbard, October\u2013December 2023.', caption: 'Hiking up to the plateau next to Longyearbyen in the last few days before polar night.' },
      { src: 'img/gallery/svalbard-2023/07.JPG', alt: 'Svalbard, October\u2013December 2023.', caption: 'Just had to have another northern lights photo in the line up!' }
    ]
  },
  {
    id: 'mojave-2023',
    title: 'Mojave Desert',
    when: 'February 2023',
    where: 'Globe Fan, California',
    blurb: 'Pebble counts, GPS transects, and UAV imagery on alluvial fans, led as field lead.',
    photos: [
      { src: 'img/gallery/mojave-2023/01.jpeg', alt: 'Mojave Desert, February 2023.', caption: 'Emma and her trusty gravelometer walking up the fan towards the catchment in the Providence Mountains.' },
      { src: 'img/gallery/mojave-2023/02.jpeg', alt: 'Mojave Desert, February 2023.', caption: 'The trusty pebble count set up!' },
      { src: 'img/gallery/mojave-2023/03.jpeg', alt: 'Mojave Desert, February 2023.', caption: 'Ephemeral channels on Globe Fan.' },
      { src: 'img/gallery/mojave-2023/04.jpeg', alt: 'Mojave Desert, February 2023.', caption: 'Setting up the Emlid Reach base station for our GPS transects.' }
    ]
  },
  {
    id: 'atacama-2023',
    title: 'Atacama Desert, Chile',
    when: 'January 2023',
    where: 'Pica',
    blurb: 'Mudflow depths, stratigraphic sections, GPR profiles, and alluvial fan mapping.',
    photos: [
      { src: 'img/gallery/atacama-2023/01.jpg', alt: 'Atacama Desert, Chile, January 2023.', caption: 'Field work crew, left to right: Alan Howard, Bob Craddock, Becky Williams, Sharon Wilson Purdy, Marisa Palucis, Alex Morgan, Carrie Harris, Alec Getraer, and Emma Gehringer.' },
      { src: 'img/gallery/atacama-2023/02.jpeg', alt: 'Atacama Desert, Chile, January 2023.', caption: 'Looking at some alluvial fan stratigraphy in a trench.' },
      { src: 'img/gallery/atacama-2023/03.jpeg', alt: 'Atacama Desert, Chile, January 2023.', caption: 'Some little critters skittered across the mudflow while it was drying out!' },
      { src: 'img/gallery/atacama-2023/04.jpeg', alt: 'Atacama Desert, Chile, January 2023.', caption: 'Cool patterned mudflows, hammer for scale.' },
      { src: 'img/gallery/atacama-2023/05.jpeg', alt: 'Atacama Desert, Chile, January 2023.', caption: 'A small channel encased in bouldery mudflows on the large alluvial fan.' }
    ]
  },
  {
    id: 'wasatch-2021',
    title: 'Wasatch-Uinta Field Camp',
    when: 'June\u2013July 2021',
    where: 'Park City, Utah',
    blurb: 'Six weeks of stratigraphic sections, rock descriptions, geologic maps, and bedrock cross sections!',
    photos: [
      { src: 'img/gallery/wasatch-2021/01.JPG', alt: 'Wasatch-Uinta Field Camp, June\u2013July 2021.', caption: 'All geared up and loving field camp!' },
      { src: 'img/gallery/wasatch-2021/02.jpeg', alt: 'Wasatch-Uinta Field Camp, June\u2013July 2021.', caption: 'Taking in the views while doing some geologic bedrock mapping in Alta, Utah' },
      { src: 'img/gallery/wasatch-2021/03.jpeg', alt: 'Wasatch-Uinta Field Camp, June\u2013July 2021.', caption: 'Some more views of the mapping area in Alta, Utah.' },
      { src: 'img/gallery/wasatch-2021/04.jpeg', alt: 'Wasatch-Uinta Field Camp, June\u2013July 2021.', caption: 'Emma mapping in the field!' },
      { src: 'img/gallery/wasatch-2021/05.jpeg', alt: 'Wasatch-Uinta Field Camp, June\u2013July 2021.', caption: 'The Wasatch-Uinta Field Camp Cohort of 2021!' }
    ]
  }
];
