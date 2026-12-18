// III. rész — forrás: a csatolt PDF (lásd megfeleltetes.md)

// ---------- III/1 Perifériás idegek, receptorok, effektorok, érződúcok szövettana (PDF 272–274) ----------
ANAT.add("III/1", [
  ["Neurontípusok a nyúlványok száma szerint", "apoláris (fejlődés kezdetén)\nunipoláris (pl. retina amakrin sejt)\nbipoláris (pl. ganglion vestibulare)\npseudounipoláris (pl. érződúcok)\nmultipoláris (pl. Betz-féle pyramissejt)"],
  ["Perikaryon jellemzői", "nagy sejtmag\nNissl-szemcsék (tigroid rögök)\nszemcsés vesiculák (ingerületátvivő anyagok)"],
  ["Axon jellemzői", "axondombbal ered, nincs benne Nissl-szemcse\nkezdeti szakasza az ingerület kiindulási helye\nvaricositasok, végfácskák (telodendron)"],
  ["Velőshüvely a KIR-ben és a periférián", "KIR: oligodendroglia, egy sejt több axont is behüvelyez\nperiféria: Schwann-sejt, egy internodium = egy Schwann-sejt\na hüvelyt Ranvier-befűződések szakítják meg"],
  ["Velőtlen rostok", "nincs velőshüvely, de van Schwann-sejt\negy Schwann-sejt több rostot ölel körül, nem tekeredik rájuk\nfőleg a perifériás vegetatív idegrendszerben"],
  ["Perifériás ideg kötőszöveti burkai", "paraneurium: laza kötőszövet, a környezethez rögzít\nepineurium: zsírsejtek, kollagénnyalábok, egybefogja a kötegeket\nperineurium: koncentrikus lemezek + laphám, diffúziós gát\nendoneurium: laza rostos kötőszövet, erek"],
  ["Exteroceptorok", "szabad idegvégződés (nociceptor)\nMeissner-féle tapintótest\nVater–Pacini-féle lamellás test\nRuffini-végződés"],
  ["Meissner-féle tapintótest", "az epidermis papilláiban\n5–10 egymáson fekvő sejt, kötőszöveti tok\na dendrit kanyarogva varicositasokat képez"],
  ["Vater–Pacini-féle lamellás test", "kötőszöveti tok, külső lamellás és belső hengeres rész\n50–60 réteg lapos sejt\nnyomást és vibrációt érzékel\nextero- és interoceptor is (pl. pancreasban)"],
  ["Ruffini-végződés", "az idegvégződést orsó alakban gliasejtek veszik körül, kötőszöveti tokkal\ndermisben, subcutisban\ninteroceptorként is előfordul"],
  ["Golgi–Mazzoni-test", "interoceptor, a Vater–Pacini-testhez hasonló, de kisebb\ninak tapadásánál, ízületi tokokban\nfeszülést érzékel"],
  ["Izomorsó felépítése", "a perimysiumban, tokban kb. 10 intrafusalis rost\nmaglánc-rost: vékony, magok sorban\nmagzsák-rost: szélesebb, magok középen"],
  ["Izomorsó idegvégződései", "anulospiralis végződés: az izomnyúlást érzékeli\nfaágszerű (virágcsokor) végződés: feszülést érzékel\ngamma-rostok: az intrafusalis rostok végén, az érzékenységet állítják"],
  ["Ínorsó", "az ín izomközeli részén\nfeszülésre érzékeny"],
  ["Effektorok típusai", "neurohormonális végződés\nideg–izom kapcsolat (simaizom, motoros véglemez)\nneuroglanduláris synapsis"],
  ["Motoros véglemez", "harántcsíkolt izomban, transzmitter: acetilkolin\naz idegrost az izom felszínén elágazik, megvastagodásokkal végződik\nsarcolemma-behúzódások, a lamina basalis megmarad"],
  ["Gerincvelői érződúc szövettana", "a canalis intervertebralisban, durahüvelyben\npseudounipoláris sejtek (A-sejtek: szomatikus, D-sejtek: zsigeri afferens)\nA, B, C rostok, satellitasejtek, rácsrostok"],
  ["Vegetatív dúc szövettana", "multipoláris sejtek, elszórt satellitasejtek\nkevés velős, sok velőtlen rost"],
  ["Mely agyideg-érződúcokban vannak bipoláris neuronok?", "ganglion spirale\nganglion vestibulare"]
]);

ANAT.notes["III/1"] = `
<section>
  <h3>1. Neuron és idegrost</h3>
  <p>Perikaryon (Nissl-szemcsék) · dendritek · axon (axondomb, nincs Nissl). Velőshüvely: KIR-ben oligodendroglia, periférián Schwann-sejt; Ranvier-befűződések.</p>
  <p>Burkok kívülről befelé: <b>paraneurium → epineurium → perineurium (diffúziós gát) → endoneurium</b>.</p>
</section>
<section>
  <h3>2. Receptorok</h3>
  <table>
    <tr><th>Típus</th><th>Példák</th></tr>
    <tr><td>exteroceptor</td><td>szabad idegvégződés, Meissner, Vater–Pacini, Ruffini</td></tr>
    <tr><td>interoceptor</td><td>Golgi–Mazzoni, Ruffini, Vater–Pacini</td></tr>
    <tr><td>proprioceptor</td><td>izomorsó (anulospiralis + faágszerű végződés, gamma-rost), ínorsó</td></tr>
  </table>
</section>
<section>
  <h3>3. Effektorok, dúcok</h3>
  <p>Motoros véglemez (acetilkolin), simaizom-végződés, neuroglanduláris és neurohormonális végződés. Érződúc: pseudounipoláris sejtek + satellitasejtek; vegetatív dúc: multipoláris sejtek.</p>
</section>`;

// ---------- III/2 Gerincvelői szelvény, vegetatív reflexív (PDF 275, 229–231) ----------
ANAT.add("III/2", [
  ["Gerincvelői szelvény (segmentum spinale)", "a gerincvelő azon szakasza, amelyből egy pár nervus spinalis ered\nanatómiai és funkcionális egység"],
  ["Gerincvelői szelvények száma", "31 szelvény, 31 pár ideg:\n8 cervicalis\n12 thoracalis\n5 lumbalis\n5 sacralis\n1 coccygealis"],
  ["Gerincvelői idegek kilépése", "a megfelelő csigolya alatti foramen intervertebraléban (T1-től)\nC1: az atlas és az os occipitale között\nC8: a C7 csigolya alatt"],
  ["Nervus spinalis ágai", "ramus anterior\nramus posterior\nramus meningeus\n(rami communicantes albus et griseus a ganglion paravertebrale felé)"],
  ["Rami anteriores által képzett fonatok", "plexus cervicalis: C1–4\nplexus brachialis: C5–T1\nplexus lumbalis: T12–L3/4\nplexus sacralis: L4–S4"],
  ["Vegetatív (sympathicus) reflexív efferens szára", "praeganglionaris neuron: cornu laterale (nucleus intermediolateralis)\n→ radix anterior → ramus communicans albus\n→ ganglion paravertebrale: postganglionaris neuron\n→ ramus communicans griseus → nervus spinalis → effektor"],
  ["Vegetatív reflexív afferens szára", "zsigeri érzőrost, sejtteste a ganglion spinaléban\na radix posteriorral lép a gerincvelőbe"]
]);

ANAT.addImage("III/2", "gv-szelveny", "img/gerincveloi-szelveny.jpg", "Gerincvelői szelvény", [
  "funiculus posterior",
  "funiculus lateralis",
  "funiculus anterior",
  "cornu posterius",
  "cornu laterale",
  "cornu anterius",
  "canalis centralis"
]);

ANAT.notes["III/2"] = `
<section>
  <h3>Gerincvelői szelvény</h3>
  <p>31 szelvény (8 C, 12 T, 5 L, 5 S, 1 Co). A nervus spinalis ágai: ramus anterior, posterior, meningeus.</p>
  <figure><img src="img/gerincveloi-szelveny.jpg" alt="Gerincvelői szelvény vegetatív reflexívvel"><figcaption>Gerincvelői szelvény (a számozott részek a képkártyákon)</figcaption></figure>
  <p class="key">Sympathicus út: cornu laterale → radix anterior → ramus communicans <b>albus</b> → ganglion paravertebrale → ramus communicans <b>griseus</b> → nervus spinalis</p>
</section>`;

// ---------- III/3 Gerincvelő fehérállománya (PDF 276–290) ----------
ANAT.add("III/3", [
  ["Gerincvelő fehérállományának kötegei", "funiculus posterior\nfuniculus lateralis\nfuniculus anterior"],
  ["Kahler-szabály", "a fel- és leszálló pályákon belül azok a rostok vannak legkívül, amelyeknek a leghosszabb utat kell megtenniük a gerincvelőben"],
  ["Hol kereszteződnek a gerincvelői pályák?", "commissura alba anterior"],
  ["Felszálló pályák", "fasciculus gracilis (Goll), fasciculus cuneatus (Burdach)\ntractus spinothalamicus lateralis et anterior\ntractus spinocerebellaris posterior (Flechsig) et anterior (Gowers)\ntractus spinoolivaris, spinoreticularis, spinotectalis, spinocervicalis"],
  ["Leszálló pályák", "tractus corticospinalis lateralis et anterior\ntractus rubrospinalis (Monakow)\ntractus reticulospinalis\ntractus vestibulospinalis\ntractus tectospinalis\ntractus olivospinalis\nfasciculus longitudinalis medialis\ntractus raphespinalis, hypothalamospinalis"],
  ["Intersegmentalis pályák", "fasciculus proprius\nfasciculus septomarginalis (Flechsig-féle ovális mező, mellkasi)\nPhilippe–Gombault-háromszög (sacralis)\nfasciculus interfascicularis (Schultze-féle vesszőnyaláb, nyaki)\nLissauer-köteg (tractus dorsolateralis)"],
  ["Lissauer-köteg (tractus dorsolateralis)", "a hátsó szarv csúcsa és a fila radicularia posteriora között\nbelépő rostok 1–3 szelvényt fel- és leszállnak\nnagy része a lamina I–II neuronjaiból ered"],
  ["Fasciculus gracilis (Goll) és cuneatus (Burdach)", "gracilis: medialisan, az alsó testfél\ncuneatus: lateralisan, a felső testfél (felső mellkasi szakasztól)\nkeresztezetlenek, epikritikus érzés és tudatos mélyérzés\nnucleus gracilisben és cuneatusban végződnek"],
  ["Hátsó kötegi rendszer által vezetett érzések", "epikritikus érzés: finom tapintás, nyomás, vibráció\nkét-pont-diszkrimináció\nsúlyérzés\ntudatosuló helyzetérzés (proprioceptio)"],
  ["Tractus spinothalamicus lateralis", "fájdalom- és hőérzés\n2. neuron: hátsó szarv I., IV–V. (VII–VIII.) lamina\ncommissura albában kereszteződik, az ellenoldali oldalsó kötegben fel\nalsó testfél rostjai lateralisan és hátul"],
  ["Tractus spinothalamicus anterior", "durva tapintás és nyomás\ncommissura albában kereszteződik, az ellenoldali elülső kötegben fel"],
  ["Lateralis chordotomia", "az oldalsó köteget a ligamentum denticulatum előtt vágják át\na tractus spinothalamicus lateralis megszakítása gyógyíthatatlan fájdalomnál"],
  ["Tractus spinocerebellaris posterior (Flechsig)", "keresztezetlen\n2. neuron: nucleus dorsalis (Clarke–Stilling, Th9–L3)\npedunculus cerebellaris inferior, moharostok\nalsó testfél; felső megfelelője a tractus cuneocerebellaris"],
  ["Tractus spinocerebellaris anterior (Gowers)", "keresztezett (commissura alba)\n2. neuron: hátsó szarv basisa (L4–S3), nem a Clarke-mag\npedunculus cerebellaris superior, moharostok\nfelső megfelelője a tractus spinocerebellaris rostralis"],
  ["Tractus cuneocerebellaris", "keresztezetlen, felső testfél\nnucleus cuneatus accessorius\nfibrae arcuatae externae dorsales → pedunculus cerebellaris inferior"],
  ["Tractus spinoolivaris", "keresztezett\nnuclei olivares accessorii → kúszórostok az ellenoldali palaeocerebellumba (kétszer keresztezett)"],
  ["Tractus corticospinalis", "a motoros kéreg (area 4, 6) V. rétegének pyramissejtjei\nlateralis: decussatio pyramidumban kereszteződik (70–90%), oldalsó köteg\nanterior: keresztezetlenül az elülső kötegben, a szelvényben a commissura albában kereszteződik\nfőleg a VI–VII. lamina interneuronjain végződik"],
  ["Tractus tectospinalis", "colliculus superior\nkeresztezett (decussatio tegmenti dorsalis, Meynert)\nelülső köteg, főleg a felső 4 nyaki szelvény\nfejfordítás fény- vagy hanginger után"],
  ["Tractus rubrospinalis (Monakow)", "nucleus ruber nagysejtes része\nkeresztezett (decussatio tegmenti ventralis, Forel)\noldalsó köteg, a corticospinalis előtt\na hajlítóizmok tónusát fokozza"],
  ["Tractus vestibulospinalis", "nucleus vestibularis lateralis (Deiters)\nkeresztezetlen, elülső köteg\naz azonos oldali feszítőizmok tónusát fokozza (testtartás a gravitációval szemben)"],
  ["Tractus reticulospinalis", "ventralis (pontoreticularis): hídi formatio reticularis, keresztezetlen, elülső köteg\nlateralis (bulboreticularis): nucleus reticularis gigantocellularis, oldalsó köteg\na VII–VIII. lamina interneuronjain végződik"],
  ["Fasciculus longitudinalis medialis a gerincvelőben", "csak a nyaki szelvényekben\nnucleus vestibularis medialis és nucleus interstitialis eredetű\na szem- és fejmozgást hangolja össze"],
  ["Tractus raphespinalis", "nucleus raphe magnus\na substantia gelatinosa sejtjein végződik\na spinothalamicus neuronokat gátolja (fájdalomcsillapítás)"],
  ["Tractus hypothalamospinalis", "hypothalamusból\na thoracolumbalis sympathicus és sacralis parasympathicus neuronokhoz"],
  ["Paresis és plegia", "paresis: részleges, csökkent izomerő\nplegia (paralysis): az akaratlagos mozgás teljes megszűnése\nmotoneuron-sérülés: flaccid (petyhüdt) bénulás"]
]);

ANAT.notes["III/3"] = `
<section>
  <h3>1. Szabályok</h3>
  <ul>
    <li><b>Kahler-szabály:</b> a leghosszabb utat megtevő rostok vannak legkívül.</li>
    <li>Keresztezés: commissura alba anterior.</li>
  </ul>
</section>
<section>
  <h3>2. Felszálló pályák</h3>
  <table>
    <tr><th>Pálya</th><th>Köteg</th><th>Kereszteződik?</th><th>Minőség</th></tr>
    <tr><td>fasciculus gracilis, cuneatus</td><td>posterior</td><td>nem</td><td>epikritikus, tudatos mélyérzés</td></tr>
    <tr><td>spinothalamicus lateralis</td><td>lateralis</td><td>igen</td><td>fájdalom, hő</td></tr>
    <tr><td>spinothalamicus anterior</td><td>anterior</td><td>igen</td><td>durva tapintás, nyomás</td></tr>
    <tr><td>spinocerebellaris posterior (Flechsig)</td><td>lateralis</td><td>nem</td><td>nem tudatos mélyérzés</td></tr>
    <tr><td>spinocerebellaris anterior (Gowers)</td><td>lateralis</td><td>igen</td><td>nem tudatos mélyérzés</td></tr>
  </table>
</section>
<section>
  <h3>3. Leszálló pályák</h3>
  <table>
    <tr><th>Pálya</th><th>Eredet</th><th>Hatás</th></tr>
    <tr><td>corticospinalis</td><td>area 4, 6</td><td>akaratlagos, finom mozgás</td></tr>
    <tr><td>rubrospinalis</td><td>nucleus ruber</td><td>flexortónus ↑</td></tr>
    <tr><td>vestibulospinalis</td><td>Deiters-mag</td><td>extensortónus ↑</td></tr>
    <tr><td>tectospinalis</td><td>colliculus superior</td><td>fejfordítási reflex</td></tr>
    <tr><td>reticulospinalis</td><td>formatio reticularis</td><td>serkentés/gátlás</td></tr>
    <tr><td>raphespinalis</td><td>nucleus raphe magnus</td><td>fájdalomgátlás</td></tr>
  </table>
</section>`;

