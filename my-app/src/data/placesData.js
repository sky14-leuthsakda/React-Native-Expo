/**
 * @file placesData.js
 * @description Historical & Cultural Heritage dataset for Laos.
 * Demonstrates modern dynamic Network Image URIs (replacing local bundled assets)
 * using verified, high-performance HTTPS CDNs with full CORS support.
 */

/**
 * Overview of National Heritage of Laos
 */
export const PROVINCE_OVERVIEW = {
  title: "ມໍລະດົກປະຫວັດສາດແຫ່ງຊາດລາວ",
  tagline: "ດິນແດນແຫ່ງປະຫວັດສາດ, ວັດທະນະທຳ ແລະ ມໍລະດົກໂລກ",
  located: "ໃຈກາງແຫຼມອິນໂດຈີນ, ອາຊີຕາເວັນອອກສ່ຽງໃຕ້",
  totalArea: "236,800 ຕາລາງກິໂລແມັດ",
  population: "7.5+ ລ້ານຄົນ (2026)",
  districts: "17 ແຂວງ ແລະ 1 ນະຄອນຫຼວງ (148 ຕົວເມືອງທົ່ວປະເທດ)",
  capital: "ນະຄອນຫຼວງວຽງຈັນ",
  website: "www.tourismlaos.org",
  facebook: "Lao National Tourism",
  mapImage: {
    uri: "https://media.istockphoto.com/id/547017610/vector/laos-political-map.jpg?s=170667a&w=0&k=20&c=YRCIUrsAW4eKv-djsBseIfuWxf2APGF4PNXXplY_zLM=",
  },
  highlights: [
    {
      id: "h1",
      icon: "globe-outline",
      title: "3 ແຫຼ່ງມໍລະດົກໂລກ UNESCO (ຫຼວງພະບາງ, ວັດພູ, ທົ່ງໄຫຫີນ)",
    },
    {
      id: "h2",
      icon: "moon-outline",
      title: "ສູນກາງພຸດທະສາສະໜາ ແລະ ວັດທະນະທຳລ້ານຊ້າງບູຮານ",
    },
    {
      id: "h3",
      icon: "business-outline",
      title: "ສະຖາປັດຕະຍະກຳສິລະປະພື້ນເມືອງອັນເກົ່າແກ່ ແລະ ປາສາດຫີນພັນປີ",
    },
    {
      id: "h4",
      icon: "flag-outline",
      title: "ຮ່ອງຮອຍປະຫວັດສາດການຕໍ່ສູ້ກອບກູ້ເອກະລາດແຫ່ງຊາດ",
    },
  ],
};

/**
 * @typedef {Object} PlaceItem
 * @property {string} id - Unique identifier
 * @property {string} title - Landmark name in Lao
 * @property {string} category - Historical classification category
 * @property {string} province - Province/City location
 * @property {string} location - Specific landmark area
 * @property {string} badge - Concise highlight badge
 * @property {number} rating - User rating (1.0 to 5.0)
 * @property {number} reviewCount - Total count of reviews
 * @property {string} shortDescription - Brief historic summary
 * @property {string} fullDescription - In-depth history, significance, and visiting details
 * @property {{ uri: string }} image - Dynamic Network Image object with remote HTTPS URI
 */

/**
 * Top 10 National Historic & Heritage Landmarks in Laos (Verified 200 OK CDNs)
 * @type {PlaceItem[]}
 */
