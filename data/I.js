// I. Fej-nyak: csontok, ízületek, izmok, zsigerek — forrás: a csatolt PDF (lásd megfeleltetes.md)

// ---------- I/1 Basis cranii externa (PDF 5–10) ----------
ANAT.add("I/1", [
  ["A koponya páros csontjai", "os parietale\nos temporale\nos nasale\nos lacrimale\nmaxilla\nos zygomaticum\nos palatinum\nconcha nasalis inferior"],
  ["A koponya páratlan csontjai", "os frontale\nos occipitale\nos sphenoidale\nvomer\nos ethmoidale"],
  ["Calvaria és basis cranii határvonala", "arcus superciliaris\nprotuberantia occipitalis externa"],
  ["Tájékozódási pontok a basis cranii externán", "foramen magnum\nprocessus mastoideus\nprocessus styloideus\nprocessus pterygoideus"],
  ["Fissura pterygomaxillaris — helye, összeköttetése, tartalma", "a maxilla és az os sphenoidale között\nfossa pterygopalatina ↔ fossa infratemporalis\narteria maxillaris\nvenae sphenopalatinae\nnervi alveolares superiores posteriores"],
  ["Processus palatinus maxillae", "a palatum durum elülső kétharmada\na két oldali között: sutura palatina mediana\nhátul a lamina horizontalis ossis palatini csatlakozik: sutura palatina transversa"],
  ["Foramen incisivum — hová vezet, mi halad benne?", "canalis incisivus → meatus nasi communis\narteria nasopalatina\nnervus nasopalatinus"],
  ["Foramen palatinum majus és foramina palatina minora", "cavum oris ↔ fossa pterygopalatina\naz azonos nevű erek és idegek (arteria és nervus palatinus major, minores)"],
  ["Canalis musculotubarius — két része és tartalmuk", "semicanalis musculi tensoris tympani: musculus tensor tympani\nsemicanalis tubae auditivae: tuba auditiva (Eustach-kürt)\ncavum tympani ↔ basis cranii externa"],
  ["Foramen stylomastoideum", "a canalis facialis külső nyílása (processus styloideus és mastoideus között)\nnervus facialis (VII.)\narteria stylomastoidea"],
  ["Foramen jugulare — alakja", "8-as alakú\naz os temporale és az os occipitale incisura jugularisai alkotják\na processus intrajugularisok osztják ketté"],
  ["Foramen jugulare — pars nervosa (anteromedialis rész) tartalma", "nervus glossopharyngeus (IX.)\nnervus vagus (X.)\nnervus accessorius (XI.)\narteria meningea posterior\nsinus petrosus inferior"],
  ["Foramen jugulare — pars venosa (posterolateralis rész) tartalma", "vena jugularis interna"],
  ["Canalis caroticus — tartalma", "arteria carotis interna\nplexus caroticus internus (sympathicus fonat)\nplexus venosus caroticus internus"],
  ["Fossula petrosa", "a fossa jugularis és az apertura externa canalis carotici között\nbenne a ganglion inferius nervi glossopharyngei\nközepén a canaliculus tympanicus nyílása"],
  ["Canaliculus tympanicus — tartalma", "nervus tympanicus (a nervus glossopharyngeus ága)\narteria tympanica inferior\na cavum tympaniba vezet"],
  ["Fissura petrosquamosa és fissura petrotympanica (Glaser) helye", "a fossa mandibularis hátsó pereme mögötti keskeny csontél két oldalán\nelőtte: fissura petrosquamosa\nmögötte: fissura petrotympanica (Glaser)"],
  ["Foramen ovale — tartalma", "nervus mandibularis (V/3.)\nplexus venosus foraminis ovalis\nramus meningeus accessorius (az arteria meningea media ága)\nesetenként nervus petrosus minor"],
  ["Foramen spinosum — tartalma", "arteria meningea media (a dura mater fő artériája)\nvenae meningeae mediae\nramus meningeus nervi mandibularis"],
  ["Foramen lacerum", "az ala major ossis sphenoidalis és a pars petrosa között\nsynchondrosis sphenopetrosa porca tölti ki\nnervus petrosus major (a nervus facialisból)\nnervus petrosus minor (a nervus glossopharyngeusból)"],
  ["Canalis pterygoideus (Vidianus)", "basis cranii externa (foramen lacerum) → fossa pterygopalatina\nnervus canalis pterygoidei = nervus petrosus major + nervus petrosus profundus\narteria canalis pterygoidei"],
  ["Canalis nervi hypoglossi — tartalma", "nervus hypoglossus (XII.)\nplexus venosus canalis nervi hypoglossi\nramus meningeus arteriae pharyngeae ascendentis"],
  ["Canalis condylaris", "nem állandó, a condylus occipitalis mögött\nvena emissaria condylaris"],
  ["Canaliculus mastoideus", "fossa jugularis → fissura tympanomastoidea\nramus auricularis nervi vagi"],
  ["Canaliculus cochleae (aquaeductus cochleae)", "belső fül ↔ basis cranii externa\nperilymphás zsilip"],
  ["Foramen magnum — tartalma", "medulla oblongata / gerincvelő\narteria vertebralis\narteria spinalis anterior\narteria spinalis posterior\nradix spinalis nervi accessorii\nplexus venosus vertebralis internus"],
  ["Vena jugularis interna környezete a koponyaalapnál", "előtte kissé medialisan: nervus glossopharyngeus, vagus, accessorius (IX., X., XI.)\nmedialisan: nervus hypoglossus (XII.)\nlateralisan 5–6 mm-re: nervus facialis (VII.)\nelőtte: arteria carotis interna"],
  ["Fossa scaphoidea és sulcus tubae auditivae", "fossa scaphoidea: a processus pterygoideus medialis lemezének tövénél\nsulcus tubae auditivae: az ala major hátsó széle mentén, benne a fülkürt porcos része"],
  ["Tuberculum pharyngeum", "a pars basilaris ossis occipitalis alsó felszínén, a foramen magnum előtt\nelőtte húzódik a garat hátsó falának eredési vonala"],
  ["Tuberculum articulare és fossa mandibularis", "fossa mandibularis: az articulatio temporomandibularis ízvápája\ntuberculum articulare: előtte; rá is ráhúzódik az ízületi porc\nbelőle ered a processus zygomaticus"]
]);

ANAT.notes["I/1"] = `
<section>
  <h3>1. A koponya csontjai</h3>
  <div class="two-col">
    <div class="pill-box"><b>páros</b><span>os parietale, os temporale, os nasale, os lacrimale, maxilla, os zygomaticum, os palatinum, concha nasalis inferior</span></div>
    <div class="pill-box"><b>páratlan</b><span>os frontale, os occipitale, os sphenoidale, vomer, os ethmoidale</span></div>
  </div>
  <p>A mandibula ízülettel, az os hyoideum szalagosan kapcsolódik a koponyához. A calvaria és a basis cranii határa: arcus superciliaris – protuberantia occipitalis externa.</p>
</section>
<section>
  <h3>2. Tájékozódás</h3>
  <p class="key">Nagy támpontok: <b>foramen magnum, processus mastoideus, processus styloideus, processus pterygoideus</b>. Ezekhez viszonyítva keresd a canalis caroticust, a foramen jugularét és a foramen lacerumot.</p>
  <p>A processus pterygoideus mögött lateral felé sorban: <b>foramen ovale → foramen spinosum</b>; a pterygoideus töve mögött a <b>foramen lacerum</b>.</p>
</section>
<section>
  <h3>3. Nyílások és tartalmuk</h3>
  <table>
    <tr><th>Nyílás</th><th>Tartalom</th></tr>
    <tr><td>foramen magnum</td><td>medulla oblongata, arteria vertebralis, arteria spinalis anterior et posterior, radix spinalis nervi accessorii, plexus venosus vertebralis internus</td></tr>
    <tr><td>foramen jugulare</td><td>pars nervosa: IX., X., XI. agyideg, arteria meningea posterior; pars venosa: vena jugularis interna</td></tr>
    <tr><td>canalis nervi hypoglossi</td><td>nervus hypoglossus (XII.), vénás fonat</td></tr>
    <tr><td>canalis caroticus</td><td>arteria carotis interna, plexus caroticus internus, plexus venosus caroticus internus</td></tr>
    <tr><td>foramen lacerum</td><td>nervus petrosus major (VII.-ből), nervus petrosus minor (IX.-ből)</td></tr>
    <tr><td>foramen ovale</td><td>nervus mandibularis (V/3.), plexus venosus foraminis ovalis</td></tr>
    <tr><td>foramen spinosum</td><td>arteria meningea media, ramus meningeus nervi mandibularis</td></tr>
    <tr><td>foramen stylomastoideum</td><td>nervus facialis (VII.), arteria stylomastoidea</td></tr>
    <tr><td>canalis pterygoideus (Vidianus)</td><td>nervus petrosus major + profundus, arteria canalis pterygoidei → fossa pterygopalatina</td></tr>
    <tr><td>canaliculus tympanicus</td><td>nervus tympanicus (IX.), arteria tympanica inferior</td></tr>
    <tr><td>canaliculus mastoideus</td><td>ramus auricularis nervi vagi</td></tr>
    <tr><td>canalis musculotubarius</td><td>musculus tensor tympani, tuba auditiva</td></tr>
    <tr><td>foramen incisivum</td><td>arteria nasopalatina, nervus nasopalatinus</td></tr>
    <tr><td>fissura pterygomaxillaris</td><td>arteria maxillaris, venae sphenopalatinae, nervi alveolares superiores posteriores</td></tr>
  </table>
</section>
<section>
  <h3>4. Topográfiai kulcs</h3>
  <p class="key">A vena jugularis interna előtt kissé medialisan a <b>IX., X., XI.</b>, medialisan a <b>XII.</b> agyideg; lateralisan 5–6 mm-re lép ki a <b>VII.</b>; közvetlenül a foramen jugulare előtt lép be az <b>arteria carotis interna</b>.</p>
</section>`;

// ---------- I/2 Basis cranii interna (PDF 11–19) ----------
ANAT.add("I/2", [
  ["Fossa cranii anterior és media határa", "az ala minor ossis sphenoidalis hátsó széle\na sulcus chiasmatis elülső pereme"],
  ["Fossa cranii media és posterior határa", "oldalt: margo superior partis petrosae (sulcus sinus petrosi superioris)\nközépen: dorsum sellae"],
  ["Fossa cranii anterior — mit tartalmaz, mely csontok alkotják?", "homloklebenyek és bulbus olfactoriusok\nos frontale pars orbitalis\nos ethmoidale lamina cribrosa\nos sphenoidale kis szárnya (és a nagy szárny egy darabja)"],
  ["Crista galli", "a lamina perpendicularis ossis ethmoidalis felfelé kiemelkedő része\na falx cerebri rögzülési pontja"],
  ["Lamina cribrosa — mi halad át rajta?", "fila olfactoria\narteria ethmoidalis anterior\nnervus ethmoidalis anterior\nvena ethmoidalis anterior\n→ cavum nasi"],
  ["Foramen coecum", "az embrionális korban az orrüreg felé nyíló nyílás\nvena emissaria foraminis coeci"],
  ["Canalis opticus — tartalma", "nervus opticus (II.)\narteria ophthalmica\nplexus ophthalmicus"],
  ["Fissura orbitalis superior — tartalma", "nervus oculomotorius (III.)\nnervus trochlearis (IV.)\nnervus ophthalmicus (V/1.)\nnervus abducens (VI.)\nvena ophthalmica superior\nramus orbitalis arteriae meningeae mediae"],
  ["Foramen rotundum", "fossa cranii media → fossa pterygopalatina\nnervus maxillaris (V/2.)"],
  ["Az ala major nyílásai elölről hátrafelé", "foramen rotundum (kerek, legelöl)\nforamen ovale (ovális)\nforamen spinosum (apró, leghátul)"],
  ["Foramen venosum (Vesalii)", "a foramen ovalétól anteromedialisan\nvena emissaria sphenoidalis"],
  ["Sella turcica részei", "tuberculum sellae\nfossa hypophysialis\ndorsum sellae\nprocessus clinoideus anterior, medius, posterior"],
  ["Processus clinoideus anterior, medius, posterior", "anterior: az ala minor hátrafelé kiugró nyúlványa\nmedius: a tuberculum sellae oldalra nyúló kis nyúlványa\nposterior: a dorsum sellae felső széleinek nyúlványai"],
  ["Impressio trigeminalis", "a pars petrosa elülső felszínén, az apex közelében\na ganglion trigeminale (Gasseri) okozza"],
  ["Hiatus canalis nervi petrosi majoris — tartalma", "nervus petrosus major\nramus petrosus arteriae meningeae mediae\n(a geniculum canalis facialisból)"],
  ["Hiatus canalis nervi petrosi minoris — tartalma", "nervus petrosus minor\narteria tympanica superior\n(a cavum tympaniból)"],
  ["Tegmen tympani", "a dobüreg teteje\na pars petrosa elülső felszínének része, az eminentia arcuatától előre"],
  ["Meatus acusticus internus — tartalma", "nervus facialis (VII.)\nnervus intermedius\nnervus vestibulocochlearis (VIII.)\narteria et venae labyrinthi"],
  ["Fundus meatus acustici interni — areák és tartalmuk", "area nervi facialis: nervus facialis\narea cochlearis: nervus cochlearis\narea vestibularis superior: nervus utriculoampullaris\narea vestibularis inferior: nervus saccularis\nforamen singulare: nervus ampullaris posterior"],
  ["Foramen magnum — tartalma (belső koponyaalap felől)", "medulla oblongata\narteriae vertebrales, arteria spinalis anterior, arteriae spinales posteriores\nvenae vertebrales, plexus venosus vertebralis internus\nradix spinalis nervi accessorii\nligamentum apicis dentis, membrana tectoria"],
  ["Clivus", "az os occipitale pars basilarisa\nés a corpus ossis sphenoidalis hátsó felszíne alkotja"],
  ["Protuberantia occipitalis interna — a belőle induló barázdák", "sulcus sinus sagittalis superioris (felfelé)\nsulcus sinus transversi (két oldalra)\ncrista occipitalis interna (lefelé, a foramen magnumig)"],
  ["Fossa cerebralis és fossa cerebellaris", "a squama occipitalis belső felszínén\nfossa cerebralis: hátsó-felső páros gödör\nfossa cerebellaris: elülső-alsó páros gödör"],
  ["Aquaeductus vestibuli", "labyrinthus osseus (vestibulum) ↔ fossa cranii posterior\nductus endolymphaticus, saccus endolymphaticus"],
  ["Foramen mastoideum", "vena emissaria mastoidea\nramus meningeus arteriae occipitalis"],
  ["Hol sérül legkönnyebben az arteria meningea media?", "ahol a halántékpikkely és az ékcsont nagy szárnya vékony koponyafalat alkot"],
  ["A fossa cranii media legmélyebb pontja", "a foramen ovale és a foramen spinosum tájéka"],
  ["Synchondrosis petrooccipitalis jelentősége", "a pyramis csúcsa nem csontosan, hanem synchondrosissal kapcsolódik\nfeltehetőleg csökkenti a hang csontos vezetését a fogazat felől"],
  ["Venae emissariae szerepe (vena emissaria mastoidea, condylaris)", "a foramen jugulare vagy a vena jugularis interna elzáródásakor kerülőutat adnak a vénás vérnek\nhelyük és méretük változatos"]
]);

ANAT.notes["I/2"] = `
<section>
  <h3>1. Három koponyagödör</h3>
  <table>
    <tr><th>Gödör</th><th>Tartalom, határ</th></tr>
    <tr><td>fossa cranii anterior</td><td>homloklebeny, bulbus olfactorius; hátsó határa az ala minor hátsó széle és a sulcus chiasmatis</td></tr>
    <tr><td>fossa cranii media</td><td>halántéklebenyek; közepén a sella turcica; hátsó határa a margo superior partis petrosae és a dorsum sellae</td></tr>
    <tr><td>fossa cranii posterior</td><td>kisagy, agytörzs; a tentorium cerebelli rekeszti el; legnagyobb nyílása a foramen magnum</td></tr>
  </table>
</section>
<section>
  <h3>2. Nyílások</h3>
  <table>
    <tr><th>Nyílás</th><th>Hová?</th><th>Tartalom</th></tr>
    <tr><td>lamina cribrosa</td><td>cavum nasi</td><td>fila olfactoria, arteria és nervus ethmoidalis anterior</td></tr>
    <tr><td>canalis opticus</td><td>orbita</td><td>nervus opticus, arteria ophthalmica</td></tr>
    <tr><td>fissura orbitalis superior</td><td>orbita</td><td>III., IV., V/1., VI., vena ophthalmica superior</td></tr>
    <tr><td>foramen rotundum</td><td>fossa pterygopalatina</td><td>nervus maxillaris (V/2.)</td></tr>
    <tr><td>foramen ovale</td><td>fossa infratemporalis</td><td>nervus mandibularis (V/3.)</td></tr>
    <tr><td>foramen spinosum</td><td>fossa infratemporalis</td><td>arteria meningea media</td></tr>
    <tr><td>foramen lacerum</td><td>basis cranii externa</td><td>nervus petrosus major et minor</td></tr>
    <tr><td>meatus acusticus internus</td><td>belső fül</td><td>VII., nervus intermedius, VIII., arteria labyrinthi</td></tr>
    <tr><td>foramen jugulare</td><td>basis cranii externa</td><td>IX., X., XI., vena jugularis interna</td></tr>
    <tr><td>canalis nervi hypoglossi</td><td>basis cranii externa</td><td>XII.</td></tr>
  </table>
  <p class="key">Az ala major nyílásai elölről hátra: <b>rotundum → ovale → spinosum</b>.</p>
</section>
<section>
  <h3>3. Fundus meatus acustici interni</h3>
  <ul>
    <li>area nervi facialis – nervus facialis</li>
    <li>area cochlearis – nervus cochlearis</li>
    <li>area vestibularis superior – nervus utriculoampullaris</li>
    <li>area vestibularis inferior – nervus saccularis</li>
    <li>foramen singulare – nervus ampullaris posterior</li>
  </ul>
</section>`;

// ---------- I/3 Norma frontalis et lateralis (PDF 20–22) ----------
ANAT.add("I/3", [
  ["Norma frontalis — a koponya elölnézetén látható csontok", "os frontale, os parietale\nos nasale\nos sphenoidale (ala minor, ala major)\nos ethmoidale (lamina perpendicularis), os temporale\nos zygomaticum, maxilla\nconcha nasalis media et inferior, vomer\nmandibula"],
  ["Norma frontalis — nevezetes pontok és nyílások", "glabella, nasion\nforamen (incisura) frontale, foramen supraorbitale\nmargo supraorbitalis, margo infraorbitalis\nforamen infraorbitale\napertura piriformis, spina nasalis anterior\nforamen mentale"],
  ["Norma lateralis — varratok", "sutura coronalis\nsutura sagittalis (felülről)\nsutura lambdoidea\nsutura squamosa\nsutura sphenoparietalis\nsutura sphenofrontalis\nsutura sphenosquamosa"],
  ["Norma lateralis — az os temporale látható részei", "pars squamosa\nmeatus acusticus externus\nprocessus mastoideus\nprocessus styloideus\nprocessus zygomaticus (arcus zygomaticus része)"],
  ["Arcus zygomaticus", "az os zygomaticum processus temporalisa\nés az os temporale processus zygomaticusa alkotja"],
  ["Sutura sagittalis", "a két os parietale között\na test középsíkjában (sagittalisan)"],
  ["Sutura coronalis (sutura frontalis)", "az os frontale és az ossa parietalia, illetve az os sphenoidale között\na sutura sagittalisra merőleges"],
  ["Sutura lambdoidea", "a két os parietale és a squama ossis occipitalis között"],
  ["Bregma", "a sutura sagittalis és a sutura coronalis találkozási pontja\nújszülöttben itt van a fonticulus (fontanella) major"],
  ["Lambda", "a sutura sagittalis és a sutura lambdoidea találkozási pontja\nújszülöttben itt van a fonticulus (fontanella) minor"],
  ["Pterion — mely csontok találkoznak és miért fontos?", "os frontale, os sphenoidale, os parietale (és os temporale)\nbelső felszínén halad az arteria meningea media elülső ága\nkoponyasérüléskor itt sérülhet → koponyaűri artériás vérzés"],
  ["Asterion — mely csontok találkoznak és miért fontos?", "os parietale, os occipitale, os temporale\nbelső felszínén a sulcus sinus transversi (sinus transversus)\nsérüléskor jelentős koponyaűri vérzés lehet"],
  ["Kutacsok (fonticuli)", "fonticulus major (bregma): átlagosan az első életév végére záródik\nfonticulus minor (lambda): születésre záródik\nfonticulus sphenoideus és mastoideus: kisebbek, hamarabb záródnak"],
  ["Calvaria és basis cranii elválasztása", "a glabellát a protuberantia occipitalis externával összekötő vonal\nfölötte: calvaria (koponyatető)\nalatta: basis cranii"],
  ["Calvaria — alkotó csontok", "os frontale\nos occipitale pars squamosa\nossa parietalia nagy része\nos temporale pars squamosa teteje"],
  ["Calvaria — belső felszín képletei", "sulcus sinus sagittalis superioris\nfoveolae granulares (pókhálóhártya-bolyhok benyomatai)\nsulci arteriosi (os parietale)"],
  ["Calvaria csontjainak szerkezete", "lamina externa és lamina interna\nközöttük szivacsos diploe\ncanales diploici: bennük vénák\nforamen parietale: emissarium"],
  ["A koponya oldalirányú röntgenképén látható képletek", "lamina orbitalis\nsinus sphenoidalis\nprocessus clinoideus anterior\nfossa hypophysialis, dorsum sellae\nporus acusticus externus\ncellulae mastoideae"]
]);