// ---------- III/4 Gerincvelő szürkeállománya, Rexed-laminák (PDF 291–295) ----------
ANAT.add("III/4", [
  ["Gerincvelői neurontípusok az axon lefutása szerint", "radicularis neuron: axonja a radix anterioron lép ki\nfunicularis neuron: axonja a fehérállományban pályát képez\ninterneuron: teste és axonja is a szürkeállományban"],
  ["Rexed-laminák száma és a szürkeállomány részei", "10 lamina\ncornu posterius, cornu laterale (csak thoracalisan), cornu anterius"],
  ["Lamina I.", "zona marginalis\nintersegmentalis pályák"],
  ["Lamina II.", "substantia gelatinosa (Rolandi)\napró, sűrű interneuronok\na tractus spinothalamicus neuronjait gátolja: fájdalomgátlás\ntranszmitter: GABA"],
  ["Lamina III–IV.", "nucleus proprius cornu posterioris\nfunicularis neuronok\na tractus spinothalamicus legtöbb neuronja innen ered"],
  ["Lamina V–VI.", "basis cornu posterioris (a hátsó szarv töve)\nközépnagy inter- és funicularis neuronok\ntractus spinothalamicus"],
  ["Lamina VII. magjai", "zona intermedia\nnucleus thoracicus dorsalis (Clarke, Th9–L3)\nnucleus intermediolateralis (Th1–L3, sympathicus)\nnucleus intermediomedialis (Th1–L3, sympathicus)\nnuclei parasympathici sacrales\nRenshaw-sejtek"],
  ["Lamina VIII.", "nucleus commissuralis (Lenhossék)\naz elülső szarv medialis része\naxonjai a commissura alba anteriorban kereszteződnek"],
  ["Lamina IX.", "az elülső szarv nagy része\nDeiters-féle alfa-motoneuronok (munkaizom)\ngamma-motoneuronok (izomorsó)\nnucleus phrenicus (C4), nucleus accessorius, Onuf-mag (gátizmok)"],
  ["Motoneuronok somatotopiája az elülső szarvban", "extensorok: ventralisan\nflexorok: dorsalisan\ntörzsizmok: legmedialisabban\nproximalis végtagizmok: lateralisabban\ndistalis végtagizmok: leglateralisabban"],
  ["Lamina X.", "substantia grisea centralis a canalis centralis körül\nkis, többnyire intersegmentalis neuronok"],
  ["Gerincvelői transzmitterek", "spinalis dúc pseudounipoláris neuronja: glutamát (serkentő)\nvegetatív neuronok: acetilkolin (serkentő)\nalfa- és gamma-motoneuron: acetilkolin (serkentő)\nRenshaw-sejt: glicin (gátló)\nsubstantia gelatinosa: GABA (gátló)"],
  ["Renshaw-sejt", "a lamina VII. interneuronja, glicinerg, gátló\na motoneuron collateralisa serkenti, és visszagátolja azt a motoneuront"]
]);

ANAT.notes["III/4"] = `
<section>
  <h3>Rexed-laminák</h3>
  <table>
    <tr><th>Lamina</th><th>Név / tartalom</th></tr>
    <tr><td>I.</td><td>zona marginalis</td></tr>
    <tr><td>II.</td><td>substantia gelatinosa – fájdalomgátlás (GABA)</td></tr>
    <tr><td>III–IV.</td><td>nucleus proprius – spinothalamicus neuronok</td></tr>
    <tr><td>V–VI.</td><td>basis cornu posterioris</td></tr>
    <tr><td>VII.</td><td>zona intermedia: Clarke-mag, intermediolateralis/-medialis, sacralis parasympathicus, Renshaw-sejtek</td></tr>
    <tr><td>VIII.</td><td>nucleus commissuralis</td></tr>
    <tr><td>IX.</td><td>alfa- és gamma-motoneuronok, phrenicus-mag, Onuf-mag</td></tr>
    <tr><td>X.</td><td>substantia grisea centralis</td></tr>
  </table>
  <p class="key">Elülső szarv: extensor ventralisan, flexor dorsalisan; törzs medialisan, distalis végtag leglateralisabban.</p>
</section>`;

// ---------- III/5 Proprioceptív és flexor–keresztezett extensor reflex, gamma-hurok (PDF 295–302) ----------
ANAT.add("III/5", [
  ["Reflexív részei", "receptor\nafferens szár (spinalis dúc pseudounipoláris neuronja)\n(központ)\nefferens szár\neffektor (izom, mirigy)"],
  ["Mono- és polysynapticus reflex", "monosynapticus: az afferens közvetlenül az efferens neuronon végződik\npolysynapticus: interneuron van közbeiktatva"],
  ["Proprioceptív (nyújtási) reflex", "fő funkció: az álló testhelyzet fenntartása\npl. patellareflex\nmonosynapticus"],
  ["Patellareflex reflexíve", "receptor: a musculus quadriceps femoris izomorsói (megnyúlás)\nafferens: vastag Ia rostok\nefferens: a quadricepset ellátó Deiters-féle alfa-motoneuron\neffektor: musculus quadriceps femoris\negyidejűleg a comb flexorai elernyednek"],
  ["Flexor–keresztezett extensor reflex", "idegenreflex: fájdalmas külső inger\ncél: a végtag gyors elhúzása, közben stabil testhelyzet\npolysynapticus"],
  ["Flexor–keresztezett extensor reflex íve", "receptor: a bőr fájdalom- és hőreceptorai\nafferens: vékony velős (A-delta) vagy velőtlen (C) rostok, 1–2 cm-t fel- és leszállnak\ninterneuronok a zona marginalisban és intermediában\neffektor: azonos oldali flexorok + ellenoldali extensorok"],
  ["Gamma-hurok neuronlánca", "leszálló axon\n→ gamma-motoneuron\n→ izomorsó anulospiralis receptora\n→ Ia izomérző neuron\n→ alfa-motoneuron → munkaizom"],
  ["Gamma-motoneuronok szerepe", "az izomorsó intrafusalis rostjait húzzák össze\nminél feszesebb az orsó, annál érzékenyebb a nyújtásra\na leszálló pályák így állítják be az izomorsó érzékenységét"],
  ["Dermatóma", "egy gerincvelői szelvény érzőrostjai által ellátott bőrterület\na dermatómák átfednek: egy gyökér átvágása általában nem okoz érzészavart\naz átfedés a törzsön nagyobb, mint a végtagokon"],
  ["Head-zónák", "egy bőrterület és egy belső szerv érzőneuronjai ugyanazokon az interneuronokon kapcsolnak át\na szerv fájdalma a megfelelő bőrterületre sugárzik ki"]
]);

ANAT.notes["III/5"] = `
<section>
  <h3>1. Két alapreflex</h3>
  <table>
    <tr><th></th><th>Proprioceptív (nyújtási)</th><th>Flexor–keresztezett extensor</th></tr>
    <tr><td>inger</td><td>izomnyúlás (saját izom)</td><td>fájdalom (külvilág)</td></tr>
    <tr><td>afferens</td><td>Ia rost</td><td>A-delta, C rost</td></tr>
    <tr><td>synapsis</td><td>mono</td><td>poly</td></tr>
    <tr><td>effektor</td><td>ugyanaz az izom</td><td>azonos oldali flexor + ellenoldali extensor</td></tr>
  </table>
</section>
<section>
  <h3>2. Gamma-hurok</h3>
  <p class="key">leszálló pálya → gamma-motoneuron → izomorsó (anulospiralis receptor) → Ia neuron → alfa-motoneuron → munkaizom</p>
  <p>A gamma-neuronok az izomorsó érzékenységét állítják, így a felsőbb parancsok az izom aktuális összehúzódottságához igazodnak.</p>
</section>`;

// ---------- III/6 Nyúltvelő finomszerkezete (PDF 303–312) ----------
ANAT.add("III/6", [
  ["Nyúltvelő metszetszintjei", "1. decussatio pyramidum (zárt rész)\n2. decussatio lemniscorum (zárt rész)\n3. az olivocerebellaris rostok kereszteződése (nyitott rész, IV. kamra)"],
  ["Decussatio pyramidum szintje", "a corticospinalis rostok kereszteződése a gerincvelő elülső szarvát két magoszlopra osztja\nventrolateralis: nucleus ambiguus (itt a XI. motoneuronjai)\ndorsomedialis: nucleus nervi hypoglossi\nhátsó kötegben: fasciculus és nucleus gracilis, cuneatus"],
  ["Nucleus tractus spinalis nervi trigemini a nyúltvelőben", "a hátsó szarv leglateralisabb részének folytatása\na V., VII., IX. és X. agyideg általános érző magja"],
  ["Decussatio lemniscorum", "a nucleus gracilis és cuneatus axonjai (fibrae arcuatae internae)\na nucleus nervi hypoglossitól ventralisan kereszteződnek\n→ lemniscus medialis → thalamus VPL"],
  ["Nucleus cuneatus accessorius", "a felső testfél proprioceptív rostjait fogadja\ninnen indul a tractus cuneocerebellaris"],
  ["Nucleus dorsalis nervi vagi", "a vagus parasympathicus magja (nucleus alae cinereae medialis)\na fossa rhomboideában a trigonum nervi vagit hozza létre"],
  ["Nucleus tractus solitarii", "a VII., IX. és X. agyideg zsigeri és ízérző magja\nízérző, szívből és nagyerekből jövő ingerek\nrostjai a thalamus VPM magjába"],
  ["Oliva inferior kapcsolatai", "tractus olivocerebellaris: a hilusból, kereszteződik, a pedunculus cerebellaris inferioron át, kúszórostok\nafferens: tractus spinoolivaris, tractus tegmentalis centralis (nucleus ruberből)"],
  ["Nyúltvelő agyidegmagjai", "nucleus nervi hypoglossi (XII.)\nnucleus ambiguus (IX., X., XI. motoros)\nnucleus dorsalis nervi vagi (X. parasympathicus)\nnucleus tractus solitarii (VII., IX., X. zsigeri érző)\nnucleus tractus spinalis nervi trigemini (V., VII., IX., X. általános érző)\nnuclei cochleares dorsalis et ventralis (VIII.)"],
  ["Nyúltvelő kereszteződései", "decussatio pyramidum\ndecussatio lemniscorum\ndecussatio fibrarum olivocerebellarium"],
  ["Lemniscus medialis útja", "nucleus gracilis és cuneatus → fibrae arcuatae internae → decussatio lemniscorum → thalamus VPL → Brodmann 3, 1, 2"],
  ["Lemniscus trigeminalis (ventralis és dorsalis)", "ventralis: nucleus tractus spinalis nervi trigemini, protopathiás\ndorsalis: nucleus sensorius principalis, epikritikus\nmindkettő kereszteződik → thalamus VPM"],
  ["Lemniscus lateralis", "oliva superiorból indul\ncolliculus inferiorban végződik\na hallópálya része"],
  ["Kisagyba futó agytörzsi pályák", "tractus olivocerebellaris (kúszórost)\ntractus cuneocerebellaris (moharost)\ntractus pontocerebellaris (kereszteződik, moharost)\ntractus reticulocerebellaris (nem kereszteződik, moharost)\ntractus vestibulocerebellaris (moharost)"],
  ["Tractus corticonuclearis — melyik mag milyen beidegzést kap?", "csak keresztezett: VI., VII. száj körüli része, XII.\ncsak keresztezetlen: IV. (az ideg maga kereszteződik)\nmindkettő: III., V. motoros, VII. szem körüli része, IX., X., XI."],
  ["Fasciculus longitudinalis dorsalis (Schütz)", "a hypothalamus zona medialisából\na formatio reticularison át az agyidegek vegetatív magjaihoz és a gerincvelő vegetatív neuronjaihoz"],
  ["Tractus tegmentalis centralis", "nucleus ruber → oliva inferior\na kisagy mozgásszabályozó köréhez tartozik"],
  ["Tractus nigrostriatalis", "substantia nigra → corpus striatum\ndopaminerg\nsérülése Parkinson-tüneteket okoz"],
  ["Locus coeruleus és raphe-magok felszálló rostjai", "locus coeruleus: noradrenerg (katecholaminerg), az egész kéregbe; ébrenlét, figyelem\nraphe-magok: szerotoninerg; alvás–ébrenlét"],
  ["Tractus solitariospinalis", "nucleus tractus solitarii\ngerincvelői vegetatív neuronok és a légzőizmok motoneuronjai"]
]);

ANAT.addImage("III/6", "nyv-pyr", "img/nyultvelo-decussatio-pyramidum.jpg", "Nyúltvelő – decussatio pyramidum szintje", [
  "tractus corticospinalis", "decussatio pyramidum", "tractus corticospinalis cruciatus", "nucleus gracilis", "nucleus cuneatus",
  "fasciculus gracilis", "fasciculus cuneatus", "tractus spinocerebellaris ventralis", "tractus spinocerebellaris dorsalis", "tractus spinothalamicus",
  "tractus spinalis nervi trigemini", "nucleus tractus spinalis nervi trigemini", "nucleus nervi hypoglossi", "nucleus ambiguus"
]);
ANAT.addImage("III/6", "nyv-lemn", "img/nyultvelo-decussatio-lemniscorum.jpg", "Nyúltvelő – decussatio lemniscorum szintje", [
  "tractus corticospinalis", "nucleus gracilis", "nucleus cuneatus", "nucleus cuneatus accessorius", "fibrae arcuatae internae",
  "decussatio lemniscorum", "lemniscus medialis", "oliva inferior", "tractus spinocerebellaris ventralis", "tractus spinocerebellaris dorsalis",
  "tractus spinothalamicus", "tractus spinalis nervi trigemini", "nucleus tractus spinalis nervi trigemini", "nucleus nervi hypoglossi", "nucleus ambiguus",
  "tractus solitarius", "formatio reticularis"
]);
ANAT.addImage("III/6", "nyv-oliva", "img/nyultvelo-oliva.jpg", "Nyúltvelő – olivocerebellaris kereszteződés szintje", [
  "tractus corticospinalis", "nucleus arcuatus", "oliva inferior", "decussatio fibrarum olivocerebellarium", "tractus olivocerebellaris",
  "nucleus accessorius olivaris medialis", "nucleus accessorius olivaris dorsalis", "tractus spinocerebellaris ventralis", "tractus spinothalamicus", "lemniscus medialis",
  "fasciculus longitudinalis medialis", "tractus tectospinalis", "nucleus nervi hypoglossi", "nucleus ambiguus", "tractus spinalis nervi trigemini",
  "nucleus tractus spinalis nervi trigemini", "pedunculus cerebellaris inferior", "nucleus dorsalis nervi vagi", "nucleus tractus solitarii", "nucleus vestibularis inferior",
  "area postrema", "nucleus cochlearis dorsalis", "nucleus cochlearis ventralis"
]);