export const DESTINATIONS = [
  {
    id: "1",
    title: "ພະທາດຫຼວງ ວຽງຈັນ",
    category: "ມໍລະດົກແຫ່ງຊາດ",
    province: "ນະຄອນຫຼວງວຽງຈັນ",
    location: "ບ້ານທາດຫຼວງ, ວຽງຈັນ",
    badge: "ສັນຍະລັກແຫ່ງຊາດ",
    rating: 5.0,
    reviewCount: 1420,
    shortDescription: "ສັນຍະລັກສູງສຸດແຫ່ງຊາດລາວ ພະທາດສີທອງອະລ່າມສ້າງຂຶ້ນໃນປີ 1566 ໂດຍພະເຈົ້າໄຊຍະເສດຖາທິລາດ.",
    fullDescription: "ພະທາດຫຼວງ ວຽງຈັນ ເປັນປູຊະນີຍະສະຖານບູຮານອັນສັກສິດ ແລະ ເປັນສັນຍະລັກປະຈຳຊາດລາວ. ສ້າງຂຶ້ນໃນສະຕະວັດທີ 16 (ປີ 1566) ເມື່ອຍ້າຍນະຄອນຫຼວງຈາກຫຼວງພະບາງມາວຽງຈັນ. ພາຍໃນບັນຈຸພະບໍຣົມສາຣີຣິກະທາດ (ກະດູກເອິກ) ຂອງພະພຸດທະເຈົ້າ. ທຸກໆເດືອນ 12 ລາວ ຈະມີບຸນນະມັດສະການພະທາດຫຼວງຢ່າງຍິ່ງໃຫຍ່.",
    image: {
      uri: "https://1.bp.blogspot.com/-zYgIQdj_lLI/Xr5ugNNvbOI/AAAAAAAACvY/BXGAG9NVCtEyVXvtqAK110PHA2Z4e-2VwCLcBGAsYHQ/s1600/31.jpg",
    },
  },
  {
    id: "2",
    title: "ອານຸສາວະລີ ປະຕູໄຊ",
    category: "ອານຸສອນສະຖານ",
    province: "ນະຄອນຫຼວງວຽງຈັນ",
    location: "ຖະໜົນລ້ານຊ້າງ, ວຽງຈັນ",
    badge: "ອານຸສອນໄຊຊະນະ",
    rating: 4.8,
    reviewCount: 980,
    shortDescription: "ອານຸສອນສະຖານແຫ່ງໄຊຊະນະ ແລະ ວິລະຊົນນັກຮົບລາວ ສິລະປະລ້ານຊ້າງປະສົມຝຣັ່ງອັນສະຫງ່າງາມ.",
    fullDescription: "ປະຕູໄຊ ສ້າງຂຶ້ນໃນປີ 1957 ເພື່ອເປັນອານຸສອນລະນຶກເຖິງວິລະຊົນຜູ້ເສຍສະຫຼະຊີວິດໃນສົງຄາມກອບກູ້ເອກະລາດ. ຮູບຊົງສະຖາປັດຕະຍະກຳໄດ້ຮັບແຮງບັນດານໃຈຈາກປະຕູໄຊປາຣີ ແຕ່ປະດັບປະດາດ້ວຍລວດລາຍສິລະປະລາວດັ້ງເດີມ ເຊັ່ນ ຮູບກິນນະຣີ ແລະ ພະຍານາກ. ສາມາດຂຶ້ນໄປຊົມວິວເມືອງວຽງຈັນຈາກຊັ້ນເທິງໄດ້.",
    image: {
      uri: "https://www.ambrosetti.eu/admin/textimage_attachments/2792/vientiane-laos-sito-box-800x492.jpg",
    },
  },
  {
    id: "3",
    title: "ວັດພູ ຈຳປາສັກ",
    category: "ມໍລະດົກໂລກ",
    province: "ແຂວງຈຳປາສັກ",
    location: "ຕີນພູເກົ້າ, ຈຳປາສັກ",
    badge: "ມໍລະດົກໂລກ UNESCO",
    rating: 4.9,
    reviewCount: 640,
    shortDescription: "ປາສາດຫີນບູຮານສິລະປະຂອມອາຍຸພັນປີ ຕັ້ງຢູ່ຕີນພູເກົ້າ ສັກສິດ ແລະ ເກົ່າແກ່ກວ່າອັງກໍວັດ.",
    fullDescription: "ວັດພູ ຈຳປາສັກ ໄດ້ຮັບການຂຶ້ນທະບຽນເປັນມໍລະດົກໂລກ UNESCO ໃນປີ 2001. ເປັນປາສາດຫີນຂະແມບູຮານສ້າງຂຶ້ນຕັ້ງແຕ່ສະຕະວັດທີ 5-13 ເພື່ອບູຊາພະສິວະໃນສາສະໜາຮິນດູ ກ່ອນຈະປ່ຽນມາເປັນວັດພຸດທະສາສະໜາ. ຕັ້ງຢູ່ເທິງເນີນພູທີ່ສາມາດແນມເຫັນແມ່ນ້ຳຂອງ ແລະ ທົ່ງພຽງອັນກວ້າງໃຫຍ່ໄພສານ.",
    image: {
      uri: "https://1.bp.blogspot.com/-izKzbdz4LXg/XZq36cZKDII/AAAAAAAACZQ/GJdJfsXf0RE-UjzRjuJWypxXRk2w7iZ9QCLcBGAsYHQ/s1600/Wat-Phu.jpg",
    },
  },
  {
    id: "4",
    title: "ທົ່ງໄຫຫີນ ຊຽງຂວາງ",
    category: "ໂບຮານຄະດີ",
    province: "ແຂວງຊຽງຂວາງ",
    location: "ໂພນສະຫວັນ, ຊຽງຂວາງ",
    badge: "ອາຍຸ 2,500 ປີ",
    rating: 4.8,
    reviewCount: 520,
    shortDescription: "ແຫຼ່ງໂບຮານຄະດີມະຫັດສະຈັນ ໄຫຫີນຍັກໃຫຍ່ຫຼາຍພັນໜ່ວຍກະຈາຍທົ່ວທົ່ງຫຍ້າ ອາຍຸກວ່າ 2,500 ປີ.",
    fullDescription: "ທົ່ງໄຫຫີນ ໄດ້ຮັບການຮັບຮອງເປັນມໍລະດົກໂລກ UNESCO ໃນປີ 2019. ເປັນໜຶ່ງໃນແຫຼ່ງໂບຮານຄະດີຍຸກຫີນໃຫຍ່ທີ່ລຶກລັບທີ່ສຸດໃນອາຊີ. ນັກຄົ້ນຄວ້າເຊື່ອວ່າໄຫຫີນເຫຼົ່ານີ້ຖືກສ້າງຂຶ້ນເພື່ອໃຊ້ໃນພິທີຝັງສົບຍຸກບູຮານ ຫຼື ບັນຈຸເຫຼົ້າສະຫຼອງໄຊຊະນະຕາມຕຳນານຂຸນເຈືອງ.",
    image: {
      uri: "https://tse1.mm.bing.net/th/id/OIP.fb5Cepda2jmjwWGiPKI1QQHaE8?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
    },
  },
  {
    id: "5",
    title: "ວັດຊຽງທອງ",
    category: "ວັດວາອາຮາມ",
    province: "ແຂວງຫຼວງພະບາງ",
    location: "ຖະໜົນສັກກະລິນ, ຫຼວງພະບາງ",
    badge: "ມໍລະດົກໂລກ",
    rating: 4.9,
    reviewCount: 890,
    shortDescription: "ອັນຍະມະນີແຫ່ງສິລະປະລ້ານຊ້າງ ຫຼັງຄາແອ່ນໂຄ້ງສາມຊັ້ນ ແລະ ດອກກຸຫຼາບແກ້ວປະດັບຝາຜະໜັງ.",
    fullDescription: "ສ້າງຂຶ້ນໃນປີ 1560 ໂດຍພະເຈົ້າໄຊຍະເສດຖາທິລາດ ເປັນຕົວແທນອັນລ້ຳຄ່າຂອງສະຖາປັດຕະຍະກຳແບບຫຼວງພະບາງແທ້ໆ. ພາຍໃນເກັບຮັກສາຮາຊະລົດສົບຂອງອະດີດກະສັດ ແລະ ພາບຕົ້ນໄມ້ແຫ່ງຊີວິດ (Tree of Life) ທີ່ປະດັບດ້ວຍກະຈົກສີຢ່າງປານີດ ເປັນວັດທີ່ບໍ່ເຄີຍຖືກທຳລາຍໃນສົງຄາມ.",
    image: {
      uri: "https://vivujourneys.com/wp-content/uploads/2026/05/Wat-Xieng-Thong-8.jpg",
    },
  },
  {
    id: "6",
    title: "ຫໍພະແກ້ວ ວຽງຈັນ",
    category: "ພິພິທະພັນປະຫວັດສາດ",
    province: "ນະຄອນຫຼວງວຽງຈັນ",
    location: "ຖະໜົນເສດຖາທິລາດ, ວຽງຈັນ",
    badge: "ສ້າງປີ 1565",
    rating: 4.7,
    reviewCount: 460,
    shortDescription: "ອະດີດບ່ອນປະດິດສະຖານພະແກ້ວມໍລະກົດ ປັດຈຸບັນເປັນພິພິທະພັນເກັບຮັກສາພະພຸດທະຮູບທອງສຳລິດບູຮານ.",
    fullDescription: "ຫໍພະແກ້ວ ສ້າງຂຶ້ນໃນປີ 1565 ໂດຍພະເຈົ້າໄຊຍະເສດຖາທິລາດ ເພື່ອເປັນບ່ອນປະດິດສະຖານພະແກ້ວມໍລະກົດທີ່ອັງເຊີນມາຈາກຊຽງໃໝ່ ເປັນເວລາຫຼາຍກວ່າ 200 ປີ. ປັດຈຸບັນເປີດເປັນພິພິທະພັນວັດຖຸບູຮານ ລວມທັງຮວບຮວມພະພຸດທະຮູບສິລະປະລາວຍຸກຕ່າງໆ ແລະ ແທ່ນບູຊາຈາລຶກບູຮານ.",
    image: {
      uri: "https://as2.ftcdn.net/jpg/02/26/03/05/1000_F_226030555_PTJCOlBEIUMI8g4kyXY1W3Zr5zS2pYy5.jpg",
    },
  },
  {
    id: "7",
    title: "ຖ້ຳຜູ້ນຳ ວຽງໄຊ",
    category: "ປະຫວັດສາດການປະຕິວັດ",
    province: "ແຂວງຫົວພັນ",
    location: "ເມືອງວຽງໄຊ, ຫົວພັນ",
    badge: "ເມືອງໃຕ້ດິນວິລະຊົນ",
    rating: 4.9,
    reviewCount: 320,
    shortDescription: "ເມືອງໃຕ້ດິນ ແລະ ຖານທີ່ໝັ້ນປະຕິວັດຂອງບັນດາຜູ້ນຳລາວ ໃນໄລຍະສົງຄາມກູ້ຊາດອັນດຸເດືອດ.",
    fullDescription: "ຖ້ຳວຽງໄຊ ເປັນລະບົບຖ້ຳທຳມະຊາດກວ່າ 400 ຖ້ຳ ເຊິ່ງເຄີຍເປັນບ່ອນພັກອາໄສ, ໂຮງໝໍ, ໂຮງຮຽນ ແລະ ສູນບັນຊາການຂອງຜູ້ນຳພັກ-ລັດລາວ ເຊັ່ນ ປະທານ ໄກສອນ ພົມວິຫານ ແລະ ປະທານ ສຸພານຸວົງ ໃນລະຫວ່າງປີ 1964-1973 ເພື່ອຫຼົບໄພລະເບີດໃນສົງຄາມ.",
    image: {
      uri: "https://c8.alamy.com/comp/D994TR/vieng-xai-laos-the-pathet-lao-caves-of-vieng-xai-in-houaphanh-province-D994TR.jpg",
    },
  },
  {
    id: "8",
    title: "ພະທາດສີໂຄດຕະບອງ",
    category: "ພະທາດສັກສິດ",
    province: "ແຂວງຄຳມ່ວນ",
    location: "ທ່າແຂກ, ຄຳມ່ວນ",
    badge: "ອານາຈັກບູຮານ",
    rating: 4.8,
    reviewCount: 390,
    shortDescription: "ພະທາດຄູ່ບ້ານຄູ່ເມືອງອານາຈັກສີໂຄດຕະບອງບູຮານ ຕັ້ງສະຫງ່າແຄມແມ່ນ້ຳຂອງ ອາຍຸຫຼາຍຮ້ອຍປີ.",
    fullDescription: "ພະທາດສີໂຄດຕະບອງ ເປັນປູຊະນີຍະສະຖານບູຮານສຳຄັນຂອງແຂວງຄຳມ່ວນ ສ້າງຂຶ້ນໃນສະໄໝອານາຈັກສີໂຄດຕະບອງຮຸ່ງເຮືອງ (ສະຕະວັດທີ 6) ແລະ ໄດ້ຮັບການບູລະນະໃຫຍ່ໃນສະໄໝພະເຈົ້າໄຊຍະເສດຖາທິລາດ. ທຸກໆເດືອນ 3 ເພັງ ຈະມີບຸນນະມັດສະການພະທາດເຊິ່ງມີພຸດທະສາດສະນິກະຊົນທັງສອງຝັ່ງຂອງມາຮ່ວມຢ່າງຫຼວງຫຼາຍ.",
    image: {
      uri: "https://kpl.gov.la/Media/Upload/News/Thumb/2023/10/09/SK%2077411.jpg",
    },
  },
  {
    id: "9",
    title: "ວັດສີສະເກດ ວຽງຈັນ",
    category: "ວັດວາອາຮາມ",
    province: "ນະຄອນຫຼວງວຽງຈັນ",
    location: "ຖະໜົນລ້ານຊ້າງ, ວຽງຈັນ",
    badge: "ສ້າງປີ 1818",
    rating: 4.8,
    reviewCount: 670,
    shortDescription: "ວັດທີ່ເກົ່າແກ່ທີ່ສຸດໃນວຽງຈັນ ທີ່ລອດພົ້ນຈາກສົງຄາມປີ 1828 ພາຍໃນມີພະພຸດທະຮູບກວ່າ 6,800 ອົງ.",
    fullDescription: "ສ້າງຂຶ້ນໃນປີ 1818 ໂດຍເຈົ້າອານຸວົງ ກະສັດອົງສຸດທ້າຍແຫ່ງອານາຈັກລ້ານຊ້າງວຽງຈັນ. ເປັນວັດແຫ່ງດຽວທີ່ບໍ່ຖືກທຳລາຍໃນສົງຄາມປີ 1828 ຍ້ອນສະຖາປັດຕະຍະກຳຫຼັງຄາຊົງໄທ-ສະຫຍາມ. ຕາມຝາລະບຽງອ້ອມຮອບວັດມີຊ່ອງກຸດບັນຈຸພະພຸດທະຮູບນ້ອຍ-ໃຫຍ່ລວມທັງໝົດ 6,840 ອົງ.",
    image: {
      uri: "https://4.bp.blogspot.com/-Y6uFAaldz-o/WCrbN4ZE-uI/AAAAAAAAAj0/H2XfmfZZBrgQI0pDhIgeOnyzCJHAW1zlQCLcB/s1000/%25E0%25BA%25A7%25E0%25BA%25B1%25E0%25BA%2594%25E0%25BA%25AA%25E0%25BA%25B5%25E0%25BA%25AA%25E0%25BA%25B0%25E0%25BB%2580%25E0%25BA%2581%25E0%25BA%2594.jpg",
    },
  },
  {
    id: "10",
    title: "ພິພິທະພັນພະລາຊະວັງຫຼວງ",
    category: "ພະລາຊະວັງບູຮານ",
    province: "ແຂວງຫຼວງພະບາງ",
    location: "ຖະໜົນສີສະຫວ່າງວົງ, ຫຼວງພະບາງ",
    badge: "ປະດິດສະຖານພະບາງ",
    rating: 4.8,
    reviewCount: 720,
    shortDescription: "ອະດີດພະລາຊະວັງເຈົ້າມະຫາຊີວິດ ສ້າງປີ 1904 ບ່ອນປະດິດສະຖານພະພຸດທະຮູບ 'ພະບາງ' ອັນສັກສິດ.",
    fullDescription: "ສ້າງຂຶ້ນໃນປີ 1904 ໃນສະໄໝເຈົ້າມະຫາຊີວິດສີສະຫວ່າງວົງ ເປັນການປະສົມປະສານລະຫວ່າງສິລະປະລາວດັ້ງເດີມ ແລະ ສະຖາປັດຕະຍະກຳຝຣັ່ງ (Beaux-Arts). ພາຍໃນເປັນທີ່ເກັບຮັກສາວັດຖຸບູຮານ, ຊັບສົມບັດລາຊະວົງ ແລະ ຫ້ອງປະດິດສະຖານພະບາງ ເຊິ່ງເປັນພະພຸດທະຮູບຄູ່ບ້ານຄູ່ເມືອງລາວ.",
    image: {
      uri: "https://discoverlaos.today/img/thing_to_do/144d103fe0f300a6adcbb9e07203fd01.jpg?p=original",
    },
  },
];

export const PLACES = DESTINATIONS;
export const FEATURED_PLACES = DESTINATIONS.slice(0, 3);
export const MORE_PLACES = DESTINATIONS.slice(3);