ANAT.notes["I/3"] = `
<section>
  <h3>1. Norma frontalis</h3>
  <p>Csontok: os frontale, os parietale, os nasale, os sphenoidale (ala minor és major), os ethmoidale, os temporale, os zygomaticum, maxilla, concha nasalis media és inferior, vomer, mandibula.</p>
  <p class="key">Nyílások: foramen supraorbitale (incisura frontalis), foramen infraorbitale, foramen mentale, apertura piriformis, spina nasalis anterior.</p>
</section>
<section>
  <h3>2. Norma lateralis és varratok</h3>
  <table>
    <tr><th>Varrat</th><th>Csontok</th></tr>
    <tr><td>sutura sagittalis</td><td>két os parietale</td></tr>
    <tr><td>sutura coronalis</td><td>os frontale – ossa parietalia (és os sphenoidale)</td></tr>
    <tr><td>sutura lambdoidea</td><td>ossa parietalia – squama ossis occipitalis</td></tr>
    <tr><td>sutura squamosa</td><td>os parietale – os temporale pars squamosa</td></tr>
  </table>
</section>
<section>
  <h3>3. Nevezetes pontok</h3>
  <table>
    <tr><th>Pont</th><th>Hol?</th><th>Jelentőség</th></tr>
    <tr><td>bregma</td><td>sagittalis + coronalis</td><td>fonticulus major (1 éves korra zárul)</td></tr>
    <tr><td>lambda</td><td>sagittalis + lambdoidea</td><td>fonticulus minor (születésre zárul)</td></tr>
    <tr><td>pterion</td><td>frontale, sphenoidale, parietale</td><td><span class="warn">arteria meningea media elülső ága</span> → koponyaűri vérzés</td></tr>
    <tr><td>asterion</td><td>parietale, occipitale, temporale</td><td>sinus transversus → vénás vérzés</td></tr>
  </table>
</section>
<section>
  <h3>4. Calvaria</h3>
  <p>Határa: glabella – protuberantia occipitalis externa. Szerkezete: lamina externa + diploe (canales diploici, vénák) + lamina interna. Belső felszínén sulcus sinus sagittalis superioris, foveolae granulares, sulci arteriosi.</p>
</section>`;

// ---------- I/4 Az arckoponya csontjai (PDF 23–30) ----------
ANAT.add("I/4", [
  ["Az arckoponya szerepe", "meghatározza az arc formáját\naz orbita, az orrüreg és a szájüreg szilárd váza"],
  ["Os palatinum — alakja és két lemeze", "L alakú, páros csont a maxillák mögött\nlamina horizontalis (vízszintes szár)\nlamina perpendicularis (függőleges szár)"],
  ["Os palatinum — lamina horizontalis kapcsolatai", "középen: sutura palatina mediana, crista nasalis hátsó része, spina nasalis posterior\nelőre a processus palatinus maxillae-hez: sutura palatina transversa"],
  ["Os palatinum — lamina perpendicularis nyúlványai", "processus orbitalis (az orbita medialis falához)\nprocessus sphenoidalis\nközöttük az incisura sphenopalatina"],
  ["Foramen sphenopalatinum", "az os palatinum incisura sphenopalatinája\nés az os sphenoidale teste alkotja"],
  ["Canalis palatinus major — alkotása és nyílása", "a maxilla és az os palatinum sulcus palatinus majora alkotja\nnyílása: foramen palatinum majus"],
  ["Processus pyramidalis ossis palatini", "a lamina perpendicularis és horizontalis találkozásánál hátul\nbeilleszkedik az incisura pterygoideába → fossa pterygoidea"],
  ["Os zygomaticum — szerepe", "az arc formájának egyik fő meghatározója\nrágáskor a felső fogakra nehezedő nyomást az arcus zygomaticus felé vezeti"],
  ["Os zygomaticum — nyúlványai", "processus frontalis: az orbita lateralis kerete\nprocessus temporalis: az os temporale processus zygomaticusával az arcus zygomaticust alkotja"],
  ["Canalis zygomaticus nyílásai", "foramen zygomaticoorbitale (facies orbitalis, bemenet)\nforamen zygomaticofaciale (facies lateralis)\nforamen zygomaticotemporale (facies temporalis)\nY alakú csatorna"],
  ["Os lacrimale", "apró páros csont a maxilla processus frontalisa és a lamina orbitalis ossis ethmoidalis között\naz orbita medialis és az orrüreg lateralis falának része\ncrista lacrimalis posterior, sulcus lacrimalis"],
  ["Canalis nasolacrimalis", "a maxilla és az os lacrimale sulcus lacrimalisa alkotja\na fossa sacci lacrimalistól indul\naz orrüregbe a concha nasalis inferior alatt nyílik"],
  ["Os nasale", "páros csont, a csontos orrhát\nlateralisan a maxilla processus frontalisa (nasalisa), felül az os frontale, medialisan az ellenoldali os nasale"],
  ["Vomer", "a csontos orrsövény hátsó-alsó része\nlamina perpendicularis: a crista nasalison támaszkodik\nala vomeris: rajta támaszkodik az os sphenoidale teste\nfelül: crista sphenoidalis és az os ethmoidale lamina perpendicularisa"],
  ["Concha nasalis inferior", "önálló csont (a felső és középső kagyló az os ethmoidale része)\na maxilla medialis felszínéhez kapcsolódik a hiatus maxillaris alsó pereménél\nalatta nyílik a canalis nasolacrimalis"],
  ["Os hyoideum — részei és szerepe", "corpus ossis hyoidei\ncornu majus (hátrafelé)\ncornu minus (felfelé, a nagy szarv kezdeténél)\na gége és a garat felfüggesztése; csak szalagosan rögzül a koponyához"]
]);

ANAT.notes["I/4"] = `
<section>
  <h3>1. Az arckoponya csontjai</h3>
  <p>Maxilla, os palatinum, os zygomaticum, os lacrimale, os nasale, vomer, concha nasalis inferior, mandibula (+ os ethmoidale, os hyoideum). Az orbita, az orrüreg és a szájüreg váza.</p>
  <p class="key">A maxilla, a mandibula és az os hyoideum részletei az I/12., az os ethmoidale az I/6. tételben.</p>
</section>
<section>
  <h3>2. Kis csontok röviden</h3>
  <table>
    <tr><th>Csont</th><th>Lényeg</th></tr>
    <tr><td>os palatinum</td><td>L alakú; lamina horizontalis (szájpad hátsó része, spina nasalis posterior) és lamina perpendicularis (processus orbitalis, processus sphenoidalis, processus pyramidalis)</td></tr>
    <tr><td>os zygomaticum</td><td>processus frontalis és temporalis; canalis zygomaticus (zygomaticoorbitale, -faciale, -temporale)</td></tr>
    <tr><td>os lacrimale</td><td>orbita medialis fala; crista lacrimalis posterior; fossa sacci lacrimalis → canalis nasolacrimalis</td></tr>
    <tr><td>os nasale</td><td>a csontos orrhát</td></tr>
    <tr><td>vomer</td><td>az orrsövény hátsó-alsó része; ala vomeris</td></tr>
    <tr><td>concha nasalis inferior</td><td>önálló csont; alatta nyílik a canalis nasolacrimalis</td></tr>
  </table>
</section>`;

// ---------- I/5 Os temporale (PDF 31–41) ----------
ANAT.add("I/5", [
  ["Os temporale — részei", "pars squamosa\npars tympanica\npars petrosa (pars petromastoidea, benne a pars mastoidea)\npars hyoidea (processus styloideus)"],
  ["Pars squamosa — felszínei", "külső felszíne: a fossa temporalis nagy része\nbelső felszínén érbarázdák: arteria et vena meningea media ágai\nvízszintes része: a fossa cranii media alja, kívül a fossa infratemporalis teteje"],
  ["Pars squamosa — képletei", "processus zygomaticus (→ arcus zygomaticus)\nfossa mandibularis\ntuberculum articulare\ncrista supramastoidea (linea temporalis)\nsulcus arteriae temporalis mediae"],
  ["Pars tympanica", "U alakban hajlított lemez a processus mastoideus előtt, a squama alatt\nközrefogja a meatus acusticus externust\nbelső peremén sulcus tympanicus (a dobhártya kerete)\nspina tympanica major et minor\nalsó éle: vagina processus styloidei"],
  ["Fissurák a fossa mandibularis mögött", "fissura tympanosquamosa\nfissura petrosquamosa\nfissura petrotympanica (Glaser) → dobüregbe vezet, benne a chorda tympani"],
  ["Fissura tympanomastoidea", "a pars tympanica és a processus mastoideus között\nide nyílik a canaliculus mastoideus (ramus auricularis nervi vagi)"],
  ["Pars petrosa — alakja és helyzete", "háromoldalú piramis (régi neve pyramis)\nalapja lateral felé néz, a processus mastoideusba megy át\ncsúcsa (apex partis petrosae) az os occipitale és os sphenoidale közé ékelődik; synchondrosis sphenopetrosa → foramen lacerum"],
  ["Pars petrosa — élei és barázdáik", "margo superior: sulcus sinus petrosi superioris\nmargo posterior: sulcus sinus petrosi inferioris (az os occipitaléval közösen)"],
  ["Pars petrosa — facies anterior (cerebralis) képletei", "impressio trigeminalis (ganglion trigeminale Gasseri)\nhiatus et sulcus nervi petrosi majoris\nhiatus et sulcus nervi petrosi minoris\neminentia arcuata (canalis semicircularis anterior)\ntegmen tympani"],
  ["Pars petrosa — facies posterior (cerebellaris) képletei", "porus et meatus acusticus internus (VII., VIII., belső fül erei)\napertura externa aquaeductus vestibuli"],
  ["Pars petrosa — facies inferior képletei", "processus styloideus\nforamen stylomastoideum\nfossa jugularis, incisura jugularis\ncanaliculus mastoideus (a fossa jugularis mélyén)\napertura externa canalis carotici\nfossula petrosa (benne a canaliculus tympanicus nyílása)"],
  ["Pars mastoidea — képletei", "processus mastoideus, benne cellulae mastoideae\nincisura mastoidea\nsulcus arteriae occipitalis\neminentia juxtamastoidea (a kettő között)\nbelső felszínén sulcus sinus sigmoidei, foramen mastoideum"],
  ["Canalis facialis — lefutása", "a meatus acusticus internus fenekéről indul\nelőször merőlegesen a piramis tengelyére\ngeniculum canalis facialis (hiatus canalis nervi petrosi majoris)\nhátra a dobüreg medialis falán (prominentia canalis facialis)\nlefelé fordul → foramen stylomastoideum"],
  ["Canalis facialis — elágazó idegek", "geniculumnál: nervus petrosus major\nfüggőleges szakasz elején: nervus stapedius (canaliculus nervi stapedii)\nfüggőleges szakasz végén: chorda tympani (canaliculus chordae tympani)"],
  ["Canaliculus tympanicus (Jacobson) útja", "a fossula petrosából indul\na dobüreg medialis falán plexus tympanicus\na dobüreg tetején hiatus canalis nervi petrosi minoris\ntartalma: nervus tympanicus (IX.), arteria tympanica inferior → nervus petrosus minor"],
  ["Canalis caroticus lefutása", "apertura externa a piramis alsó felszínén, felfelé indul\nmegtörve a piramis tengelyében előre és medial felé fut\napertura interna a piramis csúcsánál\ntartalma: arteria carotis interna, sympathicus és vénás fonat"],
  ["Canaliculi caroticotympanici", "canalis caroticus → cavum tympani elülső fala (paries caroticus)\narteriae et nervi caroticotympanici"],
  ["Canalis musculotubarius kimenete és tartalma", "a cavum tympani elülső falától a nasopharynx felé\nfelső, szűk: semicanalis musculi tensoris tympani — musculus tensor tympani\nalsó, tág: semicanalis tubae auditivae — tuba auditiva"],
  ["Canaliculus chordae tympani", "a canalis facialis utolsó szakaszából\nfissura petrotympanicán (Glaser) lép ki\nchorda tympani, arteria tympanica posterior"],
  ["Canaliculus stapedius", "a canalis facialis pars mastoideájából az eminentia pyramidalishoz (dobüreg hátsó fala)\nnervus et musculus stapedius"],
  ["Aquaeductus (canaliculus) vestibuli tartalma", "ductus et saccus endolymphaticus\nramus meningeus arteriae occipitalis\nvenae labyrinthi"],
  ["Canaliculus cochleae tartalma", "ductus perilymphaticus\nvena canaliculi cochleae\nkimenete a fossula petrosától medialisan"],
  ["Hallócsontok", "malleus\nincus\nstapes\n(a dobüregben, az os temporalén belül)"]
]);

ANAT.notes["I/5"] = `
<section>
  <h3>1. Részek</h3>
  <table>
    <tr><th>Rész</th><th>Fő képletek</th></tr>
    <tr><td>pars squamosa</td><td>processus zygomaticus, fossa mandibularis, tuberculum articulare, crista supramastoidea</td></tr>
    <tr><td>pars tympanica</td><td>meatus acusticus externus, sulcus tympanicus, vagina processus styloidei</td></tr>
    <tr><td>pars petrosa</td><td>3 felszín, 3 él; impressio trigeminalis, eminentia arcuata, tegmen tympani, meatus acusticus internus</td></tr>
    <tr><td>pars mastoidea</td><td>processus mastoideus (cellulae mastoideae), incisura mastoidea, sulcus sinus sigmoidei</td></tr>
    <tr><td>pars hyoidea</td><td>processus styloideus</td></tr>
  </table>
</section>
<section>
  <h3>2. Csatornák</h3>
  <table>
    <tr><th>Csatorna</th><th>Út</th><th>Tartalom</th></tr>
    <tr><td>canalis caroticus</td><td>apertura externa → interna</td><td>arteria carotis interna, plexusok</td></tr>
    <tr><td>canalis facialis</td><td>porus acusticus internus → foramen stylomastoideum</td><td>nervus facialis (ágai: petrosus major, stapedius, chorda tympani)</td></tr>
    <tr><td>canaliculus tympanicus</td><td>fossula petrosa → dobüreg → hiatus nervi petrosi minoris</td><td>nervus tympanicus → nervus petrosus minor</td></tr>
    <tr><td>canalis musculotubarius</td><td>dobüreg → nasopharynx</td><td>musculus tensor tympani, tuba auditiva</td></tr>
    <tr><td>canaliculus mastoideus</td><td>fossa jugularis → fissura tympanomastoidea</td><td>ramus auricularis nervi vagi</td></tr>
    <tr><td>canaliculus chordae tympani</td><td>→ fissura petrotympanica</td><td>chorda tympani</td></tr>
    <tr><td>aquaeductus vestibuli</td><td>vestibulum → facies posterior</td><td>ductus et saccus endolymphaticus</td></tr>
    <tr><td>canaliculus cochleae</td><td>cochlea → fossula petrosa mellett</td><td>ductus perilymphaticus</td></tr>
  </table>
  <p class="key">A canalis facialis menete: belső hallójárat → <b>geniculum</b> (nervus petrosus major) → dobüreg medialis fala → lefelé (nervus stapedius, chorda tympani) → <b>foramen stylomastoideum</b>.</p>
</section>`;

// ---------- I/6 Os frontale, os ethmoidale, Rtg-anatómia (PDF 21, 23–24, 42–47) ----------
ANAT.add("I/6", [
  ["Os frontale — részei", "squama ossis frontalis\npars orbitalis\npars nasalis"],
  ["Os frontale — varratai", "margo parietalis: sutura coronalis\nmargo sphenoidalis: sutura frontosphenoidalis\nincisura ethmoidalis: sutura frontoethmoidalis\nsutura frontozygomatica, frontolacrimalis, nasofrontalis, maxillofrontalis"],
  ["Sinus frontalis", "az os frontaléban lévő nyálkahártyával bélelt melléküreg\nközépen aszimmetrikus septum sinuum frontalium választja ketté\nkijárata: infundibulum ethmoidale → hiatus semilunaris elülső része"],
  ["Spina nasalis ossis frontalis", "az orrcsontok támasztéka\na csontos orrsövény felső részének illeszkedési helye"],
  ["Os frontale — nemi különbségek", "nőben: erősebb tuber frontale, függőlegesebb homlok\nférfiban: gyengébb tuber frontale, erősebb arcus superciliaris, hátradőlőbb homlok"],
  ["Os ethmoidale — alakja és fő részei", "T alakú, vékony lemezekből álló páratlan csont\nlamina cribrosa (vízszintes)\nlamina perpendicularis (függőleges, orrsövény)\ncrista galli\nlabyrinthus ethmoidalis (cellulae ethmoidales)"],
  ["Labyrinthus ethmoidalis — felszínei", "medialis felszín: a cavum nasi felé, róla indul a concha nasalis superior és media\nlateralis felszín: lamina orbitalis (lamina papyracea) — az orbita medialis fala\nválaszfal az orbita és a cavum nasi között"],
  ["Processus uncinatus, bulla ethmoidalis, hiatus semilunaris", "processus uncinatus: a labyrinthus elejéről hátrahajló sarló alakú nyúlvány\nbulla ethmoidalis: a legnagyobb cellula\nközöttük a hiatus semilunaris → elöl infundibulum ethmoidale, hátul a sinus maxillaris nyílása"],
  ["Foramen ethmoidale anterius és posterius", "anterius: az os frontaléval közösen, az orbitából a lamina cribrosa fölé vezet (arteria és nervus ethmoidalis anterior)\nposterius: a lamina orbitalison, a hátsó rostasejtekhez"],
  ["Os ethmoidale kapcsolatai a labyrinthus körül", "előre: processus frontalis maxillae\nhátra: lamina perpendicularis ossis palatini\nalatta önálló csontként: concha nasalis inferior"],
  ["Csontok csoportosítása alak szerint (példával)", "ossa longa: humerus\nossa brevia: os hamatum\nossa plana: costae\nossa irregularia: vertebrae\nossa pneumatica: os ethmoidale"],
  ["Periosteum és endosteum", "periosteum: a csont külső felét borítja, kivéve a porcos részeket\nendosteum: kollagénrostok vékony rétege + sejtréteg (őssejtek, osteoprogenitor sejtek, osteoblastok, osteoclastok)"],
  ["Csontregeneráció lépései", "vérzés, gyulladásos sejtek → osteoprogenitorok aktiválódnak\nosteoblastok, fibroblastok mátrixot termelnek\nlágyszövetes callus (porcszövet képződik)\nenchondralis csontosodás → csontos callus\nosteoclastok lebontják a felesleget\nsebészi rögzítéssel: primer gyógyulás"]
]);

ANAT.addImage("I/6", "rtg-lat", "img/rtg-lateralis.jpg", "A koponya oldalirányú röntgenképe", {
  "1": "sinus frontalis", "2": "sinus ethmoidalis (cellulae ethmoidales)", "3": "sinus sphenoidalis", "4": "sinus maxillaris",
  "5": "processus clinoideus anterior", "6": "fossa hypophysialis", "7": "processus clinoideus posterior", "8": "clivus",
  "9": "a pars petrosa ossis temporalis nagy denzitású árnyéka", "10": "meatus acusticus externus", "11": "cellulae mastoideae",
  "12": "nasopharynx", "13": "angulus mandibulae", "14": "arcus anterior atlantis", "15": "dens axis",
  "16": "arcus posterior atlantis", "17": "protuberantia occipitalis interna",
  "A": "sutura coronalis", "B": "sutura lambdoidea", "C": "az arteria meningea media ágainak barázdái (sulci arteriosi)"
});
ANAT.addImage("I/6", "rtg-pa", "img/rtg-pa.jpg", "A koponya postero-anterior röntgenképe", [
  "sinus frontalis", "crista galli", "lamina cribrosa", "ala minor ossis sphenoidalis", "fissura orbitalis superior",
  "margo superior partis petrosae", "a pars petrosa ossis temporalis árnyéka", "lamina perpendicularis ossis ethmoidalis",
  "vomer", "sinus maxillaris", "concha nasalis inferior", "ramus mandibulae", "corpus mandibulae"
]);

ANAT.notes["I/6"] = `
<section>
  <h3>1. Os frontale</h3>
  <p>Részei: squama, pars orbitalis, pars nasalis. Varratai: coronalis, frontosphenoidalis, frontoethmoidalis, frontozygomatica, frontolacrimalis, nasofrontalis, maxillofrontalis.</p>
  <p class="key"><b>Sinus frontalis</b> → infundibulum ethmoidale → hiatus semilunaris (meatus nasi medius). Septum sinuum frontalium: aszimmetrikus.</p>
</section>
<section>
  <h3>2. Os ethmoidale</h3>
  <table>
    <tr><th>Rész</th><th>Lényeg</th></tr>
    <tr><td>lamina cribrosa</td><td>foramina cribrosa: koponyaüreg ↔ orrüreg</td></tr>
    <tr><td>lamina perpendicularis</td><td>a csontos orrsövény része; felül crista galli (falx cerebri)</td></tr>
    <tr><td>labyrinthus ethmoidalis</td><td>cellulae ethmoidales; medialisan concha nasalis superior és media; lateralisan lamina orbitalis (papyracea)</td></tr>
    <tr><td>processus uncinatus, bulla ethmoidalis</td><td>közöttük a hiatus semilunaris</td></tr>
  </table>
</section>
<section>
  <h3>3. Általános osteologia</h3>
  <p>Kb. 206 csont, mesodermalis eredet. Típusok: ossa longa, brevia, plana, irregularia, pneumatica. Csontregeneráció: vérzés → lágyszövetes callus → porc → enchondralis csontosodás → csontos callus → átépülés.</p>
</section>
<section>
  <h3>4. Röntgen-anatómia</h3>
  <figure><img src="img/rtg-lateralis.jpg" alt="Oldalirányú koponya-röntgen"><figcaption>Oldalirányú felvétel — a számokat a képkártyákon gyakorolhatod.</figcaption></figure>
  <figure><img src="img/rtg-pa.jpg" alt="PA koponya-röntgen"><figcaption>Postero-anterior felvétel.</figcaption></figure>
</section>`;

