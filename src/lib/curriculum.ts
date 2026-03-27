import { SubjectSlug, Grade } from "@/types";

export interface CurriculumTopic {
  slug: string;
  name: string;
  description: string;
  emoji: string;
  /** Predlogi za razlago — vprašanja ki jih učenec lahko klikne */
  razlagaSuggestions?: string[];
  /** Predlogi za vaje — opisi kaj učencu ne gre */
  vajeSuggestions?: string[];
}

type CurriculumMap = Partial<
  Record<SubjectSlug, Partial<Record<Grade, CurriculumTopic[]>>>
>;

export const curriculum: CurriculumMap = {
  // ─── MATEMATIKA ───────────────────────────────────────────
  matematika: {
    1: [
      { slug: "stevila-do-20", name: "Števila do 20", description: "Štetje, primerjanje in zapis števil do 20", emoji: "🔢" },
      { slug: "sestevanje-odstevanje", name: "Seštevanje in odštevanje", description: "Seštevanje in odštevanje do 20", emoji: "➕" },
      { slug: "geometrijske-oblike", name: "Geometrijske oblike", description: "Krog, kvadrat, trikotnik, pravokotnik", emoji: "🔷" },
      { slug: "merjenje", name: "Merjenje", description: "Dolžina, masa — primerjanje in merjenje", emoji: "📏" },
      { slug: "urejanje-podatkov", name: "Urejanje podatkov", description: "Preprosto razvrščanje in štetje podatkov", emoji: "📊" },
    ],
    2: [
      { slug: "stevila-do-100", name: "Števila do 100", description: "Štetje, zapis in primerjanje do 100", emoji: "💯" },
      { slug: "sestevanje-odstevanje", name: "Seštevanje in odštevanje", description: "Računanje do 100 z in brez prehoda", emoji: "➕" },
      { slug: "mnozenje-deljenje", name: "Množenje in deljenje", description: "Uvod v množenje in deljenje", emoji: "✖️" },
      { slug: "geometrija", name: "Geometrija", description: "Oblike, simetrija, vzorci", emoji: "🔷" },
      { slug: "merjenje", name: "Merjenje", description: "Dolžina (cm, m), masa (g, kg), čas (ura)", emoji: "📏" },
    ],
    3: [
      { slug: "stevila-do-1000", name: "Števila do 1000", description: "Štetje, zapis, primerjanje in zaokroževanje", emoji: "🔢" },
      { slug: "pisno-racunanje", name: "Pisno računanje", description: "Pisno seštevanje in odštevanje do 1000", emoji: "📝" },
      { slug: "postevanke", name: "Poštevanke", description: "Množenje in deljenje — poštevanke do 10", emoji: "✖️" },
      { slug: "geometrija", name: "Geometrija", description: "Premice, daljice, koti, oblike", emoji: "📐" },
      { slug: "merjenje", name: "Merjenje", description: "Enote za dolžino, maso, prostornino, čas", emoji: "⏰" },
    ],
    4: [
      { slug: "stevila-do-10000", name: "Števila do 10 000", description: "Velika naravna števila, zaokroževanje", emoji: "🔢" },
      { slug: "pisno-racunanje", name: "Pisno računanje", description: "Pisno množenje in deljenje", emoji: "📝" },
      { slug: "ulomki-uvod", name: "Ulomki — uvod", description: "Polovice, četrtine, tretjine, osminski ulomki", emoji: "🍕" },
      { slug: "geometrija", name: "Geometrija", description: "Vzporednice, pravokotnice, obseg likov", emoji: "📐" },
      { slug: "besedilne-naloge", name: "Besedilne naloge", description: "Reševanje besedilnih nalog z več koraki", emoji: "📖" },
    ],
    5: [
      { slug: "naravna-stevila", name: "Velika naravna števila", description: "Števila do milijon, računske operacije", emoji: "🔢" },
      { slug: "ulomki", name: "Ulomki", description: "Navadni ulomki, primerjanje, seštevanje in odštevanje", emoji: "🍕" },
      { slug: "decimalna-stevila", name: "Decimalna števila", description: "Zapis, primerjanje, zaokroževanje", emoji: "🔣" },
      { slug: "geometrija", name: "Obseg in ploščina", description: "Obseg in ploščina pravokotnika, kvadrata", emoji: "📐" },
      { slug: "merjenje-pretvarjanje", name: "Merjenje in pretvarjanje", description: "Pretvarjanje merskih enot", emoji: "📏" },
    ],
    6: [
      { slug: "decimalna-stevila", name: "Decimalna števila", description: "Računanje z decimalnimi števili", emoji: "🔣" },
      { slug: "ulomki", name: "Ulomki", description: "Množenje in deljenje ulomkov, mešana števila", emoji: "🍕" },
      { slug: "razmerja-procenti", name: "Razmerja in procenti", description: "Razmerja, deleži, uvod v procente", emoji: "📊" },
      { slug: "geometrija", name: "Geometrija", description: "Ploščina trikotnika, paralelograma, trapeza", emoji: "📐" },
      { slug: "prostornina", name: "Prostornina", description: "Prostornina kvadra in kocke", emoji: "📦" },
    ],
    7: [
      { slug: "cela-stevila", name: "Cela števila", description: "Negativna števila, računanje s celimi števili", emoji: "🔢" },
      { slug: "racionalna-stevila", name: "Racionalna števila", description: "Računanje z racionalnimi števili", emoji: "🔣" },
      { slug: "izrazi-enacbe", name: "Izrazi in enačbe", description: "Algebrajski izrazi, linearne enačbe", emoji: "🧮" },
      { slug: "koti-trikotniki", name: "Koti in trikotniki", description: "Vrste kotov, lastnosti trikotnikov", emoji: "📐" },
      { slug: "sorazmerja", name: "Sorazmerja", description: "Premo in obratno sorazmerje", emoji: "⚖️" },
    ],
    8: [
      { slug: "potence-koreni", name: "Potence in koreni", description: "Potenciranje, korenenje, računski zakoni", emoji: "🔢" },
      { slug: "pitagorov-izrek", name: "Pitagorov izrek", description: "Pitagorov izrek in njegove uporabe", emoji: "📐" },
      { slug: "linearna-funkcija", name: "Linearna funkcija", description: "Graf, enačba premice, naklon", emoji: "📈" },
      { slug: "sistemi-enacb", name: "Sistemi enačb", description: "Sistemi dveh linearnih enačb", emoji: "🧮" },
      { slug: "geometrija-krogi", name: "Krog in krožnica", description: "Obseg in ploščina kroga, krožni lok", emoji: "⭕" },
    ],
    9: [
      { slug: "kvadratna-enacba", name: "Kvadratna enačba", description: "Reševanje kvadratnih enačb, formula", emoji: "🧮" },
      { slug: "kvadratna-funkcija", name: "Kvadratna funkcija", description: "Parabola, teme, ničle", emoji: "📈" },
      { slug: "neenacbe", name: "Neenačbe", description: "Linearne in kvadratne neenačbe", emoji: "↔️" },
      { slug: "statistika", name: "Statistika", description: "Povprečje, mediana, diagram", emoji: "📊" },
      { slug: "verjetnost", name: "Verjetnost", description: "Osnove verjetnosti, poskusi", emoji: "🎲" },
      { slug: "geometrija-telesa", name: "Geometrijska telesa", description: "Piramida, valj, stožec, krogla", emoji: "📦" },
    ],
  },

  // ─── SLOVENŠČINA ──────────────────────────────────────────
  slovenscina: {
    1: [
      { slug: "glasovi-crke", name: "Glasovi in črke", description: "Samoglasniki, soglasniki, abeceda", emoji: "🔤" },
      { slug: "branje", name: "Branje", description: "Učenje branja, zlogi, besede, stavki", emoji: "📖" },
      { slug: "pisanje", name: "Pisanje", description: "Pisanje črk, besed in kratkih stavkov", emoji: "✏️" },
      { slug: "poslusanje-pripovedovanje", name: "Poslušanje in pripovedovanje", description: "Pripovedovanje zgodbic, poslušanje", emoji: "👂" },
      { slug: "pravljice", name: "Pravljice in pesmi", description: "Branje in poslušanje pravljic in pesmi", emoji: "🧚" },
    ],
    2: [
      { slug: "branje-pisanje", name: "Branje in pisanje", description: "Tekoče branje, prepisovanje, narek", emoji: "📖" },
      { slug: "besede-stavki", name: "Besede in stavki", description: "Razumevanje besed, tvorjenje stavkov", emoji: "💬" },
      { slug: "pisna-pravila", name: "Pisna pravila", description: "Velika začetnica, pika, vprašaj, klicaj", emoji: "❗" },
      { slug: "pripovedovanje", name: "Pripovedovanje", description: "Pripovedovanje doživetij in zgodbic", emoji: "🗣️" },
      { slug: "knjizevnost", name: "Poezija in proza", description: "Pesmi, pravljice, kratke zgodbe", emoji: "📚" },
    ],
    3: [
      { slug: "besedne-vrste-uvod", name: "Besedne vrste — uvod", description: "Samostalnik, glagol, pridevnik", emoji: "🏷️" },
      { slug: "pravopis", name: "Pravopis", description: "Velika začetnica, ločila, zapis", emoji: "✍️" },
      { slug: "opisovanje", name: "Opisovanje", description: "Opis osebe, živali, predmeta", emoji: "🔍" },
      { slug: "pripovedovanje", name: "Pripovedovanje", description: "Pripovedovanje po slikah in iz domišljije", emoji: "🗣️" },
      { slug: "knjizevnost", name: "Književnost", description: "Pravljice, basni, pesmi, mladinska proza", emoji: "📚" },
    ],
    4: [
      { slug: "samostalnik", name: "Samostalnik", description: "Spol, število, sklanjatve", emoji: "🏷️" },
      { slug: "glagol", name: "Glagol", description: "Oseba, število, čas (sedanjik, preteklik, prihodnjik)", emoji: "🏃" },
      { slug: "pridevnik", name: "Pridevnik", description: "Stopnjevanje, ujemanje s samostalnikom", emoji: "🎨" },
      { slug: "opis", name: "Opis", description: "Opis kraja, osebe, postopka", emoji: "🔍" },
      { slug: "knjizevnost", name: "Književnost", description: "Zgodbe, pesmi, igre — domišljijski svet", emoji: "📚" },
    ],
    5: [
      { slug: "besedne-vrste", name: "Besedne vrste", description: "Zaimki, prislovi, predlogi, vezniki", emoji: "🏷️" },
      { slug: "sklanjatve", name: "Sklanjatve", description: "Šest sklonov, sklanjanje samostalnikov", emoji: "📝" },
      { slug: "spregatve", name: "Spregatve", description: "Spreganje glagolov po osebah", emoji: "🏃" },
      { slug: "sestavek", name: "Sestavek", description: "Pisanje sestavkov: uvod, jedro, zaključek", emoji: "📄" },
      { slug: "knjizevnost", name: "Književnost", description: "Mladinska književnost, bralna značka", emoji: "📚" },
    ],
    6: [
      { slug: "stavcni-cleni-uvod", name: "Stavčni členi — uvod", description: "Osebek, povedek, predmet", emoji: "🧩" },
      { slug: "pravopis", name: "Pravopis", description: "Zahtevnejša pravopisna pravila", emoji: "✍️" },
      { slug: "porocanje", name: "Poročanje", description: "Poročilo, novica, obvestilo", emoji: "📰" },
      { slug: "opisovanje", name: "Opisovanje in razlaganje", description: "Navodila, opis postopka, razlaga", emoji: "🔍" },
      { slug: "knjizevnost", name: "Književnost", description: "Pesmi, pripovedna proza, dramatizacija", emoji: "📚" },
    ],
    7: [
      { slug: "stavcni-cleni", name: "Stavčni členi", description: "Osebek, povedek, predmet, prislovna določila", emoji: "🧩" },
      { slug: "premi-odvisni-govor", name: "Premi in odvisni govor", description: "Pretvarjanje premega in odvisnega govora", emoji: "💬" },
      { slug: "knjizni-jezik", name: "Knjižni jezik", description: "Zborni in splošnopogovorni jezik", emoji: "📜" },
      { slug: "umetnostna-besedila", name: "Umetnostna besedila", description: "Lirika — pesniške oblike, verz, rima", emoji: "🎭" },
      { slug: "tvorjenje-besedil", name: "Tvorjenje besedil", description: "Razprava, komentar, dopis", emoji: "📝" },
    ],
    8: [
      { slug: "zlozene-povedi", name: "Zložene povedi", description: "Priredje in podredje, vezniki", emoji: "🧩" },
      { slug: "glagolski-vid", name: "Glagolski vid", description: "Dovršni in nedovršni glagoli", emoji: "🏃" },
      { slug: "pravorecje", name: "Pravorečje", description: "Pravilna izgovorjava, naglas", emoji: "🗣️" },
      { slug: "knjizevnost-epika", name: "Književnost — epika", description: "Roman, novela, pripovedne tehnike", emoji: "📖" },
      { slug: "neumetnostna-besedila", name: "Neumetnostna besedila", description: "Življenjepis, prošnja, pritožba", emoji: "📄" },
    ],
    9: [
      { slug: "besedotvorje", name: "Besedotvorje", description: "Tvorjenje besed, predpone, pripone", emoji: "🔤" },
      { slug: "jezikovna-zvrstnost", name: "Jezikovna zvrstnost", description: "Narečja, sociolekti, žargon", emoji: "🗺️" },
      { slug: "esej", name: "Esej", description: "Pisanje eseja — struktura, argumentacija", emoji: "📝" },
      { slug: "knjizevnost-dramatika", name: "Književnost — dramatika", description: "Dramska besedila, gledališke igre", emoji: "🎭" },
      { slug: "literarna-zgodovina", name: "Literarna zgodovina", description: "Slovenska književnost skozi obdobja", emoji: "📜" },
    ],
  },

  // ─── ANGLEŠČINA ───────────────────────────────────────────
  anglescina: {
    2: [
      { slug: "pozdravi-predstavitev", name: "Greetings", description: "Hello, goodbye, my name is...", emoji: "👋" },
      { slug: "barve-stevilke", name: "Colours & Numbers", description: "Barve in številke do 20", emoji: "🌈" },
      { slug: "zivali", name: "Animals", description: "Domače in divje živali", emoji: "🐶" },
      { slug: "druzina", name: "My Family", description: "Družinski člani", emoji: "👨‍👩‍👧" },
    ],
    3: [
      { slug: "hrana", name: "Food & Drinks", description: "Sadje, zelenjava, obroki", emoji: "🍎" },
      { slug: "telo", name: "My Body", description: "Deli telesa", emoji: "🧍" },
      { slug: "oblacila", name: "Clothes", description: "Oblačila in barve", emoji: "👕" },
      { slug: "pesmi-rime", name: "Songs & Rhymes", description: "Angleške pesmice in rime", emoji: "🎵" },
    ],
    4: [
      { slug: "sola-dom", name: "School & Home", description: "Šolske potrebščine, sobe, pohištvo", emoji: "🏫" },
      { slug: "present-simple", name: "Present Simple", description: "Trdilni, nikalni in vprašalni stavki", emoji: "📝" },
      { slug: "vsakdan", name: "Daily Routine", description: "Vsakodnevne dejavnosti", emoji: "⏰" },
      { slug: "besedisce", name: "Vocabulary", description: "Šolsko, domače in prosto-časno besedišče", emoji: "📖" },
    ],
    5: [
      { slug: "present-continuous", name: "Present Continuous", description: "Sedanjik za dejanja v teku", emoji: "🏃" },
      { slug: "past-simple-uvod", name: "Past Simple — uvod", description: "Preteklik pravilnih glagolov", emoji: "⏪" },
      { slug: "prosti-cas", name: "Free Time", description: "Hobiji, šport, prosti čas", emoji: "⚽" },
      { slug: "bralno-razumevanje", name: "Reading", description: "Bralno razumevanje kratkih besedil", emoji: "📖" },
    ],
    6: [
      { slug: "past-simple", name: "Past Simple", description: "Pravilni in nepravilni glagoli", emoji: "⏪" },
      { slug: "prihodnjik", name: "Future (will / going to)", description: "Izražanje prihodnosti", emoji: "🔮" },
      { slug: "primerjanje", name: "Comparisons", description: "Primerniki in presežniki", emoji: "📊" },
      { slug: "opisovanje", name: "Describing", description: "Opisovanje oseb, krajev, dogodkov", emoji: "🔍" },
    ],
    7: [
      { slug: "present-perfect", name: "Present Perfect", description: "Tvorjenje in uporaba present perfect", emoji: "✅" },
      { slug: "modalni-glagoli", name: "Modal Verbs", description: "Can, could, must, should, may", emoji: "🔑" },
      { slug: "besedisce-napredni", name: "Vocabulary Building", description: "Besedišče po temah, besedne družine", emoji: "📖" },
      { slug: "pisanje", name: "Writing", description: "Pisanje kratkih besedil, email, opis", emoji: "✏️" },
    ],
    8: [
      { slug: "past-perfect", name: "Past Perfect", description: "Predpreteklik in zaporedje dogodkov", emoji: "⏮️" },
      { slug: "trpnik", name: "Passive Voice", description: "Tvorjenje trpnika v različnih časih", emoji: "🔄" },
      { slug: "pogojni-stavki", name: "Conditionals", description: "If-stavki (tip 0, 1, 2)", emoji: "❓" },
      { slug: "esej", name: "Essay Writing", description: "Pisanje krajšega eseja v angleščini", emoji: "📝" },
    ],
    9: [
      { slug: "vsi-casi", name: "All Tenses — pregled", description: "Pregled in utrjevanje vseh časov", emoji: "🕐" },
      { slug: "frazni-glagoli", name: "Phrasal Verbs", description: "Najpogostejši frazni glagoli", emoji: "🔑" },
      { slug: "idiomi", name: "Idioms & Expressions", description: "Angleški idiomi in stalne zveze", emoji: "💬" },
      { slug: "formalno-pisanje", name: "Formal Writing", description: "Formalno pismo, prošnja, esej", emoji: "📄" },
      { slug: "priprava-npz", name: "Priprava na NPZ", description: "Vaje za nacionalno preverjanje znanja", emoji: "🎯" },
    ],
  },

  // ─── SPOZNAVANJE OKOLJA ───────────────────────────────────
  "spoznavanje-okolja": {
    1: [
      { slug: "jaz-telo", name: "Jaz in moje telo", description: "Deli telesa, čutila, zdravje", emoji: "🧍" },
      { slug: "druzina-dom", name: "Moja družina in dom", description: "Družinski člani, bivanje, varnost", emoji: "🏠" },
      { slug: "sola", name: "Moja šola", description: "Šolski prostor, pravila, sošolci", emoji: "🏫" },
      { slug: "zivali-rastline", name: "Živali in rastline", description: "Domače živali, rastline v okolici", emoji: "🌱" },
      { slug: "letni-casi", name: "Letni časi", description: "Pomlad, poletje, jesen, zima", emoji: "🍂" },
    ],
    2: [
      { slug: "cutila", name: "Čutila", description: "Pet čutil, zaznavanje sveta", emoji: "👁️" },
      { slug: "voda-zrak", name: "Voda in zrak", description: "Lastnosti vode in zraka, vreme", emoji: "💧" },
      { slug: "promet-varnost", name: "Promet in varnost", description: "Prometna pravila, varnost pešcev", emoji: "🚦" },
      { slug: "zdravje", name: "Zdravje in higiena", description: "Zdrave navade, higiena, gibanje", emoji: "🏥" },
      { slug: "orientacija", name: "Orientacija", description: "Levo, desno, strani neba, načrt", emoji: "🧭" },
    ],
    3: [
      { slug: "domaci-kraj", name: "Domači kraj", description: "Spoznavanje domačega kraja, občine", emoji: "🏘️" },
      { slug: "slovenija", name: "Slovenija", description: "Naša domovina, simboli, lega", emoji: "🇸🇮" },
      { slug: "naravno-okolje", name: "Naravno okolje", description: "Gozd, travnik, voda — ekosistemi", emoji: "🌳" },
      { slug: "snovi", name: "Snovi in materiali", description: "Lastnosti snovi, trdo/tekoče/plinasto", emoji: "🧪" },
      { slug: "cas-spremembe", name: "Čas in spremembe", description: "Nekoč in danes, spremembe v naravi", emoji: "⏳" },
    ],
  },

  // ─── DRUŽBA ───────────────────────────────────────────────
  druzba: {
    4: [
      { slug: "domaci-kraj", name: "Moj domači kraj", description: "Zgodovina in značilnosti domačega kraja", emoji: "🏘️" },
      { slug: "obcina", name: "Občina", description: "Kaj je občina, kako deluje, župan", emoji: "🏛️" },
      { slug: "pokrajine", name: "Pokrajine Slovenije", description: "Naravne in statistične pokrajine", emoji: "🗺️" },
      { slug: "preteklost", name: "Preteklost domačega kraja", description: "Kako so živeli naši predniki", emoji: "🏰" },
    ],
    5: [
      { slug: "slovenija-zgodovina", name: "Slovenija — zgodovina", description: "Od prazgodovine do danes", emoji: "🇸🇮" },
      { slug: "simboli-drzava", name: "Državni simboli in uprava", description: "Grb, zastava, himna, predsednik, vlada", emoji: "🏛️" },
      { slug: "eu", name: "Evropska unija", description: "Slovenija v EU, članice, sodelovanje", emoji: "🇪🇺" },
      { slug: "pravice-otrok", name: "Pravice otrok", description: "Konvencija o otrokovih pravicah", emoji: "⚖️" },
      { slug: "demokracija", name: "Demokracija", description: "Volitve, državljanske pravice in dolžnosti", emoji: "🗳️" },
    ],
  },

  // ─── NARAVOSLOVJE IN TEHNIKA ──────────────────────────────
  "naravoslovje-in-tehnika": {
    4: [
      { slug: "ziva-narava", name: "Živa narava", description: "Živa in neživa narava, razlike", emoji: "🌿" },
      { slug: "rastline", name: "Rastline", description: "Zgradba rastline, rast, semena", emoji: "🌻" },
      { slug: "zivali", name: "Živali", description: "Vretenčarji in nevretenčarji", emoji: "🦋" },
      { slug: "snovi-materiali", name: "Snovi in materiali", description: "Lastnosti snovi, naravni in umetni materiali", emoji: "🧱" },
      { slug: "preprosti-poskusi", name: "Preprosti poskusi", description: "Opazovanje, merjenje, zapisovanje", emoji: "🔬" },
    ],
    5: [
      { slug: "clovesko-telo", name: "Človeško telo", description: "Okostje, mišice, prebava, dihanje", emoji: "🧍" },
      { slug: "sile-gibanje", name: "Sile in gibanje", description: "Gravitacija, trenje, vzvod", emoji: "⚡" },
      { slug: "elektrika", name: "Elektrika", description: "Preprost električni krog, prevodniki", emoji: "🔌" },
      { slug: "magnetizem", name: "Magnetizem", description: "Magneti, magnetna polja", emoji: "🧲" },
      { slug: "tehnisko-oblikovanje", name: "Tehniško oblikovanje", description: "Načrtovanje in izdelava izdelkov", emoji: "🔧" },
    ],
    6: [
      { slug: "agregatna-stanja", name: "Agregatna stanja", description: "Trdno, tekoče, plinasto, prehodi", emoji: "🧊" },
      { slug: "toplota", name: "Toplota", description: "Temperatura, merjenje, prevajanje toplote", emoji: "🌡️" },
      { slug: "svetloba", name: "Svetloba", description: "Viri svetlobe, sence, odboj", emoji: "💡" },
      { slug: "zvok", name: "Zvok", description: "Nastanek zvoka, glasnost, višina", emoji: "🔊" },
      { slug: "ekosistemi", name: "Ekosistemi", description: "Prehranjevalne verige, sožitje", emoji: "🌍" },
    ],
  },

  // ─── GOSPODINJSTVO ────────────────────────────────────────
  gospodinjstvo: {
    5: [
      { slug: "zdrava-prehrana", name: "Zdrava prehrana", description: "Prehranska piramida, obroki", emoji: "🥗" },
      { slug: "higiena", name: "Higiena živil", description: "Čistoča rok, hranjenje živil", emoji: "🧼" },
      { slug: "priprava-hrane", name: "Priprava hrane", description: "Preprosti recepti, varnost v kuhinji", emoji: "👨‍🍳" },
      { slug: "pogrinjek", name: "Pogrinjek in bonton", description: "Postavljanje mize, bonton pri jedi", emoji: "🍽️" },
      { slug: "varcevanje", name: "Varčevanje", description: "Varčna raba vode, energije, hrane", emoji: "💡" },
    ],
    6: [
      { slug: "hranilne-snovi", name: "Hranilne snovi", description: "Beljakovine, maščobe, ogljikovi hidrati, vitamini", emoji: "🧬" },
      { slug: "nacrtovanje-obrokov", name: "Načrtovanje obrokov", description: "Sestavljanje uravnoteženih jedilnikov", emoji: "📋" },
      { slug: "nakupovanje", name: "Nakupovanje", description: "Deklaracije, rok uporabe, cene", emoji: "🛒" },
      { slug: "vzdrzevanje-doma", name: "Vzdrževanje doma", description: "Čiščenje, pranje, likanje", emoji: "🏠" },
      { slug: "tekstil", name: "Tekstil", description: "Vrste tkanin, šivanje, vzdrževanje", emoji: "🧵" },
    ],
  },

  // ─── ZGODOVINA ────────────────────────────────────────────
  zgodovina: {
    6: [
      { slug: "prazgodovina", name: "Prazgodovina", description: "Kamena, bronasta in železna doba", emoji: "🦴" },
      { slug: "stari-egipt", name: "Stari Egipt", description: "Faraoni, piramide, hieroglifi", emoji: "🏺" },
      { slug: "stara-grcija", name: "Stara Grčija", description: "Demokracija, filozofi, olimpijske igre", emoji: "🏛️" },
      { slug: "rimsko-cesarstvo", name: "Rimsko cesarstvo", description: "Republika, cesarstvo, kultura", emoji: "⚔️" },
      { slug: "slovani", name: "Slovani in naši predniki", description: "Naselitev Slovanov, Karantanija", emoji: "🛡️" },
    ],
    7: [
      { slug: "srednji-vek", name: "Srednji vek", description: "Fevdalizem, stanovi, vsakdanje življenje", emoji: "🏰" },
      { slug: "krscanstvo", name: "Krščanstvo in cerkev", description: "Pokristjanjevanje, samostani, križevci", emoji: "⛪" },
      { slug: "reformacija", name: "Reformacija", description: "Luther, Trubar, Dalmatinova biblija", emoji: "📖" },
      { slug: "turski-vpadi", name: "Turški vpadi", description: "Osmanski vpadi, kmečki upori", emoji: "⚔️" },
      { slug: "odkritja", name: "Velika geografska odkritja", description: "Kolumb, Magellan, novi svet", emoji: "🚢" },
    ],
    8: [
      { slug: "razsvetljenstvo", name: "Razsvetljenstvo", description: "Ideje razsvetljenstva, enciklopedisti", emoji: "💡" },
      { slug: "francoska-revolucija", name: "Francoska revolucija", description: "Vzroki, potek, posledice", emoji: "🇫🇷" },
      { slug: "industrijska-revolucija", name: "Industrijska revolucija", description: "Izumi, tovarne, družbene spremembe", emoji: "🏭" },
      { slug: "pomlad-narodov", name: "Pomlad narodov 1848", description: "Nacionalna gibanja, Zedinjena Slovenija", emoji: "🌷" },
      { slug: "prva-svetovna-vojna", name: "Prva svetovna vojna", description: "Vzroki, soška fronta, posledice", emoji: "💣" },
    ],
    9: [
      { slug: "druga-svetovna-vojna", name: "Druga svetovna vojna", description: "Vzroki, holokavst, NOB v Sloveniji", emoji: "✊" },
      { slug: "jugoslavija", name: "Slovenija v Jugoslaviji", description: "Titova Jugoslavija, socialistična ureditev", emoji: "🏗️" },
      { slug: "osamosvojitev", name: "Osamosvojitev Slovenije", description: "Plebiscit, desetdnevna vojna, 25. junij 1991", emoji: "🇸🇮" },
      { slug: "hladna-vojna", name: "Hladna vojna", description: "Blokovski spor, NATO, Varšavski pakt", emoji: "🌐" },
      { slug: "sodobni-svet", name: "Sodobni svet", description: "Globalizacija, EU, izzivi 21. stoletja", emoji: "🌍" },
    ],
  },

  // ─── GEOGRAFIJA ───────────────────────────────────────────
  geografija: {
    6: [
      { slug: "orientacija", name: "Orientacija", description: "Strani neba, zemljevid, merilo", emoji: "🧭" },
      { slug: "zemlja-planet", name: "Zemlja kot planet", description: "Oblika, vrtenje, kroženje, letni časi", emoji: "🌍" },
      { slug: "kartografija", name: "Kartografija", description: "Zemljevidi, legende, koordinate", emoji: "🗺️" },
      { slug: "slovenija-lega", name: "Slovenija — lega", description: "Lega, meje, sosednje države", emoji: "🇸🇮" },
    ],
    7: [
      { slug: "pokrajine", name: "Pokrajine Slovenije", description: "Alpska, predalpska, submediteranska, panonska", emoji: "⛰️" },
      { slug: "podnebje-vode", name: "Podnebje in vode", description: "Podnebni tipi, reke, jezera", emoji: "🌧️" },
      { slug: "prebivalstvo", name: "Prebivalstvo Slovenije", description: "Poselitev, migracije, narodnostna sestava", emoji: "👥" },
      { slug: "gospodarstvo-slo", name: "Gospodarstvo Slovenije", description: "Kmetijstvo, industrija, turizem", emoji: "🏭" },
    ],
    8: [
      { slug: "evropa-naravne-enote", name: "Evropa — naravne enote", description: "Gore, nižine, morja, podnebje", emoji: "🏔️" },
      { slug: "evropske-drzave", name: "Evropske države", description: "Zahodna, južna, severna, vzhodna Evropa", emoji: "🇪🇺" },
      { slug: "prebivalstvo-evrope", name: "Prebivalstvo Evrope", description: "Gostota, urbanizacija, migracije", emoji: "👥" },
      { slug: "gospodarstvo-eu", name: "Gospodarstvo in EU", description: "Skupni trg, evro, evroskepticizem", emoji: "💶" },
    ],
    9: [
      { slug: "celine", name: "Celine in oceani", description: "Afrika, Azija, Amerika, Avstralija, Antarktika", emoji: "🌏" },
      { slug: "podnebni-pasovi", name: "Podnebni pasovi", description: "Tropski, zmerni, polarni pas", emoji: "🌡️" },
      { slug: "globalizacija", name: "Globalizacija", description: "Svetovno gospodarstvo, neenakost", emoji: "🌐" },
      { slug: "podnebne-spremembe", name: "Podnebne spremembe", description: "Vzroki, posledice, ukrepi", emoji: "♻️" },
      { slug: "naravne-nesrece", name: "Naravne nesreče", description: "Potresi, poplave, suše, vulkani", emoji: "🌋" },
    ],
  },

  // ─── BIOLOGIJA ────────────────────────────────────────────
  biologija: {
    7: [
      { slug: "celica", name: "Celica", description: "Zgradba rastlinske in živalske celice", emoji: "🔬" },
      { slug: "mikroorganizmi", name: "Mikroorganizmi", description: "Bakterije, virusi, glive, protisti", emoji: "🦠" },
      { slug: "rastline", name: "Rastline", description: "Zgradba, fotosinteza, razmnoževanje", emoji: "🌿" },
      { slug: "gozd-ekosistem", name: "Gozd kot ekosistem", description: "Gozdne plasti, prehranjevalna veriga", emoji: "🌲" },
    ],
    8: [
      { slug: "zivali-razvrstitev", name: "Razvrstitev živali", description: "Vretenčarji in nevretenčarji", emoji: "🐾" },
      { slug: "prebavila", name: "Prebavila", description: "Prebavni organi, prebava hrane", emoji: "🫁" },
      { slug: "dihala-krvozilni", name: "Dihala in krvožilni sistem", description: "Pljuča, srce, kri, obtok", emoji: "❤️" },
      { slug: "zivcni-sistem", name: "Živčni sistem in čutila", description: "Možgani, hrbtenjača, čutila", emoji: "🧠" },
      { slug: "razmnozevalnil", name: "Razmnoževalni sistem", description: "Spolno dozorevanje, razmnoževanje", emoji: "🧬" },
    ],
    9: [
      { slug: "ekologija", name: "Ekologija", description: "Ekosistemi, biotska raznovrstnost", emoji: "🌍" },
      { slug: "genetika", name: "Genetika", description: "DNA, geni, dedovanje lastnosti", emoji: "🧬" },
      { slug: "evolucija", name: "Evolucija", description: "Naravni izbor, prilagoditve, Darwin", emoji: "🐒" },
      { slug: "clovek-okolje", name: "Človek in okolje", description: "Onesnaževanje, varstvo narave", emoji: "♻️" },
    ],
  },

  // ─── KEMIJA ───────────────────────────────────────────────
  kemija: {
    8: [
      { slug: "snov-zgradba", name: "Zgradba snovi", description: "Atomi, molekule, ioni", emoji: "⚛️" },
      { slug: "periodni-sistem", name: "Periodni sistem", description: "Elementi, skupine, periode", emoji: "📋" },
      { slug: "kemijske-vezi", name: "Kemijske vezi", description: "Ionska, kovalentna, kovinska vez", emoji: "🔗" },
      { slug: "kemijske-reakcije", name: "Kemijske reakcije", description: "Vrste reakcij, uravnoteženje enačb", emoji: "💥" },
      { slug: "zmesi-cistine", name: "Zmesi in čistine", description: "Raztopine, ločevanje zmesi", emoji: "🧪" },
    ],
    9: [
      { slug: "kisline-baze", name: "Kisline in baze", description: "pH, indikatorji, nevtralizacija", emoji: "🧪" },
      { slug: "soli", name: "Soli", description: "Nastanek soli, poimenovanje", emoji: "🧂" },
      { slug: "organska-kemija", name: "Organska kemija", description: "Ogljikovodiki, alkoholi, kisline", emoji: "⬡" },
      { slug: "kemija-vsakdan", name: "Kemija v vsakdanjem življenju", description: "Kozmetika, čistila, zdravila, hrana", emoji: "🏠" },
    ],
  },

  // ─── FIZIKA ───────────────────────────────────────────────
  fizika: {
    7: [
      { slug: "sile", name: "Sile", description: "Gravitacija, trenje, elastična sila", emoji: "💪" },
      { slug: "gibanje", name: "Gibanje", description: "Hitrost, enakomerno gibanje, graf", emoji: "🏃" },
      { slug: "gostota", name: "Gostota", description: "Gostota snovi, računanje, merjenje", emoji: "⚖️" },
      { slug: "tlak", name: "Tlak", description: "Tlak v tekočinah in plinih, vzgon", emoji: "🫧" },
    ],
    8: [
      { slug: "energija", name: "Energija", description: "Oblike, pretvorbe, ohranitev energije", emoji: "⚡" },
      { slug: "toplota", name: "Toplota", description: "Temperatura, specifična toplota, prevajanje", emoji: "🌡️" },
      { slug: "elektricni-tok", name: "Električni tok", description: "Napetost, tok, upor, Ohmov zakon", emoji: "🔌" },
      { slug: "vezave", name: "Vezave upornikov", description: "Zaporedna in vzporedna vezava", emoji: "🔋" },
    ],
    9: [
      { slug: "magnetizem", name: "Magnetizem", description: "Magneti, elektromagnet, indukcija", emoji: "🧲" },
      { slug: "valovanje", name: "Valovanje", description: "Mehansko valovanje, lastnosti valov", emoji: "🌊" },
      { slug: "zvok", name: "Zvok", description: "Nastanek, hitrost, odmev, ultrazvok", emoji: "🔊" },
      { slug: "svetloba", name: "Svetloba", description: "Odboj, lom, leče, barve", emoji: "🌈" },
    ],
  },

  // ─── LIKOVNA UMETNOST ─────────────────────────────────────
  "likovna-umetnost": {
    1: [
      { slug: "risanje", name: "Risanje", description: "Risanje s svinčnikom, flomastri, barvicami", emoji: "✏️" },
      { slug: "slikanje", name: "Slikanje", description: "Tempere, vodene barve, prsti", emoji: "🎨" },
      { slug: "oblikovanje", name: "Oblikovanje", description: "Plastilin, glina, papir", emoji: "🏺" },
      { slug: "barve", name: "Barve", description: "Osnovne, izvedene, tople, hladne", emoji: "🌈" },
    ],
    2: [
      { slug: "crta-oblika", name: "Črta in oblika", description: "Vrste črt, oblike v naravi in umetnosti", emoji: "〰️" },
      { slug: "kolaz", name: "Kolaž in lepljenje", description: "Kolaž iz papirja in naravnih materialov", emoji: "✂️" },
      { slug: "tisk", name: "Tisk", description: "Preprosti grafični odtisi", emoji: "🖨️" },
      { slug: "opazovanje", name: "Opazovanje narave", description: "Risanje po opazovanju", emoji: "👁️" },
    ],
    3: [
      { slug: "vzorci", name: "Vzorci in ornamenti", description: "Ponavljanje, simetrija, ritmi", emoji: "🔷" },
      { slug: "prostor", name: "Prostor in globina", description: "Bližje-dlje, prekrivanje", emoji: "🏞️" },
      { slug: "kiparstvo", name: "Kiparstvo", description: "Oblikovanje v prostoru", emoji: "🗿" },
      { slug: "ilustracija", name: "Ilustracija", description: "Ilustriranje zgodb in pesmi", emoji: "🖼️" },
    ],
    4: [
      { slug: "likovni-elementi", name: "Likovni elementi", description: "Barva, svetlo-temno, tekstura", emoji: "🎨" },
      { slug: "grafika", name: "Grafika", description: "Tisk, šablone, monotipi", emoji: "🖨️" },
      { slug: "prostor-oblikovanje", name: "Prostorsko oblikovanje", description: "Arhitekturni modeli, maketiranje", emoji: "🏗️" },
    ],
    5: [
      { slug: "kompozicija", name: "Kompozicija", description: "Razporeditev elementov na ploskvi", emoji: "🖼️" },
      { slug: "umetniska-dela", name: "Umetniška dela", description: "Spoznavanje slovenskih umetnikov", emoji: "🎭" },
      { slug: "mesane-tehnike", name: "Mešane tehnike", description: "Kombiniranje različnih tehnik", emoji: "🧩" },
    ],
    6: [
      { slug: "figura", name: "Človeška figura", description: "Proporci, gibanje, poza", emoji: "🧍" },
      { slug: "perspektiva", name: "Perspektiva", description: "Linearna perspektiva, globina", emoji: "🏛️" },
      { slug: "uporabna-umetnost", name: "Uporabna umetnost", description: "Oblikovanje, dizajn, plakati", emoji: "📐" },
    ],
    7: [
      { slug: "umetnostna-obdobja-1", name: "Antika in srednji vek", description: "Grška, rimska, romanska, gotska umetnost", emoji: "🏛️" },
      { slug: "graficno-oblikovanje", name: "Grafično oblikovanje", description: "Tipografija, plakat, logotip", emoji: "🔤" },
      { slug: "fotografija", name: "Fotografija", description: "Kompozicija, svetloba, kadriranje", emoji: "📷" },
    ],
    8: [
      { slug: "renesansa-barok", name: "Renesansa in barok", description: "Da Vinci, Michelangelo, Rembrandt", emoji: "🎨" },
      { slug: "sodobna-umetnost", name: "Sodobna umetnost", description: "Impresionizem, ekspresionizem, pop art", emoji: "🖼️" },
      { slug: "digitalno-oblikovanje", name: "Digitalno oblikovanje", description: "Računalniška grafika, obdelava slik", emoji: "💻" },
    ],
    9: [
      { slug: "analiza-del", name: "Analiza umetniških del", description: "Likovna analiza, interpretacija", emoji: "🔍" },
      { slug: "arhitektura", name: "Arhitektura", description: "Obdobja, slogi, sodobna arhitektura", emoji: "🏢" },
      { slug: "umetnost-slovenija", name: "Slovenska umetnost", description: "Jakopič, Grohar, Pilon, sodobni umetniki", emoji: "🇸🇮" },
    ],
  },

  // ─── GLASBENA UMETNOST ────────────────────────────────────
  "glasbena-umetnost": {
    1: [
      { slug: "petje", name: "Petje", description: "Otroške pesmice, ljudske pesmi", emoji: "🎤" },
      { slug: "ritem", name: "Ritem", description: "Ploskanje, topotanje, ritmični vzorci", emoji: "🥁" },
      { slug: "poslusanje", name: "Poslušanje glasbe", description: "Tiho/glasno, hitro/počasi, visoko/nizko", emoji: "🎧" },
      { slug: "glasbene-igre", name: "Glasbene igre", description: "Igre z gibanjem in glasbo", emoji: "🎶" },
    ],
    2: [
      { slug: "petje-pesmi", name: "Petje pesmi", description: "Ljudske in umetne pesmi, kanoni", emoji: "🎤" },
      { slug: "instrumenti-uvod", name: "Instrumenti — uvod", description: "Prepoznavanje zvokov instrumentov", emoji: "🎸" },
      { slug: "ples-gibanje", name: "Ples in gibanje", description: "Gibanje ob glasbi, preproste koreografije", emoji: "💃" },
      { slug: "ustvarjanje", name: "Ustvarjanje zvoka", description: "Lastni ritmični in zvočni vzorci", emoji: "🎵" },
    ],
    3: [
      { slug: "petje-vecglasje", name: "Petje — uvod v večglasje", description: "Kanoni, preprosto dvoglasje", emoji: "🎤" },
      { slug: "note-uvod", name: "Note — uvod", description: "Notno črtovje, violinski ključ", emoji: "🎼" },
      { slug: "instrumenti-skupine", name: "Skupine instrumentov", description: "Godala, pihala, tolkala", emoji: "🎻" },
      { slug: "slovensko-ljudsko", name: "Slovensko ljudsko izročilo", description: "Ljudske pesmi in plesi", emoji: "🇸🇮" },
    ],
    4: [
      { slug: "notni-zapis", name: "Notni zapis", description: "Note, pavze, taktovski način", emoji: "🎼" },
      { slug: "instrumenti-podrobno", name: "Instrumenti podrobno", description: "Godala, pihala, trobila, tolkala, tipke", emoji: "🎺" },
      { slug: "glasbene-oblike", name: "Glasbene oblike", description: "Pesem (ABA), rondo", emoji: "🔁" },
      { slug: "poslusanje-klasike", name: "Poslušanje klasične glasbe", description: "Izbrana dela za otroke", emoji: "🎧" },
    ],
    5: [
      { slug: "vecglasje", name: "Večglasno petje", description: "Dvoglasje, kanoni, enostavne harmonije", emoji: "🎤" },
      { slug: "ritmicne-vaje", name: "Ritmične vaje", description: "Kompleksnejši ritmični vzorci, sinkopa", emoji: "🥁" },
      { slug: "skladatelji", name: "Skladatelji", description: "Mozart, Beethoven, Gallus", emoji: "🎹" },
      { slug: "slovenska-glasba", name: "Slovenska glasba", description: "Slovenska umetna in ljudska glasba", emoji: "🇸🇮" },
    ],
    6: [
      { slug: "tonaliteta", name: "Tonaliteta", description: "Dur in mol, lestvice", emoji: "🎹" },
      { slug: "orkester", name: "Orkester in zasedbe", description: "Simfonični orkester, komorni ansambli", emoji: "🎻" },
      { slug: "glasba-in-film", name: "Glasba in film", description: "Filmska glasba, vloga glasbe v medijih", emoji: "🎬" },
      { slug: "ustvarjanje-glasbe", name: "Ustvarjanje glasbe", description: "Improvizacija, lastne skladbe", emoji: "🎵" },
    ],
    7: [
      { slug: "barok-klasicizem", name: "Barok in klasicizem", description: "Bach, Handel, Haydn, Mozart", emoji: "🎼" },
      { slug: "opera", name: "Opera in oratorij", description: "Operne oblike, arija, recitativ", emoji: "🎭" },
      { slug: "glasba-sveta", name: "Glasba sveta", description: "Glasbene kulture po svetu", emoji: "🌍" },
    ],
    8: [
      { slug: "romantika", name: "Romantika", description: "Beethoven, Chopin, Čajkovski", emoji: "🎹" },
      { slug: "jazz-popular", name: "Jazz in popularna glasba", description: "Blues, jazz, rock, pop", emoji: "🎷" },
      { slug: "slovenska-glasba-zgodovine", name: "Slovenska glasba — zgodovina", description: "Ipavci, Adamič, Osterc", emoji: "🇸🇮" },
    ],
    9: [
      { slug: "moderna-glasba", name: "Moderna glasba 20. stol.", description: "Impressionizem, atonalnost, serializem", emoji: "🎵" },
      { slug: "sodobna-glasba", name: "Sodobna glasba", description: "Elektronska glasba, hip-hop, sodobne smeri", emoji: "🎧" },
      { slug: "glasba-slovenija-danes", name: "Glasba v Sloveniji danes", description: "Sodobna slovenska glasba in izvajalci", emoji: "🇸🇮" },
      { slug: "glasba-druzba", name: "Glasba in družba", description: "Vloga glasbe v družbi, avtorske pravice", emoji: "🌐" },
    ],
  },
};

export function getTopics(
  subject: SubjectSlug,
  grade: Grade
): CurriculumTopic[] {
  return curriculum[subject]?.[grade] ?? [];
}

export function getTopic(
  subject: SubjectSlug,
  grade: Grade,
  topicSlug: string
): CurriculumTopic | undefined {
  return getTopics(subject, grade).find((t) => t.slug === topicSlug);
}