ANAT.notes["III/6"] = `
<section>
  <h3>1. Három metszet</h3>
  <table>
    <tr><th>Szint</th><th>Jellemző</th></tr>
    <tr><td>decussatio pyramidum</td><td>zárt rész, gerincvelőszerű; a pyramis-rostok kereszteződnek</td></tr>
    <tr><td>decussatio lemniscorum</td><td>fibrae arcuatae internae → lemniscus medialis</td></tr>
    <tr><td>oliva inferior</td><td>nyitott rész (IV. kamra); tractus olivocerebellaris</td></tr>
  </table>
  <figure><img src="img/nyultvelo-oliva.jpg" alt="Nyúltvelő az oliva szintjében"><figcaption>Nyúltvelő az oliva inferior szintjében (számok a képkártyákon)</figcaption></figure>
</section>
<section>
  <h3>2. Magok</h3>
  <p>XII. hypoglossi · ambiguus (IX–XI.) · dorsalis nervi vagi · tractus solitarii · tractus spinalis nervi trigemini · cochleares · gracilis, cuneatus · oliva inferior</p>
  <p class="key">Corticonuclearis beidegzés: csak keresztezett – VI., VII. alsó arc, XII.; csak keresztezetlen – IV.; kétoldali – a többi.</p>
</section>`;

// ---------- III/7 Híd finomszerkezete (PDF 313–315) ----------
ANAT.add("III/7", [
  ["Híd két fő része", "basis pontis (ventralis)\ntegmentum pontis (dorsalis)"],
  ["Basis pontis tartalma", "pyramispálya (corticospinalis és corticonuclearis) kötegekre szakadva\nnuclei pontis\ntractus corticopontinus\ntractus pontocerebellaris (kereszteződik, pedunculus cerebellaris medius)"],
  ["Corpus trapezoideum", "a basis és a tegmentum határán\nkeresztezett hallópálya-rostrendszer\nnucleus cochlearis dorsalis és ventralis → kereszteződés → nucleus olivaris superior\nsaját magja: nucleus corporis trapezoidei"],
  ["Colliculus facialis kialakulása", "nem a mag, hanem a facialis motoros magjából kilépő axonok hozzák létre\na nucleus nervi abducentist dorsalisan kerülik meg: genu internum nervi facialis"],
  ["Híd agyidegmagjai a colliculus facialis szintjében", "nucleus motorius nervi facialis (ventrolateralis oszlop)\nnucleus nervi abducentis (dorsomedialis oszlop)\nnucleus salivatorius superior\nnucleus tractus spinalis nervi trigemini\nnuclei vestibulares medialis, lateralis, superior"],
  ["Híd magjai a nucleus motorius nervi trigemini szintjében", "nucleus sensorius principalis nervi trigemini (lateralisan)\nnucleus motorius nervi trigemini (tőle medialisan)\nlocus coeruleus (noradrenerg, a fossa rhomboidea alatt)"],
  ["Pályák a híd tegmentumában", "lemniscus medialis, tractus spinothalamicus, lemniscus lateralis\nlemniscus trigeminalis\ntractus tegmentalis centralis\nfasciculus longitudinalis medialis, tractus tectospinalis\npedunculus cerebellaris superior (tractus spinocerebellaris ventralis)"]
]);

ANAT.addImage("III/7", "hid-vii", "img/hid-colliculus-facialis.jpg", "Híd – colliculus facialis szintje", [
  "tractus corticospinalis et corticonuclearis", "nuclei pontis", "tractus corticopontinus", "lemniscus medialis", "corpus trapezoideum",
  "nucleus corporis trapezoidei", "oliva superior", "tractus tegmentalis centralis", "fasciculus longitudinalis medialis", "tractus tectospinalis",
  "nucleus motorius nervi facialis", "nucleus nervi abducentis", "colliculus facialis", "nervus facialis", "nucleus salivatorius superior",
  "nucleus tractus spinalis nervi trigemini", "tractus spinalis nervi trigemini", "nucleus vestibularis medialis", "nucleus vestibularis lateralis", "nucleus vestibularis superior",
  "pedunculus cerebellaris medius", "ventriculus quartus"
]);
ANAT.addImage("III/7", "hid-v", "img/hid-trigeminus.jpg", "Híd – nucleus motorius nervi trigemini szintje", [
  "tractus corticospinalis et corticonuclearis", "nuclei pontis", "tractus corticopontinus", "decussatio tractus pontocerebellaris", "tractus pontocerebellaris",
  "pedunculus cerebellaris medius", "lemniscus medialis", "tractus spinothalamicus", "lemniscus lateralis", "lemniscus trigeminalis",
  "tractus tegmentalis centralis", "fasciculus longitudinalis medialis", "tractus tectospinalis", "nucleus motorius nervi trigemini", "nucleus sensorius principalis nervi trigemini",
  "nucleus loci coerulei", "pedunculus cerebellaris superior", "tractus spinocerebellaris ventralis", "ventriculus quartus"
]);

ANAT.notes["III/7"] = `
<section>
  <h3>Híd</h3>
  <div class="two-col">
    <div class="pill-box"><b>basis pontis</b><span>pyramispálya-kötegek · nuclei pontis · corticopontinus → pontocerebellaris</span></div>
    <div class="pill-box"><b>tegmentum pontis</b><span>agyidegmagok (V., VI., VII., VIII.) · lemniscusok · corpus trapezoideum</span></div>
  </div>
  <p class="key">Colliculus facialis = genu internum nervi facialis (a VII. rostjai megkerülik a VI. magját).</p>
  <figure><img src="img/hid-colliculus-facialis.jpg" alt="Híd a colliculus facialis szintjében"><figcaption>Híd a colliculus facialis szintjében (számok a képkártyákon)</figcaption></figure>
</section>`;

// ---------- III/8 Középagy finomszerkezete, formatio reticularis, monoaminerg rendszerek (PDF 316–332) ----------
ANAT.add("III/8", [
  ["Középagy részei", "tectum mesencephali (colliculus superior et inferior)\ntegmentum mesencephali (aqueductus cerebri, substantia grisea centralis)\ncrus cerebri"],
  ["Crus cerebri pályái", "középen: tractus corticospinalis et corticonuclearis\nmedialisan: tractus frontopontinus (Arnold)\nlateralisan: tractus temporo-, occipito-, parietopontinus (Türck)"],
  ["Substantia nigra", "a crus cerebri tövében\npars compacta és pars reticularis\ndopaminerg neuronok → tractus nigrostriatalis → striatum\nsérülése: Parkinson-tünetek"],
  ["Colliculus inferior szintjének magjai", "nucleus nervi trochlearis (a rostok a substantia grisea centralis mögött kereszteződnek)\nnucleus mesencephalicus nervi trigemini\nnucleus colliculi inferioris (hallópálya)"],
  ["Nucleus mesencephalicus nervi trigemini", "agytörzsbe zárt érződúc: pseudounipoláris neuronok\na rágóizmok proprioceptív ingereit vezeti\nrostjai: tractus mesencephalicus nervi trigemini"],
  ["Colliculus superior szintjének magjai", "nucleus ruber\nnucleus nervi oculomotorii és nucleus oculomotorius accessorius (Edinger–Westphal)\nnucleus mesencephalicus nervi trigemini\nnucleus colliculi superioris\ncorpus geniculatum mediale"],
  ["Nucleus ruber kapcsolatai", "afferens: agykéreg (tractus corticorubralis), kisagy (tractus dentatorubralis)\nefferens: tractus rubrospinalis (decussatio tegmenti ventralis), tractus tegmentalis centralis"],
  ["Colliculus superior", "7 réteg, váltakozó fehér- és szürkeállomány\nafferens: corticotectalis rostok (brachium colliculi superioris), tractus opticus\nefferens: tractus tectospinalis és tectobulbaris (decussatio tegmenti dorsalis)"],
  ["Area praetectalis szintje", "nucleus interstitialis (Cajal) és nucleus Darkschewitsch: vertikális szemmozgás\ncommissura posterior\nnucleus praetectalis principalis: a pupilla fényreflexének kapcsolóállomása"],
  ["Formatio reticularis zónái", "median zóna: raphe-magok (szerotoninerg)\nmedialis zóna: nagy neuronok, efferens kapcsolatok (nucleus reticularis gigantocellularis, pontis caudalis et oralis)\nlateralis zóna: kis neuronok, érző és asszociációs központ"],
  ["Formatio reticularis központjai", "légzőközpontok (inspiratoricus, exspiratoricus, pneumotaxicus)\nvasomotor: depressor, pressor, szívgátló\nnyelés, hányás, rágás, szopás, köhögés, tüsszentés\nalvás–ébrenlét (felszálló aktiváló rendszer)"],
  ["Felszálló reticularis aktiváló rendszer", "nem specifikus\nafferens: spinothalamicus és trigeminalis collateralisok, szagló-, látó-, hallópálya\na thalamus intralaminaris magjain át vagy közvetlenül ébren tartja a kérget"],
  ["Locus coeruleus", "a híd tegmentuma, a fossa rhomboidea alatt\na KIR legjelentősebb noradrenerg magja (A6)\nrostjai a kéregtől a gerincvelőig\nébredés, készenlét"],
  ["Dopaminerg sejtcsoportok", "A9: substantia nigra pars compacta → striatum (mesostriatalis)\nA10: area tegmentalis ventralis → limbikus kéreg, neocortex (mesolimbocorticalis)\nhypothalamus: tuberoinfundibularis rendszer"],
  ["Raphe-magok (szerotoninerg)", "B1–B9 sejtcsoportok\nfelszálló rostok a medialis előagyi kötegben\nlassú hullámú alvás; pusztulásuk álmatlanságot okoz"],
  ["Nucleus basalis (Meynert)", "kolinerg projekció a neocortexbe\npusztulása összefügg az Alzheimer-féle demenciával"],
  ["Medialis előagyi köteg (fasciculus telencephalicus medialis)", "a szaglóközpontokat, amygdalát, nucleus accumbenst köti a hypothalamuson át az agytörzsi vegetatív központokhoz\nfel- és leszálló rostok; a monoaminerg rostok is itt futnak"]
]);

ANAT.addImage("III/8", "kag-ci", "img/kozepagy-colliculus-inferior.jpg", "Középagy – colliculus inferior szintje", [
  "tractus corticospinalis et corticonuclearis", "tractus frontopontinus", "tractus temporo-, occipito-, parietopontinus", "substantia nigra, pars reticularis", "substantia nigra, pars compacta",
  "lemniscus medialis", "decussatio pedunculorum cerebellarium superiorum", "fasciculus longitudinalis medialis", "tractus tectospinalis", "tractus tegmentalis centralis",
  "substantia grisea centralis", "aqueductus cerebri", "fasciculus longitudinalis dorsalis", "nucleus nervi trochlearis", "decussatio nervi trochlearis",
  "nervus trochlearis", "nucleus mesencephalicus nervi trigemini", "tractus mesencephalicus nervi trigemini", "nucleus colliculi inferioris"
]);
ANAT.addImage("III/8", "kag-cs", "img/kozepagy-colliculus-superior.jpg", "Középagy – colliculus superior szintje", [
  "tractus corticospinalis et corticonuclearis", "tractus frontopontinus", "tractus temporo-, occipito-, parietopontinus", "substantia nigra, pars reticularis", "substantia nigra, pars compacta",
  "lemniscus medialis", "nucleus ruber", "decussatio tegmenti ventralis", "corpus geniculatum mediale", "nucleus nervi oculomotorii",
  "nucleus oculomotorius accessorius (Edinger–Westphal)", "nucleus mesencephalicus nervi trigemini", "tractus mesencephalicus nervi trigemini", "nucleus colliculi superioris", "decussatio tegmenti dorsalis",
  "fasciculus longitudinalis medialis"
]);
ANAT.addImage("III/8", "kag-pt", "img/kozepagy-praetectalis.jpg", "Középagy – area praetectalis szintje", {
  1: "tractus corticospinalis et corticonuclearis", 2: "tractus frontopontinus", 3: "substantia nigra", 4: "nucleus ruber",
  5: "lemniscus medialis", 6: "corpus geniculatum mediale", 7: "nucleus praetectalis principalis", 8: "nucleus interstitialis (Cajal)",
  10: "commissura posterior", 11: "corpus mamillare"
});

ANAT.notes["III/8"] = `
<section>
  <h3>1. Középagy metszetei</h3>
  <table>
    <tr><th>Szint</th><th>Jellemző magok</th></tr>
    <tr><td>colliculus inferior</td><td>IV. mag, nucleus colliculi inferioris, nucleus mesencephalicus nervi trigemini</td></tr>
    <tr><td>colliculus superior</td><td>III. mag + Edinger–Westphal, nucleus ruber, corpus geniculatum mediale</td></tr>
    <tr><td>area praetectalis</td><td>nucleus praetectalis, Cajal, Darkschewitsch, commissura posterior</td></tr>
  </table>
  <figure><img src="img/kozepagy-colliculus-superior.jpg" alt="Középagy a colliculus superior szintjében"><figcaption>Középagy a colliculus superior szintjében (számok a képkártyákon)</figcaption></figure>
</section>
<section>
  <h3>2. Formatio reticularis és monoaminerg rendszerek</h3>
  <ul>
    <li>Zónák: median (raphe, szerotonin) · medialis (efferens) · lateralis (érző, asszociációs).</li>
    <li>Noradrenalin: locus coeruleus · dopamin: substantia nigra, area tegmentalis ventralis · szerotonin: raphe-magok · acetilkolin: nucleus basalis (Meynert).</li>
  </ul>
  <p class="key">Felszálló reticularis aktiváló rendszer: ébrenlét és tudat, az intralaminaris thalamusmagokon át.</p>
</section>`;