// ---------- I/7 Os occipitale, os parietale, újszülött koponya (PDF 22, 48–52) ----------
ANAT.add("I/7", [
  ["Os occipitale — négy része", "squama occipitalis (a foramen magnum mögött)\npartes laterales (páros, oldalt)\npars basilaris (a foramen magnum előtt)\n(mind a foramen magnumot veszik körül)"],
  ["Foramen magnum — alakja és tartalma", "tág, ovális, sagittalis hossztengelyű; síkja közel vízszintes\nmeninges, plexus venosus vertebralis internus (sinus marginalis)\narteriae vertebrales, arteria spinalis anterior\nmedulla oblongata / medulla spinalis\nradices spinales nervi accessorii"],
  ["Squama occipitalis — külső felszín", "protuberantia occipitalis externa (kitapintható)\nlinea nuchalis suprema\nlinea nuchalis superior\nlinea nuchalis inferior"],
  ["Eminentia cruciformis", "kereszt alakú csontléc a squama occipitalis belső felszínén\nközéppontja: protuberantia occipitalis interna\nnégy gödörre osztja: fossae cerebrales és fossae cerebellares"],
  ["Partes laterales ossis occipitalis — képletei", "tuberculum jugulare\ncanalis nervi hypoglossi (alatta)\nincisura jugularis (→ foramen jugulare)\nsulcus sinus sigmoidei\ncondylus occipitalis (kívül)"],
  ["Condylus occipitalis", "előre gyengén konvergáló, cipőtalphoz hasonló domború ízfelszín\noldaluk elülső részén nyílik a canalis nervi hypoglossi"],
  ["Pars basilaris ossis occipitalis", "rövid, téglalap alakú lejtő a foramen magnum elülső pereme felé\nfelfelé a dorsum sellaebe megy át → clivus\n16 éves korig synchondrosis sphenooccipitalis választja el az ékcsonttól\nkívül tuberculum pharyngeum\noldalt synchondrosis petrooccipitalis (belül sulcus sinus petrosi inferioris)"],
  ["Os parietale", "páros, négyszögletű gömbhéj-darab: négy szél, négy szöglet\nbelül sulcus sinus sagittalis superioris (a két csont együtt)\nfoveolae granulares (arachnoidea-bolyhok)\nsulci arteriosi et venosi (arteria meningea media és vénája)"],
  ["Újszülött koponya jellegzetességei", "kerek, vékony csontok\na törzshöz képest nagy koponya\naz arckoponya aránytalanul kicsi (kicsi mandibula, hiányzó orrmelléküregek)"],
  ["Calvaria növekedése", "külső felszínen osteoblast-, belső felszínen osteoclast-tevékenység\na lapos csontok a varratok mentén is nőnek"],
  ["Kutacsok kialakulása", "kettőnél több csont találkozásánál késik a szögletek kialakulása\nott csont helyett kötőszövet marad"],
  ["Fonticulus major (anterior)", "a két os parietale és a kétrészes homlokpikkely között\nrombusz (papírsárkány) alakú, sagittalis hossztengelyű\nátlagos záródás: 18–24. élethónap"],
  ["Fonticulus minor (posterior)", "a két os parietale és a nyakszirti pikkely között\nháromszögletű\nátlagos záródás: 2–3. élethónap"],
  ["Fonticulus sphenoidalis és mastoideus", "sphenoidalis (anterolateralis): os parietale elülső-alsó szöglete és ala major között, záródás kb. 6. élethónap\nmastoideus (posterolateralis): os parietale hátsó-alsó szöglete és os temporale között, záródás 6–18. élethónap"],
  ["Fonticulus major gyakorlati jelentősége", "záródási idő (korai, késői)\nelődomborodás: nő a koponyaűri nyomás (encephalitis, meningitis, hydrocephalus)\nbesüllyedés: dehydratio, malnutritio\nultrahangos agyvizsgálat\nvérvétel a sinus sagittalis superiorból\nszívzörejek hallgatózása, fejhelyzet a szülőcsatornában"],
  ["Desmalisan csontosodó koponyacsontok", "os parietale, os frontale, os occipitale squamája, os temporale squamája\nmaxilla, os zygomaticum, mandibula, os nasale, os lacrimale, os palatinum, vomer, concha nasalis inferior"],
  ["Chondralisan csontosodó koponyacsontok", "os occipitale (a squama kivételével)\nos temporale (a squama és a processus styloideus kivételével)\nos ethmoidale\nos hyoideum, processus styloideus"],
  ["Varrattípusok", "sutura serrata (fogazott)\nsutura plana (sima)\nsutura squamosa (pikkelyes)"],
  ["Varratok normális záródása", "sutura frontalis (metopica): 2. életév\nsutura sagittalis: 20–30. életév\nsutura coronalis: 30–40. életév\nsutura lambdoidea: 40–50. életév\nsutura squamosa: 50. életév után"],
  ["Korai varratzáródás (craniosynostosis) formái", "sutura coronalis: turricephalia\nsutura sagittalis: scaphocephalia\nsutura lambdoidea: plagiocephalia\nsutura frontalis: trigonocephalia\na sutura frontalis el nem záródása: metopismus"]
]);

ANAT.notes["I/7"] = `
<section>
  <h3>1. Os occipitale</h3>
  <table>
    <tr><th>Rész</th><th>Képletek</th></tr>
    <tr><td>squama</td><td>kívül protuberantia occipitalis externa, lineae nuchales (suprema, superior, inferior); belül eminentia cruciformis, protuberantia occipitalis interna, sulcus sinus transversi, fossae cerebrales et cerebellares</td></tr>
    <tr><td>partes laterales</td><td>condylus occipitalis, canalis nervi hypoglossi, tuberculum jugulare, incisura jugularis, sulcus sinus sigmoidei</td></tr>
    <tr><td>pars basilaris</td><td>clivus, tuberculum pharyngeum, synchondrosis sphenooccipitalis (16 éves korig) és petrooccipitalis</td></tr>
  </table>
</section>
<section>
  <h3>2. Os parietale</h3>
  <p>Négy szél, négy szöglet. Belül sulcus sinus sagittalis superioris, foveolae granulares, sulci arteriosi (arteria meningea media).</p>
</section>
<section>
  <h3>3. Kutacsok</h3>
  <table>
    <tr><th>Kutacs</th><th>Hol?</th><th>Záródás</th></tr>
    <tr><td>fonticulus major</td><td>2 os parietale + homlokpikkely (bregma)</td><td>18–24. hónap</td></tr>
    <tr><td>fonticulus minor</td><td>2 os parietale + nyakszirti pikkely (lambda)</td><td>2–3. hónap</td></tr>
    <tr><td>fonticulus sphenoidalis</td><td>os parietale + ala major</td><td>6. hónap</td></tr>
    <tr><td>fonticulus mastoideus</td><td>os parietale + os temporale</td><td>6–18. hónap</td></tr>
  </table>
  <p class="key">A fonticulus major <b>elődomborodik</b>, ha nő a koponyaűri nyomás, és <b>besüpped</b> dehydratióban.</p>
</section>
<section>
  <h3>4. Varratok</h3>
  <table>
    <tr><th>Varrat</th><th>Normális záródás</th><th>Korai záródás</th></tr>
    <tr><td>sutura frontalis (metopica)</td><td>2. év</td><td>trigonocephalia (nem záródik: metopismus)</td></tr>
    <tr><td>sutura sagittalis</td><td>20–30. év</td><td>scaphocephalia</td></tr>
    <tr><td>sutura coronalis</td><td>30–40. év</td><td>turricephalia</td></tr>
    <tr><td>sutura lambdoidea</td><td>40–50. év</td><td>plagiocephalia</td></tr>
    <tr><td>sutura squamosa</td><td>50. év után</td><td>–</td></tr>
  </table>
</section>`;

// ---------- I/8 Os sphenoidale (PDF 53–55) ----------
ANAT.add("I/8", [
  ["Os sphenoidale — fő részei", "corpus\n2 ala major\n2 ala minor\n2 processus pterygoideus"],
  ["Corpus ossis sphenoidalis — elülső felszín", "a recessus sphenoethmoidalis hátsó fala\ncrista sphenoidalis\nkétoldalt apertura sinus sphenoidalis"],
  ["Corpus ossis sphenoidalis — alsó és hátsó felszín", "alsó: felülről határolja a choanákat; hozzá illeszkedik a vomer\nhátsó: a pars basilaris ossis occipitalisszal nő össze"],
  ["Corpus ossis sphenoidalis — oldalsó felszín", "elöl-alul erednek az alae majores\nhátul sulcus caroticus (a pyramis csúcsával a canalis caroticus belépése)"],
  ["Corpus ossis sphenoidalis — felső felszín képletei", "canalis opticus\nprocessus clinoideus anterior\nsulcus chiasmatis (fölötte a chiasma opticum)\ntuberculum sellae, processus clinoideus medius\nsella turcica, fossa hypophysialis\ndorsum sellae, processus clinoideus posterior"],
  ["Ala major — facies cerebralis", "a fossa cranii media része\nforamen rotundum\nforamen ovale\nforamen spinosum\naz ala minorral közrefogja a fissura orbitalis superiort"],
  ["Ala major — külső felszín", "a crista infratemporalis osztja:\nfacies temporalis (felső, függőleges)\nfacies infratemporalis (alsó, vízszintes)"],
  ["Ala major — facies orbitalis és facies maxillaris", "facies orbitalis: rombusz alakú, az orbita oldalfala; fissura orbitalis superior et inferior határolja\nfacies maxillaris: rajta nyílik a foramen rotundum; a fossa pterygopalatina hátsó fala"],
  ["Ala minor", "vékony, kardszerű, vízszintes lemez\nelöl az os frontale pars orbitalisával varrat\nhátsó szabad széle: a fossa cranii anterior és media határa\nalatta: fissura orbitalis superior"],
  ["Processus pterygoideus — felépítése", "a test és az ala major találkozásától lefelé futó kettős lemez\nlamina lateralis: szélesebb, rövidebb\nlamina medialis: keskenyebb, hosszabb, vége hamulus pterygoideus\nközöttük fossa pterygoidea\noldalról a choanákat határolja"],
  ["Fossa scaphoidea", "a lamina medialis processus pterygoidei hátsó szélének vájulata\nbele fekszik a tuba auditiva porcos része"],
  ["Canalis pterygoideus (Vidianus) helye", "a processus pterygoideus tövét hátulról előre járja át\nelöl az ala major facies maxillarisán nyílik"],
  ["Fossa temporalis — határai és tartalma", "felül: linea temporalis superior et inferior\nmedialisan: facies temporalis alae majoris, squama ossis temporalis\nlateralisan: arcus zygomaticus\nnagyrészt a musculus temporalis tölti ki"]
]);

ANAT.notes["I/8"] = `
<section>
  <h3>1. Részek</h3>
  <table>
    <tr><th>Rész</th><th>Képletek</th></tr>
    <tr><td>corpus</td><td>sinus sphenoidalis, crista sphenoidalis, sulcus caroticus; felül canalis opticus, sulcus chiasmatis, sella turcica (tuberculum sellae, fossa hypophysialis, dorsum sellae), processus clinoidei</td></tr>
    <tr><td>ala major</td><td>foramen rotundum, ovale, spinosum; facies cerebralis, temporalis, infratemporalis (crista infratemporalis), orbitalis, maxillaris</td></tr>
    <tr><td>ala minor</td><td>canalis opticus a tövénél; processus clinoideus anterior; a fossa cranii anterior és media határa</td></tr>
    <tr><td>processus pterygoideus</td><td>lamina medialis (hamulus) és lateralis, fossa pterygoidea, fossa scaphoidea, canalis pterygoideus</td></tr>
  </table>
  <p class="key">Fissura orbitalis superior: ala minor és ala major között. Fissura orbitalis inferior: az ala major facies orbitalisának alsó határa.</p>
</section>`;

// ---------- I/9 Fossa pterygopalatina (PDF 56–59) ----------
ANAT.add("I/9", [
  ["Fossa pterygopalatina — alakja", "tölcsérszerű üreg az arckoponya mélyén\na tölcsér tengelye függőleges"],
  ["Fossa pterygopalatina — határai", "hátul: az ala major facies maxillarisa és a processus pterygoideus töve\nelöl: corpus maxillae\nmedialisan: lamina perpendicularis ossis palatini\nlateralisan: fissura pterygomaxillaris (→ fossa infratemporalis)"],
  ["Fossa pterygopalatina — orvosi jelentősége", "itt oszlik végágaira az arteria maxillaris és a nervus maxillaris\nellátják: orrüreg, szájpad, felső fogak, felső ajak"],
  ["Foramen rotundum (fossa pterygopalatina felől)", "→ fossa cranii media\nnervus maxillaris (V/2.)"],
  ["Canalis pterygoideus (Vidianus) — tartalma", "→ basis cranii externa (a foramen lacerum alatt)\nnervus canalis pterygoidei (nervus petrosus major + nervus petrosus profundus)\narteria canalis pterygoidei"],
  ["Canalis palatinus major — tartalma", "→ cavum oris\nnervus palatinus major (V/2.-ből)\narteria palatina descendens (arteria palatina major)"],
  ["Canales palatini minores — tartalma", "→ cavum oris\nnervi palatini minores\narteriae palatinae minores"],
  ["Fissura orbitalis inferior (fossa pterygopalatina felől)", "→ orbita\nnervus infraorbitalis, nervus zygomaticus (V/2.-ből)\nrami orbitales\nvena ophthalmica inferior"],
  ["Fissura pterygomaxillaris (fossa pterygopalatina felől)", "→ fossa infratemporalis\nnervi alveolares superiores posteriores\narteria maxillaris\nvenae sphenopalatinae"],
  ["Foramen sphenopalatinum — tartalma", "→ meatus nasi communis (orrüreg)\nnervi nasales posteriores superiores\narteria sphenopalatina\nvenae sphenopalatinae\nnyirokerek"],
  ["Ganglion pterygopalatinum — parasympathicus eredő mag és praeganglionaris rost", "nucleus salivatorius superior\nnervus petrosus major (a nervus facialisból)"],
  ["Ganglion pterygopalatinum — postganglionaris rostok célszervei", "nervus zygomaticus → nervus lacrimalis → glandula lacrimalis\nrami nasales posteriores → glandulae nasales\nnervi palatini minores → glandulae palatinae"],
  ["Ganglion pterygopalatinum — radix sympathica és radix sensoria", "radix sympathica: nervus petrosus profundus (plexus caroticus internus)\nradix sensoria: nervi pterygopalatini (V/2.)"],
  ["Szájpadi ízérző rostok útja", "szájpad → nervi palatini → nervus petrosus major → ganglion geniculi"]
]);

ANAT.notes["I/9"] = `
<section>
  <h3>1. Határok</h3>
  <ul>
    <li><b>hátul:</b> ala major (facies maxillaris), processus pterygoideus töve</li>
    <li><b>elöl:</b> corpus maxillae</li>
    <li><b>medialisan:</b> lamina perpendicularis ossis palatini</li>
    <li><b>lateralisan:</b> fissura pterygomaxillaris → fossa infratemporalis</li>
  </ul>
</section>
<section>
  <h3>2. Összeköttetések</h3>
  <table>
    <tr><th>Nyílás</th><th>Hová?</th><th>Tartalom</th></tr>
    <tr><td>foramen rotundum</td><td>fossa cranii media</td><td>nervus maxillaris (V/2.)</td></tr>
    <tr><td>canalis pterygoideus</td><td>basis cranii externa</td><td>nervus petrosus major + profundus, arteria canalis pterygoidei</td></tr>
    <tr><td>canalis palatinus major</td><td>cavum oris</td><td>nervus palatinus major, arteria palatina descendens</td></tr>
    <tr><td>canales palatini minores</td><td>cavum oris</td><td>nervi et arteriae palatini minores</td></tr>
    <tr><td>fissura orbitalis inferior</td><td>orbita</td><td>nervus infraorbitalis, nervus zygomaticus, vena ophthalmica inferior</td></tr>
    <tr><td>fissura pterygomaxillaris</td><td>fossa infratemporalis</td><td>arteria maxillaris, nervi alveolares superiores posteriores</td></tr>
    <tr><td>foramen sphenopalatinum</td><td>orrüreg</td><td>arteria sphenopalatina, nervi nasales posteriores superiores</td></tr>
  </table>
</section>
<section>
  <h3>3. Ganglion pterygopalatinum</h3>
  <p class="key">Parasympathicus: nucleus salivatorius superior → <b>nervus petrosus major</b> → ganglion → könnymirigy (nervus zygomaticus → nervus lacrimalis), orr- és szájpadmirigyek. Sympathicus: <b>nervus petrosus profundus</b>. Érző: nervi pterygopalatini (V/2.).</p>
</section>`;

// ---------- I/10 Fossa infratemporalis (PDF 60) ----------
ANAT.add("I/10", [
  ["Fossa infratemporalis és temporalis határa", "az arcus zygomaticus és a crista infratemporalis által meghatározott sík"],
  ["Fossa infratemporalis — határai", "elöl: facies infratemporalis maxillae\nhátul: articulatio temporomandibularis (fossa mandibularis)\nfelül: facies infratemporalis alae majoris ossis sphenoidalis\nmedialisan: lamina lateralis processus pterygoidei"],
  ["Fossa infratemporalis — mi tölti ki?", "musculus pterygoideus medialis\nmusculus pterygoideus lateralis\nramus mandibulae"],
  ["Fossa infratemporalis — fissura orbitalis inferior", "→ orbita\narteria et vena infraorbitalis"],
  ["Fossa infratemporalis — fissura pterygomaxillaris", "→ fossa pterygopalatina\narteria maxillaris (ide lép be, majd végágaira oszlik; körülveszi a plexus pterygoideus)\nnervi alveolares superiores posteriores"],
  ["Fossa infratemporalis — foramen ovale és spinosum", "mindkettő → fossa cranii media\nforamen ovale: nervus mandibularis (V/3.)\nforamen spinosum: arteria meningea media, ramus meningeus nervi mandibularis"]
]);

ANAT.notes["I/10"] = `
<section>
  <h3>Fossa infratemporalis</h3>
  <ul>
    <li><b>elöl:</b> facies infratemporalis maxillae · <b>hátul:</b> articulatio temporomandibularis · <b>felül:</b> ala major facies infratemporalisa · <b>medialisan:</b> lamina lateralis processus pterygoidei</li>
    <li>A fossa temporalistól az arcus zygomaticus – crista infratemporalis sík választja el.</li>
    <li>Tartalom: musculus pterygoideus medialis et lateralis, ramus mandibulae, arteria maxillaris (plexus pterygoideus veszi körül).</li>
  </ul>
  <table>
    <tr><th>Nyílás</th><th>Hová?</th><th>Tartalom</th></tr>
    <tr><td>fissura orbitalis inferior</td><td>orbita</td><td>arteria et vena infraorbitalis</td></tr>
    <tr><td>fissura pterygomaxillaris</td><td>fossa pterygopalatina</td><td>arteria maxillaris, nervi alveolares superiores posteriores</td></tr>
    <tr><td>foramen ovale</td><td>fossa cranii media</td><td>nervus mandibularis (V/3.)</td></tr>
    <tr><td>foramen spinosum</td><td>fossa cranii media</td><td>arteria meningea media</td></tr>
  </table>
</section>`;

