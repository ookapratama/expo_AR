import type { ImageSourcePropType } from "react-native";

export const Images = [
  {
    id: 1,
    from: "Air",
    image: require("../assets/images/klasifikasi/laut.jpg"),
  },
  {
    id: 2,
    from: "Darat",
    image: require("../assets/images/klasifikasi/darat.jpg"),
  },
  {
    id: 3,
    from: "Air dan Darat",
    image: require("../assets/images/klasifikasi/amfibi.jpg"),
  },
];

export const ImageSlides = [
  {
    id: 1,
    url: require("../assets/images/slides/1.png"),
  },
  {
    id: 2,
    url: require("../assets/images/slides/2.jpg"),
  },
  {
    id: 3,
    url: require("../assets/images/slides/3.jpg"),
  },
  {
    id: 4,
    url: require("../assets/images/slides/4.jpeg"),
  },
  {
    id: 5,
    url: require("../assets/images/slides/5.jpg"),
  },
];

interface ArAsset {
  model: string;
  marker: string;
}

export interface Animal {
  id: number;
  slug: string;
  title: string;
  desc: string;
  category: string;
  classification: string;
  url: ImageSourcePropType;
  ar?: ArAsset;
}

export const hasAR = (animal: Pick<Animal, "ar">): boolean =>
  animal.ar !== undefined;

