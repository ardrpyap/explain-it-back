// Explain It Back (Jelasin Balik) — deterministic concept-graph engine.
// No AI API, no backend, no score. A link lights up when the learner's own
// explanation contains the ideas that make up that causal link, in textbook
// Indonesian, everyday Indonesian, or common Javanese/Sundanese everyday words.
(function (root) {
  "use strict";

  var CONNECTIVES = [
    "karena", "jadi", "makanya", "sehingga", "supaya", "biar", "terus",
    "lalu", "habis itu", "abis itu", "akhirnya", "akibatnya", "buat",
    "untuk", "dipakai", "digawe", "dadi", "terusane", "sangkan", "jadi na"
  ];

  // Each link: groups of synonym sets. The link lights when at least
  // `need` different groups appear in the learner's cumulative explanation.
  var CONCEPTS = [
    {
      id: "fotosintesis",
      emoji: "🌱",
      title: "Kenapa tanaman butuh matahari?",
      subject: "IPA · Fotosintesis",
      adikOpen: "Kak, kata guru tanaman itu bikin makanan sendiri. Bikinnya gimana sih? Jelasin pake kata-katamu sendiri ya, jangan kayak buku.",
      links: [
        {
          id: "cahaya",
          node: "Cahaya matahari",
          need: 1,
          groups: [["matahari", "cahaya", "sinar", "srengenge", "srengéngé", "panonpoe", "panonpoé", "kejemur", "dijemur", "panasnya"]],
          ask: "Terus mataharinya buat apa? Daunnya ngapain sama cahaya itu?"
        },
        {
          id: "daun",
          node: "Daun menangkap cahaya",
          need: 2,
          groups: [
            ["daun", "godhong", "daunnya"],
            ["nangkap", "menangkap", "nyerap", "menyerap", "nerima", "menerima", "kena", "hijau", "klorofil", "zat hijau"]
          ],
          ask: "Bagian tanaman yang mana yang kerja? Kenapa daunnya hijau?"
        },
        {
          id: "bahan",
          node: "Air + udara jadi bahan",
          need: 2,
          groups: [
            ["air", "banyu", "cai", "disiram", "akar", "nyedot", "menyedot"],
            ["udara", "karbon", "co2", "napas", "bernapas", "gas"]
          ],
          ask: "Selain cahaya, tanaman butuh bahan apa lagi? Diambil dari mana?"
        },
        {
          id: "makanan",
          node: "Jadi makanan / gula",
          need: 1,
          groups: [["makanan", "gula", "energi", "tumbuh", "gede", "besar", "nutrisi", "pangan", "masak", "memasak", "dapur"]],
          ask: "Habis cahaya sama bahan-bahannya ketemu, jadinya apa buat tanamannya?"
        },
        {
          id: "oksigen",
          node: "Oksigen dilepas",
          need: 1,
          groups: [["oksigen", "o2", "udara bersih", "napas kita", "kita hirup", "dihirup", "buang", "dilepas", "keluar"]],
          ask: "Ada sisa yang dibuang tanaman nggak? Yang kita butuhin itu lho…"
        }
      ],
      chips: ["matahari", "daunnya hijau", "akar nyedot air", "udara", "jadi makanan", "karena", "terus", "jadi"],
      sampleHalf: "Tanaman butuh matahari biar bisa tumbuh, daunnya hijau kena cahaya terus dia jadi gede.",
      sampleFull: "Daunnya yang hijau itu nangkap cahaya matahari, terus akarnya nyedot air dari tanah dan daunnya juga ngambil udara. Cahaya itu dipakai buat masak air sama udara tadi jadi makanan atau gula buat tanamannya tumbuh. Sisanya oksigen dilepas keluar, itu yang kita hirup buat napas.",
      transfer: {
        q: "Terakhir nih Kak: tanaman di dalam kamar yang nggak pernah kena matahari, lama-lama daunnya kuning dan lemes. Kenapa bisa gitu? Sambungin sama penjelasanmu tadi ya.",
        need: 2,
        groups: [
          ["nggak ada cahaya", "tidak ada cahaya", "nggak kena matahari", "tidak kena matahari", "gelap", "kurang cahaya", "nggak dapat cahaya"],
          ["nggak bisa masak", "tidak bisa membuat makanan", "nggak bikin makanan", "kekurangan makanan", "nggak ada energi", "tidak ada energi", "lapar", "nggak bisa fotosintesis", "tidak bisa fotosintesis"]
        ],
        nudge: "Ingat rantai tadi Kak: kalau mataharinya hilang, bagian mana yang berhenti kerja, terus akibatnya apa?"
      }
    },
    {
      id: "pecahan",
      emoji: "🍰",
      title: "Pecahan itu sebenarnya apa?",
      subject: "Matematika · Pecahan",
      adikOpen: "Kak, 3/4 itu maksudnya apa sih? Angka atas sama bawah itu ngapain? Jelasin pake contoh makanan aja deh.",
      links: [
        {
          id: "utuh",
          node: "Satu yang utuh",
          need: 1,
          groups: [["satu", "utuh", "seluruh", "sebuah", "satu kue", "satu pizza", "satu roti", "satu martabak"]],
          ask: "Mulai dari apa dulu Kak? Yang dibagi itu apanya?"
        },
        {
          id: "sama-besar",
          node: "Dibagi sama besar",
          need: 2,
          groups: [
            ["dibagi", "dipotong", "bagi", "potong", "dibelah"],
            ["sama besar", "sama rata", "adil", "rata", "ukuran sama", "gede sama", "sama gede"]
          ],
          ask: "Motongnya boleh asal-asalan nggak? Kalau potongannya beda-beda gede, masih bisa disebut pecahan nggak?"
        },
        {
          id: "penyebut",
          node: "Angka bawah = total potongan",
          need: 2,
          groups: [
            ["bawah", "penyebut", "angka 4", "empat"],
            ["total", "semua potongan", "jumlah potongan", "jadi empat", "jadi 4", "keseluruhan"]
          ],
          ask: "Angka yang di bawah itu nunjukin apa?"
        },
        {
          id: "pembilang",
          node: "Angka atas = yang diambil",
          need: 2,
          groups: [
            ["atas", "pembilang", "angka 3", "tiga"],
            ["diambil", "kita ambil", "dimakan", "punyaku", "bagianku", "yang dipilih", "dipegang"]
          ],
          ask: "Terus angka yang di atas? Itu bagian yang mana?"
        },
        {
          id: "makna",
          node: "3 dari 4 bagian",
          need: 1,
          groups: [["tiga dari empat", "3 dari 4", "tiga potong dari", "hampir semua", "kurang satu potong", "sisa satu"]],
          ask: "Jadi 3/4 itu kalau diomongin pake kalimat biasa, bunyinya gimana Kak?"
        }
      ],
      chips: ["satu martabak", "dipotong", "sama besar", "angka bawah", "total potongan", "angka atas", "yang diambil", "jadi"],
      sampleHalf: "Pecahan itu kue yang dipotong-potong, 3/4 itu tiga potong.",
      sampleFull: "Mulai dari satu martabak utuh, terus dipotong jadi empat bagian yang sama besar biar adil. Angka bawah itu total semua potongannya, ada empat. Angka atas itu yang diambil, tiga potong. Jadi 3/4 artinya tiga dari empat bagian, hampir semua, sisa satu potong doang.",
      transfer: {
        q: "Oke tes terakhir: kamu sama 3 temanmu patungan beli satu pizza, dibagi rata. Bagianmu itu pecahan berapa, dan kenapa? Jelasin ya, jangan cuma angka.",
        need: 2,
        groups: [
          ["seperempat", "1/4", "satu per empat", "satu dari empat"],
          ["empat orang", "berempat", "dibagi empat", "sama besar", "sama rata", "totalnya empat", "ada empat"]
        ],
        nudge: "Hitung orangnya dulu Kak, terus ingat: angka bawah itu total potongan, angka atas yang kamu ambil."
      }
    },
    {
      id: "warung",
      emoji: "🏪",
      title: "Kenapa harga cabai naik-turun?",
      subject: "IPS · Penawaran & Permintaan",
      adikOpen: "Kak, kemarin cabai di warung murah, sekarang mahal banget. Yang ngatur harganya siapa sih? Jelasin kayak cerita aja.",
      links: [
        {
          id: "pasokan",
          node: "Cabai yang tersedia sedikit/banyak",
          need: 2,
          groups: [
            ["cabai", "stok", "barang", "panen", "pasokan", "persediaan"],
            ["sedikit", "langka", "gagal panen", "musim hujan", "busuk", "banyak", "melimpah", "panen raya"]
          ],
          ask: "Di pasar, cabainya lagi banyak atau sedikit? Itu ngaruh nggak?"
        },
        {
          id: "pembeli",
          node: "Pembeli tetap butuh",
          need: 1,
          groups: [["pembeli", "orang butuh", "tetap beli", "butuh", "pengen", "permintaan", "yang beli", "ibu-ibu", "warung makan"]],
          ask: "Kalau cabai lagi langka, orang-orang berhenti makan sambal nggak?"
        },
        {
          id: "rebutan",
          node: "Rebutan barang yang sedikit",
          need: 1,
          groups: [["rebutan", "berebut", "saingan", "lomba", "siapa cepat", "berani bayar", "mau bayar lebih", "tawar", "naik sendiri"]],
          ask: "Kalau yang butuh banyak tapi barangnya sedikit, yang terjadi di pasar apa?"
        },
        {
          id: "harga-naik",
          node: "Harga naik",
          need: 1,
          groups: [["harga naik", "jadi mahal", "makin mahal", "naik harganya", "dinaikkan", "jual lebih mahal", "harga tinggi"]],
          ask: "Terus penjualnya ngapain? Harganya digimanain?"
        },
        {
          id: "kebalikan",
          node: "Panen raya → harga turun",
          need: 2,
          groups: [
            ["panen raya", "panen banyak", "melimpah", "stok banyak", "barang banyak", "cabai banyak"],
            ["harga turun", "jadi murah", "makin murah", "turun harganya", "obral", "nggak laku", "tidak laku"]
          ],
          ask: "Kebalikannya gimana Kak? Kalau panennya lagi banyak banget, harganya kenapa?"
        }
      ],
      chips: ["gagal panen", "stok sedikit", "pembeli tetap butuh", "rebutan", "harga naik", "panen raya", "harga turun", "karena"],
      sampleHalf: "Harga cabai naik karena cabainya lagi mahal di pasar, penjual naikin harga.",
      sampleFull: "Kalau musim hujan banyak cabai busuk, gagal panen, jadi stok cabai di pasar sedikit. Tapi pembeli tetap butuh buat sambal, warung makan juga tetap beli. Akhirnya orang rebutan barang yang sedikit itu, ada yang berani bayar lebih. Makanya penjual berani naikin harga, jadi mahal. Kebalikannya pas panen raya stok banyak banget, penjual takut nggak laku, jadi harga turun dan cabai jadi murah.",
      transfer: {
        q: "Terakhir: menjelang Lebaran harga daging ayam hampir selalu naik, padahal ayamnya nggak langka-langka amat. Pakai rantai tadi, kenapa bisa naik?",
        need: 2,
        groups: [
          ["banyak yang beli", "pembeli naik", "permintaan naik", "semua masak", "butuh banyak", "yang beli nambah", "orang belanja"],
          ["rebutan", "berani bayar", "harga naik", "jadi mahal", "penjual naikin", "stok nggak nambah", "stok tetap", "barang segitu-gitu aja"]
        ],
        nudge: "Ingat dua sisi rantainya Kak: barangnya segitu-gitu aja, tapi sisi pembelinya berubah gimana?"
      }
    }
  ];

  function normalize(text) {
    return " " + String(text || "")
      .toLowerCase()
      .replace(/[.,!?;:"'()\-_/\\]/g, " ")
      .replace(/\s+/g, " ")
      .trim() + " ";
  }

  function groupHit(norm, group) {
    for (var i = 0; i < group.length; i++) {
      if (norm.indexOf(group[i].toLowerCase()) !== -1) return true;
    }
    return false;
  }

  function linkLit(norm, link) {
    var hits = 0;
    for (var i = 0; i < link.groups.length; i++) {
      if (groupHit(norm, link.groups[i])) hits++;
    }
    return hits >= link.need;
  }

  function hasConnective(norm) {
    for (var i = 0; i < CONNECTIVES.length; i++) {
      if (norm.indexOf(" " + CONNECTIVES[i] + " ") !== -1 ||
          norm.indexOf(" " + CONNECTIVES[i]) !== -1) return true;
    }
    return false;
  }

  // Analyze the learner's cumulative explanation for one concept.
  // Returns lit link ids, the earliest missing link, and whether the
  // explanation actually connects ideas (vs. keyword listing).
  function analyze(concept, cumulativeText) {
    var norm = normalize(cumulativeText);
    var lit = [], missing = null;
    concept.links.forEach(function (link) {
      if (linkLit(norm, link)) lit.push(link.id);
      else if (!missing) missing = link;
    });
    var words = norm.trim() ? norm.trim().split(" ").length : 0;
    return {
      lit: lit,
      missing: missing,
      complete: !missing,
      connected: hasConnective(norm) && words >= 12,
      wordCount: words
    };
  }

  function analyzeTransfer(concept, text) {
    var norm = normalize(text);
    var t = concept.transfer, hits = 0;
    t.groups.forEach(function (g) { if (groupHit(norm, g)) hits++; });
    return { hits: hits, need: t.need, passed: hits >= t.need };
  }

  var api = {
    CONCEPTS: CONCEPTS,
    CONNECTIVES: CONNECTIVES,
    normalize: normalize,
    analyze: analyze,
    analyzeTransfer: analyzeTransfer
  };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.ExplainBack = api;
})(typeof window !== "undefined" ? window : globalThis);