// ---------- I/11 Csontos orrüreg, paranasalis sinusok (PDF 62–66) ----------
ANAT.add("I/11", [
  ["Cavum nasi osseum — elülső és hátsó nyílása", "elöl: apertura piriformis\nhátul: choanae (→ nasopharynx)"],
  ["Choanae határai", "alul: lamina horizontalis ossis palatini\noldalt: lamina medialis processus pterygoidei\nfelül: corpus ossis sphenoidalis"],
  ["Cavum nasi — medialis fala (csontos orrsövény)", "lamina perpendicularis ossis ethmoidalis\nvomer\na kettő előre nyitott derékszöget hagy → cartilago septi nasi"],
  ["Cavum nasi — alja", "palatum durum: processus palatinus maxillae, lamina horizontalis ossis palatini\nspina nasalis anterior et posterior\nsutura palatina transversa et mediana\nforamen incisivum, foramen palatinum majus, foramina palatina minora"],
  ["Cavum nasi — teteje", "os nasale\nos frontale pars nasalis\nlamina cribrosa ossis ethmoidalis\ncorpus ossis sphenoidalis alsó felszíne"],
  ["Recessus sphenoethmoidalis", "ott, ahol a lamina cribrosa szöget zár be az ékcsont testével\nide nyílik a sinus sphenoidalis (apertura sinus sphenoidalis)"],
  ["Cavum nasi — lateralis fala", "processus frontalis és facies nasalis maxillae (hiatus sinus maxillaris)\nos lacrimale (hamulus lacrimalis)\nconcha nasalis inferior\nlabyrinthus ossis ethmoidalis: concha nasalis superior et media\nlamina perpendicularis ossis palatini\nlamina medialis processus pterygoidei"],
  ["Hiatus sinus maxillaris — mi szűkíti?", "felül: labyrinthus ossis ethmoidalis\nalul-hátul: concha nasalis inferior (processus ethmoidalis)\nhátul: lamina perpendicularis ossis palatini\nprocessus uncinatus, bulla ethmoidalis\norrnyálkahártya"],
  ["Hiatus semilunaris — határai és ami nyílik bele", "alulról: processus uncinatus\nfelülről: bulla ethmoidalis\nsinus maxillaris (→ meatus nasi medius)\nelülső részébe: infundibulum ethmoidale (sinus frontalis)"],
  ["Meatus nasi superior — mi nyílik ide?", "cellulae ethmoidales posteriores"],
  ["Meatus nasi medius — mi nyílik ide?", "cellulae ethmoidales anteriores et mediae\nsinus maxillaris (hiatus semilunaris)\nsinus frontalis (infundibulum ethmoidale)"],
  ["Meatus nasi inferior — mi nyílik ide?", "canalis nasolacrimalis (ductus nasolacrimalis)"],
  ["Meatus nasi communis — összeköttetései", "apertura piriformis → arc\nchoanae → nasopharynx\nlamina cribrosa → fossa cranii anterior\ncanalis incisivus → cavum oris proprium\nforamen sphenopalatinum → fossa pterygopalatina"],
  ["Paranasalis sinusok — szerepük", "a hangadás rezonáló terei\na belélegzett levegő párásítása"],
  ["Sinus sphenoidalis", "a corpus ossis sphenoidalis elülső részében\nsagittalis lemez általában aszimmetrikusan osztja ketté\napertura sinus sphenoidalis → recessus sphenoethmoidalis"],
  ["Sinus frontalis — kijárata", "az os frontale nyílása az infundibulum ethmoidaléba vezet\naz a hiatus semilunaris elülső részén nyílik (meatus nasi medius)"],
  ["Sinus maxillaris", "a corpus maxillae nagy részét kitölti\nnyílása a hiatus sinus maxillaris (szűkítik)\na hiatus semilunarison át a meatus nasi mediusba nyílik"],
  ["Cellulae ethmoidales", "vékony csontlemezek határolta fülkék rendszere az os ethmoidaléban\nanteriores, mediae → meatus nasi medius\nposteriores → meatus nasi superior"]
]);

ANAT.notes["I/11"] = `
<section>
  <h3>1. A csontos orrüreg falai</h3>
  <table>
    <tr><th>Fal</th><th>Alkotók</th></tr>
    <tr><td>medialis (septum)</td><td>lamina perpendicularis ossis ethmoidalis, vomer (+ cartilago septi nasi)</td></tr>
    <tr><td>alsó</td><td>processus palatinus maxillae, lamina horizontalis ossis palatini</td></tr>
    <tr><td>felső</td><td>os nasale, os frontale, lamina cribrosa, corpus ossis sphenoidalis</td></tr>
    <tr><td>lateralis</td><td>maxilla, os lacrimale, concha nasalis inferior, labyrinthus ethmoidalis (concha superior et media), os palatinum, processus pterygoideus</td></tr>
  </table>
</section>
<section>
  <h3>2. Orrjáratok</h3>
  <table>
    <tr><th>Járat</th><th>Ide nyílik</th></tr>
    <tr><td>recessus sphenoethmoidalis</td><td>sinus sphenoidalis</td></tr>
    <tr><td>meatus nasi superior</td><td>cellulae ethmoidales posteriores</td></tr>
    <tr><td>meatus nasi medius</td><td>sinus maxillaris, sinus frontalis (infundibulum ethmoidale), cellulae ethmoidales anteriores et mediae</td></tr>
    <tr><td>meatus nasi inferior</td><td>canalis nasolacrimalis</td></tr>
  </table>
  <p class="key">A <b>hiatus semilunaris</b> a processus uncinatus és a bulla ethmoidalis között: ide nyílik a sinus maxillaris és (elöl, az infundibulum ethmoidalén át) a sinus frontalis.</p>
</section>`;

// ---------- I/12 Mandibula, maxilla, os hyoideum (PDF 24–30, 67–72) ----------
ANAT.add("I/12", [
  ["Mandibula — fő részei", "corpus mandibulae (U alakú test)\nramus mandibulae (a test hátsó végéről felfelé)\na kettő találkozása: angulus mandibulae"],
  ["Mandibula — kapcsolódása a koponyához", "a koponya egyetlen ízülettel kapcsolódó csontja\narticulatio temporomandibularis"],
  ["Corpus mandibulae — külső felszín képletei", "protuberantia mentalis, tuberculum mentale\njuga alveolaria (szemfog)\nforamen mentale (a canalis mandibulae elülső nyílása)"],
  ["Corpus mandibulae — belső felszín képletei", "linea mylohyoidea (musculus mylohyoideus eredése)\nfovea sublingualis (felette)\nfovea submandibularis (alatta)\nspina mentalis\nfossa digastrica"],
  ["Angulus mandibulae érdességei", "kívül: tuberositas masseterica\nbelül: tuberositas pterygoidea\n(rágóizmok tapadása)"],
  ["Foramen mandibulae", "a ramus belső felszínén\na canalis mandibulae hátsó nyílása\nlingula mandibulae takarja"],
  ["Sulcus mylohyoideus", "a foramen mandibulaetől előre, a linea mylohyoidea alá\narteria, vena és nervus mylohyoideus fekszik benne"],
  ["Trigonum retromolare", "a leghátsó alveolus mögötti háromszögletű sima felszín\na ramus elülső élébe folytatódik"],
  ["Ramus mandibulae nyúlványai", "processus coronoideus (elöl)\nprocessus condylaris (hátul): collum mandibulae, caput mandibulae\nközöttük: incisura mandibulae"],
  ["Fovea pterygoidea", "a collum mandibulae elülső felszínén\na musculus pterygoideus lateralis alsó fejének tapadása"],
  ["Septa interalveolaria és septa interradicularia", "interalveolaria: a fogmedreket választják el\ninterradicularia: a többgyökerű fogak gyökereit választják el a fogmedren belül"],
  ["Maxilla — corpus felszínei", "facies orbitalis (az orbita alsó fala)\nfacies anterior (arc, fossa canina)\nfacies infratemporalis (fossa infratemporalis és pterygopalatina)\nfacies nasalis (hiatus sinus maxillaris)"],
  ["Maxilla — nyúlványai", "processus frontalis\nprocessus zygomaticus\nprocessus alveolaris\nprocessus palatinus"],
  ["Processus frontalis maxillae", "felfelé az os frontaléig\nelöl az os nasaléval, hátul az os lacrimaléval érintkezik\nrajta crista lacrimalis anterior"],
  ["Sulcus, canalis és foramen infraorbitale", "sulcus infraorbitalis a facies orbitalison\n→ canalis infraorbitalis\n→ foramen infraorbitale a facies anterioron"],
  ["Tuber maxillae", "a corpus maxillae hátsó kiemelkedése\nrajta foramina alveolaria (a nagyőrlőkhöz)\nmedialis része a fossa pterygopalatina elülső fala"],
  ["Crista nasalis és spina nasalis anterior", "a processus palatinusok medialis pereme a középvonalban → crista nasalis (az orrsövény alja)\nelülső végpontja: spina nasalis anterior"],
  ["Os hyoideum — részei", "corpus ossis hyoidei\ncornua majora\ncornua minora"],
  ["Felső fogsor beidegzése", "nervus maxillaris (V/2.)\nnervus alveolaris superior posterior\nnervus infraorbitalis → nervus alveolaris superior medius et anterior\n→ plexus dentalis superior → rami dentales et gingivales superiores"],
  ["Alsó fogsor beidegzése", "nervus mandibularis (V/3.)\nnervus alveolaris inferior\n→ plexus dentalis inferior → rami dentales et gingivales inferiores"]
]);

ANAT.notes["I/12"] = `
<section>
  <h3>1. Mandibula</h3>
  <table>
    <tr><th>Rész</th><th>Képletek</th></tr>
    <tr><td>corpus – kívül</td><td>protuberantia mentalis, tuberculum mentale, foramen mentale, juga alveolaria</td></tr>
    <tr><td>corpus – belül</td><td>spina mentalis, fossa digastrica, linea mylohyoidea, fovea sublingualis és submandibularis</td></tr>
    <tr><td>angulus</td><td>tuberositas masseterica (kívül), tuberositas pterygoidea (belül)</td></tr>
    <tr><td>ramus</td><td>foramen mandibulae (lingula), sulcus mylohyoideus, processus coronoideus, processus condylaris (collum, caput, fovea pterygoidea), incisura mandibulae</td></tr>
  </table>
</section>
<section>
  <h3>2. Maxilla</h3>
  <p>Corpus: facies orbitalis, anterior, infratemporalis, nasalis; benne a sinus maxillaris. Nyúlványok: processus frontalis, zygomaticus, alveolaris, palatinus.</p>
  <p class="key">sulcus infraorbitalis → canalis infraorbitalis → <b>foramen infraorbitale</b>. Tuber maxillae: foramina alveolaria.</p>
</section>
<section>
  <h3>3. Os hyoideum</h3>
  <p>Corpus, cornua majora, cornua minora. Csak szalagosan rögzül; a gége és a garat felfüggesztése.</p>
</section>
<section>
  <h3>4. A fogak beidegzése</h3>
  <div class="two-col">
    <div class="pill-box"><b>felső fogsor</b><span>nervus maxillaris (V/2.): nervus alveolaris superior posterior, medius, anterior → plexus dentalis superior</span></div>
    <div class="pill-box"><b>alsó fogsor</b><span>nervus mandibularis (V/3.): nervus alveolaris inferior → plexus dentalis inferior</span></div>
  </div>
</section>`;

// ---------- I/13 Orbita és csontos szájpadlás (PDF 73–79) ----------
ANAT.add("I/13", [
  ["Orbita — alakja és tengelye", "négyoldalú piramis, lekerekített élekkel\ntengelye: canalis opticus – aditus orbitae közepe; kb. 20–25°-kal tér el a sagittalis síktól\na szemgolyó tengelye (axis bulbi) sagittalis\na medialis falak párhuzamosak"],
  ["Az orbitát alkotó 7 csont", "os frontale\nos ethmoidale\nos zygomaticum\nos sphenoidale\nmaxilla\nos lacrimale\nos palatinum"],
  ["Aditus orbitae", "margo supraorbitalis (os frontale)\nmargo infraorbitalis (maxilla és os zygomaticum)"],
  ["Orbita — felső fala (paries superior)", "pars orbitalis ossis frontalis\nala minor ossis sphenoidalis"],
  ["Orbita — medialis fala", "processus frontalis maxillae\nos lacrimale\nlamina orbitalis (papyracea) ossis ethmoidalis\ncorpus ossis sphenoidalis"],
  ["Orbita — alsó fala", "facies orbitalis corporis maxillae\nfacies orbitalis ossis zygomatici\nprocessus orbitalis ossis palatini"],
  ["Orbita — lateralis fala", "facies orbitalis ossis zygomatici\nfacies orbitalis alae majoris ossis sphenoidalis\nprocessus zygomaticus ossis frontalis"],
  ["Orbita tartalma", "a látószerv, nervus opticus\na szem járulékos készülékei (szemizmok, könnymirigy)\nnervus ophthalmicus és arteria ophthalmica ágai\nganglion ciliare\na nervus maxillaris ágai"],
  ["Musculus orbitalis", "simaizom, a fissura orbitalis inferiort szűkíti\nbeidegzés: sympathicus rostok a ganglion cervicale superiusból"],
  ["Periorbita, vagina bulbi, septum orbitale", "periorbita: az orbita csonthártyája\nvagina bulbi (Tenon-tok): hátulról veszi körül a szemgolyót, előre a conjunctivában folytatódik\nseptum orbitale (fascia tarsoorbitalis): elölről zárja az orbitát; része a ligamentum palpebrale mediale és a raphe palpebralis lateralis"],
  ["Canalis opticus (orbita felől)", "→ fossa cranii media (pars mediana)\nnervus opticus (II.)\narteria ophthalmica\nplexus ophthalmicus"],
  ["Fissura orbitalis superior (orbita felől)", "→ fossa cranii media (pars lateralis)\nnervus oculomotorius (III.), trochlearis (IV.), abducens (VI.)\nnervus ophthalmicus (V/1.)\nvena ophthalmica superior"],
  ["Fissura orbitalis inferior — két része", "pars posteromedialis → fossa pterygopalatina: nervus infraorbitalis, nervus zygomaticus, nervi pterygopalatini, rami orbitales, vena ophthalmica inferior\npars anterolateralis → fossa infratemporalis: arteria et vena infraorbitalis"],
  ["Canalis ethmoidalis anterior és posterior", "anterior (canalis orbitocranialis): → fossa cranii anterior, onnan orrüreg; nervus, arteriae, venae ethmoidales anteriores\nposterior (canalis orbitoethmoidalis): → cellulae ethmoidales posteriores, sinus sphenoidalis; nervus, arteriae, venae ethmoidales posteriores"],
  ["Canalis infraorbitalis és canales alveolares", "canalis infraorbitalis → fossa canina: arteria, vena, nervus infraorbitalis\ncanales alveolares superiores medii et anteriores: azonos nevű idegek és erek"],
  ["Incisura frontalis és foramen supraorbitale", "incisura frontalis (medialisan) és foramen supraorbitale (lateralisan) a margo supraorbitalison\nramus medialis et lateralis nervi supraorbitalis\narteria supraorbitalis"],
  ["Az orbita kompartmentjei", "felső kompartment\nközépső kompartment\nalsó kompartment"],
  ["Palatum durum — alkotói", "elöl: a két processus palatinus maxillae\nhátul: a két lamina horizontalis ossis palatini\nelölről és oldalról a felső arcus dentalis határolja"],
  ["Palatum durum — varratai és egyéb képletei", "sutura palatina mediana\nsutura palatina transversa\nsutura interpalatina\nsulci et spinae palatini\nspina nasalis posterior\n(os incisivum, sutura incisiva: fejlődési rendellenességként)"],
  ["Palatum durum nyálkahártyája", "mucoperiosteum: a csonthoz szorosan tapadó, vértelen, sápadt nyálkahártya\nalatta glandulae palatinae"],
  ["Palatum durum — nyílásai és tartalmuk", "canalis incisivus → meatus nasi communis: arteria nasopalatina, nervus nasopalatinus (Scarpae)\ncanalis palatinus major → fossa pterygopalatina: nervus palatinus major, arteria palatina descendens\ncanales palatini minores: nervi palatini minores, arteriae palatinae minores"],
  ["Rugae palatinae", "harántul futó kemény nyálkahártyaredők a metszőfogak mögött\ncsecsemőben fejlettek: az emlőbimbó megragadását segítik"],
  ["A szájpad szerepe a beszédben", "a metszők mögötti szöglet: a nyelv csúcsa itt zár (t, d, l)\nsziszegő hangoknál (s, sz, zs) itt képez szűkületet"],
  ["Kemény és lágy szájpad határa élőben", "a lágy szájpad élénkebb piros (vérteltebb)\nrendellenesség: túl magas (gótikus) vagy túl lapos szájpad"]
]);

ANAT.notes["I/13"] = `
<section>
  <h3>1. Az orbita falai</h3>
  <table>
    <tr><th>Fal</th><th>Csontok</th></tr>
    <tr><td>felső</td><td>os frontale pars orbitalis, ala minor</td></tr>
    <tr><td>medialis</td><td>processus frontalis maxillae, os lacrimale, lamina orbitalis ossis ethmoidalis, corpus ossis sphenoidalis</td></tr>
    <tr><td>alsó</td><td>maxilla, os zygomaticum, processus orbitalis ossis palatini</td></tr>
    <tr><td>lateralis</td><td>os zygomaticum, ala major, processus zygomaticus ossis frontalis</td></tr>
  </table>
  <p class="key">7 csont: frontale, ethmoidale, zygomaticum, sphenoidale, maxilla, lacrimale, palatinum. Az orbita tengelye 20–25°-ban tér el, a szemgolyóé sagittalis.</p>
</section>
<section>
  <h3>2. Összeköttetések</h3>
  <table>
    <tr><th>Nyílás</th><th>Hová?</th><th>Tartalom</th></tr>
    <tr><td>canalis opticus</td><td>fossa cranii media</td><td>nervus opticus, arteria ophthalmica</td></tr>
    <tr><td>fissura orbitalis superior</td><td>fossa cranii media</td><td>III., IV., V/1., VI., vena ophthalmica superior</td></tr>
    <tr><td>fissura orbitalis inferior</td><td>fossa pterygopalatina / infratemporalis</td><td>nervus infraorbitalis, nervus zygomaticus, vena ophthalmica inferior / arteria et vena infraorbitalis</td></tr>
    <tr><td>canalis nasolacrimalis</td><td>meatus nasi inferior</td><td>ductus nasolacrimalis</td></tr>
    <tr><td>canalis ethmoidalis anterior / posterior</td><td>fossa cranii anterior / cellulae ethmoidales posteriores</td><td>nervus et vasa ethmoidalia</td></tr>
    <tr><td>canalis infraorbitalis</td><td>fossa canina</td><td>arteria, vena, nervus infraorbitalis</td></tr>
    <tr><td>canalis zygomaticus</td><td>arc, fossa infratemporalis</td><td>ramus zygomaticofacialis et zygomaticotemporalis</td></tr>
  </table>
</section>
<section>
  <h3>3. Lágy részek</h3>
  <p>Periorbita; vagina bulbi (Tenon-tok); septum orbitale; musculus orbitalis (simaizom, sympathicus beidegzés) a fissura orbitalis inferiorban.</p>
</section>
<section>
  <h3>4. Palatum durum</h3>
  <p>Processus palatinus maxillae + lamina horizontalis ossis palatini; sutura palatina mediana, transversa. Mucoperiosteum, glandulae palatinae, rugae palatinae.</p>
  <p class="key">canalis incisivus: arteria nasopalatina, nervus nasopalatinus · canalis palatinus major: nervus palatinus major, arteria palatina descendens.</p>
</section>`;

// ---------- I/14 Articulatio temporomandibularis, atlantooccipitalis, atlantoaxialis (PDF 80–85) ----------
ANAT.add("I/14", [
  ["Articulatio temporomandibularis — típusa és ízfelszínei", "korlátolt szabadízület\nfej: caput mandibulae (processus condylaris)\nvápa: fossa mandibularis és tuberculum articulare\nrostos porc borítja"],
  ["Articulatio temporomandibularis — discus articularis", "a két ízfelszín nagyon inkongruens → rostos discus\nsagittalis metszeten S alakú, középen vékony\nkét részízület: articulatio discotemporalis és discomandibularis"],
  ["Articulatio temporomandibularis — szalagjai", "ligamentum temporomandibulare\nligamentum sphenomandibulare (os sphenoidale → canalis mandibulae bejárata)\nligamentum stylomandibulare (processus styloideus → angulus mandibulae)\n(raphe pterygomandibularis)"],
  ["Szájnyitás mechanizmusa", "1. depressio: a caput mandibulae előrebillen a két foramen mandibulaet összekötő haránttengely körül (alsó, discomandibularis ízület)\n2. protrusio: mandibula + discus előrecsúszik a tuberculum articularéra (felső, discotemporalis ízület)\nzárás: elevatio és retractio"],
  ["Mi a haszna a szájnyitáskori előrecsúszásnak?", "a koponyából a szájüreg felé futó képletek nem feszülnek meg\nígy nem roncsolódnak, nem szakadnak el"],
  ["Őrlőmozgás tengelye", "függőleges tengely\nbárhol lehet a két caput mandibulae között\nszélső helyzetben az egyik fejen halad át (az egyik fej forog, a másik ívben mozog)"],
  ["Mi történhet erős szájnyitáskor?", "az ízfej a tuberculum articulare alá, majd könnyen elé csúszhat (luxatio)"],
  ["Articulatio atlantooccipitalis — ízfelszínek és típus", "condylus occipitalis + facies articularis superior atlantis\narticulatio ellipsoidea"],
  ["Membrana atlantooccipitalis anterior et posterior", "az atlas elülső és hátsó ívétől a foramen magnum széléhez\na hátsót átfúrja az arteria vertebralis és az első nyaki ideg (C1)"],
  ["Articulatio atlantooccipitalis — mozgásai", "anteflexio és retroflexio (hyperextensio)\nflexio lateralis (fejcsóválás)\nkombinálva circumductio"],
  ["Articulatio atlantoaxialis mediana", "dens axis + fovea dentis\narticulatio trochoidea\ntengelye a dens függőleges tengelye: rotatio"],
  ["Articulatio atlantoaxialis lateralis", "facies articularis inferior atlantis + facies articularis superior axis\nzygapophysialis ízület"],
  ["Articulatio atlantoaxialis — szalagjai", "ligamentum cruciforme atlantis (ligamentum transversum atlantis + fasciculi longitudinales)\nligamenta alaria\nligamentum apicis dentis (a clivus alsó pereméhez)\nmembrana tectoria (a ligamentum longitudinale posterius felső része)"],
  ["Miért nem gátolja a zygapophysialis ízület a fej forgatását?", "az axis processus articularisai háztetőszerűen előre és hátra lejtenek\naz atlas facies articularis inferiorja vízszintes\nígy forgatáskor nem csúszik le az élekről"]
]);