// ---------- III/9 Nuclei basales transzmitterei, összeköttetései, mozgásszabályozás (PDF 333–341) ----------
ANAT.add("III/9", [
  ["Basalis ganglionok mozgásszabályozó körének részei", "striatum (nucleus caudatus + putamen)\npallidum externum et internum\nsubstantia nigra (pars compacta et reticularis)\nsubthalamus (nucleus subthalamicus)\nthalamus VA, VL, CM magjai"],
  ["Hogyan hatnak a basalis ganglionok a mozgásra?", "csak a kérgen keresztül\nkéreg → basalis ganglionok → thalamus → motoros kéreg hurok\nsok párhuzamos, elkülönült hurok (parallel kompartmentalizáció)"],
  ["Striatum afferensei", "az egész neocortex (kivéve primer látó- és hallókéreg): glutamát, serkentő\nthalamus intralaminaris magjai (centrum medianum): serkentő\nsubstantia nigra pars compacta: dopamin (nigrostriatalis)\nraphe-magok: szerotonin\namygdala"],
  ["Striatum efferensei", "pallidum (striopallidalis rostok, GABA)\nsubstantia nigra (strionigralis rostok)"],
  ["Striatum neuronjai", "kis és középnagy tövises projekciós neuronok (főleg gátló: GABA, enkephalin, P-anyag)\nóriás, tövismentes kolinerg interneuronok"],
  ["Nucleus subthalamicus transzmittere és hatása", "glutamát\na pallidumot serkenti"],
  ["Pallidum efferensei", "thalamus VA és VL magja (ansa lenticularis, fasciculus lenticularis)\nnucleus subthalamicus\nmindkettőt GABA-val gátolja"],
  ["Thalamus VA és VL efferense", "a frontalis kéreg motoros mezőihez (praemotoros és supplementer motoros area)\nglutamáttal serkent"],
  ["Direkt út", "kéreg serkenti a striatumot\n→ striatum gátolja a pallidum internumot\n→ a thalamus felszabadul a gátlás alól\n→ a thalamus serkenti a motoros kérget (megnyitja az utat)"],
  ["Indirekt út", "striatum gátolja a pallidum externumot\n→ a nucleus subthalamicus felszabadul\n→ serkenti a pallidum internumot\n→ a pallidum internum gátolja a thalamust (zárja az utat)"],
  ["Parkinson-kór", "a substantia nigra dopaminerg neuronjainak sérülése\nhypokinesis (lassult, csökkent mozgás)\nnyugalmi tremor (4–8 Hz)\nkezelés: dopaminagonisták, levodopa"],
  ["Hyperkinetikus szindrómák", "striatum sérülése: chorea (distalis dobáló mozgások), athetosis (lassú, csavaró mozgás)\nnucleus subthalamicus sérülése: ballismus, egyoldali: hemiballismus (proximalis, nagy amplitúdójú dobálás)"],
  ["Subthalamus", "a thalamus alatt, a hypothalamustól lateralisan\nmagjai: zona incerta, nucleus subthalamicus (Luys)\nrostmezők: Forel-féle H, H1, H2"],
  ["Claustrum", "keskeny szürkeállomány-lemez\nafferens: frontalis, parietalis, temporalis lebeny\n„karmester”: a kéregterületek működését hangolja össze\nmedialisan capsula externa, lateralisan capsula extrema"],
  ["Nucleus basalis (Meynert)", "a basalis előagyban (substantia innominata)\nneuronjai kb. 90%-a kolinerg, az egész kéregbe vetít\npusztulása: Alzheimer-kór"]
]);

ANAT.notes["III/9"] = `
<section>
  <h3>1. A hurok</h3>
  <p class="key">kéreg →(glutamát)→ striatum →(GABA)→ pallidum internum →(GABA)→ thalamus VA/VL →(glutamát)→ motoros kéreg</p>
  <table>
    <tr><th>Út</th><th>Lépések</th><th>Eredmény</th></tr>
    <tr><td>direkt</td><td>striatum ⊣ pallidum internum</td><td>thalamus felszabadul → mozgás</td></tr>
    <tr><td>indirekt</td><td>striatum ⊣ pallidum externum ⊣ subthalamicus → pallidum internum</td><td>thalamus gátolt → mozgás fék</td></tr>
  </table>
  <p>Dopamin (substantia nigra pars compacta) a nigrostriatalis pályán.</p>
</section>
<section>
  <h3>2. Klinikum</h3>
  <ul>
    <li><b>Parkinson-kór:</b> substantia nigra — hypokinesis, nyugalmi tremor.</li>
    <li><b>Chorea, athetosis:</b> striatum.</li>
    <li><b>Hemiballismus:</b> nucleus subthalamicus.</li>
  </ul>
</section>`;

// ---------- III/10 Hypothalamus, neurosecretio (PDF 342–355) ----------
ANAT.add("III/10", [
  ["Hypothalamus részei (külső felszín)", "infundibulum\ntuber cinereum\neminentia mediana\ncorpus mamillare\nsubstantia perforata posterior"],
  ["Hypothalamus zónái", "zona periventricularis\nzona medialis (a columna fornicistól medialisan)\nzona lateralis (a columna fornicistól lateralisan)"],
  ["Area praeoptica", "nucleus praeopticus medialis (LHRH-t termel) és lateralis\nafferens: szagló- és limbikus rendszer, látópálya (nucleus suprachiasmaticus)"],
  ["Zona lateralis", "nucleus hypothalamicus lateralis, nuclei tuberales\nrajta fut át a medialis előagyi köteg\nkeringés, táplálék- és vízfelvétel szabályozása"],
  ["Zona medialis regio anterior magjai", "nucleus supraopticus\nnucleus paraventricularis\nnucleus anterior (hőszabályozás)\nnucleus suprachiasmaticus (napi ritmus)"],
  ["Zona medialis regio medialis (tuberalis) magjai", "nucleus ventromedialis (jóllakottsági központ)\nnucleus dorsomedialis (magatartási reakciók)\nnucleus arcuatus (infundibularis): releasing hormonok"],
  ["Zona medialis regio posterior", "corpus mamillare (limbikus rendszer, Papez-kör)\nnucleus hypothalamicus dorsalis (vérnyomás, hőháztartás)"],
  ["Nagysejtes neurosecretiós rendszer", "nucleus supraopticus és nucleus paraventricularis\noxytocin és vasopressin (ADH)\ntractus supraopticohypophysialis → neurohypophysis\ntárolás: Herring-testek, ürítés a sinusoidokba"],
  ["Kissejtes (tuberoinfundibularis) neurosecretiós rendszer", "nucleus arcuatus, zona periventricularis (és más magok)\nreleasing és inhibiting hormonok\ntractus tuberoinfundibularis → eminentia mediana, infundibulum\nportalis vénák → adenohypophysis"],
  ["Hypophysis portalis keringése", "arteria hypophysialis superior → kapillárisfonat a pars tuberalisban\n→ „dugóhúzó” erek az infundibulumban (ablakos endothel)\n→ portalis vénák → adenohypophysis sinusoidjai"],
  ["Releasing hormonok és hatásuk", "CRH → ACTH\nTRH → TSH\nFRH, LHRH → FSH, LH\nGHRH → GH\ndopamin (nucleus arcuatus) → gátolja a prolaktint"],
  ["Hypothalamus afferensei", "fornix (a legtömegesebb, a corpus mamillaréba)\nmedialis előagyi köteg\nstria terminalis (amygdalából)\nagytörzs, thalamus DM, praefrontalis kéreg, retina"],
  ["Hypothalamus efferensei", "fasciculus mamillothalamicus (Vicq d'Azyr) → nuclei anteriores thalami\nfasciculus mamillotegmentalis (Gudden)\ntractus hypothalamospinalis et hypothalamobulbaris\nfasciculus longitudinalis dorsalis (Schütz)\ntractus supraopticohypophysialis, tuberoinfundibularis"],
  ["Hypothalamus ingerlésének vegetatív hatásai", "elülső és lateralis rész: parasympathicus hatás (pulzus ↓, vérnyomás ↓, értágulat, testhő ↓, táplálékfelvétel ↑)\nmediocaudalis rész: sympathicus hatás"],
  ["Sheehan-szindróma", "súlyos szülési vérzés után a hypophysisnyél thrombosisa\naz elülső lebeny működése elégtelenné válik"]
]);

ANAT.addImage("III/10", "hypothal", "img/hypothalamus-magjai.jpg", "A hypothalamus magjai (medialis nézet)", [
  "nucleus praeopticus", "nucleus anterior", "nucleus paraventricularis", "nucleus dorsomedialis", "area dorsalis",
  "nucleus posterior", "a hypothalamus lateralis zónája", "corpus mamillare", "nuclei tuberis laterales", "nucleus ventromedialis",
  "nucleus infundibularis (nucleus arcuatus)", "nucleus supraopticus"
]);

ANAT.notes["III/10"] = `
<section>
  <h3>1. Magok</h3>
  <table>
    <tr><th>Régió</th><th>Magok</th><th>Funkció</th></tr>
    <tr><td>anterior (supraoptica)</td><td>supraopticus, paraventricularis, anterior, suprachiasmaticus</td><td>oxytocin, ADH; hőszabályozás; napi ritmus</td></tr>
    <tr><td>medialis (tuberalis)</td><td>ventromedialis, dorsomedialis, arcuatus</td><td>jóllakottság; releasing hormonok</td></tr>
    <tr><td>posterior (mamillaris)</td><td>corpus mamillare, hypothalamicus dorsalis</td><td>Papez-kör; vérnyomás, hő</td></tr>
  </table>
  <p class="warn">A kézírásos jegyzet szerint a paraventricularis oxytocint, a supraopticus ADH-t termel; a jegyzet tankönyvi része szerint mindkét mag mindkettőt termeli.</p>
  <figure><img src="img/hypothalamus-magjai.jpg" alt="A hypothalamus magjai"><figcaption>A hypothalamus magjai medial felől (számok a képkártyákon)</figcaption></figure>
</section>
<section>
  <h3>2. Neurosecretio</h3>
  <div class="two-col">
    <div class="pill-box"><b>nagysejtes</b><span>supraopticus, paraventricularis → tractus supraopticohypophysialis → neurohypophysis</span></div>
    <div class="pill-box"><b>kissejtes</b><span>arcuatus, periventricularis → tractus tuberoinfundibularis → portalis vénák → adenohypophysis</span></div>
  </div>
</section>`;

// ---------- III/11 KIR fejlődése, palaeo-, archi-, neocortex (PDF 356–367) ----------
ANAT.add("III/11", [
  ["A telencephalon három törzsfejlődési része", "palaeocortex (palaeopallium, rhinencephalon, szaglóagy)\narchicortex (archipallium, hippocampusformatio)\nneocortex (neopallium)"],
  ["Allocortex és isocortex", "allocortex: a 6 rétegűtől eltérő kéreg (palaeo- és archicortex, 3 réteg)\nisocortex: 6 rétegű neocortex"],
  ["Palaeocortex (rhinencephalon) részei", "bulbus olfactorius, tractus olfactorius\ntrigonum olfactorium, striae olfactoriae\nsubstantia perforata anterior\ngyrus ambiens, gyrus semilunaris\namygdala corticomedialis magcsoportja\nBroca-féle diagonalis köteg"],
  ["Bulbus olfactorius rétegei", "lamina glomerulosa: glomeruli olfactorii (a szaglórostok synapsisa a mitralis és pamacsos sejtekkel)\nlamina mitralis: a mitralis és pamacsos sejtek teste\nlamina granulosa: szemcsesejtek"],
  ["Archicortex (hippocampusformatio) részei", "hippocampus, gyrus dentatus, subiculum\nfimbria hippocampi, fornix\nindusium griseum, striae longitudinales"],
  ["Neurulatio", "velőlemez (kb. 18. nap), a chorda dorsalis és paraxialis mesoderma indukálja\nvelősánc, velőárok → velőcső (3. hét vége)\nneuroporus anterior kb. 24. nap, posterior kb. 2 nappal később záródik"],
  ["Dúcléc (crista neuralis) származékai", "spinalis dúcok, agyidegek érződúcai, vegetatív dúcok neuronjai\nSchwann-sejtek, satellitasejtek\npia mater és arachnoidea"],
  ["Velőcső falának zónái", "ventricularis matrixzóna (neuroepithel)\nköpenyzóna (zona nuclearis) → szürkeállomány\nmarginalis zóna → fehérállomány"],
  ["Alaplemez, szárnylemez, sulcus limitans", "alaplemez (ventralis): motoros neuronok, elülső szarv\nszárnylemez (dorsalis): érző neuronok, hátsó szarv\nsulcus limitans választja el őket\ntetőlemez és fenéklemez: neuroblastmentes"],
  ["Gerincvelő alsó végének helyzete a fejlődés során", "6. hónap: S1 csigolya\nszületéskor: L3\nfelnőttben: L1 (→ cauda equina)"],
  ["Primer és szekunder agyhólyagok", "primer (4. hét): prosencephalon, mesencephalon, rhombencephalon\nszekunder (5. héttől): telencephalon, diencephalon, mesencephalon, metencephalon, myelencephalon"],
  ["Agyhajlatok", "fejtetőhajlat (középagy)\ntarkóhajlat (nyúltvelő–gerincvelő határ)\nhídhajlat (ventral felé konvex)"],
  ["Mi fejlődik a metencephalonból és a myelencephalonból?", "metencephalon: pons, cerebellum\nmyelencephalon: medulla oblongata\nközös üreg: IV. kamra"],
  ["Magoszlopok helyzete az agytörzsben", "motoros magok (alaplemez): medialisan\nérző magok (szárnylemez): lateralisan"],
  ["Ganglion-domb (corpus striatum) sorsa", "a 6. héten jelenik meg\na capsula interna rostjai nucleus caudatusra és putamenre vágják\na globus pallidus a diencephalon falából származik"],
  ["Commissurák a lamina terminalisban", "commissura anterior (szaglómezők)\nfornix, commissura fornicis\ncorpus callosum (neocortex) – kihúzza a septum pellucidumot"],
  ["Az agykéreg rétegeinek kialakulása", "a neuroblastok hullámokban vándorolnak subpialisan\na később érkezők átvándorolnak a korábbiakon\na korábban érkezett sejtek a mélyebb rétegekbe kerülnek"],
  ["Microglia eredete", "a központi idegrendszert körülvevő mesenchymából (mesoglia)"]
]);

ANAT.notes["III/11"] = `
<section>
  <h3>1. Kéregtípusok</h3>
  <table>
    <tr><th>Kéreg</th><th>Rész</th><th>Réteg</th></tr>
    <tr><td>palaeocortex</td><td>rhinencephalon (szaglóagy)</td><td>3 (allocortex)</td></tr>
    <tr><td>archicortex</td><td>hippocampusformatio</td><td>3–5 (allocortex)</td></tr>
    <tr><td>neocortex</td><td>isocortex</td><td>6</td></tr>
  </table>
</section>
<section>
  <h3>2. Fejlődés</h3>
  <p class="key">velőlemez → velőcső (3. hét) → 3 primer (4. hét) → 5 szekunder agyhólyag (5. hét)</p>
  <ul>
    <li>Alaplemez = motoros, szárnylemez = érző; határuk a sulcus limitans.</li>
    <li>Dúcléc: érző és vegetatív dúcok, Schwann-sejtek, lágy agyhártyák.</li>
    <li>Gerincvelő vége: 6. hó S1 → születéskor L3 → felnőtt L1.</li>
  </ul>
</section>`;

// ---------- III/12 Neocortex szerkezete, neocorticalis modul (PDF 368–370) ----------
ANAT.add("III/12", [
  ["Neocortex rétegei", "I. stratum moleculare\nII. stratum granulosum externum\nIII. stratum pyramidale externum\nIV. stratum granulosum internum\nV. stratum pyramidale internum\nVI. stratum multiforme"],
  ["Neocortex alapadatai", "2–5 mm vastag szürkeállomány\nisocortex: csaknem mindenhol 6 réteg\ntérfogata férfiban kb. 610, nőben kb. 550 cm³"],
  ["I. réteg (stratum moleculare)", "sejtszegény synapticus réteg\nfőleg pyramissejt-dendritek és axonok\nRetzius–Cajal-sejtek, Martinotti-sejtek axonjai, astrocyták"],
  ["II. réteg (stratum granulosum externum)", "szemcsesejtek, lokális asszociációs sejtek\nkosár- és kandelábersejtek synapsisai\na felszálló aktiváló rendszer és asszociációs rostok végződése"],
  ["III. réteg (stratum pyramidale externum)", "kis pyramissejtek, csúcsdendritjük az I. rétegig\naxonjaik: corticocorticalis asszociációs és commissuralis rostok"],
  ["IV. réteg (stratum granulosum internum)", "nagy szemcsesejtek, itt végződnek a thalamusból jövő érzőrostok\nérzőkéregben vastag (granularis kéreg), motoros kéregben szinte hiányzik (agranularis kéreg)\nlátókéregben: Gennari-csík (area striata)"],
  ["V. réteg (stratum pyramidale internum)", "nagy pyramissejtek, Betz-sejtek (főleg motoros kéregben)\nprojekciós rostok: striatum, agytörzs, gerincvelő\naxondombjukon gátló kandelábersejt, perikaryonjukon kosársejt végződik"],
  ["VI. réteg (stratum multiforme)", "főleg orsó alakú sejtek\naxonjaik a II–V. réteghez"],
  ["Gátló interneuronok a kéregben", "kosársejtek: a perikaryonon\nkandelábersejtek (csillársejtek): az axondombon"],
  ["Baillarger-csíkok", "a rétegeken belüli, a felszínnel párhuzamos rostkötegek"],
  ["Neocorticalis modul (kolumna)", "200–300 µm átmérőjű, az egész kérget átérő oszlop\nkb. 2 millió modul, mindegyikben kb. 5000 neuron\nkörülírt perifériás érzékterülethez kapcsolódik, egységesen válaszol"],
  ["Kérgi pályák típusai", "asszociációs: azonos oldali kéregterületek oszlopai között\ncommissuralis: az ellenoldali szimmetrikus oszlophoz\nprojekciós: kéreg és subcorticalis területek között"]
]);

