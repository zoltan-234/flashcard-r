// Alapadatok: témakörök és a 2025–26-os tételsor. A kártyák és összefoglalók részenként külön fájlban vannak (I.js, II.js, …).
// Kártya: { id, tetel, type: "term" | "image", front, back, img?, num? }
window.ANAT = { topics: [], tetelek: [], images: {}, cards: [], notes: {} };

ANAT.topics = [
  { id: "I", name: "I. Fej-nyak: csontok, ízületek, izmok, zsigerek" },
  { id: "II", name: "II. Az idegrendszer macroscopiája" },
  { id: "III", name: "III. Az idegrendszer finomszerkezete és az érzékszervek" },
  { id: "IV", name: "IV. Testszelet anatómia" }
];

ANAT.tetelek = [
  ["I", 1, "Basis cranii externa"],
  ["I", 2, "Basis cranii interna"],
  ["I", 3, "Norma frontalis et lateralis"],
  ["I", 4, "Az arckoponya csontjai"],
  ["I", 5, "Os temporale"],
  ["I", 6, "Os frontale, os ethmoidale. A koponya Rtg-anatómiája"],
  ["I", 7, "Os occipitale, os parietale. Az újszülött koponya jellegzetességei. Kutacsok, varratok"],
  ["I", 8, "Os sphenoidale"],
  ["I", 9, "A fossa pterygopalatina anatómiája"],
  ["I", 10, "A fossa infratemporalis anatómiája"],
  ["I", 11, "A csontos orrüreg. Paranasalis sinusok anatómiája"],
  ["I", 12, "Mandibula és maxilla és az os hyoideum"],
  ["I", 13, "Az orbita és a csontos szájpadlás"],
  ["I", 14, "Articulatio temporomandibularis, atlantooccipitalis és atlantoaxialis"],
  ["I", 15, "A rágóizmok"],
  ["I", 16, "Mimikai izmok"],
  ["I", 17, "Felületes nyakizmok és a nyaki fasciarendszer"],
  ["I", 18, "A nyaki izomháromszögek"],
  ["I", 19, "Mély nyakizmok és suboccipitalis izmok"],
  ["I", 20, "Regio infraorbitalis et buccalis határai és képletei"],
  ["I", 21, "Regio parotideomasseterica határai és képletei"],
  ["I", 22, "Regio submandibularis határai és képletei"],
  ["I", 23, "Regio sublingualis határai és képletei"],
  ["I", 24, "Trigonum caroticum (Regio carotica) határai és képletei"],
  ["I", 25, "Regio colli mediana határai és képletei"],
  ["I", 26, "A trigonum omotrapezoideum és omoclaviculare határai és képletei"],
  ["I", 27, "Fossa scalenotrachealis, a para- és retropharyngealis térség anatómiája"],
  ["I", 28, "Az arteria carotis communis anatómiája, az arteria carotis externa és interna ágrendszere"],
  ["I", 29, "Az arteria subclavia anatómiája és ágrendszere"],
  ["I", 30, "A fej-nyak tájékainak vénás elvezetése"],
  ["I", 31, "A fej nyirokútjai és a nyaki szervek nyirokelvezetése"],
  ["I", 32, "A branchialis apparatus kialakulása, fejlődése"],

  ["II", 1, "A központi idegrendszert ellátó artériák, vénák és dura-sinusok. A vér-agy gát"],
  ["II", 2, "Az agyhártyák anatómiája, vérellátása, beidegzése és szövettana. Az agyi és gerincvelői subarachnoidealis tér"],
  ["II", 3, "Az agykamrák és plexus choroideusok anatómiája"],
  ["II", 4, "A liquor cerebrospinalis termelődésének és keringésének anatómiai alapjai. Cisternák anatómiája"],
  ["II", 5, "A gerincvelő anatómiája, burkai és vérellátása"],
  ["II", 6, "Az agykéreg lebenyei, tekervények és barázdák funkcionális anatómiája, a neocortex vérellátása. Brodmann-féle areák"],
  ["II", 7, "A kisagy anatómiája, szövettani szerkezete és összeköttetései. A kisagy szerepe a mozgás szabályozásában"],
  ["II", 8, "A thalamus és metathalamus szerkezete, magrendszerei és főbb összeköttetései"],
  ["II", 9, "A nuclei basales anatómiája, csoportosítása, vérellátása"],
  ["II", 10, "Az agyféltekék fehérállománya: asszociációs és commissuralis rostrendszerek. A capsula interna szerkezete"],
  ["II", 11, "A limbikus rendszer anatómiája és a Papez-féle gyűrű. Az amygdala és kapcsolatai"],
  ["II", 12, "A hippocampus szerkezete és kapcsolatai"],
  ["II", 13, "A szaglórendszer neuroanatómiája és szövettana"],
  ["II", 14, "A sympathicus idegrendszer perifériás részének anatómiai leírása (ganglionok, plexusok és idegek)"],
  ["II", 15, "A parasympathicus idegrendszer perifériás részének anatómiai leírása (ganglionok, plexusok és idegek)"],
  ["II", 16, "Plexus cervicalis és ellátási területe"],
  ["II", 17, "A nervus oculomotorius, nervus trochlearis és nervus abducens agytörzsi magjai és perifériás ágrendszere"],
  ["II", 18, "A nervus trigeminus agytörzsi magrendszere és a trigeminothalamikus projekciók"],
  ["II", 19, "A nervus trigeminus perifériás ágrendszere"],
  ["II", 20, "A nervus facialis agytörzsi magjai és perifériás ágrendszere"],
  ["II", 21, "A nervus glossopharyngeus, a nervus vagus agytörzsi magjai és perifériás ágrendszerük"],
  ["II", 22, "A nervus accessorius és nervus hypoglossus agytörzsi magjai és perifériás ágrendszerük"],

  ["III", 1, "A perifériás idegek, receptorok, effektorok és az érző ganglionok szövettani szerkezete"],
  ["III", 2, "A gerincvelői szelvény, vegetatív reflexívvel"],
  ["III", 3, "A gerincvelő fehérállományának rendszertana (felszálló, leszálló és interszegmentális pályák)"],
  ["III", 4, "A gerincvelő szürkeállományának rendszertana (neurontípusok, transzmitterek, magok és Rexed-laminák)"],
  ["III", 5, "A proprioceptív és a flexor-, keresztezett extenzor reflexek anatómiája. A gamma-hurok"],
  ["III", 6, "A nyúltvelő finomszerkezete (magok és pályák)"],
  ["III", 7, "A híd finomszerkezete (magok és pályák)"],
  ["III", 8, "A középagy finomszerkezete (magok és pályák)"],
  ["III", 9, "A nuclei basales transzmitterei, összeköttetései és szerepe a mozgás szabályozásában"],
  ["III", 10, "A hypothalamus magrendszerei és összeköttetései. A neurosecretio és a neuroendocrin szabályozás anatómiai alapjai"],
  ["III", 11, "A központi idegrendszer fejlődése és szerveződése, a paleo-, az archi- és a neocortex evolutioja"],
  ["III", 12, "A neocortex szövettani szerkezete, sejttípusai, afferensei, efferensei és transzmitterei. A neocorticalis modul"],
  ["III", 13, "A mozgató pályák anatómiája, a corticospinalis és corticonuclearis pályák szerveződése"],
  ["III", 14, "A tractus spinothalamicus eredete, gerincvelői és agytörzsi lokalizációja, thalamikus végződései és thalamocorticalis projekciója"],
  ["III", 15, "A fájdalom neuroanatómiai vonatkozásai"],
  ["III", 16, "A hátsó kötegi felszálló pályák és a lemniscus medialis rendszere, somatotopiája és projekciói"],
  ["III", 17, "A szem ínhártyája, érhártyája és törőközegei. A cornea reflex. A csarnokvíz termelődése és felszívódása"],
  ["III", 18, "A retina anatómiája és szövettana. A retina vérellátása"],
  ["III", 19, "A pupilla fényreflexíve, accomodatio reflexíve"],
  ["III", 20, "A látópálya neuroanatómiája, a látótér reprezentációja. Látótérkiesések"],
  ["III", 21, "A szemmozgások idegrendszeri szabályozása (horizontális és vertikális tekintés pályái)"],
  ["III", 22, "A szem járulékos készülékei: szemhéjak, könnykészülék és a külső szemizmok"],
  ["III", 23, "Az orbita topográfiája. A látószerv fejlődése"],
  ["III", 24, "A külsőfül és a dobüreg anatómiája, szövettana és fejlődése"],
  ["III", 25, "A csontos és hártyás labyrinthus szerkezete és fejlődése. Fundus meatus acustici interni"],
  ["III", 26, "A maculák, cristák és a Corti-féle szerv finomszerkezete"],
  ["III", 27, "A hallópálya és a vestibularis pályarendszerek neuroanatómiája"],

  ["IV", 1, "A fej metszetanatómiája a centrum semiovale szintjében"],
  ["IV", 2, "A fej metszetanatómiája a sinus frontalis magasságában: nuclei basales"],
  ["IV", 3, "A fej metszetanatómiája a lamina cribrosa felett: orbita, mesencephalon a colliculus superior magasságában"],
  ["IV", 4, "A fej metszetanatómiája a fossa hypophysealis szintjében: orbita, cavum nasi, pons"],
  ["IV", 5, "A fej metszetanatómiája a sinus sphenoidalis magasságában: cavum nasi, fossa temporalis, auris interna, pons"],
  ["IV", 6, "A fej metszetanatómiája az articulatio temporomandibularis szintjében: cavum nasi, fossa infratemporalis, medulla oblongata"],
  ["IV", 7, "A fej és a nyak metszetanatómiája a C1 csigolya szintjében: cavum oris, medulla spinalis, glandula parotidea, nyakizmok"],
  ["IV", 8, "A fej és a nyak metszetanatómiája az arteria carotis communis oszlása felett: cavum oris, glandula submandibularis, nyakizmok"],
  ["IV", 9, "A nyak metszetanatómiája a cartilago thyroidea felső szarvának szintjében: gége, nyakizmok"],
  ["IV", 10, "A nyak metszetanatómiája a hangszalagok szintjében: gége, nyakizmok"],
  ["IV", 11, "A nyak metszetanatómiája a cartilago cricoidea szintjében: gége, nyakizmok"],
  ["IV", 12, "A nyak metszetanatómiája az apertura thoracis superior közelében"]
].map(([topic, n, title]) => ({ id: `${topic}/${n}`, topic, title }));

// Segéd a részfájloknak: tömör kártyamegadás.
// ANAT.add("II/1", [["Előlap", "hátlap sor 1\nsor 2"], ...])
// ANAT.addImage("II/1", "kepkulcs", "img/fajl.png", "Ábra címe", ["1-es neve", "2-es neve", ...])
ANAT.add = (tetel, pairs) => {
  const pre = tetel.replace("/", "-");
  pairs.forEach(([front, back], i) => ANAT.cards.push({ id: `${pre}-c${String(i + 1).padStart(2, "0")}`, tetel, type: "term", front, back }));
};
ANAT.addImage = (tetel, key, src, title, labels) => {
  ANAT.images[key] = { src, title };
  // labels: tömb (1-től számozva) vagy objektum { "szám": "név" }
  const entries = Array.isArray(labels) ? labels.map((n, i) => [String(i + 1), n]) : Object.entries(labels);
  entries.forEach(([num, name]) => {
    if (!name) return;
    ANAT.cards.push({ id: `${key}-${num}`, tetel, type: "image", img: key, num, front: "", back: name });
  });
};