ANAT.notes["I/14"] = `
<section>
  <h3>1. Articulatio temporomandibularis</h3>
  <p>Korlátolt szabadízület; caput mandibulae + fossa mandibularis, tuberculum articulare; rostos porc; <b>discus articularis</b> (két részízület). Szalagok: ligamentum temporomandibulare, sphenomandibulare, stylomandibulare.</p>
  <p class="key"><b>Szájnyitás:</b> előbb billenés a foramen mandibulae-k tengelye körül (alsó ízület), majd előrecsúszás a tuberculum articularéra (felső ízület). <b>Őrlés:</b> függőleges tengely a két fej között bárhol.</p>
</section>
<section>
  <h3>2. Fejízületek</h3>
  <table>
    <tr><th>Ízület</th><th>Típus</th><th>Mozgás</th></tr>
    <tr><td>atlantooccipitalis</td><td>ellipsoidea</td><td>bólintás, oldalra hajlítás</td></tr>
    <tr><td>atlantoaxialis mediana</td><td>trochoidea</td><td>forgatás (rotatio)</td></tr>
    <tr><td>atlantoaxialis lateralis</td><td>zygapophysialis</td><td>a forgatást kíséri</td></tr>
  </table>
  <p>Szalagok: ligamentum cruciforme atlantis, ligamenta alaria, ligamentum apicis dentis, membrana tectoria, membrana atlantooccipitalis anterior et posterior.</p>
</section>`;

// ---------- I/15 Rágóizmok (PDF 86–87) ----------
ANAT.add("I/15", [
  ["A négy rágóizom", "musculus masseter\nmusculus temporalis\nmusculus pterygoideus medialis\nmusculus pterygoideus lateralis"],
  ["Musculus masseter — eredés és tapadás", "eredés: arcus zygomaticus (2 rétegben, kereszteződő rostokkal), os zygomaticum\ntapadás: ramus és angulus mandibulae külső felszíne (tuberositas masseterica)\na glandula parotidea előtt; a fascia parotideomasseterica veszi körül"],
  ["Musculus temporalis — eredés és tapadás", "eredés: fossa temporalis, linea temporalis\ntapadás: processus coronoideus mandibulae\nfascia temporalis borítja"],
  ["Musculus pterygoideus medialis — eredés és tapadás", "eredés: fossa pterygoidea\ntapadás: ramus mandibulae belső felszíne (tuberositas pterygoidea)"],
  ["Musculus pterygoideus lateralis — eredés", "caput superius: crista infratemporalis és facies infratemporalis ossis sphenoidalis\ncaput inferius: lamina lateralis processus pterygoidei külső felszíne, processus pyramidalis ossis palatini, facies infratemporalis maxillae"],
  ["Musculus pterygoideus lateralis — tapadás", "fovea pterygoidea\naz articulatio temporomandibularis tokja (capsula)"],
  ["Rágóizmok beidegzése", "nervus masticatorius (a nervus mandibularisból, V/3.)"],
  ["Mely izmok zárják a fogsort?", "musculus temporalis\nmusculus masseter\nmusculus pterygoideus medialis\n(felfelé húzzák a mandibulát)"],
  ["Mely izom húzza hátra a mandibulát?", "a musculus temporalis hátsó rostjai (retrusio, retractio)"],
  ["Musculus pterygoideus lateralis — működése", "kétoldali: előre húzza a mandibulát\negyoldali: az állcsúcsot az ellenkező oldal felé téríti\nváltakozó működés: őrlőmozgás"],
  ["Rágási formák", "Zsigmondy-féle 2 fázisú: temporalis rágás, főleg nyitó-záró mozgás, puha táplálékhoz\nGysi-féle 4 fázisú: masseter rágás, főleg őrlő mozgás, atletikus alkat\nWild-féle 3 fázisú: átmenet a kettő között"]
]);

ANAT.notes["I/15"] = `
<section>
  <h3>Rágóizmok</h3>
  <table>
    <tr><th>Izom</th><th>Eredés</th><th>Tapadás</th><th>Működés</th></tr>
    <tr><td>musculus masseter</td><td>arcus zygomaticus, os zygomaticum</td><td>tuberositas masseterica</td><td>zár</td></tr>
    <tr><td>musculus temporalis</td><td>fossa temporalis, linea temporalis</td><td>processus coronoideus</td><td>zár; hátsó rostok: retractio</td></tr>
    <tr><td>musculus pterygoideus medialis</td><td>fossa pterygoidea</td><td>tuberositas pterygoidea</td><td>zár</td></tr>
    <tr><td>musculus pterygoideus lateralis</td><td>crista et facies infratemporalis; lamina lateralis processus pterygoidei</td><td>fovea pterygoidea, ízületi tok</td><td>előre húz; egyoldalon: oldalra térít → őrlés</td></tr>
  </table>
  <p class="key">Beidegzés: <b>nervus masticatorius</b> (nervus mandibularis, V/3.).</p>
  <p>Rágási formák: Zsigmondy (2 fázis, temporalis), Gysi (4 fázis, masseter), Wild (3 fázis, átmenet).</p>
</section>`;

// ---------- I/16 Mimikai izmok (PDF 88–92, 97) ----------
ANAT.add("I/16", [
  ["Mimikai izmok beidegzése", "nervus facialis (VII.)"],
  ["Galea aponeurotica", "a koponyatetőt borító aponeurosis-szerű lemez\na koponyától laza kötőszövet választja el (jól mozgatható)\na fejtető bőrével szorosan összenőtt → skalp"],
  ["Musculus epicranius — két hasa és működésük", "venter frontalis: a szemöldök bőréből ered, a galeában tapad; szemöldököt emeli, homlokot harántul ráncolja, fejbőrt előre húzza\nventer occipitalis: a linea nuchalis superiorról ered, a galea hátsó szélén tapad; fejbőrt hátrahúzza"],
  ["Musculus orbicularis oculi — részei és működésük", "pars orbitalis: erős hunyorgás\npars palpebralis: pislogás\npars lacrimalis: a saccus lacrimalis falát húzza minden pislogásnál\neredés: ligamentum palpebrale mediale"],
  ["Musculus depressor supercilii és corrugator supercilii", "depressor supercilii: a szemöldök medialis részét húzza le\ncorrugator supercilii: a szemöldököt összehúzza, a homlokot függőlegesen ráncolja (figyelem, gondolkodás, harag)"],
  ["Musculus orbicularis oris", "a szájnyílás körüli gyűrű\nrostjai főleg a szájzug kötőszövetes csomójában végződnek\nösszehúzódva csücsöríti az ajkakat"],
  ["Felső ajak és szájzug emelői (medialtól lateral felé)", "musculus levator labii superioris alaeque nasi\nmusculus levator labii superioris\nmusculus zygomaticus minor\nmusculus levator anguli oris (alatta)\nmusculus zygomaticus major"],
  ["Alsó ajak és szájzug süllyesztői", "musculus depressor anguli oris\nmusculus depressor labii inferioris"],
  ["Musculus mentalis és musculus risorius", "mentalis: az áll önálló izma, ajakbiggyesztés\nrisorius: nevetőizom, valódi bőrizom"],
  ["Musculus buccinator", "trombitásizom; a pofa vastagságának nagy része\neredés: raphe pterygomandibularis (itt ered hátrafelé a musculus constrictor pharyngis superior is)\ntapadás: szájzug, musculus orbicularis oris\na nyelvvel együtt a fogak alá rendezi a táplálékot"],
  ["Orrnyílás körüli izmok", "musculus procerus: az orrgyöki bőrt harántul redőzi\nmusculus nasalis (pars transversa, pars alaris): a nares szűkítése, tágítása\nmusculus depressor septi nasi: a nares szűkítése"],
  ["Fülkagyló izmai", "musculus auricularis anterior és superior (legyező alakú)\nmusculus auricularis posterior (pánt alakú)\na fascia temporalisról erednek; emberben csökevényesek"],
  ["Az arc fasciái", "összefüggő fascia csak a temporalis tájékon van\nfascia parotideomasseterica: a musculus masseter és a glandula parotidea körül\nfascia buccopharyngea: a musculus buccinatort fedi, a garat falára húzódik"],
  ["Corpus adiposum buccae (Bichat-féle zsírcsomó)", "a musculus masseter és a musculus buccinator közötti zugot tölti ki\nfelette halad a musculus zygomaticus major\ncsecsemőben a szopáshoz ad ellenállást a pofának"],
  ["A száj körüli izmok funkciói", "táplálkozás\nérthető beszéd\nfújás, nevetés, mimika (elkeseredés, megvetés, undor)\na fogak helyes állásba terelése (a nyelvvel együtt)"]
]);

ANAT.notes["I/16"] = `
<section>
  <h3>1. Koponyatető</h3>
  <p><b>Galea aponeurotica</b> + musculus epicranius: venter frontalis (homlok harántráncolása, szemöldökemelés) és venter occipitalis (fejbőr hátrahúzása).</p>
</section>
<section>
  <h3>2. Szem körül</h3>
  <p>Musculus orbicularis oculi (pars orbitalis, palpebralis, lacrimalis), musculus depressor supercilii, musculus corrugator supercilii.</p>
</section>
<section>
  <h3>3. Száj körül</h3>
  <table>
    <tr><th>Csoport</th><th>Izmok</th></tr>
    <tr><td>gyűrű</td><td>musculus orbicularis oris</td></tr>
    <tr><td>emelők</td><td>levator labii superioris alaeque nasi, levator labii superioris, zygomaticus minor, levator anguli oris, zygomaticus major</td></tr>
    <tr><td>süllyesztők</td><td>depressor anguli oris, depressor labii inferioris</td></tr>
    <tr><td>egyéb</td><td>mentalis, risorius, buccinator</td></tr>
  </table>
</section>
<section>
  <h3>4. Orr és fül körül</h3>
  <p>Musculus procerus, musculus nasalis, musculus depressor septi nasi; musculi auriculares anterior, superior, posterior.</p>
  <p class="key">Minden mimikai izmot a <b>nervus facialis</b> idegez be.</p>
</section>`;

// ---------- I/17 Felületes nyakizmok, fascia cervicalis (PDF 93–101) ----------
ANAT.add("I/17", [
  ["Felületes nyakizmok — csoportjai", "külön besorolás nélkül: platysma, musculus sternocleidomastoideus\nmusculi suprahyoidei: mylohyoideus, digastricus, stylohyoideus, geniohyoideus\nmusculi infrahyoidei: sternohyoideus, sternothyroideus, thyrohyoideus, omohyoideus"],
  ["Platysma", "az emberi test egyetlen igazi bőrizma\neredés: fascia pectoralis (kb. 2. borda magassága)\ntapadás: basis mandibulae, az arc alsó részének bőre, száj körüli izmok\nműködés: a nyak bőrét feszíti, a nyaki vénákat tágan tartja\nbeidegzés: nervus facialis, ramus cervicofacialis"],
  ["Musculus sternocleidomastoideus", "eredés: manubrium sterni (medialis fej), clavicula sternalis vége (lateralis fej)\ntapadás: processus mastoideus, linea nuchalis superior\nbeidegzés: nervus accessorius, ramus externus\na lamina superficialis fasciae cervicalis hüvelyezi be"],
  ["Musculus sternocleidomastoideus — működése", "kétoldali: az arc felfelé mozdul\negyoldali: az arc felfelé és az ellenoldalra fordul\nbelégzési segédizom"],
  ["Musculus mylohyoideus", "eredés: linea mylohyoidea mandibulae\ntapadás: raphe mylohyoidea, corpus ossis hyoidei\nműködés: gégét emeli vagy szájat nyit\nbeidegzés: nervus mylohyoideus (V/3.)\na diaphragma oris"],
  ["Musculus digastricus", "venter posterior: incisura mastoidea; beidegzés: nervus facialis (ramus digastricus)\nventer anterior: fossa digastrica mandibulae; beidegzés: nervus mylohyoideus (V/3.)\na köztes ín a corpus ossis hyoideihez rögzül\nműködés: gégeemelés, szájnyitás"],
  ["Musculus stylohyoideus", "eredés: processus styloideus (kettéhasadva fogja közre a venter posterior musculi digastrici-t)\ntapadás: cornu majus et corpus ossis hyoidei\nműködés: a nyelvcsontot hátra-felfelé húzza (nyelés)\nbeidegzés: nervus facialis, ramus stylohyoideus"],
  ["Musculus geniohyoideus", "eredés: spina mentalis mandibulae\ntapadás: corpus ossis hyoidei\nműködés: gégét emeli vagy szájat nyit\nbeidegzés: C1 ramus anterior (a nervus hypoglossus útján)"],
  ["Musculus sternohyoideus és sternothyroideus", "sternohyoideus: manubrium sterni belső oldala → corpus ossis hyoidei; a nyelvcsontot (és a gégét) süllyeszti\nsternothyroideus: manubrium sterni belső oldala → linea obliqua cartilaginis thyroideae; a gégét süllyeszti\nbeidegzés: C1–3 rami anteriores (ansa cervicalis)"],
  ["Musculus thyrohyoideus", "eredés: linea obliqua laminae cartilaginis thyroideae\ntapadás: cornu majus et corpus ossis hyoidei\nműködés: közelíti a nyelvcsontot és a gégét; a musculus cricothyroideus antagonistája\nbeidegzés: C1 (a nervus hypoglossus útján)"],
  ["Musculus omohyoideus", "venter superior: corpus ossis hyoidei\nventer inferior: margo superior scapulae\nköztes inát aponeurosis rögzíti a vagina caroticához\nműködés: a vena jugularis interna lumenét nyitva tartja\nbeidegzés: ansa cervicalis (C1–3)"],
  ["Melyik nyelvcsont feletti izmok képezik a szájfeneket (diaphragma oris)?", "musculus mylohyoideus\nmusculus geniohyoideus"],
  ["Felületes nyakizmok együttműködése", "szájnyitás: elülső suprahyoid izmok + infrahyoid izmok\nnyelés: minden suprahyoid izom emeli a nyelvcsontot és a gégét\nmagas hang: szájfenék és gége emelése\nivás, szopás: az infrahyoid izmok lehúzzák a szájfeneket → légritkított tér"],
  ["Fascia cervicalis — izomfascia három lemeze", "lamina superficialis: az egész nyakat körülveszi; musculus trapezius és sternocleidomastoideus\nlamina praetrachealis: a nyelvcsont alatti izmok\nlamina praevertebralis: musculi scaleni, longus capitis, longus colli, rectus capitis lateralis"],
  ["Vagina carotica — tartalma", "arteria carotis communis (és interna)\nvena jugularis interna\nnervus vagus"],
  ["Nyaki szervfascia", "általános: az összes nyaki zsigert burkolja (pharynx, larynx, glandula thyroidea és parathyroidea, trachea, oesophagus)\nspeciális: az egyes szervek tokja (pl. fascia oesophagea)"],
  ["Fascia cervicalis lemezeinek kiterjedése", "lamina superficialis: mandibula alsó széle – manubrium sterni, clavicula; elöl a fascia pectoralisba, hátul a fascia nuchaeba megy át\nlamina praetrachealis: os hyoideum – manubrium sterni, clavicula\nlamina praevertebralis: basis cranii – 3. hátcsigolya"],
  ["Lamina praetrachealis jellegzetességei", "külön rekeszekbe fogja az infrahyoid izmokat és a pajzsmirigyet\na trachea előtt megvastagszik\na musculus omohyoideus és a clavicula között aponeurosis-szerű\nhozzá tartozik a vagina carotica"]
]);

ANAT.notes["I/17"] = `
<section>
  <h3>1. Felületes nyakizmok</h3>
  <table>
    <tr><th>Izom</th><th>Működés</th><th>Beidegzés</th></tr>
    <tr><td>platysma</td><td>nyakbőr feszítése</td><td>nervus facialis</td></tr>
    <tr><td>musculus sternocleidomastoideus</td><td>arc fel + ellenoldalra; belégzés</td><td>nervus accessorius</td></tr>
    <tr><td>musculus mylohyoideus</td><td>szájfenék, gégeemelés</td><td>nervus mylohyoideus (V/3.)</td></tr>
    <tr><td>musculus digastricus</td><td>gégeemelés, szájnyitás</td><td>elülső has: V/3.; hátsó has: VII.</td></tr>
    <tr><td>musculus stylohyoideus</td><td>nyelvcsontot hátra-fel</td><td>nervus facialis</td></tr>
    <tr><td>musculus geniohyoideus</td><td>szájfenék, gégeemelés</td><td>C1 (nervus hypoglossus útján)</td></tr>
    <tr><td>musculi infrahyoidei</td><td>nyelvcsont, gége süllyesztése</td><td>ansa cervicalis (C1–3)</td></tr>
  </table>
  <p class="key">A suprahyoid izmok közül <b>két idegből</b> kapnak beidegzést: V/3. (mylohyoideus, venter anterior) és VII. (stylohyoideus, venter posterior); a geniohyoideust C1 idegzi.</p>
</section>
<section>
  <h3>2. Fascia cervicalis</h3>
  <ol>
    <li><b>Izomfascia:</b> lamina superficialis (trapezius, sternocleidomastoideus), lamina praetrachealis (infrahyoid izmok, pajzsmirigy), lamina praevertebralis (scalenusok, longus capitis et colli).</li>
    <li><b>Behüvelyező fascia:</b> vagina carotica (arteria carotis communis, vena jugularis interna, nervus vagus).</li>
    <li><b>Szervfascia:</b> általános és speciális.</li>
  </ol>
</section>`;

// ---------- I/18 Nyaki izomháromszögek (PDF 104–106) ----------
ANAT.add("I/18", [
  ["Nyaki izomháromszögek felsorolása", "trigonum submentale\ntrigonum submandibulare\ntrigonum caroticum\ntrigonum omoclaviculare\ntrigonum omotrapezoideum\ntrigonum supraclaviculare\ntrigonum suboccipitale"],
  ["Trigonum submandibulare — határai", "mandibula basisa\nmusculus digastricus venter anterior\nmusculus digastricus venter posterior"],
  ["Trigonum submandibulare — képletei", "platysma, lamina superficialis fasciae cervicalis\narteria et vena facialis\nglandula submandibularis, ductus submandibularis\nganglion submandibulare\nnervus hypoglossus\nnodi lymphoidei submandibulares"],
  ["Trigonum submentale — határai és képlete", "a két musculus digastricus venter anterior és a corpus ossis hyoidei\nnodi lymphoidei submentales"],
  ["Trigonum caroticum — határai", "musculus sternocleidomastoideus\nmusculus digastricus venter posterior\nmusculus omohyoideus venter superior"],
  ["Trigonum omoclaviculare — határai és képletei", "clavicula, musculus sternocleidomastoideus, musculus omohyoideus venter inferior\narteria subclavia, plexus brachialis kötegei, vena subclavia"],
  ["Trigonum omotrapezoideum — határai és képletei", "musculus trapezius, musculus sternocleidomastoideus, musculus omohyoideus venter inferior\nplexus cervicalis, nervi supraclaviculares"],
  ["Trigonum supraclaviculare — határai", "clavicula\nmusculus sternocleidomastoideus\nmusculus trapezius"],
  ["Trigonum suboccipitale — határai és képletei", "musculus rectus capitis posterior major\nmusculus obliquus capitis superior\nmusculus obliquus capitis inferior\nképletei: arteria vertebralis, nervus suboccipitalis"],
  ["Pirogov-háromszög", "határai: musculus mylohyoideus, a musculus digastricus ina, nervus hypoglossus\naljzata: musculus hyoglossus\nképlete: arteria lingualis (a hyoglossus rostjai mögött)"],
  ["Béclard-háromszög", "határai: musculus hyoglossus hátsó széle, venter posterior musculi digastrici, cornu majus ossis hyoidei\nképlete: nervus hypoglossus"],
  ["Sulcus lateralis linguae", "a musculus mylohyoideus és a musculus hyoglossus között\nductus submandibularis, nervus lingualis, nervus hypoglossus"]
]);

ANAT.notes["I/18"] = `
<section>
  <h3>Nyaki izomháromszögek</h3>
  <table>
    <tr><th>Háromszög</th><th>Határok</th><th>Fő képletek</th></tr>
    <tr><td>submandibulare</td><td>mandibula, digastricus két hasa</td><td>glandula submandibularis, arteria et vena facialis, nervus hypoglossus</td></tr>
    <tr><td>submentale</td><td>két venter anterior, os hyoideum</td><td>nodi lymphoidei submentales</td></tr>
    <tr><td>caroticum</td><td>sternocleidomastoideus, digastricus hátsó hasa, omohyoideus felső hasa</td><td>vagina carotica, arteria carotis externa ágai</td></tr>
    <tr><td>omoclaviculare</td><td>clavicula, sternocleidomastoideus, omohyoideus alsó hasa</td><td>arteria subclavia, plexus brachialis</td></tr>
    <tr><td>omotrapezoideum</td><td>trapezius, sternocleidomastoideus, omohyoideus alsó hasa</td><td>plexus cervicalis ágai</td></tr>
    <tr><td>suboccipitale</td><td>rectus capitis posterior major, obliquus capitis superior et inferior</td><td>arteria vertebralis, nervus suboccipitalis</td></tr>
  </table>
  <div class="two-col">
    <div class="pill-box"><b>Pirogov-háromszög</b><span>arteria lingualis</span></div>
    <div class="pill-box"><b>Béclard-háromszög</b><span>nervus hypoglossus</span></div>
  </div>
</section>`;