ANAT.notes["III/12"] = `
<section>
  <h3>Hat réteg</h3>
  <table>
    <tr><th>Réteg</th><th>Fő elem</th><th>Szerep</th></tr>
    <tr><td>I. moleculare</td><td>dendritek, axonok</td><td>synapticus réteg</td></tr>
    <tr><td>II. granulosum ext.</td><td>szemcsesejtek</td><td>lokális asszociáció</td></tr>
    <tr><td>III. pyramidale ext.</td><td>kis pyramissejtek</td><td>asszociációs, commissuralis kimenet</td></tr>
    <tr><td>IV. granulosum int.</td><td>nagy szemcsesejtek</td><td>thalamicus bemenet (érzőkéregben vastag)</td></tr>
    <tr><td>V. pyramidale int.</td><td>Betz-sejtek</td><td>projekciós kimenet (corticospinalis)</td></tr>
    <tr><td>VI. multiforme</td><td>orsó alakú sejtek</td><td>visszavetítés</td></tr>
  </table>
  <p class="key">Modul: 200–300 µm-es oszlop, kb. 5000 neuron — a kéreg működési egysége.</p>
</section>`;

// ---------- III/13 Mozgató pályák, corticospinalis és corticonuclearis pálya (PDF 371–378) ----------
ANAT.add("III/13", [
  ["Pyramispálya eredete", "főleg a motoros kéreg (area 4) és a praemotoros kéreg (area 6) V. rétegének pyramissejtjei (Betz-sejtek)\nrészben a szomatoszenzoros kéreg (area 3, 1, 2) és az area 5"],
  ["Pyramispálya útja", "capsula interna térde és hátsó szárának eleje\n→ crus cerebri közepe → basis pontis (kötegekre szakadva) → pyramis\n→ decussatio pyramidum"],
  ["Tractus corticospinalis lateralis és anterior", "lateralis (cruciatus): a decussatio pyramidumban kereszteződik (70–90%), oldalsó köteg hátsó része\nanterior (directus): keresztezetlen, elülső köteg; a végződési szelvényben a commissura albában kereszteződik"],
  ["Pyramispálya végződése a gerincvelőben", "többsége a VI–VII. lamina interneuronjain (disynapticus)\nkisebb része közvetlenül az alfa- és gamma-motoneuronokon (IX. lamina)\na hajlítókat serkenti, a feszítőket gátolja"],
  ["Pyramispálya neuronszáma", "három neuronos, keresztezett pálya\nsomatotopiás elrendeződés: a sacralis rostok a legfelszínesebbek"],
  ["Pyramispálya sérülése", "spasticus paresis (centrális bénulás)\nhypertonia (az egyidejű extrapyramidalis kiesés miatt)"],
  ["Supranuclearis (corticonuclearis) rostok három része", "tractus corticomesencephalicus: III., IV. mag\ntractus corticopontinus: V. motoros, VI., VII. motoros mag\ntractus corticobulbaris: nucleus ambiguus (IX., X., XI.), XII. mag"],
  ["Extrapyramidalis rendszer feladata", "a mozgások automatikus (tudattalan) részelemei\nizomtónus szabályozása\nveleszületett és szerzett automatizmusok, együttmozgások\nkifejező mozgások: mimika, gesztikuláció"],
  ["Extrapyramidalis rendszer központjai", "corpus striatum, globus pallidus\nnucleus subthalamicus (Luys)\nnucleus ruber, substantia nigra\nkisagy\nthalamus VA, VL"],
  ["Extrapyramidalis szabályozókörök", "kéreg – putamen – pallidum – fasciculus lenticularis / ansa lenticularis – thalamus VA/VL – kéreg (area 6, 8, 9)\nkéreg – nuclei pontis – kisagy – thalamus VA/VL – kéreg (area 4, 6)\npallidum – nucleus subthalamicus – pallidum\nstriatum – pallidum – formatio reticularis – intralaminaris thalamusmagok – striatum"],
  ["Fasciculus lenticularis és ansa lenticularis", "mindkettő a pallidum internumból\nlenticularis: átfúrja a capsula internát, Forel H2-mező\nansa: ventralisan kerüli meg a capsula internát\nmindkettő → Forel H-mező → fasciculus thalamicus (H1) → thalamus VA/VL"],
  ["Extrapyramidalis efferens pályák", "tractus tectospinalis\ntractus rubrospinalis\ntractus reticulospinalis\ntractus vestibulospinalis\ntractus olivospinalis\nfasciculus longitudinalis medialis"],
  ["Kisagysérülés tünetei", "egyensúlyzavar, szédülés\nhypotonia\nataxia (célzott mozgás zavara), törzsataxia\nnystagmus"],
  ["Hypokinesises-hypertoniás és hyperkinesises-hypotoniás szindróma", "hypokinesises-hypertoniás: substantia nigra (parkinsonismus: akinesis, rigor, nyugalmi tremor)\nhyperkinesises-hypotoniás: corpus striatum (chorea, athetosis)"]
]);

ANAT.notes["III/13"] = `
<section>
  <h3>1. Pyramispálya</h3>
  <p class="key">area 4, 6 (V. réteg) → capsula interna (térd, hátsó szár) → crus cerebri → basis pontis → pyramis → decussatio pyramidum (70–90%) → oldalsó köteg → VI–VII. lamina interneuron → motoneuron</p>
  <p>Corticonuclearis rostok: corticomesencephalicus (III., IV.), corticopontinus (V., VI., VII.), corticobulbaris (IX–XII.).</p>
  <p class="warn">Pyramispálya-sérülés: spasticus (centrális) bénulás.</p>
</section>
<section>
  <h3>2. Extrapyramidalis rendszer</h3>
  <p>Központok: striatum, pallidum, subthalamicus, nucleus ruber, substantia nigra, kisagy, thalamus VA/VL.</p>
  <table>
    <tr><th>Sérülés</th><th>Tünet</th></tr>
    <tr><td>substantia nigra</td><td>akinesis, rigor, nyugalmi tremor</td></tr>
    <tr><td>striatum</td><td>chorea, athetosis</td></tr>
    <tr><td>nucleus subthalamicus</td><td>ellenoldali hemiballismus</td></tr>
    <tr><td>kisagy</td><td>ataxia, hypotonia, nystagmus</td></tr>
  </table>
</section>`;

// ---------- III/14 Tractus spinothalamicus (PDF 379–382) ----------
ANAT.add("III/14", [
  ["Tractus spinothalamicus receptorai", "a bőr és nyálkahártya mechanoreceptorai (durva tapintás, nyomás)\nnociceptorok\nhőreceptorok"],
  ["Tractus spinothalamicus neuronjai", "1. ganglion spinale (hátsó gyökéren lép be, a Lissauer-kötegben 1–3 szelvényt fel- és leszáll)\n2. hátsó szarv (I., IV–V., VII–VIII. lamina), a commissura albában kereszteződik\n3. thalamus VPL → gyrus postcentralis (Brodmann 3, 1, 2)"],
  ["Tractus spinothalamicus lateralis és anterior", "lateralis: fájdalom és hő, ellenoldali oldalsó köteg\nanterior: durva tapintás és nyomás, ellenoldali elülső köteg"],
  ["Tractus spinothalamicus somatotopiája", "a gerincvelőben (Kahler): az alsó testfél rostjai lateralisan és hátul, a felső testfélé medialisan és elöl\na thalamusban: alsó végtag a VPL lateralis, felső végtag a VPL medialis részén, fej a VPM-ben"],
  ["Fájdalomrostok thalamicus végződése", "centrum medianum, nucleus dorsomedialis (intralaminaris magok)\n→ tractus thalamofrontalis → praefrontalis kéreg (Brodmann 10, 11)"],
  ["Fájdalomrostok mellékágai a középagyban", "formatio reticularis (nem specifikus aktiváló rendszer)\nsubstantia grisea centralis\ntectum"],
  ["Tractus spinothalamicus elhelyezkedése az agytörzsben", "a nyúltvelőben oldalra szorul\na hídban és a középagyban a lemniscus medialistól lateralisan\nthalamusban: VPL"],
  ["Tractus spinalis nervi trigemini somatotopiája", "fordított: a V/3. ág rostjai dorsalisan, a V/1. ágé ventralisan\na száj körüli belső zóna a nyúltvelőben legfelül, a külső zónák a felső nyaki szelvényekben végződnek (hagymahéj-elrendeződés)"],
  ["Gyrus postcentralis somatotopiája", "a testfelület ellenoldalon, fejjel lefelé vetül\naránytalan: hüvelykujj, mutatóujj, öregujj, ajak, nyelv nagy területen"],
  ["Specifikus és nem specifikus érzőrendszer", "specifikus: hátsó kötegi rendszer + spinothalamicus pálya egy része; egy modalitás, szigorú somatotopia\nnem specifikus: a spinothalamicus pálya ősibb része; konvergens neuronok, formatio reticularis, intralaminaris thalamusmagok"]
]);

ANAT.notes["III/14"] = `
<section>
  <h3>Spinothalamicus rendszer</h3>
  <p class="key">ganglion spinale → hátsó szarv (kereszteződés a commissura albában) → ellenoldali oldalsó/elülső köteg → thalamus VPL → gyrus postcentralis</p>
  <div class="two-col">
    <div class="pill-box"><b>hő, durva tapintás</b><span>VPL → Brodmann 3, 1, 2</span></div>
    <div class="pill-box"><b>fájdalom</b><span>centrum medianum, DM → praefrontalis kéreg</span></div>
  </div>
  <p>Fej: nucleus tractus spinalis nervi trigemini → lemniscus trigeminalis → VPM.</p>
</section>`;

// ---------- III/15 A fájdalom neuroanatómiája (PDF 383–384) ----------
ANAT.add("III/15", [
  ["Nociceptor", "szövetkárosító mechanikai, hő- vagy kémiai ingerre érzékeny receptor\nsűrűn a bőrben, ritkábban az izmokban, elszórtan a zsigerekben"],
  ["Fájdalomrostok típusai", "vékony velős A-delta rostok\nvelőtlen C rostok"],
  ["Hol kapcsolnak át a fájdalomrostok?", "a hátsó szarvban (gerincvelő)\na nucleus tractus spinalis nervi trigeminiben (fej)\nez a synapsis erősen gátolható"],
  ["Kapukontroll-elmélet (Melzack–Wall)", "a vastag érzőrostok serkentik, a vékonyak gátolják a hátsó szarvi gátló interneuronokat\nvékony rost aktivitás: „kapu nyílik” → fájdalom\nvastag rost ingerlése: „kapu zárul” → fájdalomcsökkenés"],
  ["Substantia gelatinosa szerepe a fájdalomban", "enkefalintartalmú gátló neuronok\npre- és postsynapticus gátlás"],
  ["Leszálló fájdalomgátló rendszer", "középagyi substantia grisea centralis (morfinnal fokozható)\n→ nyúltvelői raphe-magok (szerotonin)\n→ tractus raphespinalis az oldalsó kötegben\n→ hátsó szarv"],
  ["Mi magyarázza a morfin fájdalomcsillapító hatását?", "nagyrészt a substantia grisea centralis – raphe-magok – gerincvelő pálya működésének fokozása"],
  ["A nociceptív ingerület két ága a gerincvelőben", "gerincvelői védekező reflex (flexor–keresztezett extensor reflex)\nfelszálló tractus spinothalamicus az agy felé"],
  ["Fájdalom tudatosulása és érzelmi színezete", "tudatosulás: formatio reticularis, intralaminaris thalamusmagok, frontalis lebeny\nérzelmi reakció: limbikus rendszer\nvegetatív kísérőtünetek: formatio reticularis, hypothalamus"],
  ["Peptidek a vékony érzőrostokban", "P-anyag\nszomatosztatin\nkolecisztokinin\nVIP\nCGRP"]
]);

ANAT.notes["III/15"] = `
<section>
  <h3>Fájdalom</h3>
  <ul>
    <li>Nociceptor → A-delta, C rost → hátsó szarv → tractus spinothalamicus.</li>
    <li><b>Kapukontroll:</b> a vastag rostok a gátló interneuronon át zárják a kaput.</li>
    <li><b>Leszálló gátlás:</b> substantia grisea centralis → raphe-magok (szerotonin) → hátsó szarv. A morfin ezt erősíti.</li>
  </ul>
  <p class="key">Tudatosulás: intralaminaris thalamusmagok, frontalis lebeny · érzelmi színezet: limbikus rendszer.</p>
</section>`;

// ---------- III/16 Hátsó kötegi pályák, lemniscus medialis (PDF 385–389) ----------
ANAT.add("III/16", [
  ["Hátsó kötegi rendszer receptorai", "a bőr mechanoreceptorai (finom tapintás, vibráció, mozgásérzés)\nproprioceptorok: izomorsó, ínorsó, ízületi receptorok"],
  ["Hátsó kötegi rendszer neuronjai", "1. ganglion spinale → fasciculus gracilis (Goll) és cuneatus (Burdach), keresztezetlen\n2. nucleus gracilis és cuneatus → fibrae arcuatae internae → decussatio lemniscorum\n3. thalamus VPL → tractus thalamocorticalis → gyrus postcentralis (3, 1, 2)"],
  ["Fasciculus gracilis és cuneatus rostjai", "gracilis: sacralis, lumbalis, alsó thoracalis rostok\ncuneatus: felső thoracalis és cervicalis rostok"],
  ["Lemniscus medialis somatotopiája", "a kereszteződés után az alsóbb testszelvények rostjai lateralisan, a felsőbbeké medialisan\nígy végződnek a VPL-ben is"],
  ["Az arc epikritikus érzésének pályája", "1. ganglion trigeminale\n2. nucleus sensorius principalis nervi trigemini → lemniscus trigeminalis dorsalis (a hídban kereszteződik)\n3. thalamus VPM → Brodmann 3, 1, 2"],
  ["A fej proprioceptív érzésének pályája", "1. nucleus mesencephalicus nervi trigemini (pseudounipoláris)\negyik ág: nucleus motorius nervi trigemini (masseterreflex)\nmásik ág: nucleus sensorius principalis → lemniscus trigeminalis dorsalis → thalamus → 3, 1, 2"],
  ["Hol történik a tapintási ingerek magasabb elemzése?", "nem a gyrus postcentralisban, hanem a parietalis lebeny másodlagos és harmadlagos kérgi területein"]
]);