export const AnimalImages: Animal[] = [
  {
    id: 2,
    slug: "monyet",
    title: "Monyet",
    ar: {
      model: "3d/monyet/monyet2.glb",
      marker: "marker/pattern-monyet.patt",
    },
    desc: "Monyet adalah hewan mamalia yang cerdas dan lincah. Mereka hidup di berbagai habitat seperti hutan tropis, pegunungan, dan sabana. Monyet dikenal karena kemampuannya memanjat pohon dengan cekatan dan berinteraksi dalam kelompok sosial yang kompleks. Mereka memakan buah-buahan, daun, serangga, dan kadang-kadang telur burung.",
    category: "Mamalia",
    classification: "Darat",
    url: require('../assets/images/category/monyet.jpeg'),
  },
  {
    id: 3,
    slug: "burung-cendrawasih",
    title: "Burung Cendrawasih",
    desc: "Cendrawasih adalah burung yang terkenal karena bulunya yang indah dan sering disebut sebagai 'burung surga'. Mereka terutama ditemukan di Papua dan sekitarnya. Burung cendrawasih memiliki tarian kawin yang unik dan memukau. Habitat mereka adalah hutan hujan tropis, dan mereka memakan buah-buahan serta serangga kecil.",
    category: "Burung",
    classification: "Darat",
    url: require('../assets/images/category/cendrawasih.jpg'),
  },
  {
    id: 4,
    slug: "komodo",
    title: "Komodo",
    desc: "Komodo adalah kadal terbesar di dunia dan merupakan hewan endemik Indonesia yang ditemukan di Pulau Komodo, Rinca, Flores, dan sekitarnya. Mereka memiliki tubuh besar dengan kulit bersisik, serta gigi tajam dan air liur yang mengandung bakteri mematikan. Komodo adalah predator puncak yang memakan daging, termasuk bangkai.",
    category: "Reptil",
    classification: "Darat",
    url: require('../assets/images/category/komodo.png')
  },
  {
    id: 5,
    slug: "harimau",
    title: "Harimau",
    desc: "Harimau adalah kucing besar yang dikenal karena tubuhnya yang berotot dan bercorak garis-garis hitam di tubuh berwarna oranye. Mereka adalah predator puncak yang hidup di hutan, padang rumput, dan rawa-rawa. Harimau memakan berbagai hewan seperti rusa, babi hutan, dan kerbau. Harimau Sumatera adalah subspesies harimau yang sangat langka.",
    category: "Mamalia",
    classification: "Darat",
    url: require('../assets/images/category/tiger.jpg')
  },
  {
    id: 6,
    slug: "badak-bercula-satu",
    title: "Badak bercula satu",
    desc: "Badak bercula satu adalah hewan langka yang ditemukan di Taman Nasional Ujung Kulon, Indonesia. Mereka memiliki kulit tebal seperti lapisan baja dan satu cula di atas hidungnya. Badak ini hidup di hutan hujan tropis dan rawa-rawa, memakan daun, ranting, dan buah-buahan. Populasinya sangat terancam punah karena kehilangan habitat dan perburuan.",
    category: "Mamalia",
    classification: "Darat",
    url: require('../assets/images/category/badak.jpg')
  },
  {
    id: 7,
    slug: "ikan-badut",
    title: "Ikan badut",
    ar: {
      model: "3d/ikan/ikan.glb",
      marker: "marker/pattern-badut.patt",
    },
    desc: "Ikan badut adalah ikan kecil berwarna cerah yang terkenal karena hubungan simbiosisnya dengan anemon laut. Mereka memiliki tubuh oranye dengan garis-garis putih yang dibatasi oleh warna hitam. Ikan badut hidup di terumbu karang di perairan hangat, seperti di Samudra Pasifik dan Hindia. Mereka memakan plankton kecil dan sisa-sisa makanan dari anemon.",
    category: "Ikan",
    classification: "Air",
    url: require('../assets/images/category/badut.jpg')
  },
  {
    id: 8,
    slug: "elang-emas",
    title: "Elang emas",
    ar: {
      model: "3d/elang/elang.glb",
      marker: "marker/pattern-elangEmas.patt",
    },
    desc: "Elang emas adalah salah satu burung pemangsa terbesar dan terkuat di dunia. Mereka memiliki bulu berwarna cokelat gelap dengan kilauan keemasan di bagian kepala dan leher. Elang emas hidup di pegunungan, hutan, dan padang rumput di belahan bumi utara. Mereka adalah predator yang tangguh dan berburu mamalia kecil, burung, dan reptil.",
    category: "Burung",
    classification: "Darat",
    url: require('../assets/images/category/elangEmas.jpg')
  },
  {
    id: 9,
    slug: "burung-kakak-tua",
    title: "Burung kakak tua",
    desc: "Burung kakatua adalah burung eksotis yang dikenal dengan bulu berwarna putih, jambul kuning yang dapat digerakkan, dan paruh kuat melengkung. Mereka hidup di hutan tropis dan subtropis, terutama di wilayah Indonesia, Australia, dan Papua Nugini. Burung kakatua adalah hewan sosial yang cerdas dan sering menirukan suara manusia. Mereka memakan biji-bijian, buah-buahan, dan kacang-kacangan.",
    category: "Burung",
    classification: "Darat",
    url: require('../assets/images/category/kakatua.jpg')
  },
  {
    id: 11,
    slug: "penguin-afrika",
    title: "Penguin afrika",
    ar: {
      model: "3d/penguin/penguin.glb",
      marker: "marker/pattern-penguin.patt",
    },
    desc: "Penguin Afrika adalah spesies penguin yang hidup di pantai dan pulau-pulau di Afrika Selatan dan Namibia. Mereka dikenal karena bulu hitam dan putihnya yang khas serta suara seperti keledai yang mereka keluarkan, sehingga sering disebut 'Jackass Penguin'. Penguin Afrika memakan ikan kecil seperti sarden dan teri serta cumi-cumi. Mereka bersarang di gua atau lubang yang digali di pasir.",
    category: "Burung",
    classification: "Air dan Darat",
    url: require('../assets/images/category/penguin.jpg')
  },
  {
    id: 12,
    slug: "kupu-kupu",
    title: "Kupu kupu",
    ar: {
      model: "3d/kupukupu/butterfly.glb",
      marker: "marker/pattern-kupukupu.patt",
    },
    desc: "Kupu-kupu adalah serangga bersayap yang dikenal karena keindahan warna dan pola pada sayapnya. Mereka mengalami metamorfosis sempurna, dimulai dari telur, ulat, kepompong, hingga menjadi kupu-kupu dewasa. Kupu-kupu hidup di berbagai habitat seperti hutan, padang rumput, dan taman. Mereka memainkan peran penting dalam penyerbukan bunga saat mencari nektar sebagai sumber makanan utama.",
    category: "Avertebrata",
    classification: "Darat",
    url: require('../assets/images/category/kupukupu.jpg')
  },
  {
    id: 13,
    slug: "kepiting",
    title: "Kepiting",
    desc: "Kepiting adalah hewan crustacea yang hidup di laut, air tawar, dan beberapa di darat. Mereka memiliki tubuh keras yang dilindungi oleh cangkang dan dua capit yang kuat untuk mencari makanan atau mempertahankan diri. Kepiting merupakan omnivora yang memakan alga, plankton, dan sisa-sisa organisme lain. Mereka memainkan peran penting dalam ekosistem sebagai pembersih lingkungan.",
    category: "Avertebrata",
    classification: "Air dan Darat",
    url: require('../assets/images/category/kepiting.jpg')
  },
  {
    id: 14,
    slug: "ular-kobra",
    title: "Ular kobra",
    desc: "Ular kobra adalah jenis ular berbisa yang dikenal dengan kemampuan mengangkat bagian depan tubuhnya dan melebarkan lehernya menjadi seperti tudung saat merasa terancam. Mereka hidup di berbagai habitat seperti hutan, padang rumput, dan area dekat pemukiman manusia. Ular kobra berburu hewan kecil seperti tikus, burung, dan amfibi. Bisa ular kobra sangat berbahaya karena mengandung neurotoksin yang dapat melumpuhkan mangsanya.",
    category: "Reptil",
    classification: "Darat",
    url: require('../assets/images/category/kobra.jpg')
  },
  {
    id: 15,
    slug: "burung-orange",
    title: "Burung orange",
    desc: "Burung orange adalah burung yang memiliki bulu berwarna oranye mencolok, sering ditemukan di hutan tropis atau subtropis. Warna bulunya yang cerah menjadikannya mudah dikenali dan sering dikaitkan dengan keindahan alam. Burung ini umumnya memakan buah-buahan, nektar, dan serangga kecil. Habitatnya beragam, mulai dari dataran rendah hingga pegunungan.",
    category: "Burung",
    classification: "Darat",
    url: require('../assets/images/category/burungOrange.jpg')
  },
  {
    id: 16,
    slug: "burung-toto-toucan",
    title: "Burung toto toucan",
    desc: "Burung tukan adalah burung tropis yang dikenal karena paruhnya yang besar dan berwarna cerah. Mereka hidup di hutan hujan Amerika Tengah dan Selatan. Burung tukan biasanya memakan buah-buahan, tetapi mereka juga sesekali memakan serangga, reptil kecil, atau telur burung lain. Paruh mereka yang besar tidak hanya membantu mereka mengambil makanan tetapi juga berfungsi untuk mengatur suhu tubuh.",
    category: "Burung",
    classification: "Darat",
    url: require('../assets/images/category/burungTukan.jpg')
  },
  {
    id: 17,
    slug: "burung-norfolk",
    title: "Burung norfolk",
    ar: {
      model: "3d/norfolk/norfolk.glb",
      marker: "marker/pattern-burungNorfolk.patt",
    },
    desc: "Burung Norfolk, atau lebih dikenal sebagai Norfolk Island Parakeet (Cyanoramphus novaezelandiae), adalah spesies burung parakeet yang berasal dari Norfolk Island, yang terletak di timur laut Australia. Burung ini terkenal karena keindahannya dan memiliki warna bulu yang cerah, dengan kombinasi hijau, biru, dan kuning. Mereka memiliki ukuran tubuh yang sedang, dengan panjang sekitar 30 cm. \n Meskipun burung ini pernah tersebar luas di beberapa pulau di kawasan Pasifik, mereka sekarang hanya ditemukan di Norfolk Island. Populasi mereka sangat terancam dan hampir punah, akibat dari perusakan habitat dan predasi oleh spesies lain seperti tikus dan kucing yang dibawa oleh manusia ke pulau tersebut. \n Burung Norfolk biasanya hidup di hutan-hutan yang lebat, terutama di pohon-pohon yang menghasilkan bunga dan buah-buahan yang menjadi sumber makanan mereka. Karena status konservasi yang terancam punah, ada berbagai upaya yang dilakukan untuk melindungi burung ini, termasuk program pemulihan habitat dan pengendalian spesies invasif.",
    category: "Burung",
    classification: "Darat",
    url: require('../assets/images/category/burungNofolk.jpg')
  },
  {
    id: 18,
    slug: "kura-kura",
    title: "Kura kura",
    ar: {
      model: "3d/kurakura/kura2.glb",
      marker: "marker/pattern-kurakura.patt",
    },
    desc: "Kura-kura adalah reptil yang dikenal karena cangkangnya yang keras, yang berfungsi sebagai pelindung bagi tubuh mereka. Mereka termasuk dalam ordo Testudines dan terbagi dalam beberapa kelompok, yakni kura-kura darat, kura-kura air tawar, dan kura-kura laut.\n Ciri utama kura-kura adalah cangkang keras yang terbagi menjadi dua bagian: karapas (bagian atas) dan plastron (bagian bawah). Cangkang ini tidak dapat dilepas dan melindungi tubuh mereka dari predator. Kura-kura juga memiliki kaki atau sirip yang berbeda-beda, tergantung pada habitatnya—kura-kura darat memiliki kaki yang kuat untuk berjalan di tanah, sedangkan kura-kura air memiliki kaki yang lebih berbentuk dayung untuk berenang.",
    category: "Reptil",
    classification: "Air dan Darat",
    url: require('../assets/images/category/kurakura.jpeg')
  },
  {
    id: 19,
    slug: "macan-tutul",
    title: "Macan tutul",
    desc: "Macan tutul (leopard) adalah kucing besar yang ditemukan di Afrika dan sebagian Asia. Dengan tubuh kekar dan pola bercak hitam di bulunya, macan tutul memiliki kemampuan berburu yang luar biasa dan dikenal sebagai predator soliter yang cekatan. Mereka dapat memanjat pohon dengan sangat baik, membawa mangsanya ke atas pohon untuk menghindari predator lain. Habitat mereka bervariasi, dari hutan tropis hingga savana dan pegunungan. Macan tutul adalah hewan teritorial yang hidup sendiri dan sangat adaptif, mampu bertahan di berbagai lingkungan. Meskipun mereka tersebar luas, populasi macan tutul terancam akibat perburuan liar dan kerusakan habitat, menjadikannya penting dalam upaya konservasi untuk menjaga keseimbangan ekosistem.",
    category: "Mamalia",
    classification: "Darat",
    url: require('../assets/images/category/macanTutul.jpeg')
  },
  {
    id: 20,
    slug: "bunglon",
    title: "Bunglon",
    ar: {
      model: "3d/bunglon/bunglon.glb",
      marker: "marker/pattern-bunglon.patt",
    },
    desc: "Bunglon adalah sejenis reptil yang terkenal karena kemampuannya mengubah warna kulitnya, meskipun bukan untuk berkamuflase semata. Kemampuan ini lebih sering digunakan untuk komunikasi, menarik pasangan, atau menanggapi perubahan suhu dan cahaya. Bunglon berasal dari keluarga Chamaeleonidae, dengan spesies yang tersebar di Afrika, Asia, dan beberapa wilayah di Eropa. Ciri khas bunglon termasuk tubuh yang ramping, ekor panjang yang bisa digulung, dan lidah yang panjang dan lengket, yang digunakan untuk menangkap mangsanya, seperti serangga. Mereka memiliki mata yang dapat bergerak secara independen satu sama lain, memberi mereka penglihatan hampir 360 derajat. Bunglon umumnya hidup di pohon atau semak-semak, bergantung pada lingkungan yang lembab, dan sering ditemukan di hutan tropis. Meskipun kemampuan berubah warna sangat terkenal, tidak semua bunglon bisa mengubah warna secara dramatis.",
    category: "Reptil",
    classification: "Darat",
    url: require('../assets/images/category/bunglon.jpg')
  },
  {
    id: 21,
    slug: "kuaus-raja",
    title: "Kuaus raja",
    ar: {
      model: "3d/kuaus/kuaus.glb",
      marker: "marker/pattern-kuausRaja.patt",
    },
    desc: "Kuau raja (Argusianus argus), atau great argus, adalah burung besar dari keluarga Phasianidae, kerabat merak dan ayam hutan. Burung ini hidup di hutan dataran rendah dan perbukitan di Sumatra, Kalimantan, dan Semenanjung Malaya. Bulunya berwarna cokelat dengan bintik halus, sedangkan kulit kepala dan lehernya kebiruan. Jantan memiliki bulu ekor dan bulu sayap yang sangat panjang, dihiasi corak bulat menyerupai mata. Saat memikat betina, jantan membersihkan sepetak lantai hutan sebagai arena, lalu menari sambil membentangkan sayapnya seperti kipas raksasa. Suara panggilannya yang nyaring terdengar seperti 'ku-wau', sesuai dengan namanya. Makanannya berupa buah yang jatuh, biji-bijian, semut, dan serangga lain. Populasinya terancam oleh hilangnya hutan dan perburuan. Di Indonesia, kuau raja dikenal sebagai fauna identitas Provinsi Sumatera Barat.",
    category: "Burung",
    classification: "Darat",
    url: require('../assets/images/category/kuausRaja.jpg')
  },
];