// ---------- I/19 Mély nyakizmok, suboccipitalis izmok (PDF 116–119) ----------
ANAT.add("I/19", [
  ["Mély nyakizmok — prevertebralis csoport", "musculus rectus capitis anterior\nmusculus rectus capitis lateralis\nmusculus longus capitis\nmusculus longus colli"],
  ["Mély nyakizmok — oldalsó csoport (scalenusok)", "musculus scalenus anterior\nmusculus scalenus medius\nmusculus scalenus posterior"],
  ["Musculus rectus capitis anterior és lateralis", "anterior: processus transversus atlantis → pars basilaris ossis occipitalis; fej anteflexio\nlateralis: processus transversus atlantis → processus jugularis ossis occipitalis; lateralflexio\nbeidegzés: plexus cervicalis izomágai"],
  ["Musculus longus capitis", "eredés: C3–6 processus transversus\ntapadás: pars basilaris ossis occipitalis\nműködés: a fej anteflexiója\nbeidegzés: plexus cervicalis"],
  ["Musculus longus colli — három része", "pars obliqua superior: C3–5 → tuberculum anterius atlantis\npars verticalis: C5–T1 csigolyatestek → C2–4 csigolyatestek\npars obliqua inferior: T1–2(3) csigolyatestek → C5–6 processus transversus"],
  ["Musculus scalenus anterior", "eredés: C3–6 processus transversus\ntapadás: 1. borda (tuberculum musculi scaleni anterioris)\nbeidegzés: plexus cervicalis"],
  ["Musculus scalenus medius és posterior", "medius: C2–7 processus transversus → 1. borda\nposterior: C4–6 processus transversus → 2. borda\nbeidegzés: plexus cervicalis (a posteriort egy másik jegyzet szerint a plexus brachialis idegzi, C7–8)"],
  ["Scalenusok működése", "a nyaki gerincet hajlítják (előre és saját oldalra)\nbelégzési segédizmok"],
  ["Hiatus scaleni — határai és tartalma", "a musculus scalenus anterior és medius között, az 1. bordán\narteria subclavia\nplexus brachialis"],
  ["Mi halad el a scalenus anterior előtt (a két scalenus anterior között)?", "trachea, oesophagus\nnyaki erek és idegek"],
  ["Musculi suboccipitales", "musculus rectus capitis posterior major\nmusculus rectus capitis posterior minor\nmusculus obliquus capitis superior\nmusculus obliquus capitis inferior\nbeidegzés: nervus suboccipitalis"],
  ["Musculus rectus capitis posterior major és minor", "major: processus spinosus axis → linea nuchalis inferior medialis része\nminor: tuberculum posterius atlantis → linea nuchalis inferior\nműködés: fej extensio, azonos oldalra rotatio"],
  ["Musculus obliquus capitis superior és inferior", "superior: processus transversus atlantis → linea nuchalis inferior lateralis része; extensio, lateralflexio\ninferior: processus spinosus axis → processus transversus atlantis; azonos oldalra rotatio"],
  ["Hátizmok három csoportja", "felületes (extrinsic): musculi spinohumerales – felső végtag mozgatása\nventrolateralisan bevándorolt: musculus serratus posterior superior et inferior – légzés\nmély (intrinsic): gerinc és fej mozgatása; a nervi spinales rami dorsales idegzik"],
  ["Musculi spinohumerales", "musculus trapezius\nmusculus levator scapulae\nmusculus rhomboideus major et minor\nmusculus latissimus dorsi"],
  ["Mély hátizmok rendszerei", "spinotransversalis: musculus splenius capitis et cervicis\nerector spinae: musculus iliocostalis, longissimus, spinalis\ntransversospinalis: musculus semispinalis, multifidus, musculi rotatores\nrövid szegmentális: musculi interspinales, intertransversarii, levatores costarum"]
]);

ANAT.notes["I/19"] = `
<section>
  <h3>1. Mély nyakizmok</h3>
  <table>
    <tr><th>Izom</th><th>Eredés → tapadás</th></tr>
    <tr><td>rectus capitis anterior</td><td>atlas processus transversus → pars basilaris</td></tr>
    <tr><td>rectus capitis lateralis</td><td>atlas processus transversus → processus jugularis</td></tr>
    <tr><td>longus capitis</td><td>C3–6 → pars basilaris</td></tr>
    <tr><td>longus colli</td><td>pars obliqua superior, verticalis, obliqua inferior</td></tr>
    <tr><td>scalenus anterior</td><td>C3–6 → 1. borda</td></tr>
    <tr><td>scalenus medius</td><td>C2–7 → 1. borda</td></tr>
    <tr><td>scalenus posterior</td><td>C4–6 → 2. borda</td></tr>
  </table>
  <p class="key"><b>Hiatus scaleni</b> (scalenus anterior és medius között): arteria subclavia és plexus brachialis.</p>
</section>
<section>
  <h3>2. Suboccipitalis izmok</h3>
  <p>Rectus capitis posterior major et minor, obliquus capitis superior et inferior — mind a <b>nervus suboccipitalis</b> idegzi. Ezek határolják a trigonum suboccipitalét (arteria vertebralis).</p>
</section>
<section>
  <h3>3. Hátizmok csoportosítása</h3>
  <p>Felületes (spinohumerales), bevándorolt (serratus posterior superior et inferior), mély (splenius, erector spinae, transversospinalis, rövid szegmentális izmok; rami dorsales).</p>
</section>`;

// ---------- I/20 Regio infraorbitalis et buccalis (PDF 120, 122, 123–124) ----------
ANAT.add("I/20", [
  ["Regio infraorbitalis et buccalis — határai", "fent: margo infraorbitalis\nalul: basis mandibulae\nelöl: sulcus nasolabialis és felső végétől a medialis szemzughoz húzott vonal\nhátul: musculus masseter elülső széle"],
  ["Regio infraorbitalis et buccalis — mi tapintható?", "az elülső kivételével minden határ\nélőben az arteria facialis lüktetése a basis mandibulae és a musculus masseter elülső szélének kereszteződésénél"],
  ["Regio infraorbitalis et buccalis — bőr érzőidegei", "szemrés és szájzug között: nervus infraorbitalis (nervus maxillaris)\nszájzug alatt: nervus mentalis (nervus alveolaris inferior)\nszájzug mellett: nervus buccalis (nervus mandibularis)\npofagumó felett: nervus zygomaticofacialis (nervus zygomaticus)"],
  ["Regio infraorbitalis et buccalis — a nervus facialis ágai", "rami zygomatici\nrami buccales\n(a musculus masseter elülső szélénél lépnek be)\nramus marginalis mandibulae (a basis mandibulae mentén)"],
  ["Arteria és vena facialis lefutása az arcon", "arteria facialis: a musculus masseter elülső szélénél fordul át a basis mandibulaen, kanyarogva a szájzugig, majd a medialis szemzugig\nvena facialis: az artéria mögött, egyenesen a medialis szemzughoz\nvégága a vena angularis"],
  ["Ductus parotideus (Stenon-vezeték) lefutása", "a musculus zygomaticus major alatt, a musculus masseter külső felszínén előre\nvele párhuzamosan az arteria transversa faciei\na masseter elülső szélénél derékszögben a mélybe fordul\nátfúrja a pofát, a felső második molarisszal szemben nyílik a vestibulum orisba"],
  ["Regio infraorbitalis et buccalis — mély mimikai izmok", "musculus levator anguli oris (fossa canina)\nmusculus buccinator; felszínén nervus buccalis és arteria buccalis"],
  ["Foramen infraorbitale és foramen mentale képletei", "foramen infraorbitale (a musculus levator labii superioris alatt): nervus infraorbitalis, arteria et vena infraorbitalis\nforamen mentale (a depressor izmok alatt): nervus mentalis, arteria mentalis"],
  ["Trigeminus-nyomáspontok", "egy függőleges vonalban:\nincisura frontalis – nervus frontalis\nforamen infraorbitale – nervus infraorbitalis\nforamen mentale – nervus mentalis\nnyomással a trigeminus neuralgia provokálható"],
  ["Miért veszélyes az arc szem- és szájrés közötti gennyes gyulladása?", "a vena angularis anastomosál a vena ophthalmica superiorral\nennek útján a sinus cavernosusszal\n→ sinus cavernosus thrombophlebitis"]
]);

ANAT.notes["I/20"] = `
<section>
  <h3>Regio infraorbitalis et buccalis</h3>
  <p><b>Határok:</b> margo infraorbitalis · basis mandibulae · sulcus nasolabialis és a medialis szemzug felé húzott vonal · musculus masseter elülső széle.</p>
  <table>
    <tr><th>Réteg</th><th>Képletek</th></tr>
    <tr><td>bőr idegei</td><td>nervus infraorbitalis, mentalis, buccalis, zygomaticofacialis</td></tr>
    <tr><td>felületes</td><td>mimikai izmok, nervus facialis rami zygomatici, buccales, marginalis mandibulae</td></tr>
    <tr><td>erek</td><td>arteria et vena facialis, arteria et vena infraorbitalis, arteria mentalis, arteria buccalis</td></tr>
    <tr><td>a masseteren</td><td>ductus parotideus, arteria transversa faciei</td></tr>
    <tr><td>mély</td><td>musculus levator anguli oris, musculus buccinator, corpus adiposum buccae</td></tr>
  </table>
  <p class="warn">Vena angularis → vena ophthalmica superior → sinus cavernosus: az arc „veszélyes háromszögének” gyulladása a koponyaüregbe terjedhet.</p>
</section>`;

// ---------- I/21 Regio parotideomasseterica (PDF 120, 122, 124–125) ----------
ANAT.add("I/21", [
  ["Regio parotideomasseterica — határai", "fent: arcus zygomaticus\nalul: basis mandibulae és folytatása a musculus sternocleidomastoideus elülső széléig\nelöl: musculus masseter elülső széle\nhátul: a fül előtt húzott függőleges vonal"],
  ["Regio parotideomasseterica — mi tapintható?", "a hátsó kivételével minden határ\nélőben az arteria temporalis superficialis lüktetése az arcus zygomaticuson, közvetlenül a fül előtt"],
  ["Regio parotideomasseterica — bőr érzőidegei", "felül hátul: nervus auriculotemporalis (nervus mandibularis)\nfelül elöl: nervus zygomaticofacialis (nervus maxillaris)\nalul: nervus auricularis magnus (plexus cervicalis)"],
  ["Mi járja át függőlegesen a parotist?", "arteria temporalis superficialis\nvena retromandibularis\nnervus auriculotemporalis"],
  ["Nervus facialis ágai a parotisból kilépve", "rami temporales\nrami zygomatici\nrami buccales\nramus marginalis mandibulae\nramus colli\n(lúdlábszerűen szétterülve)"],
  ["Nervus facialis extracranialis törzse", "a foramen stylomastoideumon lép ki\na parotisban plexus facialist képez\nfelső (temporofacialis) és alsó (cervicofacialis) részre válik"],
  ["Nidus parotideus (parotisfészek) határai", "elöl: musculus masseter, musculus pterygoideus medialis, ramus mandibulae hátsó széle\nhátul: processus mastoideus, musculus sternocleidomastoideus, venter posterior musculi digastrici\nfent: arcus zygomaticus\nmedialisan: a processus styloideus izmai (styloglossus, stylohyoideus, stylopharyngeus)"],
  ["Arteria carotis externa elágazása a regióban", "a collum mandibulae magasságában\narteria temporalis superficialis (ebből arteria transversa faciei)\narteria maxillaris\nhátrafutó ágak: arteria occipitalis, arteria auricularis posterior"],
  ["Mi jelenik meg a két musculus pterygoideus között?", "nervus lingualis (hozzá csatlakozik a chorda tympani)\nnervus alveolaris inferior\nnervus buccalis\narteria maxillaris"],
  ["Nervus auriculotemporalis", "a nervus mandibularisból, két gyökérrel fogja közre az arteria meningea mediát\nérző: külső hallójárat, dobhártya elülső része, rágóízület, fül előtti bőr\nparasympathicus secretomotoros rostok a parotishoz (ganglion oticum)"],
  ["Centrális és perifériás facialis bénulás különbsége", "perifériás (az ideg vagy ágai sérülnek): az összes érintett mimikai izom béna\ncentrális (tractus corticonuclearis egyoldali sérülése): a szem körüli izmok megkíméltek, mert kétoldali beidegzést kapnak"],
  ["Mumps (parotitis) miért fájdalmas?", "a mirigyet feszes kötőszövetes tok veszi körül → nyomásemelkedés\negy lebenye a rágóízület mögé nyúlik → rágáskor is fáj"],
  ["Frey-szindróma", "étkezéskor verejtékezés a parotistájék bőrén\na nervus auriculotemporalis és a nervus auricularis magnus együttes sérülése után\nparasympathicus axonok (ganglion oticum) verejtékmirigyekhez nőnek"]
]);

ANAT.notes["I/21"] = `
<section>
  <h3>Regio parotideomasseterica</h3>
  <p><b>Határok:</b> arcus zygomaticus · basis mandibulae (a sternocleidomastoideusig) · musculus masseter elülső széle · a fül előtti függőleges vonal.</p>
  <table>
    <tr><th>Réteg</th><th>Képletek</th></tr>
    <tr><td>bőr idegei</td><td>nervus auriculotemporalis, zygomaticofacialis, auricularis magnus</td></tr>
    <tr><td>parotis</td><td>fascia parotidea; függőlegesen: arteria temporalis superficialis, vena retromandibularis, nervus auriculotemporalis</td></tr>
    <tr><td>nervus facialis</td><td>rami temporales, zygomatici, buccales, marginalis mandibulae, colli</td></tr>
    <tr><td>elöl</td><td>ductus parotideus, arteria transversa faciei, musculus masseter</td></tr>
    <tr><td>mélyen</td><td>arteria carotis externa oszlása, arteria maxillaris, musculi pterygoidei, nervus lingualis, nervus alveolaris inferior</td></tr>
  </table>
  <p class="key">Centrális facialis bénulásban a homlok és a szem körüli izmok működnek (kétoldali beidegzés).</p>
</section>`;

// ---------- I/22 Regio submandibularis (PDF 120, 122, 127–130) ----------
ANAT.add("I/22", [
  ["Regio submandibularis — határai", "elöl: középvonal\nhátul: musculus sternocleidomastoideus elülső széle\nfelül: basis mandibulae és meghosszabbítása a sternocleidomastoideusig\nalul: az os hyoideum magasságában húzott vonal"],
  ["Regio submandibularis — mi tapintható?", "a csontos határok és a sternocleidomastoideus elülső széle\nélőben az arteria facialis lüktetése a basis mandibulaen, a masseter előtt"],
  ["Regio submandibularis — felületes rétegek", "bőr érzőidege: nervus transversus colli\nplatysma\na platysma alatt: vena facialis, vena retromandibularis\nlamina superficialis fasciae cervicalis"],
  ["Glandula submandibularis kapcsolatai", "a lamina praetrachealis vékony lemeze fedi\nkörülötte nodi lymphoidei submandibulares\nmélyen belefekszik az arteria facialis (ága az arteria submentalis)\nductus submandibularis a hátsó kerületén indul, előre a sulcus lateralis linguae felé"],
  ["Sulcus lateralis linguae képletei fentről lefelé", "nervus lingualis (legfelül)\nductus submandibularis (középen)\nnervus hypoglossus (legalul)"],
  ["A regio legmélyebb izmai", "musculus stylohyoideus\nmusculus styloglossus\nmusculus stylopharyngeus\n(medialisan mögöttük a garat fala)"],
  ["Vagina carotica képletei a regióban", "lateralisan, felületesen: vena jugularis interna\nmedialisan, felületesebben: arteria carotis interna\nmélyebben: arteria carotis externa (ágai: arteria facialis, pharyngea ascendens, occipitalis)"],
  ["Nervus hypoglossus és ansa cervicalis a regióban", "a hypoglossus a vena jugularis interna és a carotisok között lép elő, ívben a digastricus hátsó hasa alá\nradix superior ansae cervicalis lép ki belőle (C1–2 rostok)"],
  ["Regio submandibularis — legmélyebb idegek", "nervus vagus (ága: nervus laryngeus superior)\nnervus glossopharyngeus (a stylopharyngeus alsó szélén)\ntruncus sympathicus, ganglion cervicale superius\nnervus accessorius (a vena jugularis interna mögött)"],
  ["Nodi lymphoidei submandibulares — gyűjtőterület", "az arc szemrés–szájzug–basis mandibulae közötti része\naz orrüreg elülső része\na nyelv középső területe\nfelső fogak, szájpad, alsó fogsor oldalsó része"]
]);

ANAT.notes["I/22"] = `
<section>
  <h3>Regio submandibularis</h3>
  <p><b>Határok:</b> középvonal · sternocleidomastoideus elülső széle · basis mandibulae · os hyoideum magassága.</p>
  <table>
    <tr><th>Réteg</th><th>Képletek</th></tr>
    <tr><td>felületes</td><td>nervus transversus colli, platysma, vena facialis, vena retromandibularis</td></tr>
    <tr><td>fascia</td><td>lamina superficialis, lamina praetrachealis</td></tr>
    <tr><td>mirigy</td><td>glandula submandibularis, ductus submandibularis, nodi lymphoidei submandibulares, arteria facialis, arteria submentalis</td></tr>
    <tr><td>aljzat</td><td>musculus mylohyoideus, hyoglossus, digastricus, stylohyoideus</td></tr>
    <tr><td>háromszögek</td><td>Pirogov (arteria lingualis), Béclard (nervus hypoglossus)</td></tr>
    <tr><td>mélyen</td><td>vagina carotica, nervus hypoglossus, nervus vagus, ganglion cervicale superius</td></tr>
  </table>
</section>`;

// ---------- I/23 Regio sublingualis (PDF 120, 122, 126–127) ----------
ANAT.add("I/23", [
  ["Regio sublingualis — határai", "alulról: szájfenék (diaphragma oris)\noldalról: a mandibula nyálkahártyával fedett belső felszíne\nmedialisan és felülről: a nyelv"],
  ["Regio sublingualis — nyálkahártya képletei", "frenulum linguae\nplica sublingualis (a ductus submandibularis és a glandula sublingualis emeli)\ncaruncula sublingualis (itt nyílik a ductus submandibularis)\nplicae fimbriatae"],
  ["Regio sublingualis — izmai", "musculus mylohyoideus (lateralisan)\nmusculus genioglossus\nmusculus geniohyoideus\nmusculus hyoglossus"],
  ["Regio sublingualis — mirigy, idegek, erek", "glandula sublingualis, ductus submandibularis\nnervus lingualis (a ductus alatt medialisan a nyelvbe)\narteria et vena sublingualis\nnervus hypoglossus (a nyálkahártyától legtávolabb)"],
  ["Nyelvizmok beidegzése", "minden nyelvizom és a musculus geniohyoideus: nervus hypoglossus\nkivétel: musculus palatoglossus – nervus glossopharyngeus\nmusculus mylohyoideus: nervus mylohyoideus"],
  ["Nervus lingualis rostjai", "a nyelv elülső kétharmadának általános érző idege\na chorda tympani útján: ízérző és parasympathicus secretomotoros rostok\na praeganglionaris rostok a ganglion submandibularéban kapcsolnak át"],
  ["Ankyloglossia", "nyelvlenövés: a frenulum linguae a nyelv csúcsáig tart"],
  ["Regio tonsillaris — határai", "elöl: arcus palatoglossus\nhátul: arcus palatopharyngeus\nalul: nyelvgyök\nfelső zuga: fossa supratonsillaris"],
  ["Tonsilla palatina artériái", "arteria palatina ascendens (arteria facialis)\narteria pharyngea ascendens\narteria lingualis\narteria palatina descendens (arteria maxillaris)"],
  ["Spatium peripharyngeum — hová terjedhet a tonsillagyulladás?", "sinus cavernosus\nvena jugularis interna\narteria carotis interna és externa\nglandula parotis\nnyaki lágyrészek\nmediastinum"]
]);

ANAT.notes["I/23"] = `
<section>
  <h3>Regio sublingualis</h3>
  <p><b>Határok:</b> alul diaphragma oris · oldalt a mandibula belső felszíne · medialisan és felül a nyelv.</p>
  <ul>
    <li>Nyálkahártya: frenulum linguae, plica és caruncula sublingualis, plicae fimbriatae.</li>
    <li>Izmok: mylohyoideus, genioglossus, geniohyoideus, hyoglossus.</li>
    <li>Sulcus lateralis linguae: glandula sublingualis, ductus submandibularis, nervus lingualis, arteria sublingualis, nervus hypoglossus.</li>
  </ul>
  <p class="key">Nyelvizmok: nervus hypoglossus — kivéve a <b>musculus palatoglossust</b> (nervus glossopharyngeus).</p>
</section>`;