ANAT.notes["III/16"] = `
<section>
  <h3>Hátsó köteg – lemniscus medialis</h3>
  <p class="key">ganglion spinale → fasciculus gracilis/cuneatus (keresztezetlen) → nucleus gracilis/cuneatus → decussatio lemniscorum → lemniscus medialis → VPL → gyrus postcentralis</p>
  <p>Fej: ganglion trigeminale → nucleus sensorius principalis → lemniscus trigeminalis dorsalis → VPM.</p>
  <p class="warn">A kézírásos jegyzet a lemniscus trigeminalis dorsalis végződésének a VPL-t írja; a jegyzet tankönyvi része és a III/6 szerint a VPM-ben végződik.</p>
</section>`;

// ---------- III/17 Sclera, uvea, törőközegek, cornea reflex, csarnokvíz (PDF 390–398) ----------
ANAT.add("III/17", [
  ["Szemgolyó három burka", "tunica fibrosa (külső): sclera + cornea\ntunica vasculosa (uvea, középső): choroidea, corpus ciliare, iris\ntunica interna: retina"],
  ["Myopia és hypermetropia", "myopia: nagyobb bulbus, a kép a retina előtt; szórólencse\nhypermetropia: kisebb bulbus, a kép a retina mögött; gyűjtőlencse\na bulbus anteroposterior átmérője 24 mm"],
  ["Sclera jellemzői", "a bulbus hátsó 4/5-e, 0,5–1 mm vastag tömött rostos kötőszövet\nkívül: spatium episclerale (Tenon-tér)\nbelül: lamina fusca sclerae\nitt tapadnak a szemmozgató izmok"],
  ["Zinn–Haller-féle artériás gyűrű", "circulus arteriosus nervi optici\na látóideg körüli anastomosis (arteria centralis retinae és arteriae ciliares breves)"],
  ["Cornea fénytörése", "a teljes fénytörés kb. 2/3-a (42,5 dioptria)"],
  ["Cornea rétegei kívülről befelé", "epithelium anterius (el nem szarusodó laphám)\nBowman-hártya (membrana limitans anterior)\nsubstantia propria (a vastagság 90%-a)\nDescemet-hártya (membrana limitans posterior)\nendothelium corneae"],
  ["Miért átlátszó a cornea?", "azonos átmérőjű kollagénrostok 60–70 rétegben, rétegenként eltérő irányban (interferencia)\nalapállomány törésmutatója = rostoké\ndehidrált: az endothel ionpumpája tartja alacsonyan a víztartalmat\nnincs benne ér és pigment"],
  ["Cornea táplálása", "az elülső szemcsarnok felől\naz episcleralis erek felől\noxigén a könnyfilmből\nérmentes, ezért kilökődés nélkül átültethető"],
  ["Csarnokvíz elvezetésének útja", "hátsó szemcsarnok → pupilla → elülső szemcsarnok\n→ csarnokzug, Fontana-űrök (spatia anguli iridocornealis)\n→ Schlemm-csatorna (sinus venosus sclerae)\n→ venae aquosae → episcleralis vénák"],
  ["Csarnokvíz termelése és szerepe", "a processus ciliares és a sugártesthám termeli (a plexus choroideushoz hasonló)\nvér–csarnokvíz gát: zonula occludensek\nszembelnyomás fenntartása; a cornea, lencse, üvegtest és retina táplálása"],
  ["Choroidea rétegei", "lamina suprachoroidea (perichoroidealis tér)\nlamina vascularis\nlamina choriocapillaris (a fotoreceptorok táplálása)\nlamina vitrea (Bruch-membrán)"],
  ["Corpus ciliare részei és feladata", "corona ciliaris (processus ciliares) és orbiculus ciliaris (plicae ciliares)\nhátul az ora serratánál a choroideába megy át\nlencsefüggesztés, akkomodáció, csarnokvíztermelés"],
  ["Musculus ciliaris részei", "pars meridionalis (Brücke): a choroideát feszíti, a csarnokzugot nyitja\npars radialis\npars circularis (Müller)\nparasympathicus beidegzés"],
  ["Akkomodáció mechanizmusa (közelre nézés)", "a musculus ciliaris összehúzódik\na lencsefüggesztő rostok ellazulnak\na lencse saját rugalmasságától domborúbb lesz, törőereje nő\ntávolra nézéskor a Bruch-membrán rugalmassága húzza vissza a sugártestet"],
  ["Iris rétegei", "endothelium camerae anterioris\nstroma iridis (musculus sphincter pupillae, circulus arteriosus iridis major et minor)\nmusculus dilatator pupillae (myoepithel)\nstratum pigmenti iridis (kétrétegű pigmenthám)"],
  ["Szemlencse", "bikonvex, kb. 24 dioptria (közelre +10)\nlencsetok, elülső lencsehám, lencserostok (krisztallin)\nnincs ér és ideg, a csarnokvíz táplálja\nfibrae zonulares (zonula ciliaris) függesztik"],
  ["Üvegtest", "a lencse és a retina közti kocsonyás állomány\n99% víz, hialuronsav, II-es kollagén, hyalocyták\nlegerősebben az ora serrata vonalában rögzül\nfossa hyaloidea: a lencse bemélyedése"],
  ["Szem fénytörő közegei", "cornea\ncsarnokvíz (szemcsarnokok)\nlencse\nüvegtest"],
  ["Cornealis reflex", "afferens: nervi ciliares longi (V/1.) → ganglion trigeminale\n→ nucleus tractus spinalis nervi trigemini\n→ polysynapticusan a facialis motoros magjába\nefferens: nervus facialis → musculus orbicularis oculi (szemhéjzárás)"]
]);

ANAT.notes["III/17"] = `
<section>
  <h3>1. Burkok</h3>
  <table>
    <tr><th>Burok</th><th>Részek</th></tr>
    <tr><td>tunica fibrosa</td><td>sclera, cornea</td></tr>
    <tr><td>uvea</td><td>choroidea, corpus ciliare, iris</td></tr>
    <tr><td>tunica interna</td><td>retina</td></tr>
  </table>
  <p>Cornea: epithel – Bowman – stroma – Descemet – endothel. Átlátszó, érmentes, dehidrált.</p>
</section>
<section>
  <h3>2. Csarnokvíz</h3>
  <p class="key">processus ciliares → hátsó szemcsarnok → pupilla → elülső szemcsarnok → Fontana-űrök → Schlemm-csatorna → venae aquosae → episcleralis vénák</p>
</section>
<section>
  <h3>3. Fénytörés és reflex</h3>
  <p>Cornea kb. 42,5 D, lencse kb. 24 D (+10 D akkomodációval). Cornealis reflex: V/1. → nucleus tractus spinalis nervi trigemini → VII. → orbicularis oculi.</p>
</section>`;

// ---------- III/18 Retina (PDF 399–402) ----------
ANAT.add("III/18", [
  ["Retina vertikális neuronlánca", "fotoreceptorok\n→ bipoláris sejtek\n→ ganglionsejtek (axonjaik a látóideg)"],
  ["Retina horizontális (asszociációs) neuronjai", "horizontális sejtek: a külső synapticus rétegben, fotoreceptorokat kötnek össze\namakrin sejtek: a belső synapticus rétegben, bipoláris sejteket kötnek össze"],
  ["Retina rétegei kívülről befelé", "pigmenthám\nfotoreceptorok rétege (csapok, pálcikák)\nkülső határhártya\nkülső magvas réteg\nkülső synapticus (plexiform) réteg\nbelső magvas réteg\nbelső synapticus réteg\nganglionsejtek rétege\nopticus rostok rétege\nbelső határhártya"],
  ["Pigmenthám feladatai", "zonula occludens: vér–retina gát\nmelanin: fényelnyelés\na fotoreceptorok elöregedett részeinek fagocitózisa\nretinál-transzport és reizomerizáció (interfotoreceptor mátrix)"],
  ["Csapok és pálcikák (duplicitási elv)", "pálcikák: alacsony ingerküszöb, szkotópiás (sötét) látás\ncsapok: színlátás (vörös, zöld, kék), éleslátás"],
  ["Müller-sejtek", "a retina gliasejtjei\na két határhártyát áthidalják és alkotják\nsejtmagjuk a belső magvas rétegben"],
  ["Mi van a belső magvas rétegben?", "bipoláris sejtek (on és off típus)\nhorizontális sejtek\namakrin sejtek\nMüller-sejtek magjai"],
  ["Ganglionsejt-típusok", "törpe ganglionsejt: egyetlen csap bipoláris sejtjéhez kapcsol, nincs konvergencia; éleslátás, színlátás\nnapernyősejt: nagyfokú konvergencia, sokágú dendritfa"],
  ["Belső synapticus réteg synapsisai", "ribbon synapsisok: bipoláris → ganglionsejt (vertikális)\nközönséges synapsisok: amakrin sejtek (laterális)"],
  ["Opticus rostok rétege", "a ganglionsejtek velőtlen axonjai a vakfolt (látóidegfő) felé\ncentrifugális rostok is vannak"],
  ["A retina mely részét táplálja a choroidea?", "a lamina choriocapillaris a retina külső, fotoreceptorokat tartalmazó rétegét"]
]);

ANAT.notes["III/18"] = `
<section>
  <h3>Retina</h3>
  <p class="key">fény → ganglionsejtek → bipoláris sejtek → fotoreceptorok (a fény a retinán átjutva éri a receptorokat); ingerület visszafelé: fotoreceptor → bipoláris → ganglionsejt → nervus opticus</p>
  <ul>
    <li>3 magvas réteg, 2 synapticus réteg, 2 határhártya (Müller-sejtek).</li>
    <li>Horizontális sejtek (külső synapticus réteg), amakrin sejtek (belső synapticus réteg).</li>
    <li>Pigmenthám: vér–retina gát, fagocitózis, retinál-ciklus.</li>
  </ul>
  <p class="warn">A retina vérellátásáról a PDF-ben csak a fejléc szerepel. Amit a jegyzet más helyen ír: a choriocapillaris a külső réteget táplálja; a látóideg körül a Zinn–Haller-gyűrű (arteria centralis retinae + arteriae ciliares breves).</p>
</section>`;

// ---------- III/19 Pupilla fényreflex, akkomodáció (PDF 403–405) ----------
ANAT.add("III/19", [
  ["Pupilla fényreflex afferens szára", "nervus opticus rostjai\ncollateralisaik a nucleus praetectalisban végződnek (mindkét oldalon)"],
  ["Miért konszenzuális a pupillareflex?", "mindkét oldali opticus rostok mindkét nucleus praetectalist elérik\na két nucleus praetectalist a commissura posterior köti össze"],
  ["Pupilla fényreflex efferens szára", "nucleus oculomotorius accessorius (Edinger–Westphal)\n→ praeganglionaris parasympathicus rostok (nervus oculomotorius)\n→ ganglion ciliare\n→ nervi ciliares breves → musculus sphincter pupillae"],
  ["Musculus dilatator pupillae beidegzése", "centrum ciliospinale (Th1–2)\n→ ganglion cervicale superius\n→ plexus caroticus internus, plexus ophthalmicus\n→ nervi ciliares longi"],
  ["Centrum ciliospinale afferentációja", "az ellenoldali tractus opticusból\na hypothalamuson, agytörzsön és nyaki gerincvelőn át (tractus hypothalamospinalis)"],
  ["Akkomodáció anatómiai elemei", "lencse\nzonula ciliaris\nmusculus ciliaris"],
  ["Akkomodációs reflex útja", "afferens: látópálya → látókéreg → colliculus superior és nucleus praetectalis\n→ nucleus oculomotorius accessorius (Edinger–Westphal)\nefferens: nervus oculomotorius parasympathicus rostjai → ganglion ciliare → musculus ciliaris"]
]);

ANAT.notes["III/19"] = `
<section>
  <h3>Pupilla és akkomodáció</h3>
  <table>
    <tr><th>Reflex</th><th>Afferens</th><th>Központ</th><th>Efferens</th></tr>
    <tr><td>fényreflex</td><td>nervus opticus</td><td>nucleus praetectalis → Edinger–Westphal</td><td>ganglion ciliare → sphincter pupillae</td></tr>
    <tr><td>akkomodáció</td><td>látópálya, látókéreg</td><td>colliculus superior, praetectalis → Edinger–Westphal</td><td>ganglion ciliare → musculus ciliaris</td></tr>
  </table>
  <p class="key">Pupillatágítás: centrum ciliospinale (Th1–2) → ganglion cervicale superius → plexus caroticus internus → dilatator pupillae.</p>
</section>`;

// ---------- III/20 Látópálya, látótérkiesések (PDF 406–410) ----------
ANAT.add("III/20", [
  ["Látópálya neuronjai", "1. csapok, pálcikák\n2. bipoláris sejtek\n3. ganglionsejtek (nervus opticus)\n4. corpus geniculatum laterale (CGL)\n→ radiatio optica → area striata (Brodmann 17)"],
  ["Nervus opticus útja a koponyába", "canalis opticus, az arteria ophthalmicával együtt"],
  ["Mely rostok kereszteződnek a chiasma opticumban?", "a nasalis retinafélből érkező rostok\na temporalis retinafél rostjai nem kereszteződnek"],
  ["Corpus geniculatum laterale rétegei", "6 réteg\nazonos oldali temporalis retinafél: 2., 3., 5. réteg\nellenoldali nasalis retinafél: 1., 4., 6. réteg\nmacula: dorsalis lemezek; perifériás retina: ventralis lemezek"],
  ["Radiatio optica", "a CGL projekciós neuronjai\na capsula interna hátsó szárán át\naz area striatához (Brodmann 17)"],
  ["Area striata (Brodmann 17) retinotopiája", "a fissura calcarina két ajkán\nfelső retinafél: felső ajak\nalsó retinafél: alsó ajak"],
  ["Szekunder és tercier látómező", "area parastriata (Brodmann 18)\narea peristriata (Brodmann 19)\nasszociációs, képraktározó területek"],
  ["Nervus opticus teljes sérülése", "az adott szem vaksága"],
  ["Chiasma opticum középső sérülése", "a nasalis rostok kiesése\n→ bitemporalis hemianopsia"],
  ["Tractus opticus, CGL vagy radiatio optica sérülése", "homonym hemianopsia (a két szem összetartozó látótérfele vak)"],
  ["Miért marad meg a macularis látás radiatio-sérüléskor?", "a macula mindkét oldali látókéregre vetül"],
  ["Area 17 és area 18–19 kiesése", "kétoldali area 17: teljes vakság\narea 18, 19: optikai agnózia (lelki vakság), a tárgyat nem ismeri fel"],
  ["Extragenicularis opticus rostok", "colliculus superior: a tárgy térbeli helye\narea praetectalis: pupilla fényreflex\nhypothalamus: vegetatív, magatartási reakciók\ntegmentum mesencephali: vizuális és vestibularis reakciók összehangolása"]
]);

ANAT.notes["III/20"] = `
<section>
  <h3>Látópálya</h3>
  <p class="key">retina (csap/pálcika → bipoláris → ganglionsejt) → nervus opticus → chiasma (nasalis rostok kereszteződnek) → tractus opticus → CGL → radiatio optica → area 17</p>
  <table>
    <tr><th>Sérülés helye</th><th>Látótérkiesés</th></tr>
    <tr><td>nervus opticus</td><td>az adott szem vaksága</td></tr>
    <tr><td>chiasma közepe</td><td>bitemporalis hemianopsia</td></tr>
    <tr><td>tractus opticus, CGL, radiatio optica</td><td>homonym hemianopsia (macula megkímélve radiatio-sérüléskor)</td></tr>
    <tr><td>kétoldali area 17</td><td>teljes vakság</td></tr>
    <tr><td>area 18–19</td><td>optikai agnózia</td></tr>
  </table>
</section>`;