// ---------- I/24 Trigonum caroticum (PDF 120, 122, 109, 130–131) ----------
ANAT.add("I/24", [
  ["Trigonum caroticum — határai", "felül: musculus digastricus venter posterior\nelöl: musculus omohyoideus venter superior\nhátul: musculus sternocleidomastoideus elülső széle"],
  ["Trigonum caroticum — mi tapintható?", "a keretizmok közül csak a musculus sternocleidomastoideus\naz os hyoideum\nélőben az arteria carotis communis lüktetése"],
  ["Trigonum caroticum — felületes képletek", "nervus transversus colli, platysma\nansa cervicalis superficialis (nervus transversus colli + ramus colli nervi facialis)\nvena jugularis externa (a vena retromandibularis és a vena facialis összeömléséből)"],
  ["Ansa cervicalis (profunda)", "a vagina carotica elülső felszínén\nradix superior: a nervus hypoglossus felől (C1–2)\nradix inferior: C3–4 rami anteriores\naz infrahyoid izmok motoros idege"],
  ["Vagina carotica képleteinek helyzete", "hátul-oldalt: vena jugularis interna\nelöl-medialisan: arteria carotis communis\na kettő között és mögött: nervus vagus"],
  ["Hol oszlik az arteria carotis communis?", "a nyelvcsont magasságában\narteria carotis interna (felületesebb, a koponyán kívül nincs ága)\narteria carotis externa (mélyebb)"],
  ["Arteria carotis externa ágai a trigonum caroticumban", "arteria thyroidea superior (ága: arteria laryngea superior)\narteria lingualis\narteria pharyngea ascendens\narteria facialis\narteria occipitalis\nrami sternocleidomastoidei"],
  ["Ramus sinus carotici", "a nervus glossopharyngeus ága\na carotisoszlás belső felszínén\na carotissinus-reflex afferens idege"],
  ["Nervus laryngeus superior a trigonum caroticumban", "a vagina carotica mögött, az arteria thyroidea superior felett\na musculus cricothyroideus motoros idege\na rima glottidis feletti gégenyálkahártya idege"],
  ["Trigonum caroticum — legmélyebb képletek", "truncus sympathicus (a lamina praevertebralisban)\nganglion cervicale superius (rami cardiaci cervicales)\nganglion inferius nervi vagi"],
  ["Oldalsó nyaki cysta, fistula", "a garatbarázdák fejlődési rendellenessége\na musculus sternocleidomastoideus elülső széle mentén"]
]);

ANAT.notes["I/24"] = `
<section>
  <h3>Trigonum caroticum</h3>
  <p><b>Határok:</b> digastricus hátsó hasa · omohyoideus felső hasa · sternocleidomastoideus elülső széle.</p>
  <table>
    <tr><th>Réteg</th><th>Képletek</th></tr>
    <tr><td>felületes</td><td>nervus transversus colli, platysma, vena jugularis externa</td></tr>
    <tr><td>vagina carotica</td><td>vena jugularis interna (hátul-oldalt), arteria carotis communis (elöl-medialisan), nervus vagus (mögöttük); elülső felszínén ansa cervicalis</td></tr>
    <tr><td>arteria carotis externa ágai</td><td>thyroidea superior, lingualis, pharyngea ascendens, facialis, occipitalis</td></tr>
    <tr><td>idegek</td><td>nervus hypoglossus, nervus laryngeus superior, nervus accessorius, ramus sinus carotici</td></tr>
    <tr><td>mélyen</td><td>truncus sympathicus, ganglion cervicale superius</td></tr>
  </table>
</section>`;

// ---------- I/25 Regio colli mediana (PDF 121, 122, 112, 131–132) ----------
ANAT.add("I/25", [
  ["Regio colli mediana — határai", "fent: os hyoideum\nalul: incisura jugularis sterni\noldalt felül: musculus omohyoideus venter superior\noldalt alul: musculus sternocleidomastoideus"],
  ["Regio colli mediana — mi tapintható?", "os hyoideum, incisura jugularis, sternocleidomastoideus\ncartilago thyroidea (prominentia laryngea) és cricoidea\nmembrana thyrohyoidea\nligamentum cricothyroideum medium\na trachea kezdeti szakasza"],
  ["Arcus venosus jugularis", "a két vena jugularis anterior anastomosisa az incisura jugularis felett\na vena jugularis externába vagy a vena subclaviába ömlik"],
  ["Spatium suprasternale", "a manubrium sterni felett a lamina superficialis és praetrachealis között\nzsíros kötőszövet tölti ki"],
  ["Regio colli mediana — izmok", "felületes: musculus sternohyoideus, musculus omohyoideus\nmély: musculus sternothyroideus, musculus thyrohyoideus\nmusculus cricothyroideus\nmotoros ideg: ansa cervicalis profunda"],
  ["Hol végzik a conicotomiát?", "a ligamentum cricothyroideum mediumon (ligamentum conicum)"],
  ["Glandula thyroidea helyzete", "isthmusa a trachea 2–4. gyűrűje előtt\nlobus pyramidalis (néha) a nyelvcsont felé\nhátsó felszínén a glandulae parathyroideae"],
  ["Glandula thyroidea erei", "arteria thyroidea superior (arteria carotis externa) a felső pólushoz\narteria thyroidea inferior (truncus thyrocervicalis) az alsó részhez\nplexus thyroideus impar → venae thyroideae inferiores (egyetlen esetén vena thyroidea ima)"],
  ["Nervus laryngeus recurrens lefutása", "a trachea és az oesophagus közti árokban fut felfelé\njobb oldalon az arteria subclavia dextrát, bal oldalon az arcus aortae-t kerüli meg\na belső gégeizmok motoros idege, a rima glottidis alatti nyálkahártya idege"],
  ["Spatium retropharyngeum (regio colli mediana)", "laza kötőszövet az oesophagus és a lamina praevertebralis között\na mediastinumba is leterjed"],
  ["Fistula thyroglossea", "a ductus thyroglossus nyomvonalán, a nyak középvonalában\npajzsmirigyszövetet tartalmazhat, malignizálódhat"]
]);

ANAT.notes["I/25"] = `
<section>
  <h3>Regio colli mediana</h3>
  <p><b>Határok:</b> os hyoideum · incisura jugularis sterni · omohyoideus felső hasa · sternocleidomastoideus.</p>
  <table>
    <tr><th>Réteg</th><th>Képletek</th></tr>
    <tr><td>felületes</td><td>nervus transversus colli, platysma, vena jugularis anterior, arcus venosus jugularis</td></tr>
    <tr><td>fascia</td><td>lamina superficialis és praetrachealis, spatium suprasternale</td></tr>
    <tr><td>izmok</td><td>infrahyoid izmok (ansa cervicalis), musculus cricothyroideus</td></tr>
    <tr><td>vázrészek</td><td>os hyoideum, cartilago thyroidea et cricoidea, ligamentum cricothyroideum medium, trachea</td></tr>
    <tr><td>zsigerek</td><td>glandula thyroidea (isthmus a 2–4. gyűrű előtt), glandulae parathyroideae, plexus thyroideus impar</td></tr>
    <tr><td>hátul</td><td>oesophagus, nervus laryngeus recurrens, spatium retropharyngeum</td></tr>
  </table>
</section>`;

// ---------- I/26 Trigonum omotrapezoideum és omoclaviculare (PDF 121, 122, 106, 110–111, 132–133) ----------
ANAT.add("I/26", [
  ["Regio cervicalis lateralis — határai", "elöl: musculus sternocleidomastoideus\nalul: clavicula\nhátul: musculus trapezius elülső széle\na musculus omohyoideus venter inferior két részre osztja"],
  ["Regio cervicalis lateralis két része", "felső, nagyobb: trigonum omotrapezoideum (fossa supraclavicularis major) – fő képlete a plexus cervicalis\nalsó: trigonum omoclaviculare – plexus brachialis és arteria subclavia"],
  ["Hol tapintható az arteria subclavia lüktetése?", "a clavicula középső harmada mögött, az I. bordára irányuló ujjnyomással"],
  ["Plexus cervicalis bőrágai a sternocleidomastoideus hátsó széle mögül", "nervus occipitalis minor\nnervus auricularis magnus\nnervus transversus colli\nnervi supraclaviculares (mediales, intermedii, laterales)\n(punctum nervosum)"],
  ["Nervus accessorius a regio cervicalis lateralisban", "a plexus cervicalis ágaival egy rétegben\na musculus levator scapulae felszínén fut\nkb. 1 cm-rel a plexus cervicalis ágai felett"],
  ["Trigonum omotrapezoideum — mély képletek", "musculi scaleni, musculus levator scapulae\nhiatus scaleni: plexus brachialis truncusai\narteria transversa colli\nnervus phrenicus és arteria cervicalis ascendens a scalenus anterioron"],
  ["Mely idegek fúrják át a musculus scalenus mediust?", "nervus dorsalis scapulae (feljebb)\nnervus thoracicus longus (lejjebb)"],
  ["Arteria és vena subclavia viszonya a musculus scalenus anteriorhoz", "vena subclavia: a scalenus anterior előtt\narteria subclavia: a scalenus anterior mögött (hiatus scaleni)"],
  ["Trigonum omoclaviculare — képletei", "plexus brachialis truncusai\narteria et vena subclavia\narteria suprascapularis, arteria transversa colli\nmusculus scalenus anterior (nervus phrenicus, arteria cervicalis ascendens)"],
  ["Trigonum supraclaviculare — mély képletei", "lamina praevertebralis, musculi scaleni, hiatus scaleni\narteria subclavia\ntruncus superior, medius, inferior plexus brachialis\nnervus thoracicus longus, nervus dorsalis scapulae\narteria cervicalis superficialis, suprascapularis, transversa colli"],
  ["Miért veszélyes a nyaki vénák sérülése?", "a negatív mellüregi nyomás szívóhatása miatt levegő juthat a vena cava superiorba\nlégembolia\nezért a sérült vénát le kell szorítani, majd lekötni"]
]);

ANAT.notes["I/26"] = `
<section>
  <h3>Regio cervicalis lateralis</h3>
  <p><b>Határok:</b> sternocleidomastoideus · clavicula · trapezius. Az omohyoideus alsó hasa két részre osztja.</p>
  <div class="two-col">
    <div class="pill-box"><b>trigonum omotrapezoideum</b><span>plexus cervicalis bőrágai, nervus accessorius, arteria transversa colli, scalenusok, hiatus scaleni, nervus dorsalis scapulae, nervus thoracicus longus</span></div>
    <div class="pill-box"><b>trigonum omoclaviculare</b><span>plexus brachialis, arteria subclavia (scalenus anterior mögött), vena subclavia (előtte), arteria suprascapularis</span></div>
  </div>
  <p class="key">A scalenus anterioron: <b>nervus phrenicus</b> és arteria cervicalis ascendens. A scalenus mediust átfúrja a nervus dorsalis scapulae és a nervus thoracicus longus.</p>
  <p class="warn">Nyaki vénasérülés → légembolia veszélye.</p>
</section>`;

// ---------- I/27 Fossa scalenotrachealis, para- és retropharyngealis tér (PDF 113, 121, 133–138) ----------
ANAT.add("I/27", [
  ["Fossa scalenotrachealis — határai", "a musculus scalenus anterior és a trachea közötti tér\na musculus sternocleidomastoideus tapadó vége fedi"],
  ["Fossa scalenotrachealis — képletei", "vagina carotica (vena jugularis interna lateralisan, arteria carotis communis medialisan, nervus vagus)\narteria subclavia, arteria vertebralis, arteria thoracica interna\ntruncus thyrocervicalis\nganglion cervicale medium, ansa subclavia\nnervus laryngeus recurrens\nnervus phrenicus"],
  ["Angulus venosus", "a vena jugularis interna és a vena subclavia összeömlése\nbal oldalon a ductus thoracicus, jobb oldalon a truncus lymphaticus dexter ömlik bele"],
  ["Truncus thyrocervicalis ágai", "arteria thyroidea inferior\narteria cervicalis ascendens\narteria suprascapularis\narteria transversa colli"],
  ["Arteria subclavia első szakaszának (pars thoracica) ágai", "arteria vertebralis (felfelé)\narteria thoracica interna (lefelé)\ntruncus thyrocervicalis"],
  ["Truncus costocervicalis", "az arteria subclavia második szakaszából (hiatus scaleni)\narteria cervicalis profunda\narteria intercostalis suprema"],
  ["Ganglion stellatum és ansa subclavia", "ganglion stellatum: a ganglion cervicale inferius + az első thoracalis ganglion\nansa subclavia (Vieussens): a ganglion cervicale medium és inferius közti rostkötegek az arteria subclavia előtt"],
  ["Mit keresztez a nervus laryngeus recurrens a fossa scalenotrachealisban?", "az arteria thyroidea inferiort"],
  ["Spatium peripharyngeum részei", "páratlan spatium retropharyngeum\npáros spatium lateropharyngeum\na septum sagittale választja el őket"],
  ["Spatium retropharyngeum — határai és tartalma", "elöl: a garat hátsó fala, fascia buccopharyngea\nhátul: lamina praevertebralis\nfent: koponyaalap\nlent: mediastinum posterius\ntartalom: nodi lymphoidei retropharyngeales, laza kötőszövet, venae pharyngeae"],
  ["Spatium lateropharyngeum — határai", "ventralisan: raphe pterygomandibularis\nventrolateralisan: mandibula\ndorsomedialisan: lamina praevertebralis\ndorsolateralisan: glandula parotidea\naz aponeurosis stylopharyngea elülső és hátsó részre osztja"],
  ["Spatium lateropharyngeum — elülső rész képletei", "glandula parotidea pars profunda\nnervus mandibularis, ganglion oticum\nnervus lingualis, nervus alveolaris inferior, nervus auriculotemporalis\nchorda tympani"],
  ["Spatium lateropharyngeum — hátsó rész képletei", "arteria carotis interna, vena jugularis interna\nnervus glossopharyngeus, vagus, accessorius, hypoglossus\ntruncus sympathicus"]
]);

ANAT.notes["I/27"] = `
<section>
  <h3>1. Fossa scalenotrachealis</h3>
  <p>A scalenus anterior és a trachea között, a sternocleidomastoideus alatt.</p>
  <ul>
    <li>Vagina carotica; nervus phrenicus a scalenus anterioron.</li>
    <li>Arteria subclavia ágai: arteria vertebralis, thoracica interna, truncus thyrocervicalis (thyroidea inferior, cervicalis ascendens, suprascapularis, transversa colli); truncus costocervicalis.</li>
    <li>Angulus venosus: bal oldalon ductus thoracicus, jobb oldalon truncus lymphaticus dexter.</li>
    <li>Truncus sympathicus: ganglion cervicale medium, ansa subclavia, ganglion stellatum.</li>
    <li>Nervus laryngeus recurrens a trachea és az oesophagus között (keresztezi az arteria thyroidea inferiort).</li>
  </ul>
</section>
<section>
  <h3>2. Spatium peripharyngeum</h3>
  <table>
    <tr><th>Tér</th><th>Tartalom</th></tr>
    <tr><td>retropharyngeum</td><td>nodi lymphoidei retropharyngeales, venae pharyngeae; lefelé a mediastinum posteriusba</td></tr>
    <tr><td>lateropharyngeum, elülső rész</td><td>parotis mély része, nervus mandibularis ágai, ganglion oticum, chorda tympani</td></tr>
    <tr><td>lateropharyngeum, hátsó rész</td><td>arteria carotis interna, vena jugularis interna, IX., X., XI., XII. agyideg, truncus sympathicus</td></tr>
  </table>
  <p class="warn">Tonsilla- vagy foggyulladás a garat körüli réseken át a mediastinumba, a sinus cavernosusba vagy a nagyerekbe terjedhet.</p>
</section>`;

// ---------- I/28 Arteria carotis communis, externa, interna (PDF 140–147, 151–152) ----------
ANAT.add("I/28", [
  ["Hol oszlik az arteria carotis communis?", "a cartilago thyroidea felső szélének magasságában\nelöl: arteria carotis externa\nhátul: arteria carotis interna (kezdetén tágulat: sinus caroticus)"],
  ["Melyik ág a carotis externa a carotis-villánál (lekötéskor)?", "az elöl elhelyezkedő ág\nnem a felületesebbnek tűnő (az a carotis interna tágulata)"],
  ["Arteria carotis externa végágai", "arteria maxillaris\narteria temporalis superficialis\n(a collum mandibulae belső oldalán, a parotisban)"],
  ["Arteria carotis externa — előre futó ágai", "arteria thyroidea superior\narteria lingualis\narteria facialis"],
  ["Arteria carotis externa — hátra és medialis felé futó ágai", "hátra: arteria occipitalis, arteria auricularis posterior\nmedialis felé: arteria pharyngea ascendens"],
  ["Arteria thyroidea superior ágai", "arteria laryngea superior (a nervus laryngeus superiorral átfúrja a membrana thyrohyoideát)\nramus infrahyoideus\nramus sternocleidomastoideus\nramus cricothyroideus"],
  ["Arteria lingualis ágai", "arteria profunda linguae (végág)\narteriae dorsales linguae\nramus tonsillaris\narteria sublingualis"],
  ["Arteria facialis ágai", "arteria palatina ascendens\narteria submentalis\narteria labialis inferior et superior\narteria nasalis lateralis\narteria angularis (végág, a medialis szemzugban)"],
  ["Miért kanyargós az arteria facialis?", "így hosszabb, a mimikai izmok okozta alakváltozások nem sértik"],
  ["Arteria pharyngea ascendens ágai", "rami pharyngeales\narteria tympanica inferior\narteria meningea posterior (a foramen jugularén át)"],
  ["Arteria occipitalis ágai", "rami sternocleidomastoidei\nramus auricularis\n(a processus mastoideustól medialisan halad hátra a fejtetőre)"],
  ["Arteria auricularis posterior ágai", "ramus auricularis, ramus occipitalis\narteria stylomastoidea (musculus stapedius, cellulae mastoideae)\narteria tympanica posterior"],
  ["Arteria temporalis superficialis ágai", "arteria transversa faciei\nramus frontalis és ramus parietalis\nrami parotidei, rami auriculares anteriores\narteria zygomaticoorbitalis, arteria temporalis media\nlüktetése a járomíven, a fül előtt tapintható"],
  ["Arteria maxillaris három szakasza", "pars mandibularis\npars pterygoidea\npars pterygopalatina"],
  ["Arteria maxillaris — pars mandibularis ágai", "arteria auricularis profunda\narteria tympanica anterior\narteria meningea media\narteria alveolaris inferior (ága: arteria mylohyoidea; végága: arteria mentalis)"],
  ["Arteria maxillaris — pars pterygoidea ágai", "arteria masseterica\narteriae temporales profundae\nrami pterygoidei\narteria buccalis"],
  ["Arteria maxillaris — pars pterygopalatina ágai", "arteria alveolaris superior posterior\narteria infraorbitalis (ágai: arteriae alveolares superiores anteriores)\narteria palatina descendens (arteria palatina major et minores)\narteria canalis pterygoidei\narteria sphenopalatina"],
  ["Arteria meningea media", "a foramen spinosumon lép a koponyaüregbe\na dura és a koponya között fut (sulci arteriosi)\nkoponyatörésnél epiduralis vérzés\nelülső ága a gyrus precentralis felett, hátsó ága a gyrus temporalis superior felett"],
  ["Tonsilla palatina ereinek eredete", "arteria pharyngea ascendens\narteria palatina descendens\narteria palatina ascendens\narteria lingualis"],
  ["Dobüreg artériái", "arteria tympanica superior (arteria meningea media)\narteria tympanica inferior (arteria pharyngea ascendens)\narteria tympanica posterior (arteria auricularis posterior)\narteria tympanica anterior (arteria maxillaris)"],
  ["Sinus caroticus és glomus caroticum", "sinus caroticus: baroreceptorok a carotis interna kezdeti tágulatában\nglomus caroticum: kemoreceptorok a villában\nmindkettőt a ramus sinus carotici (nervus glossopharyngeus) idegzi"],
  ["Arteria carotis interna szakaszai", "pars cervicalis (a koponyán kívül nincs ága)\npars petrosa\npars cavernosa (carotis-szifon)\npars cerebralis"],
  ["Arteria carotis interna — pars petrosa ágai", "arteriae caroticotympanicae\narteria canalis pterygoidei"],
  ["Arteria carotis interna — pars cavernosa ágai", "ramus basalis tentorii\nramus meningeus\nrami ganglionares trigeminales\narteria hypophysialis inferior"],
  ["Arteria carotis interna — pars cerebralis ágai", "arteria ophthalmica\narteria hypophysialis superior\narteria communicans posterior\narteria choroidea anterior\narteria cerebri anterior\narteria cerebri media"],
  ["Arteria ophthalmica ágai", "arteria centralis retinae\narteriae ciliares posteriores breves et longae\narteriae ciliares anteriores\narteria lacrimalis\narteria supraorbitalis\narteria ethmoidalis anterior et posterior\narteria frontalis (supratrochlearis)"],
  ["Arteria centralis retinae", "az arteria hyaloidea megmaradó része\n1,5–2 cm-rel a szemgolyó mögött lép a nervus opticusba\na szemfenéken látható: az agykeringés reprezentáns része"],
  ["Carotis interna – externa anastomosisok", "arteria ethmoidalis anterior – arteria sphenopalatina\narteria lacrimalis – arteria meningea media\narteria supraorbitalis – arteria temporalis superficialis\narteria ophthalmica – arteria angularis\n(arteria vertebralis – arteria occipitalis)"]
]);

ANAT.notes["I/28"] = `
<section>
  <h3>1. Arteria carotis communis</h3>
  <p>A cartilago thyroidea felső szélének magasságában oszlik: a <b>carotis externa elöl</b>, a carotis interna hátul (tágulata a sinus caroticus).</p>
</section>
<section>
  <h3>2. Arteria carotis externa</h3>
  <table>
    <tr><th>Irány</th><th>Ágak</th></tr>
    <tr><td>előre</td><td>thyroidea superior, lingualis, facialis</td></tr>
    <tr><td>medialisan</td><td>pharyngea ascendens</td></tr>
    <tr><td>hátra</td><td>occipitalis, auricularis posterior</td></tr>
    <tr><td>végágak</td><td>temporalis superficialis, maxillaris</td></tr>
  </table>
  <p class="key">Arteria maxillaris: pars mandibularis (meningea media, alveolaris inferior) · pars pterygoidea (izomágak, buccalis) · pars pterygopalatina (infraorbitalis, palatina descendens, sphenopalatina).</p>
  <figure><img src="img/a-carotis-externa.jpg" alt="Az arteria carotis externa ágrendszere (kézi rajz)"><figcaption>Az arteria carotis externa ágai és a carotis interna–externa anastomosisok.</figcaption></figure>
</section>
<section>
  <h3>3. Arteria carotis interna</h3>
  <p>Pars cervicalis (nincs ága) → pars petrosa (canalis caroticus) → pars cavernosa (szifon) → pars cerebralis.</p>
  <p>Fő ágak: arteria ophthalmica, communicans posterior, choroidea anterior, cerebri anterior, cerebri media.</p>
  <figure><img src="img/a-carotis-interna.jpg" alt="Az arteria carotis interna szakaszai és ágai (kézi rajz)"><figcaption>Az arteria carotis interna szakaszai és ágai.</figcaption></figure>
</section>`;

// ---------- I/29 Arteria subclavia (PDF 142, 147–150) ----------
ANAT.add("I/29", [
  ["Arteria subclavia lefutása", "a hiatus scalenin (scalenus anterior és medius között) lép ki a nyakra\naz ív legmagasabb pontja a hiatus scaleni\na kulcscsont közepe alatt arteria axillarisként folytatódik\na hiatus scaleniben felette és mögötte a plexus brachialis truncusai"],
  ["Arteria subclavia három szakasza", "1. pars thoracica: a fossa scalenotrachealisban, a scalenus anterior előtt\n2. pars muscularis: a hiatus scaleniben\n3. pars cervicalis: a hiatus scalenin túl a clavicula alatti kilépésig"],
  ["Arteria subclavia — első szakasz ágai", "arteria vertebralis\narteria thoracica interna\ntruncus thyrocervicalis"],
  ["Arteria subclavia — második és harmadik szakasz ágai", "2.: truncus costocervicalis\n3.: arteria transversa colli (gyakran a suprascapularisszal közösen ered; ekkor a 3. szakasznak nincs ága)"],
  ["Arteria vertebralis szakaszai", "pars vertebralis\npars transversaria (C6–C1 foramina transversaria)\npars atlantica\npars intracranialis"],
  ["Arteria vertebralis lefutása", "a scalenus anterior és a longus colli között fel\na C6 foramen transversariumába lép\naz atlas sulcus arteriae vertebralisában medialisan\nátfúrja a membrana atlantooccipitalis posteriort\na foramen magnumon a koponyába\na híd alsó szélén a túloldalival arteria basilarisszá egyesül"],
  ["Arteria vertebralis ágai", "rami spinales, rami musculares\nrami meningei\narteria cerebellaris inferior posterior (PICA)\narteria spinalis anterior\nrami medullares mediales et laterales"],
  ["Arteria thoracica interna lefutása", "a subclavia alsó-elülső oldalán, a vertebralisszal szemben ered\na szegycsont széle mentén lefelé\na rekeszen át a rectushüvelybe: arteria epigastrica superior\nanastomosis az arteria epigastrica inferiorral"],
  ["Arteria thoracica interna ágai", "arteria pericardiacophrenica (a nervus phrenicusszal)\nrami intercostales anteriores\narteria musculophrenica\narteria epigastrica superior\nemlő, thymus, bronchus ágai"],
  ["Miért fontos az arteria thoracica interna – epigastrica inferior anastomosis?", "összeköti a felső és alsó testfél artériás rendszerét\ncoarctatio aortae esetén ez biztosítja az alsó testfél vérellátását"],
  ["Truncus thyrocervicalis ágai", "arteria thyroidea inferior\narteria cervicalis ascendens\narteria cervicalis superficialis\narteria suprascapularis\n(arteria transversa colli)"],
  ["Arteria thyroidea inferior ágai", "arteria laryngea inferior\nrami pharyngeales\nrami oesophageales\nrami tracheales\nbelépés előtt keresztezi a nervus laryngeus recurrenst"],
  ["Arteria cervicalis ascendens", "a scalenus anterior elülső felszínén száll fel a nervus phrenicus mellett\na lamina praevertebralis takarja\nscalenusokat és mély nyakizmokat lát el"],
  ["Arteria suprascapularis", "a scalenusok előtt a clavicula mögé, az incisura scapulae fölé\na musculus infraspinatus alá\nanastomosis az arteria circumflexa scapulaevel"],
  ["Truncus costocervicalis ágai", "arteria intercostalis suprema (első két bordaköz)\narteria cervicalis profunda (mély tarkóizmok)"],
  ["Arteria transversa colli ágai", "ramus profundus (arteria dorsalis scapulae)\nramus superficialis\na plexus brachialis törzsei között fut hátra a musculi rhomboidei felé"],
  ["Hol érdemes lekötni a felső végtag fő artériáját?", "az arteria subclavia nyaki szakaszán\naz arteria suprascapularis – circumflexa scapulae anastomosis collateralis keringést biztosít"]
]);

ANAT.notes["I/29"] = `
<section>
  <h3>Arteria subclavia</h3>
  <table>
    <tr><th>Szakasz</th><th>Hol?</th><th>Ágak</th></tr>
    <tr><td>1. pars thoracica</td><td>fossa scalenotrachealis</td><td>arteria vertebralis, arteria thoracica interna, truncus thyrocervicalis</td></tr>
    <tr><td>2. pars muscularis</td><td>hiatus scaleni</td><td>truncus costocervicalis</td></tr>
    <tr><td>3. pars cervicalis</td><td>a claviculáig</td><td>arteria transversa colli</td></tr>
  </table>
  <ul>
    <li><b>Truncus thyrocervicalis:</b> thyroidea inferior, cervicalis ascendens, cervicalis superficialis, suprascapularis.</li>
    <li><b>Truncus costocervicalis:</b> intercostalis suprema, cervicalis profunda.</li>
    <li><b>Arteria vertebralis:</b> pars vertebralis, transversaria (C6-tól), atlantica, intracranialis → arteria basilaris.</li>
    <li><b>Arteria thoracica interna:</b> pericardiacophrenica, musculophrenica, epigastrica superior.</li>
  </ul>
  <figure><img src="img/a-subclavia.jpg" alt="Az arteria subclavia ágrendszere (kézi rajz)"><figcaption>Az arteria subclavia ágai.</figcaption></figure>
</section>`;

// ---------- I/30 A fej-nyak vénás elvezetése (PDF 153–158) ----------
ANAT.add("I/30", [
  ["Vena retromandibularis kialakulása és torkolata", "a vena maxillaris és a vena temporalis superficialis egyesüléséből\na ramus mandibulae mögött, a parotison át\na vena jugularis externába, vagy a vena facialisszal a vena jugularis internába ömlik"],
  ["Vena maxillaris", "a fossa pterygopalatinában kezdődik\nfelveszi a vena infraorbitalist és a plexus pterygoideust"],
  ["Plexus pterygoideus", "a musculi pterygoidei között\na foramen ovalén és spinosumon át összeköttetés a koponyaüreg vénáival\norr-, száj-, garatgyulladás ezen át a koponyaüregbe terjedhet"],
  ["Vena facialis lefutása", "a medialis szemzugban vena angularisként kezdődik (kapcsolat a vena ophthalmica superior és inferior felé)\naz arteria facialist követi\nvena profunda faciei: a plexus pterygoideusszal köt össze\na glandula submandibularis felett a vena jugularis internába ömlik"],
  ["Vena jugularis interna", "a foramen jugulare hátsó részén ered (bulbus venae jugularis superior)\na vagina caroticában az arteria carotis interna lateralis oldalán\nbulbus venae jugularis inferior után az angulus venosusban a vena subclaviával egyesül"],
  ["Vena jugularis interna ágai", "vena facialis\nvena retromandibularis\nvena lingualis\nvenae pharyngeales\nvena thyroidea superior"],
  ["Vena jugularis externa", "a nyak fő felületes gyűjtőere, a fül mögött ered\na platysma és a lamina superficialis között, ferdén keresztezi a sternocleidomastoideust\nfelveszi a vena jugularis anteriort és a vena suprascapularist\na vena subclaviába, a jugularis internába vagy az angulus venosusba ömlik"],
  ["Mikor emelkedik ki a vena jugularis externa?", "mellkasi nyomásemelkedéskor\nerőltetett hangadás, hasprés, köhögés"],
  ["Vena brachiocephalica kialakulása", "a vena jugularis interna és a vena subclavia összeömléséből (angulus venosus)\na clavicula sternalis vége mögött\njobb: rövid, meredek; bal: hosszú, átlósan keresztezi az elülső mediastinumot"],
  ["Vena cava superior", "a két vena brachiocephalica egyesüléséből a jobb 1. bordaporc mögött\nkb. 6 cm, a jobb 3. bordaporcnál nyílik a jobb pitvarba\na 2. borda felett felveszi a vena azygost"],
  ["Vena thyroidea inferior", "a plexus thyroideus imparból\nrendszerint a bal vena brachiocephalicába ömlik\npajzsmirigyműtétnél sérülése légembóliát okozhat"],
  ["Miért a pajzs- és gyűrűporc között végezzük a sürgős légcsőmetszést?", "a trachea alsó nyaki része előtt a plexus thyroideus impar és a vena thyroidea inferior fut\nvérzés és légembólia veszélye"],
  ["Vena subclavia lefutása", "a vena axillaris folytatása az 1. borda és a clavicula között\naz arteria subclaviától medialisan\na scalenus anterior tapadása és a lamina praevertebralis előtt\naz angulus venosusban egyesül a vena jugularis internával"],
  ["Durasinusok és a vena jugularis interna kapcsolata (rajz)", "sinus sigmoideus → bulbus venae jugularis superior\nsinus petrosus inferior\nsinus cavernosus: vena ophthalmica superior, plexus venosus foraminis ovalis"]
]);

ANAT.notes["I/30"] = `
<section>
  <h3>1. A fej vénái</h3>
  <ul>
    <li><b>Vena retromandibularis</b> = vena maxillaris + vena temporalis superficialis.</li>
    <li><b>Vena facialis</b>: vena angularisként kezdődik → vena jugularis interna.</li>
    <li><b>Plexus pterygoideus</b>: foramen ovale, spinosum útján a koponyaüreg felé.</li>
  </ul>
  <p class="warn">Vena angularis – vena ophthalmica – sinus cavernosus, illetve plexus pterygoideus: az arc és az orr-garat gyulladásai a koponyaüregbe terjedhetnek.</p>
</section>
<section>
  <h3>2. A nyak vénái</h3>
  <table>
    <tr><th>Véna</th><th>Lényeg</th></tr>
    <tr><td>vena jugularis interna</td><td>foramen jugulare → vagina carotica → angulus venosus</td></tr>
    <tr><td>vena jugularis externa</td><td>felületes, a sternocleidomastoideust keresztezi</td></tr>
    <tr><td>vena jugularis anterior</td><td>arcus venosus jugularis</td></tr>
    <tr><td>vena subclavia</td><td>a scalenus anterior előtt</td></tr>
    <tr><td>vena brachiocephalica</td><td>jobb rövid, bal hosszú → vena cava superior</td></tr>
  </table>
  <figure><img src="img/fej-venai.jpg" alt="A fej vénái (kézi rajz)"><figcaption>A fej vénái és a durasinusok kapcsolata.</figcaption></figure>
</section>`;

// ---------- I/31 A fej nyirokútjai, nyaki szervek nyirokelvezetése (PDF 156, 159–160) ----------
ANAT.add("I/31", [
  ["Nodi lymphoidei submentales — gyűjtőterület", "alsó ajak\nalsó fogsor\nszájfenék elülső része\nnyelvcsúcs"],
  ["Nodi lymphoidei submandibulares — gyűjtőterület", "nodi lymphoidei submentales\naz orr felületes szövetei\nalsó szemhéj\nfelső ajak, felső fogsor\norrüreg elülső része\nszájpad"],
  ["Nodi lymphoidei parotidei superficiales (praeauriculares) — gyűjtőterület", "felső szemhély\nhomlok\nfül előtti fejtető"],
  ["Nodi lymphoidei retroauriculares (mastoidei) — gyűjtőterület", "fül mögötti fejtetősáv\nkülső hallójárat hátsó fala\ndobüreg hátsó része\nfülkagyló mögötti terület"],
  ["Nodi lymphoidei occipitales — gyűjtőterület", "tarkó régió"],
  ["Nodi lymphoidei retropharyngeales — gyűjtőterület", "orrüreg hátsó része\ngarat felső része\nszemüreg mélye\nlágy szájpad\ndobüreg"],
  ["Nodi lymphoidei cervicales profundi — gyűjtőterület", "az összes fenti regionális nyirokcsomó\ntonsilla palatina\nbölcsességfogak\nnyelvgyök"],
  ["Fej felületes és mély nyirokcsomói", "felületes: occipitales, mastoidei (retroauriculares), parotidei superficiales, submentales\nhatáreset: submandibulares\nmély: retropharyngeales, cervicales profundi (tonsilla palatina!)"],
  ["Nyaki szervek nyirokelvezetése", "a gége, pajzsmirigy, garat, nyelőcső nyirka a szervek erei mentén a mély nyaki nyirokcsomókba\na légcső körül nodi lymphoidei tracheales\nfő tömeg: nodi lymphoidei cervicales profundi (kb. 30 db) a nyaki érköteg körül"],
  ["Truncus jugularis", "a vena jugularis interna körüli mély nyaki nyirokcsomók elvezető ere\na kulcscsont feletti árok mélyén csatlakozik a többi fő nyirokvezetékhez"],
  ["Nevezetes nyaki nyirokcsomók", "nodus lymphoideus jugulodigastricus\nnodus lymphoideus juguloomohyoideus\nnodi lymphoidei praetracheales, paratracheales\nnodi lymphoidei cervicales anteriores, laterales, superficiales"],
  ["Virchow–Troisier-nyirokcsomó", "a bal clavicula felett\ntumoráttét (gyomor, emlő, tüdő, vastagbél)"]
]);

ANAT.notes["I/31"] = `
<section>
  <h3>1. A fej nyirokcsomói</h3>
  <table>
    <tr><th>Nyirokcsomó</th><th>Gyűjtőterület</th></tr>
    <tr><td>submentales</td><td>alsó ajak, alsó fogsor, szájfenék eleje, nyelvcsúcs</td></tr>
    <tr><td>submandibulares</td><td>submentales, orr, alsó szemhéj, felső ajak és fogsor, orrüreg eleje, szájpad</td></tr>
    <tr><td>parotidei superficiales</td><td>felső szemhéj, homlok, fül előtti fejtető</td></tr>
    <tr><td>retroauriculares</td><td>fül mögötti fejtető, külső hallójárat hátsó fala, dobüreg hátsó része</td></tr>
    <tr><td>occipitales</td><td>tarkó</td></tr>
    <tr><td>retropharyngeales</td><td>orrüreg hátsó része, garat felső része, szemüreg mélye, lágy szájpad, dobüreg</td></tr>
    <tr><td>cervicales profundi</td><td>az összes fenti, tonsilla palatina, bölcsességfogak, nyelvgyök</td></tr>
  </table>
</section>
<section>
  <h3>2. A nyaki szervek</h3>
  <p>A zsigerek nyirka az erek mentén a mély nyaki nyirokcsomókba jut; a légcső körül nodi lymphoidei tracheales. A vena jugularis interna menti láncból a <b>truncus jugularis</b> vezet tovább.</p>
  <p class="warn"><b>Virchow–Troisier-nyirokcsomó</b>: bal supraclavicularis — hasi és mellkasi daganatok áttéte.</p>
</section>`;

// ---------- I/32 A branchialis apparatus fejlődése (PDF 161–163) ----------
ANAT.add("I/32", [
  ["Branchialis apparatus — fő elemei", "6 garatív\n5 garattasak\n4 garatbarázda"],
  ["Branchialis apparatus — csíralemezek", "belül: endoderma – garattasakok\nközépen: mesoderma (+ crista neuralis) – garatívek\nkívül: ectoderma – garatbarázdák\nérintkezésüknél: branchialis membránok"],
  ["Korai fejlődési lépések (3–5. hét)", "3. hét vége: elkülönül az előbél, ebből a fejbél (kopoltyúbél)\n4. hét eleje: a membrana buccopharyngea felszakad → száj–garat kapcsolat\n4. hét vége, 5. hét eleje: garattasakok, garatívek, garatbarázdák"],
  ["1. garatív — ideg, artéria, porc", "nervus trigeminus (nervus mandibularis)\narteria maxillaris\nMeckel-porc: malleus, incus (maxilla, mandibula)"],
  ["1. garatív — izmai", "rágóizmok (musculus temporalis, masseter, pterygoidei)\nmusculus digastricus venter anterior, musculus mylohyoideus\nmusculus tensor veli palatini, musculus tensor tympani"],
  ["2. garatív — ideg, artéria, porc", "nervus facialis (VII.)\narteria stapedia, arteria hyoidea\nReichert-porc: stapes, processus styloideus, ligamentum stylohyoideum, cornu minus és a corpus ossis hyoidei felső része"],
  ["2. garatív — izmai", "mimikai izmok\nmusculus stapedius, fülkagyló izmai\nmusculus stylohyoideus, musculus digastricus venter posterior"],
  ["3. garatív — ideg, artéria, porc, izom", "nervus glossopharyngeus (IX.)\narteria carotis communis, arteria carotis interna\ncorpus ossis hyoidei alsó része, cornu majus\nmusculus stylopharyngeus"],
  ["4. és 6. garatív — ideg és artéria", "nervus vagus: 4. – nervus laryngeus superior, 6. – nervus laryngeus recurrens\n4.: arcus aortae, arteria subclavia dextra\n6.: arteriae pulmonales, ductus arteriosus (Botalli)"],
  ["4. és 6. garatív — porcok és izmok", "gégeporcok: cartilago thyroidea, cricoidea, arytenoidea, corniculata, cuneiformis\ngégeizmok\nmusculus levator veli palatini\nmusculi constrictores pharyngis"],
  ["1. garattasak származékai", "a tuba auditiva hámbélése\na cavum tympani hámbélése\nrecessus tubotympanicus"],
  ["2. garattasak származékai", "tonsilla palatina (3–5. hónap: lymphocyta-beszűrődés)\nfossa tonsillaris"],
  ["3. garattasak származékai", "glandula parathyroidea inferior\nthymus"],
  ["4. és 5. garattasak származékai", "4.: glandula parathyroidea superior\nultimobranchialis test (4. tasak és az 5. tasak, mint a 4. része) → a pajzsmirigybe épül → parafollicularis C-sejtek (calcitonin)"],
  ["1. garatbarázda származékai", "az egyetlen megmaradó garatbarázda\nkülső hallójárat\na dobhártya külső (ectodermalis) felszíne"],
  ["2–4. garatbarázda sorsa", "nincs felnőttkori származékuk\na 2. garatív túlnövése elzárja őket a külvilágtól"],
  ["Branchialis membránok", "a garatbarázda (ectoderma) és a garattasak (endoderma) találkozása\n1. membrán → membrana tympani\n2–4.: nincs származékuk (a barázdákkal együtt felszívódnak)"],
  ["Desmalis és chondralis koponyarészek (fejlődés)", "a koponya a velőcső cranialis végét körülvevő mesenchymából\ndesmocranium: a mesenchyma közvetlenül csontosodik – koponyatető\nchondrocranium: porcon át csontosodik – koponyaalap"]
]);

ANAT.notes["I/32"] = `
<section>
  <h3>1. Garatívek</h3>
  <table>
    <tr><th>Ív</th><th>Ideg</th><th>Artéria</th><th>Porc</th><th>Izom</th></tr>
    <tr><td>I.</td><td>V/3.</td><td>maxillaris</td><td>Meckel: malleus, incus</td><td>rágóizmok, digastricus elülső has, mylohyoideus, tensor veli palatini, tensor tympani</td></tr>
    <tr><td>II.</td><td>VII.</td><td>stapedia, hyoidea</td><td>Reichert: stapes, processus styloideus, cornu minus</td><td>mimikai izmok, stapedius, stylohyoideus, digastricus hátsó has</td></tr>
    <tr><td>III.</td><td>IX.</td><td>carotis communis, interna</td><td>corpus és cornu majus ossis hyoidei</td><td>stylopharyngeus</td></tr>
    <tr><td>IV., VI.</td><td>X. (laryngeus superior, recurrens)</td><td>arcus aortae, subclavia dextra; pulmonales, ductus arteriosus</td><td>gégeporcok</td><td>gégeizmok, levator veli palatini, constrictorok</td></tr>
  </table>
</section>
<section>
  <h3>2. Garattasakok és garatbarázdák</h3>
  <div class="two-col">
    <div class="pill-box"><b>tasakok (endoderma)</b><span>1.: tuba auditiva, dobüreg · 2.: tonsilla palatina · 3.: parathyroidea inferior, thymus · 4.: parathyroidea superior · 4–5.: ultimobranchialis test → C-sejtek</span></div>
    <div class="pill-box"><b>barázdák (ectoderma)</b><span>1.: külső hallójárat, a dobhártya külső felszíne · 2–4.: eltűnnek (a 2. ív túlnövi őket)</span></div>
  </div>
  <p class="key">A 3. tasakból a parathyroidea <b>inferior</b>, a 4.-ből a <b>superior</b> fejlődik.</p>
  <p class="warn">A kézírásos jegyzet az 1. garatbarázdánál „meatus acusticus internus”-t ír; a barázdából a külső hallójárat fejlődik.</p>
  <figure><img src="img/branchialis-apparatus.jpg" alt="A branchialis apparatus fejlődése (kézírásos jegyzet)"><figcaption>A branchialis apparatus összefoglaló táblázata.</figcaption></figure>
</section>`;