// ---------- III/21 Szemmozgások szabályozása (PDF 411–415) ----------
ANAT.add("III/21", [
  ["A szemmozgások összehangolásában részt vevő területek", "gyrus frontalis medius (Brodmann 8)\ncolliculus superior\nagytörzsi formatio reticularis (paramedian)\nnucleus perihypoglossus\nnucleus interstitialis (Cajal)\nfasciculus longitudinalis medialis"],
  ["Horizontális tekintés pályája", "Brodmann 8 → capsula interna → középagyi formatio reticularis\n→ a középagy–híd határon átkereszteződik\n→ ellenoldali hídi formatio reticularis (hídi tekintésközpont)\n→ ellenoldali nucleus nervi abducentis\n+ visszakereszteződő ág a fasciculus longitudinalis medialisban az azonos oldali oculomotorius-mag rectus medialis neuronjaihoz"],
  ["Melyik irányba fordítja a szemet egy kérgi tekintésközpont?", "az ellenkező oldal felé"],
  ["Tekintésbénulás a sérülés helye szerint", "kéregtől a középagyig: ellenoldali tekintésbénulás\nhídban: azonos oldali tekintésbénulás"],
  ["Vertikális tekintés pályája", "kétoldali pálya\ngyrus frontalis medius → nucleus interstitialis (Cajal)\n→ fasciculus longitudinalis medialis → oculomotorius- és trochlearis-mag"],
  ["Tekintésközpontok", "frontalis (Brodmann 8): akaratlagos, konjugált szem- és fejmozgás\nhídi (formatio reticularis): horizontális\nközépagyi (nucleus interstitialis Cajal, Darkschewitsch): vertikális, rotációs\noccipitalis (Brodmann 18, 19): reflexes, a colliculus superioron át"],
  ["Tiszta fel- és lefelé tekintés izmai", "fel: musculus rectus superior + musculus obliquus inferior\nle: musculus rectus inferior + musculus obliquus superior"],
  ["Konvergencia", "a kétoldali musculus rectus medialis a két szemet egymás felé fordítja\ncélja: közeli tárgy képe az identikus retinapontokra essen"],
  ["Az izomkúp tengelyének eltérése", "a szemizmok kúpjának tengelye vízszintesen 23°-kal lateralisan tér el a szem optikai tengelyétől"]
]);

ANAT.notes["III/21"] = `
<section>
  <h3>Tekintés</h3>
  <div class="two-col">
    <div class="pill-box"><b>horizontális</b><span>area 8 → ellenoldali hídi formatio reticularis → abducens-mag + fasciculus longitudinalis medialis → oculomotorius (rectus medialis)</span></div>
    <div class="pill-box"><b>vertikális</b><span>area 8 → nucleus interstitialis (Cajal) → fasciculus longitudinalis medialis → III., IV. mag</span></div>
  </div>
  <p class="key">Kérgi sérülés: ellenoldali tekintésbénulás · hídi sérülés: azonos oldali.</p>
  <p class="warn">A kézírásos jegyzet a felfelé tekintéshez a rectus superiort és az obliquus superiort írja; a jegyzet tankönyvi része szerint felfelé a rectus superior és az obliquus inferior húz össze.</p>
</section>`;

// ---------- III/22 A szem járulékos készülékei (PDF 413–418) ----------
ANAT.add("III/22", [
  ["Külső szemizmok", "musculus rectus bulbi superior, inferior, medialis, lateralis\nmusculus obliquus bulbi superior, inferior"],
  ["Anulus tendineus communis: mely izmok erednek rajta?", "musculus rectus bulbi inferior\nmusculus rectus bulbi medialis\nmusculus rectus bulbi lateralis"],
  ["Musculus obliquus bulbi superior lefutása", "a canalis opticus körül ered\nkerek ínja a trochleán (fovea trochlearis) bújik át, ott hegyesszögben megtörik\nhátra-lateral felé, a bulbus külső-felső-hátsó octansán tapad"],
  ["Musculus obliquus bulbi inferior lefutása", "a maxilla orbitalis felszínén, a crista lacrimalis posterior alsó vége mellett ered\na rectus inferior alatt halad el\na bulbus külső-alsó-hátsó octansán tapad"],
  ["Szemizmok beidegzése", "nervus oculomotorius: rectus superior, medialis, inferior, obliquus inferior\nnervus trochlearis: obliquus superior\nnervus abducens: rectus lateralis"],
  ["Rectus superior és inferior működése", "superior: emel, befelé térít, befelé hengerít\ninferior: süllyeszt, befelé térít, kifelé hengerít"],
  ["Obliquus superior és inferior működése", "superior: befelé hengerít, kifelé és lefelé térít\ninferior: kifelé hengerít, kifelé és felfelé térít"],
  ["Szemhéj szerkezete", "kívül bőr, belül kötőhártya\nmusculus orbicularis oculi (pars palpebralis)\ntarsus (tömött rostos pillaváz)\nmirigyek"],
  ["Szemhéj mirigyei", "Moll-mirigyek (glandulae ciliares): módosult verejtékmirigyek\nMeibom-mirigyek (glandulae tarsales): a tarsusba épült módosult faggyúmirigyek\nZeiss-mirigyek: a pillaszőrök faggyúmirigyei"],
  ["Musculus tarsalis superior et inferior", "simaizom a tarsus szélén\nsympathicus beidegzés\na szemrés tágasságát szabályozza"],
  ["Szemhéjemelő izom", "musculus levator palpebrae superioris"],
  ["Rima palpebrarum környéke", "medialis szemzug: lacus lacrimalis, caruncula lacrimalis\nlimbus palpebralis anterior: pillaszőrök\nlimbus palpebralis posterior: átmenet a kötőhártyába"],
  ["Tunica conjunctiva részei", "tunica conjunctiva palpebrarum\nfornix conjunctivae superior et inferior\ntunica conjunctiva bulbi"],
  ["Glandula lacrimalis", "fossa glandulae lacrimalis (felső-lateralis)\nsavós, nyálmirigyhez hasonló\n6–14 ductulus excretorius a fornix conjunctivae superiorba\nkönny: sós, kevés fehérje, lizozim"],
  ["Könnyelvezetés útja", "lacus lacrimalis → papilla lacrimalis (punctum)\n→ canaliculi lacrimales\n→ saccus lacrimalis (fossa sacci lacrimalis)\n→ ductus nasolacrimalis → meatus nasi inferior"],
  ["Musculus orbicularis oculi pars lacrimalis szerepe", "a könnytömlő lateralis falán ered\npislogáskor tágítja a tömlőt, szívó hatással elvezeti a könnyet"]
]);

ANAT.notes["III/22"] = `
<section>
  <h3>Szemizmok</h3>
  <table>
    <tr><th>Izom</th><th>Ideg</th><th>Működés</th></tr>
    <tr><td>rectus medialis</td><td>III.</td><td>befelé</td></tr>
    <tr><td>rectus lateralis</td><td>VI.</td><td>kifelé</td></tr>
    <tr><td>rectus superior</td><td>III.</td><td>fel, be, befelé hengerít</td></tr>
    <tr><td>rectus inferior</td><td>III.</td><td>le, be, kifelé hengerít</td></tr>
    <tr><td>obliquus superior</td><td>IV.</td><td>le, ki, befelé hengerít</td></tr>
    <tr><td>obliquus inferior</td><td>III.</td><td>fel, ki, kifelé hengerít</td></tr>
  </table>
</section>
<section>
  <h3>Szemhéj és könnykészülék</h3>
  <p>Mirigyek: Moll (verejték), Meibom (tarsalis faggyú), Zeiss (pilla-faggyú). Tarsalis izmok: sympathicus.</p>
  <p class="key">glandula lacrimalis → fornix superior → lacus lacrimalis → canaliculi → saccus lacrimalis → ductus nasolacrimalis → meatus nasi inferior</p>
  <p class="warn">A kézírásos jegyzet a pislogásnál azt írja, hogy a „musculus rectus bulbi superior” megy át a pillavázba. A szemhéjat a jegyzet szerint a musculus levator palpebrae superioris emeli; valószínűleg erre gondolt.</p>
</section>`;

// ---------- III/24 Külső fül és dobüreg (PDF 420–425) ----------
ANAT.add("III/24", [
  ["Auricula részei", "helix, anthelix, fossa triangularis, scapha\ntragus, antitragus, incisura intertragica\nconcha auriculae (cymba és cavum conchae)\nlobulus auriculae (porcmentes)"],
  ["Auricula váza és izmai", "rugalmas porc (cartilago auriculae)\nizmai csökevényesek, a nervus facialis idegzi be"],
  ["Meatus acusticus externus", "24 mm, enyhén S alakú\nkülső 10 mm porcos, belső 14 mm csontos\nfenekén a dobhártya (sulcus tympanicus)\nglandulae ceruminosae: cerumen"],
  ["Középfül részei", "membrana tympani\ncavum tympani\ntuba auditiva\nossicula auditus"],
  ["Dobhártya részei", "anulus fibrocartilagineus a sulcus tympanicusban\numbo, pars tensa\npars flaccida (az incisura tympanicánál)\nprominentia mallearis, stria mallearis, plica mallearis anterior et posterior"],
  ["Dobhártya szövettani rétegei", "stratum cutaneum\nstratum radiatum\nstratum circulare\nstratum mucosum"],
  ["Dobüreg hat fala", "felső: paries tegmentalis\nalsó: paries jugularis\nelülső: paries caroticus\nhátsó: paries mastoideus\noldalsó: paries membranaceus\nbelső: paries labyrinthicus"],
  ["Paries caroticus képletei", "canaliculi caroticotympanici (sympathicus rostok, erek)\ncanalis musculotubarius: semicanalis tubae auditivae (alsó) és semicanalis musculi tensoris tympani (felső)"],
  ["Paries mastoideus képletei", "aditus az antrum mastoideumhoz (felül)\ncanaliculus chordae tympani\neminentia pyramidalis (musculus stapedius)"],
  ["Paries labyrinthicus képletei", "promontorium (a csiga első kanyarulata)\nfenestra vestibuli (a stapes talpa zárja)\nprominentia canalis facialis\nprominentia canalis semicircularis lateralis\nprocessus cochleariformis"],
  ["Recessus epitympanicus", "a dobhártya fölé 7–8 mm-rel felterjedő rész (atticus)\nitt van a caput mallei és a corpus incudis\nhátrafelé az antrum mastoideum nyílik belőle"],
  ["Dobüreg klinikai beosztása", "epitympanum (recessus epitympanicus)\nmesotympanum\nhypotympanum"],
  ["Tuba auditiva", "a dobüreget az epipharynxszal köti össze\npars ossea (hátsó, kb. 12 mm) és pars cartilaginea (elülső)\nisthmus: a legszűkebb rész\nnyeléskor nyílik, kiegyenlíti a nyomást"],
  ["Hallócsontok", "malleus (caput, collum, manubrium, processus lateralis)\nincus (corpus, crus breve, crus longum, processus lenticularis)\nstapes (caput, crus anterius et posterius, basis)"],
  ["Hallócsontok ízületei", "articulatio incudomallearis (nyereg)\narticulatio incudostapedialis\nligamentum anulare stapedis a fenestra vestibuliban"],
  ["Musculus tensor tympani", "a semicanalis musculi tensoris tympaniban, a processus cochleariformison fordul\na manubrium mallein tapad\nnervus mandibularis (V/3.)\na dobhártyát befelé húzza, feszíti"],
  ["Musculus stapedius", "a test legkisebb harántcsíkolt izma\neminentia pyramidalis → caput stapedis\nnervus facialis\na stapes mozgását korlátozza (erős hang ellen véd)"],
  ["Dobüreg beidegzése", "nervus glossopharyngeus → nervus tympanicus (főleg)\nnervus mandibularis → nervus auriculotemporalis"],
  ["Dobüreg nyálkahártyája", "köbhám, a tuba felé csillós hengerhám\nkehelysejtek\nredők (plica mallearis anterior et posterior: chorda tympani)"],
  ["Külső és középfül fejlődése", "középfül nyálkahártyája és tuba: 1. garattasak (entoderma)\nkülső hallójárat: 1. külső garatbarázda\nfülkagyló: a nyílás körüli 6 ectodermalis gumó\nmalleus, incus: 1. ív porca (Meckel-porc)\nstapes: 2. ív porca"]
]);

ANAT.notes["III/24"] = `
<section>
  <h3>Dobüreg falai</h3>
  <table>
    <tr><th>Fal</th><th>Fontos képlet</th></tr>
    <tr><td>tegmentalis</td><td>tegmen tympani</td></tr>
    <tr><td>jugularis</td><td>canaliculus tympanicus (nervus tympanicus)</td></tr>
    <tr><td>caroticus</td><td>tuba auditiva, tensor tympani, caroticotympanicus csatornák</td></tr>
    <tr><td>mastoideus</td><td>antrum mastoideum, eminentia pyramidalis, chorda tympani</td></tr>
    <tr><td>membranaceus</td><td>dobhártya, recessus epitympanicus</td></tr>
    <tr><td>labyrinthicus</td><td>promontorium, fenestra vestibuli, prominentia canalis facialis</td></tr>
  </table>
  <div class="two-col">
    <div class="pill-box"><b>tensor tympani</b><span>V/3. · malleus</span></div>
    <div class="pill-box"><b>stapedius</b><span>VII. · stapes</span></div>
  </div>
  <p class="warn">A kézírásos jegyzet a dobhártya és a dobüreg ereinél az arteria maxillarist az „arteria carotis interna” ágának írja. A jegyzet más részeiben (I. rész) az arteria maxillaris az arteria carotis externa ága.</p>
</section>`;

// ---------- III/23 Orbita, a látószerv fejlődése (PDF 73–75, 418–419) ----------
ANAT.add("III/23", [
  ["Orbita alakja és tengelye", "négyoldalú piramis\ntengelye a sagittalis síktól kb. 20–25°-kal tér el\na medialis falak sagittalisak és párhuzamosak\na szemgolyó tengelye (axis bulbi) sagittalis"],
  ["Orbitát alkotó 7 csont", "os frontale\nos ethmoidale\nos sphenoidale\nos zygomaticum\nmaxilla\nos lacrimale\nos palatinum"],
  ["Orbita falai", "felső: pars orbitalis ossis frontalis, ala minor ossis sphenoidalis\nmedialis: processus frontalis maxillae, os lacrimale, lamina orbitalis ossis ethmoidalis, corpus ossis sphenoidalis\nalsó: maxilla, os zygomaticum, processus orbitalis ossis palatini\nlateralis: os zygomaticum, ala major ossis sphenoidalis, processus zygomaticus ossis frontalis"],
  ["Canalis opticus tartalma", "nervus opticus (II.)\narteria ophthalmica\nplexus ophthalmicus"],
  ["Fissura orbitalis superior tartalma", "nervus oculomotorius (III.)\nnervus trochlearis (IV.)\nnervus ophthalmicus (V/1.)\nnervus abducens (VI.)\nvena ophthalmica superior"],
  ["Fissura orbitalis inferior tartalma", "nervus infraorbitalis, nervus zygomaticus\nrami orbitales (ganglion pterygopalatinum)\nvena ophthalmica inferior\narteria et vena infraorbitalis"],
  ["Musculus orbitalis", "simaizom, a fissura orbitalis inferiort szűkíti\nsympathicus beidegzés (ganglion cervicale superius)"],
  ["Orbita kötőszöveti lemezei", "periorbita: a csonthártya\nvagina bulbi (Tenon-tok): hátulról veszi körül a szemgolyót\nseptum orbitale: elölről zárja az orbitát (ligamentum palpebrale mediale, raphe palpebralis lateralis)"],
  ["Szemserleg kialakulása", "22. nap: látótelepek az előagyhólyag két oldalán\n→ szemhólyag → az ectodermát a lencsetelep kialakítására indukálja\n→ a hólyag betüremkedik: kettős falú szemserleg\nfissura choroidea: a 7. hétre záródik"],
  ["Lencse fejlődése", "lencseplacode (felszíni ectoderma) → lencsehólyag\na hátsó fal sejtjei lencserostokká alakulnak"],
  ["Retina fejlődése", "szemserleg külső fala: stratum pigmentosum\nbelső fal: idegi réteg (hátsó 4/5: fotoreceptorok, neuronok, gliasejtek)\naz idegrostok a szemserleg nyelében haladnak: nervus opticus"],
  ["Iris és corpus ciliare fejlődése", "a szemserleg peremi része (pigmentált külső réteg) adja a hámot\nmusculus sphincter és dilatator pupillae\nmusculus ciliaris: mesenchymából"],
  ["Choroidea, sclera, cornea fejlődése", "a szemet körülvevő mesenchyma:\nbelső, pia materhez hasonló réteg → choroidea\nkülső, dura materhez hasonló réteg → sclera\ncornea: felszíni ectoderma + stroma + szemcsarnok-endothel"],
  ["Üvegtest fejlődése", "a fissura choroideán benyomuló mesenchyma\narteria et vena hyaloidea\nfinom rosthálózat kocsonyás anyaggal"]
]);

ANAT.notes["III/23"] = `
<section>
  <h3>Orbita nyílásai</h3>
  <table>
    <tr><th>Nyílás</th><th>Tartalom</th></tr>
    <tr><td>canalis opticus</td><td>II., arteria ophthalmica</td></tr>
    <tr><td>fissura orbitalis superior</td><td>III., IV., V/1., VI., vena ophthalmica superior</td></tr>
    <tr><td>fissura orbitalis inferior</td><td>nervus infraorbitalis, nervus zygomaticus, vena ophthalmica inferior</td></tr>
    <tr><td>canalis nasolacrimalis</td><td>ductus nasolacrimalis</td></tr>
  </table>
</section>
<section>
  <h3>A szem fejlődése</h3>
  <p class="key">szemhólyag → szemserleg (retina) · felszíni ectoderma → lencse · mesenchyma → choroidea, sclera, üvegtest</p>
</section>`;

// ---------- III/25 Csontos és hártyás labyrinthus, fundus meatus acustici interni (PDF 426–429) ----------
ANAT.add("III/25", [
  ["Belső fül folyadékterei", "perilympha: a csontos és hártyás labyrinthus között\nendolympha: a hártyás labyrinthusban"],
  ["Csontos labyrinthus részei", "vestibulum\ncanales semicirculares ossei\ncochlea"],
  ["Vestibulum képletei", "fenestra vestibuli (lateralisan)\ncrista vestibuli, pyramis vestibuli\nrecessus ellipticus (utriculus), recessus sphericus (sacculus), recessus cochlearis\naqueductus vestibuli\nmaculae cribrosae superior, media, inferior"],
  ["Csontos ívjáratok", "a tér három síkjában: anterior, posterior, lateralis\n5 szárral nyílnak a vestibulumba\ncrus osseum commune: az elülső és hátsó ívjárat közös szára\ncrus simplex és crus ampullare"],
  ["Cochlea felépítése", "modiolus (tengely), körülötte 2¾ fordulat (canalis spiralis cochleae)\nlamina spiralis ossea\nscala vestibuli (felül) és scala tympani (alul)\nhelicotrema: a két scala közlekedése a csúcsban\naz első kanyarulat okozza a promontoriumot"],
  ["Ganglion spirale", "a canalis spiralis modioliban\nbipoláris sejtek: perifériás águk a lamina spiralis osseában a Corti-szervhez\ncentrális ágaik a nervus cochlearist alkotják"],
  ["Mi zárja a scala tympanit?", "a membrana tympani secundaria (a fenestra cochleae-ban)"],
  ["Perilymphás zsilipek", "aqueductus vestibuli: recessus ellipticus → pyramis hátsó felszíne\ncanaliculus cochleae: scala tympani → fossula petrosa és fossa jugularis közé"],
  ["Fundus meatus acustici interni négy mezője", "felső-elülső: area nervi facialis\nfelső-hátsó: area vestibularis superior (nervus utriculoampullaris)\nalsó-hátsó: area vestibularis inferior (nervus saccularis), lateralisabban foramen singulare (nervus ampullaris posterior)\nalsó-elülső: area cochleae (nervus cochlearis)\na crista transversa osztja fel"],
  ["Hártyás labyrinthus részei", "utriculus\nsacculus\nductus semicirculares\nductus cochlearis"],
  ["Utriculus", "a recessus ellipticusban\n5 ívjárati szár nyílik bele\nductus utriculosaccularis → ductus endolymphaticus\nmacula utriculi (nervus utricularis)"],
  ["Sacculus", "a recessus sphericusban, kisebb\nmacula sacculi (nervus saccularis)\nductus endolymphaticus → saccus endolymphaticus\nductus reuniens → ductus cochlearis"],
  ["Ductus cochlearis falai", "alsó: lamina basilaris (rajta az organum spirale)\nfelső: paries vestibularis (Reissner-membrán), a legvékonyabb\nlateralis: stria vascularis (endolymphatermelés)\nvégei: caecum vestibulare, caecum cupulare"]
]);

ANAT.notes["III/25"] = `
<section>
  <h3>Labyrinthus</h3>
  <div class="two-col">
    <div class="pill-box"><b>csontos</b><span>vestibulum, ívjáratok, cochlea · perilympha</span></div>
    <div class="pill-box"><b>hártyás</b><span>utriculus, sacculus, ductus semicirculares, ductus cochlearis · endolympha</span></div>
  </div>
  <p class="key">scala vestibuli ↔ helicotrema ↔ scala tympani (membrana tympani secundaria)</p>
  <p>Fundus: elöl fent facialis, hátul fent utriculoampullaris, hátul lent saccularis + ampullaris posterior, elöl lent cochlearis.</p>
</section>`;

// ---------- III/26 Macula, crista, Corti-szerv (PDF 430–431) ----------
ANAT.add("III/26", [
  ["Vestibularis végszervek helye", "macula utriculi és macula sacculi\ncrista ampullaris a három ívjárat ampullájában"],
  ["Macula felépítése", "támasztósejtek és secunder érzékhámsejtek\nsejtenként 60–100 stereocilium és 1 kinocilium\notolithmembrán otoconiákkal (mészkristály)\nkehelyszerű afferens végződés (ganglion vestibulare)"],
  ["Crista ampullaris felépítése", "félhold alakú hámmegvastagodás az ampullában\nrajta kocsonyás cupula"],
  ["Szőrsejtek ingere", "a ciliumok elhajlása\na kinocilium felé: az impulzusszám nő\nellenkező irányba: csökken"],
  ["Crista és macula adekvát ingere", "crista ampullaris: szöggyorsulás (relatív endolymphaáramlás hajlítja a cupulát)\nmacula: gravitáció, egyenes vonalú gyorsulás (liftreakció)"],
  ["Corti-szerv támasztósejtjei", "pillérsejtek: belső és külső sor, köztük az alagút\nCorti-lympha tölti ki a réseket"],
  ["Corti-szerv szőrsejtjei", "1 sor belső szőrsejt (a modiolus felé)\n3 sor külső szőrsejt\n50–150 stereocilium, kinocilium nincs\nfelettük a membrana tectoria"],
  ["Corti-szerv idegvégződései", "ganglion spirale afferens rostjai a belső és a külső szőrsejteken\nefferens rostok az oliva superiorból"],
  ["Békésy-féle vándorló hullám", "a stapes rezgése a perilymphában a csúcs felé vándorló hullámot kelt\nmély hang: kitérési maximum a csúcs közelében\nmagas hang: a csiga alapjánál"]
]);

ANAT.notes["III/26"] = `
<section>
  <h3>Végszervek</h3>
  <table>
    <tr><th>Végszerv</th><th>Felépítmény</th><th>Inger</th></tr>
    <tr><td>macula</td><td>otolithmembrán</td><td>gravitáció, lineáris gyorsulás</td></tr>
    <tr><td>crista ampullaris</td><td>cupula</td><td>szöggyorsulás</td></tr>
    <tr><td>Corti-szerv</td><td>membrana tectoria</td><td>hang (mély: csúcs, magas: alap)</td></tr>
  </table>
  <p class="key">Vestibularis szőrsejt: stereociliumok + 1 kinocilium · cochlearis: csak stereociliumok.</p>
</section>`;

ANAT.addImage("III/21", "tekintes", "img/tekinteskozpontok.jpg", "Tekintésközpontok, szemmozgások koordinálása", [
  "frontalis tekintésközpont (area 8)",
  "area peristriata (area 19)",
  "area parastriata (area 18)",
  "area striata (area 17)",
  "a reflexes szemmozgások pályája",
  "az akaratlagos szemmozgások pályája",
  "vertikális tekintésközpont a középagyban",
  "nucleus Darkschewitsch",
  "nucleus interstitialis (Cajal)",
  "colliculus superior",
  "nucleus nervi trochlearis (IV.)",
  "colliculus inferior",
  "fasciculus longitudinalis medialis",
  "nucleus nervi abducentis (VI.)",
  "horizontális tekintésközpont a hídban",
  "tractus vestibulospinalis",
  "nucleus vestibularis inferior (Roller)",
  "nucleus vestibularis medialis (Schwalbe)",
  "nucleus vestibularis lateralis (Deiters)",
  "nucleus vestibularis superior (Bechterew)",
  "corpus geniculatum laterale (CGL)",
  "a retina rostjai",
  "nucleus nervi oculomotorii (III.)",
  "nervus abducens a musculus rectus lateralishoz",
  "nervus oculomotorius a musculus rectus medialishoz"
]);

// ---------- III/27 Hallópálya és vestibularis pályák (PDF 432–440) ----------
ANAT.add("III/27", [
  ["Ganglion vestibulare (Scarpa)", "a fundus meatus acustici interniben\nbipoláris neuronok\nperifériás ágak: nervus utriculoampullaris, nervus saccularis, nervus ampullaris posterior"],
  ["Nervus utriculoampullaris ágai", "nervus utricularis\nnervus ampullaris anterior\nnervus ampullaris lateralis"],
  ["Vestibularis magok", "nucleus vestibularis superior (Bechterew)\nnucleus vestibularis medialis (Schwalbe)\nnucleus vestibularis lateralis (Deiters)\nnucleus vestibularis inferior (Roller)"],
  ["Elsődleges vestibularis rostok a kisagyban", "a pedunculus cerebellaris inferioron át\nmoharostként a kisagymagvakban és a kéregben (nodulus, flocculus)"],
  ["Vestibularis magok efferens kapcsolatai", "kisagy: tractus vestibulocerebellaris (medialis, inferior mag)\ngerincvelő: tractus vestibulospinalis medialis et lateralis\nszemmozgató magok: fasciculus longitudinalis medialis (vestibuloocularis reflex)\nformatio reticularis\nthalamus VPM (kétoldali)"],
  ["Tractus vestibulospinalis medialis és lateralis eredete", "medialis: nucleus vestibularis medialis\nlateralis: nucleus vestibularis lateralis (Deiters) és inferior\naz elülső kötegben, a nyak-, törzs- és végtagizmok tónusát szabályozzák"],
  ["Vestibularis rendszer kérgi vetülete", "VPM → parietalis lebeny a sulcus intraparietalis tájékán (a testhelyzet tudatosulása)"],
  ["Hallópálya neuronjai", "1. ganglion spirale\n2. nucleus cochlearis ventralis et dorsalis\n3. nucleus olivaris superior (és nucleus corporis trapezoidei)\n4. colliculus inferior (lemniscus lateralison át)\n5. corpus geniculatum mediale\n→ radiatio acustica → gyri temporales transversi (Heschl, area 41, 42)"],
  ["Hallópálya kereszteződései", "stria acustica ventralis (corpus trapezoideum)\nstria acustica intermedia\nstria acustica dorsalis"],
  ["Hallópálya tonotópiája", "a csigaalap (magas hang) rostjai a cochlearis magok medialis részén\nmély hang: oliva superior dorsalis része, magas: ventralis része\nhallókéreg: a magas hangok medialisan"],
  ["Brachium colliculi inferioris", "a colliculus inferior → corpus geniculatum mediale rostjai"],
  ["Olivocochlearis nyaláb", "efferens rostok az oliva superiorból a Corti-szervhez\nalkalmazkodás, szűrés, kontraszterősítés"],
  ["Hallópálya reflexei", "fasciculus longitudinalis medialis: szemmozgás a zaj irányába\ntractus tectospinalis: fejforgatás a zaj felé vagy védekezésként ellenkező irányba"]
]);

ANAT.addImage("III/27", "hallopalya", "img/hallopalya.jpg", "A hallópálya sémája", [
  "membrana tectoria",
  "szőrsejtek (szekunder érzékhám)",
  "membrana basilaris és a Corti-szerv",
  "ganglion spirale bipoláris sejtekkel (1. neuron)",
  "nervus cochlearis (a VIII. agyidegből)",
  "tractus corticospinalis",
  "nuclei corporis trapezoidei et corpus trapezoideum",
  "nucleus olivaris superior (3. neuron)",
  "nucleus cochlearis ventralis (2. neuron)",
  "nucleus cochlearis dorsalis (2. neuron)",
  "stria acustica dorsalis et intermedia",
  "lemniscus lateralis et nuclei lemnisci laterales",
  "colliculus inferior (4. neuron)",
  "corpus geniculatum mediale (5. neuron)",
  "radiatio acustica",
  "gyri temporales transversi (Heschl, area 41)"
]);

ANAT.addImage("III/27", "vestib", "img/vestibularis-rendszer.jpg", "A vestibularis rendszer összeköttetései", [
  "macula sacculi és macula utriculi",
  "cristae ampullares",
  "ganglion vestibulare bipoláris sejtekkel",
  "nucleus vestibularis inferior (Roller)",
  "nucleus vestibularis medialis (Schwalbe)",
  "nucleus vestibularis lateralis (Deiters)",
  "nucleus vestibularis superior (Bechterew)",
  "tractus vestibulocerebellaris a nodulushoz és a flocculushoz",
  "fasciculus longitudinalis medialis",
  "nucleus nervi trochlearis (IV.)",
  "nucleus nervi oculomotorii (III.)",
  "nucleus nervi abducentis (VI.)",
  "tractus vestibulospinalis"
]);

ANAT.notes["III/27"] = `
<section>
  <h3>1. Hallópálya</h3>
  <p class="key">ganglion spirale → nucleus cochlearis ventralis/dorsalis → (corpus trapezoideum) oliva superior → lemniscus lateralis → colliculus inferior → corpus geniculatum mediale → radiatio acustica → Heschl (area 41, 42)</p>
  <p>Tonotópia minden szinten. Efferens: olivocochlearis nyaláb.</p>
  <figure><img src="img/hallopalya.jpg" alt="Hallópálya sémája"><figcaption>A hallópálya (számok: képkártyán)</figcaption></figure>
</section>
<section>
  <h3>2. Vestibularis rendszer</h3>
  <p>Ganglion vestibulare (Scarpa) → 4 vestibularis mag → kisagy, gerincvelő (vestibulospinalis), fasciculus longitudinalis medialis (szemmozgató magok), thalamus VPM.</p>
  <p class="warn">A belső fül fejlődéséről a PDF-ben nincs szöveg ennél a tételnél.</p>
</section>`;
