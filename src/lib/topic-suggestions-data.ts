/**
 * Ročno napisani predlogi za vsako temo z ustreznimi skloni.
 * Ključ: "predmet/razred/tema-slug"
 */

interface TopicSuggestions {
  razlaga: string[];
  vaje: string[];
  placeholder: string;
}

export const topicSuggestionsMap: Record<string, TopicSuggestions> = {
  // ═══════════════════════════════════════════════════════════
  //  MATEMATIKA
  // ═══════════════════════════════════════════════════════════

  // 1. razred
  "matematika/1/stevila-do-20": {
    razlaga: ["Kaj so števila do 20?", "Kako štejem do 20?", "Pokaži mi primerjanje števil"],
    vaje: ["Ne znam šteti do 20", "Ne znam primerjati števil", "Zapis števil mi dela težave"],
    placeholder: "Npr. ne znam šteti do 20, zamenjujem števila...",
  },
  "matematika/1/sestevanje-odstevanje": {
    razlaga: ["Kaj je seštevanje?", "Kako odštevam?", "Pokaži primer seštevanja do 20"],
    vaje: ["Ne znam seštevati", "Odštevanje mi dela težave", "Ne znam računati s prehodom"],
    placeholder: "Npr. ne znam seštevati do 20, odštevanje mi ne gre...",
  },
  "matematika/1/geometrijske-oblike": {
    razlaga: ["Kaj je krog?", "Kakšne oblike poznamo?", "Kako prepoznam trikotnik?"],
    vaje: ["Ne prepoznam oblik", "Ne vem razlike med kvadratom in pravokotnikom", "Oblike mi delajo težave"],
    placeholder: "Npr. ne prepoznam oblik, ne ločim kvadrata od pravokotnika...",
  },
  "matematika/1/merjenje": {
    razlaga: ["Kako merimo dolžino?", "Kaj je masa?", "Kako primerjamo dolžine?"],
    vaje: ["Ne znam meriti", "Primerjanje dolžin mi dela težave", "Ne razumem merjenja mase"],
    placeholder: "Npr. ne znam meriti dolžine, ne razumem primerjanja...",
  },
  "matematika/1/urejanje-podatkov": {
    razlaga: ["Kako razvrščamo podatke?", "Kaj pomeni štetje podatkov?", "Pokaži primer razvrščanja"],
    vaje: ["Ne znam razvrščati", "Štetje podatkov mi dela težave", "Ne razumem preglednic"],
    placeholder: "Npr. ne znam razvrščati podatkov, ne razumem štetja...",
  },

  // 2. razred
  "matematika/2/stevila-do-100": {
    razlaga: ["Kako štejem do 100?", "Kaj so desetice in enice?", "Kako primerjam velika števila?"],
    vaje: ["Štetje do 100 mi dela težave", "Zamenjujem desetice in enice", "Ne znam zapisati števil"],
    placeholder: "Npr. zamenjujem desetice in enice, ne znam šteti do 100...",
  },
  "matematika/2/sestevanje-odstevanje": {
    razlaga: ["Kako seštevam do 100?", "Kaj je prehod čez desetico?", "Pokaži odštevanje s prehodom"],
    vaje: ["Prehod čez desetico mi dela težave", "Ne znam seštevati do 100", "Odštevanje večjih števil mi ne gre"],
    placeholder: "Npr. ne znam računati s prehodom čez desetico...",
  },
  "matematika/2/mnozenje-deljenje": {
    razlaga: ["Kaj je množenje?", "Kako delimo?", "Kakšna je razlika med množenjem in deljenjem?"],
    vaje: ["Ne razumem množenja", "Deljenje mi dela težave", "Ne znam povezati množenja in seštevanja"],
    placeholder: "Npr. ne razumem množenja, deljenje mi ne gre...",
  },
  "matematika/2/geometrija": {
    razlaga: ["Kaj je simetrija?", "Katere oblike poznamo?", "Kako prepoznam vzorce?"],
    vaje: ["Ne razumem simetrije", "Oblike mi delajo težave", "Ne prepoznam vzorcev"],
    placeholder: "Npr. ne razumem simetrije, oblike mi delajo težave...",
  },
  "matematika/2/merjenje": {
    razlaga: ["Kaj je centimeter?", "Kako merimo maso v kilogramih?", "Kako berem uro?"],
    vaje: ["Ne razumem enot za dolžino", "Ne znam brati ure", "Merjenje mase mi dela težave"],
    placeholder: "Npr. ne znam brati ure, ne razumem centimetrov in metrov...",
  },

  // 3. razred
  "matematika/3/stevila-do-1000": {
    razlaga: ["Kako zapišem števila do 1000?", "Kaj je zaokroževanje?", "Kako primerjam tristotice?"],
    vaje: ["Zapis velikih števil mi dela težave", "Ne znam zaokroževati", "Primerjanje števil do 1000 mi ne gre"],
    placeholder: "Npr. ne znam zaokroževati, zapis velikih števil mi ne gre...",
  },
  "matematika/3/pisno-racunanje": {
    razlaga: ["Kako pisno seštevam?", "Kako pisno odštevam?", "Pokaži primer s prenosom"],
    vaje: ["Pisno seštevanje mi dela težave", "Ne znam pisno odštevati", "Prenos me zmede"],
    placeholder: "Npr. pisno seštevanje mi dela težave, prenos me zmede...",
  },
  "matematika/3/postevanke": {
    razlaga: ["Kako se naučim poštevank?", "Kaj je poštevanke krat 7?", "Kako množim in delim?"],
    vaje: ["Ne znam poštevank", "Deljenje mi dela težave", "Poštevanke 6, 7, 8 mi ne gredo"],
    placeholder: "Npr. ne znam poštevank za 7, deljenje mi ne gre...",
  },
  "matematika/3/geometrija": {
    razlaga: ["Kaj je daljica?", "Kakšne vrste kotov poznamo?", "Kako narišem premico?"],
    vaje: ["Ne ločim premice in daljice", "Koti mi delajo težave", "Ne znam risati geometrijskih oblik"],
    placeholder: "Npr. ne ločim premice od daljice, koti mi delajo težave...",
  },
  "matematika/3/merjenje": {
    razlaga: ["Kako pretvarjam med enotami?", "Kaj je liter?", "Kako merim čas?"],
    vaje: ["Pretvarjanje enot mi dela težave", "Ne razumem prostornine", "Merjenje časa mi ne gre"],
    placeholder: "Npr. pretvarjanje enot mi dela težave, ne razumem litrov...",
  },

  // 4. razred
  "matematika/4/stevila-do-10000": {
    razlaga: ["Kako zapišem števila do 10 000?", "Kako zaokrožujem na stotice?", "Kaj so tisočice?"],
    vaje: ["Zapis velikih števil mi dela težave", "Zaokroževanje mi ne gre", "Ne znam primerjati tisočic"],
    placeholder: "Npr. zaokroževanje mi dela težave, ne razumem tisočic...",
  },
  "matematika/4/pisno-racunanje": {
    razlaga: ["Kako pisno množim?", "Kako pisno delim?", "Pokaži primer pisnega deljenja"],
    vaje: ["Pisno množenje mi dela težave", "Ne znam pisno deliti", "Deljenje z ostankom mi ne gre"],
    placeholder: "Npr. pisno deljenje mi dela težave, množenje večjih števil mi ne gre...",
  },
  "matematika/4/ulomki-uvod": {
    razlaga: ["Kaj je ulomek?", "Kaj je polovica?", "Kako primerjam ulomke?"],
    vaje: ["Ne razumem ulomkov", "Ne vem kaj je četrtina", "Primerjanje ulomkov mi dela težave"],
    placeholder: "Npr. ne razumem ulomkov, ne vem kaj je četrtina...",
  },
  "matematika/4/geometrija": {
    razlaga: ["Kaj so vzporednice?", "Kaj so pravokotnice?", "Kako izračunam obseg?"],
    vaje: ["Ne ločim vzporednic in pravokotnic", "Računanje obsega mi dela težave", "Ne razumem likov"],
    placeholder: "Npr. ne ločim vzporednic od pravokotnic, obseg mi ne gre...",
  },
  "matematika/4/besedilne-naloge": {
    razlaga: ["Kako rešujem besedilne naloge?", "Kako prepoznam računsko operacijo?", "Pokaži primer z več koraki"],
    vaje: ["Ne razumem besedilnih nalog", "Ne vem katero operacijo uporabiti", "Naloge z več koraki mi ne gredo"],
    placeholder: "Npr. ne razumem besedilnih nalog, ne vem kaj moram računati...",
  },

  // 5. razred
  "matematika/5/naravna-stevila": {
    razlaga: ["Kako zapišem število do milijon?", "Kako računam z velikimi števili?", "Kaj je mesto vrednosti?"],
    vaje: ["Računanje z velikimi števili mi dela težave", "Ne razumem mestnih vrednosti", "Zapis velikih števil mi ne gre"],
    placeholder: "Npr. ne razumem mestnih vrednosti, računanje z velikimi števili mi ne gre...",
  },
  "matematika/5/ulomki": {
    razlaga: ["Kako seštevam ulomke?", "Kako primerjam navadne ulomke?", "Kaj je imenovalec?"],
    vaje: ["Seštevanje ulomkov mi dela težave", "Ne znam primerjati ulomkov", "Odštevanje ulomkov mi ne gre"],
    placeholder: "Npr. seštevanje ulomkov mi dela težave, ne razumem imenovalca...",
  },
  "matematika/5/decimalna-stevila": {
    razlaga: ["Kaj so decimalna števila?", "Kako primerjam decimalna števila?", "Kako zaokrožujem decimalna števila?"],
    vaje: ["Ne razumem decimalnih števil", "Primerjanje decimalnih števil mi dela težave", "Zaokroževanje mi ne gre"],
    placeholder: "Npr. ne razumem decimalnih števil, zaokroževanje mi ne gre...",
  },
  "matematika/5/geometrija": {
    razlaga: ["Kako izračunam obseg pravokotnika?", "Kako izračunam ploščino?", "Kakšna je razlika med obsegom in ploščino?"],
    vaje: ["Računanje obsega mi dela težave", "Ne razumem ploščine", "Zamenjujem obseg in ploščino"],
    placeholder: "Npr. ne razumem ploščine, zamenjujem obseg in ploščino...",
  },
  "matematika/5/merjenje-pretvarjanje": {
    razlaga: ["Kako pretvarjam med enotami?", "Koliko metrov je kilometer?", "Kako pretvarjam enote za maso?"],
    vaje: ["Pretvarjanje enot mi dela težave", "Ne znam pretvarjati med metri in kilometri", "Enote za prostornino mi ne gredo"],
    placeholder: "Npr. pretvarjanje enot mi dela težave, ne vem koliko gramov je kilogram...",
  },

  // 6. razred
  "matematika/6/decimalna-stevila": {
    razlaga: ["Kako množim decimalna števila?", "Kako delim z decimalnim številom?", "Pokaži primer"],
    vaje: ["Množenje decimalnih števil mi dela težave", "Deljenje z decimalnimi števili mi ne gre", "Računanje z decimalkami mi ne gre"],
    placeholder: "Npr. množenje decimalnih števil mi dela težave...",
  },
  "matematika/6/ulomki": {
    razlaga: ["Kako množim ulomke?", "Kako delim ulomke?", "Kaj so mešana števila?"],
    vaje: ["Množenje ulomkov mi dela težave", "Deljenje ulomkov mi ne gre", "Ne razumem mešanih števil"],
    placeholder: "Npr. množenje ulomkov mi ne gre, mešana števila me zmedejo...",
  },
  "matematika/6/razmerja-procenti": {
    razlaga: ["Kaj je razmerje?", "Kako izračunam procente?", "Kaj je delež?"],
    vaje: ["Ne razumem razmerij", "Računanje procentov mi dela težave", "Ne znam pretvoriti ulomkov v procente"],
    placeholder: "Npr. računanje procentov mi dela težave, razmerja me zmedejo...",
  },
  "matematika/6/geometrija": {
    razlaga: ["Kako izračunam ploščino trikotnika?", "Kaj je paralelogram?", "Kako izračunam ploščino trapeza?"],
    vaje: ["Ploščina trikotnika mi dela težave", "Ne razumem paralelograma", "Formule za ploščino mi ne gredo"],
    placeholder: "Npr. ne znam izračunati ploščine trikotnika...",
  },
  "matematika/6/prostornina": {
    razlaga: ["Kaj je prostornina?", "Kako izračunam prostornino kvadra?", "Kakšna je razlika med ploščino in prostornino?"],
    vaje: ["Ne razumem prostornine", "Računanje prostornine mi ne gre", "Zamenjujem ploščino in prostornino"],
    placeholder: "Npr. ne razumem prostornine, zamenjujem ploščino in prostornino...",
  },

  // 7. razred
  "matematika/7/cela-stevila": {
    razlaga: ["Kaj so negativna števila?", "Kako seštevam negativna števila?", "Kako množim cela števila?"],
    vaje: ["Računanje z negativnimi števili mi dela težave", "Predznak mi dela težave", "Množenje celih števil mi ne gre"],
    placeholder: "Npr. računanje z negativnimi števili mi dela težave...",
  },
  "matematika/7/racionalna-stevila": {
    razlaga: ["Kaj so racionalna števila?", "Kako računam z racionalnimi števili?", "Kako pretvarjam med ulomki in decimalnimi števili?"],
    vaje: ["Ne razumem racionalnih števil", "Računanje z racionalnimi števili mi ne gre", "Pretvarjanje mi dela težave"],
    placeholder: "Npr. ne razumem racionalnih števil, pretvarjanje mi ne gre...",
  },
  "matematika/7/izrazi-enacbe": {
    razlaga: ["Kaj je algebrajski izraz?", "Kako rešim linearno enačbo?", "Kaj pomeni poenostavljanje izrazov?"],
    vaje: ["Reševanje enačb mi dela težave", "Ne znam poenostaviti izrazov", "Ne razumem spremenljivk"],
    placeholder: "Npr. reševanje enačb mi dela težave, ne razumem spremenljivk...",
  },
  "matematika/7/koti-trikotniki": {
    razlaga: ["Katere vrste kotov poznamo?", "Kakšne lastnosti ima trikotnik?", "Kaj je ostri, pravi in topi kot?"],
    vaje: ["Ne ločim vrst kotov", "Lastnosti trikotnikov mi delajo težave", "Merjenje kotov mi ne gre"],
    placeholder: "Npr. ne ločim vrst kotov, lastnosti trikotnikov mi ne gredo...",
  },
  "matematika/7/sorazmerja": {
    razlaga: ["Kaj je premo sorazmerje?", "Kaj je obratno sorazmerje?", "Kako prepoznam sorazmerje?"],
    vaje: ["Ne razumem premega sorazmerja", "Obratno sorazmerje mi dela težave", "Ne ločim premega od obratnega"],
    placeholder: "Npr. ne ločim premega od obratnega sorazmerja...",
  },

  // 8. razred
  "matematika/8/potence-koreni": {
    razlaga: ["Kaj je potenca?", "Kaj je koren?", "Kako uporabljam računske zakone za potence?"],
    vaje: ["Računanje s potencami mi dela težave", "Ne razumem korenov", "Zakoni potenc mi ne gredo"],
    placeholder: "Npr. računanje s potencami mi dela težave, ne razumem korenov...",
  },
  "matematika/8/pitagorov-izrek": {
    razlaga: ["Kaj je Pitagorov izrek?", "Kako izračunam hipotenuzo?", "Kdaj uporabim Pitagorov izrek?"],
    vaje: ["Ne razumem Pitagorovega izreka", "Računanje hipotenuze mi dela težave", "Besedilne naloge s Pitagorovim izrekom mi ne gredo"],
    placeholder: "Npr. ne razumem Pitagorovega izreka, ne znam izračunati hipotenuze...",
  },
  "matematika/8/linearna-funkcija": {
    razlaga: ["Kaj je linearna funkcija?", "Kako narišem graf?", "Kaj je naklon premice?"],
    vaje: ["Risanje grafov mi dela težave", "Ne razumem naklona", "Enačba premice mi ne gre"],
    placeholder: "Npr. risanje grafov mi dela težave, ne razumem naklona...",
  },
  "matematika/8/sistemi-enacb": {
    razlaga: ["Kaj je sistem enačb?", "Kako rešim sistem z zamenjavo?", "Kako rešim sistem z eliminacijo?"],
    vaje: ["Ne znam rešiti sistema enačb", "Metoda zamenjave mi dela težave", "Metoda eliminacije mi ne gre"],
    placeholder: "Npr. ne znam rešiti sistema enačb, metoda zamenjave mi ne gre...",
  },
  "matematika/8/geometrija-krogi": {
    razlaga: ["Kako izračunam obseg kroga?", "Kako izračunam ploščino kroga?", "Kaj je število pi?"],
    vaje: ["Računanje obsega kroga mi dela težave", "Ploščina kroga mi ne gre", "Ne razumem števila pi"],
    placeholder: "Npr. računanje obsega kroga mi ne gre, ne razumem števila pi...",
  },

  // 9. razred
  "matematika/9/kvadratna-enacba": {
    razlaga: ["Kaj je kvadratna enačba?", "Kako uporabim formulo za ničle?", "Kaj je diskriminanta?"],
    vaje: ["Ne znam rešiti kvadratne enačbe", "Formula mi dela težave", "Ne razumem diskriminante"],
    placeholder: "Npr. ne znam rešiti kvadratne enačbe, diskriminanta me zmede...",
  },
  "matematika/9/kvadratna-funkcija": {
    razlaga: ["Kaj je parabola?", "Kako najdem teme parabole?", "Kako narišem graf kvadratne funkcije?"],
    vaje: ["Risanje parabole mi dela težave", "Ne znam najti temena", "Ničle kvadratne funkcije mi ne gredo"],
    placeholder: "Npr. risanje parabole mi dela težave, ne znam najti temena...",
  },
  "matematika/9/neenacbe": {
    razlaga: ["Kaj je neenačba?", "Kako rešim linearno neenačbo?", "Kako zapišem rešitev neenačbe?"],
    vaje: ["Reševanje neenačb mi dela težave", "Ne razumem zapisovanja rešitev", "Kvadratne neenačbe mi ne gredo"],
    placeholder: "Npr. reševanje neenačb mi dela težave, ne razumem zapisovanja rešitev...",
  },
  "matematika/9/statistika": {
    razlaga: ["Kaj je povprečje?", "Kaj je mediana?", "Kako berem diagram?"],
    vaje: ["Računanje povprečja mi dela težave", "Ne razumem mediane", "Branje diagramov mi ne gre"],
    placeholder: "Npr. računanje povprečja mi dela težave, ne razumem mediane...",
  },
  "matematika/9/verjetnost": {
    razlaga: ["Kaj je verjetnost?", "Kako izračunam verjetnost?", "Kaj je poskus?"],
    vaje: ["Ne razumem verjetnosti", "Računanje verjetnosti mi dela težave", "Naloge z verjetnostjo mi ne gredo"],
    placeholder: "Npr. ne razumem verjetnosti, računanje mi dela težave...",
  },
  "matematika/9/geometrija-telesa": {
    razlaga: ["Kaj je piramida?", "Kako izračunam prostornino valja?", "Kakšna je razlika med stožcem in valjem?"],
    vaje: ["Prostornina teles mi dela težave", "Ne ločim geometrijskih teles", "Računanje površine mi ne gre"],
    placeholder: "Npr. prostornina teles mi dela težave, ne ločim piramide od stožca...",
  },

  // ═══════════════════════════════════════════════════════════
  //  SLOVENŠČINA
  // ═══════════════════════════════════════════════════════════

  // 1. razred
  "slovenscina/1/glasovi-crke": {
    razlaga: ["Kaj so samoglasniki?", "Kaj so soglasniki?", "Kako se naučim abecede?"],
    vaje: ["Zamenjujem samoglasnike in soglasnike", "Ne poznam vseh črk", "Ne znam zapisati črk"],
    placeholder: "Npr. zamenjujem samoglasnike in soglasnike, ne poznam vseh črk...",
  },
  "slovenscina/1/branje": {
    razlaga: ["Kako berem zloge?", "Kako sestavim besedo iz zlogov?", "Pokaži primer branja"],
    vaje: ["Branje zlogov mi dela težave", "Sestavljanje besed mi ne gre", "Berem prepočasi"],
    placeholder: "Npr. branje zlogov mi dela težave, sestavljanje besed mi ne gre...",
  },
  "slovenscina/1/pisanje": {
    razlaga: ["Kako pišem velike tiskane črke?", "Kako pišem besede?", "Kako zapišem kratek stavek?"],
    vaje: ["Pisanje črk mi dela težave", "Ne znam pisati besed", "Stavki mi ne gredo"],
    placeholder: "Npr. pisanje črk mi dela težave, ne znam pisati celih besed...",
  },
  "slovenscina/1/poslusanje-pripovedovanje": {
    razlaga: ["Kako pripovedujemo zgodbico?", "Kako pozorno poslušamo?", "Kaj pomeni pripovedovati po vrsti?"],
    vaje: ["Pripovedovanje mi dela težave", "Ne znam povedati zgodbice po vrsti", "Težko se spomnim podrobnosti"],
    placeholder: "Npr. pripovedovanje mi dela težave, ne znam povedati zgodbe po vrsti...",
  },
  "slovenscina/1/pravljice": {
    razlaga: ["Kaj je pravljica?", "Kaj je pesem?", "Kdo nastopa v pravljicah?"],
    vaje: ["Ne znam prepoznati pravljice", "Ne znam povedati bistva pravljice", "Ne razumem pesmi"],
    placeholder: "Npr. ne znam povedati bistva pravljice, ne razumem pesmi...",
  },

  // 2. razred
  "slovenscina/2/branje-pisanje": {
    razlaga: ["Kako berem tekoče?", "Kaj je prepisovanje?", "Kako pišem po nareku?"],
    vaje: ["Tekoče branje mi dela težave", "Pisanje po nareku mi ne gre", "Prepisovanje mi dela napake"],
    placeholder: "Npr. tekoče branje mi dela težave, narek mi ne gre...",
  },
  "slovenscina/2/besede-stavki": {
    razlaga: ["Kako tvorim stavek?", "Kaj je beseda?", "Kako razumem pomen besede?"],
    vaje: ["Tvorjenje stavkov mi dela težave", "Ne razumem pomena nekaterih besed", "Ne znam sestaviti stavka"],
    placeholder: "Npr. tvorjenje stavkov mi dela težave, ne razumem besed...",
  },
  "slovenscina/2/pisna-pravila": {
    razlaga: ["Kdaj pišem veliko začetnico?", "Kdaj uporabim piko?", "Kaj je klicaj in vprašaj?"],
    vaje: ["Velika začetnica mi dela težave", "Ne vem kdaj dati piko", "Zamenjujem klicaj in vprašaj"],
    placeholder: "Npr. velika začetnica mi dela težave, ne vem kdaj dati piko...",
  },
  "slovenscina/2/pripovedovanje": {
    razlaga: ["Kako pripovedujemo doživetje?", "Kako opišem kaj sem doživel?", "Kaj je uvod, jedro, zaključek?"],
    vaje: ["Pripovedovanje doživetij mi dela težave", "Ne znam opisati dogodka", "Ne vem kako začeti"],
    placeholder: "Npr. pripovedovanje doživetij mi dela težave, ne vem kako začeti...",
  },
  "slovenscina/2/knjizevnost": {
    razlaga: ["Kaj je pesem?", "Kaj je pravljica?", "Kakšna je razlika med pesmijo in zgodbo?"],
    vaje: ["Ne znam prepoznati pesmi", "Ne razumem pravljice", "Književne vrste mi delajo težave"],
    placeholder: "Npr. ne prepoznam razlike med pesmijo in zgodbo...",
  },

  // 3. razred
  "slovenscina/3/besedne-vrste-uvod": {
    razlaga: ["Kaj je samostalnik?", "Kaj je glagol?", "Kaj je pridevnik?"],
    vaje: ["Ne ločim besednih vrst", "Samostalniki mi delajo težave", "Ne prepoznam glagola v stavku"],
    placeholder: "Npr. ne ločim besednih vrst, ne prepoznam glagola...",
  },
  "slovenscina/3/pravopis": {
    razlaga: ["Kdaj pišem veliko začetnico?", "Katera ločila poznamo?", "Kako pravilno zapišem stavek?"],
    vaje: ["Velika začetnica mi dela težave", "Ne znam pravilno postavljati ločil", "Delam pravopisne napake"],
    placeholder: "Npr. velika začetnica mi dela težave, ločila mi ne gredo...",
  },
  "slovenscina/3/opisovanje": {
    razlaga: ["Kako opišem osebo?", "Kako opišem žival?", "Kako opišem predmet?"],
    vaje: ["Opis osebe mi dela težave", "Ne znam opisati živali", "Ne vem kaj napisati pri opisu"],
    placeholder: "Npr. opis osebe mi dela težave, ne vem kako začeti...",
  },
  "slovenscina/3/pripovedovanje": {
    razlaga: ["Kako pripovedujemo po slikah?", "Kako si izmislim zgodbo?", "Kaj je zaporedje dogodkov?"],
    vaje: ["Pripovedovanje po slikah mi dela težave", "Ne znam si izmisliti zgodbe", "Težko zapišem zaporedje"],
    placeholder: "Npr. pripovedovanje po slikah mi dela težave...",
  },
  "slovenscina/3/knjizevnost": {
    razlaga: ["Kaj je basen?", "Kaj je mladinska proza?", "Kako prepoznam pravljico?"],
    vaje: ["Ne ločim basni od pravljice", "Ne razumem mladinske proze", "Književne vrste mi delajo težave"],
    placeholder: "Npr. ne ločim basni od pravljice, ne prepoznam vrste besedila...",
  },

  // 4.–9. razred slovenščina
  "slovenscina/4/samostalnik": {
    razlaga: ["Kaj je spol samostalnika?", "Kaj je število?", "Kako sklanjam samostalnik?"],
    vaje: ["Ne znam določiti spola", "Sklanjanje mi dela težave", "Ne ločim ednine od množine"],
    placeholder: "Npr. sklanjanje mi dela težave, ne znam določiti spola...",
  },
  "slovenscina/4/glagol": {
    razlaga: ["Kako prepoznam glagol?", "Kaj je sedanjik?", "Kaj je preteklik?"],
    vaje: ["Ne razumem glagolskih časov", "Ne ločim sedanjika od preteklika", "Spreganje mi dela težave"],
    placeholder: "Npr. glagolski časi mi delajo težave, ne razumem spreganja...",
  },
  "slovenscina/4/pridevnik": {
    razlaga: ["Kaj je pridevnik?", "Kako stopnjujem pridevnik?", "Kako se pridevnik ujema s samostalnikom?"],
    vaje: ["Stopnjevanje mi dela težave", "Ne prepoznam pridevnika", "Ujemanje s samostalnikom mi ne gre"],
    placeholder: "Npr. stopnjevanje pridevnikov mi dela težave...",
  },
  "slovenscina/4/opis": {
    razlaga: ["Kako opišem kraj?", "Kako opišem postopek?", "Kaj je pomembno pri opisu?"],
    vaje: ["Opis kraja mi dela težave", "Ne znam opisati postopka", "Ne vem kako strukturirati opis"],
    placeholder: "Npr. opis kraja mi dela težave, ne vem kako strukturirati opis...",
  },
  "slovenscina/4/knjizevnost": {
    razlaga: ["Katere književne vrste poznamo?", "Kaj je domišljijski svet?", "Kako prepoznam igro?"],
    vaje: ["Ne prepoznam književnih vrst", "Analiza besedila mi dela težave", "Ne razumem domišljijskega sveta"],
    placeholder: "Npr. ne prepoznam književnih vrst, ne razumem besedila...",
  },
  "slovenscina/5/besedne-vrste": {
    razlaga: ["Kaj je zaimek?", "Kaj je prislov?", "Kaj je predlog?"],
    vaje: ["Ne ločim zaimkov od samostalnikov", "Prislovi mi delajo težave", "Ne prepoznam predlogov"],
    placeholder: "Npr. ne ločim zaimkov od samostalnikov, prislovi mi ne gredo...",
  },
  "slovenscina/5/sklanjatve": {
    razlaga: ["Katere sklone poznamo?", "Kako sklanjam?", "Kaj je rodilnik?"],
    vaje: ["Skloni mi delajo težave", "Ne znam sklanjati", "Ne ločim sklonom med seboj"],
    placeholder: "Npr. sklanjanje mi dela težave, ne ločim sklonov...",
  },
  "slovenscina/5/spregatve": {
    razlaga: ["Kako spregam glagol?", "Kaj so osebe glagola?", "Kako spregam po časih?"],
    vaje: ["Spreganje mi dela težave", "Osebe glagola mi ne gredo", "Časovne oblike me zmedejo"],
    placeholder: "Npr. spreganje glagolov mi dela težave, osebe me zmedejo...",
  },
  "slovenscina/5/sestavek": {
    razlaga: ["Kako napišem sestavek?", "Kaj je uvod, jedro, zaključek?", "Kako izberem temo za sestavek?"],
    vaje: ["Pisanje sestavkov mi dela težave", "Ne vem kako začeti", "Struktura sestavka mi ne gre"],
    placeholder: "Npr. pisanje sestavkov mi dela težave, ne vem kako začeti...",
  },
  "slovenscina/5/knjizevnost": {
    razlaga: ["Kaj je mladinska književnost?", "Kaj je bralna značka?", "Kako berem knjigo?"],
    vaje: ["Ne razumem književnih besedil", "Analiza mi dela težave", "Ne znam povzeti zgodbe"],
    placeholder: "Npr. ne razumem književnih besedil, povzemanje mi ne gre...",
  },
  "slovenscina/6/stavcni-cleni-uvod": {
    razlaga: ["Kaj je osebek?", "Kaj je povedek?", "Kaj je predmet?"],
    vaje: ["Ne prepoznam osebka", "Povedek mi dela težave", "Ne ločim stavčnih členov"],
    placeholder: "Npr. ne prepoznam osebka, ne ločim stavčnih členov...",
  },
  "slovenscina/6/pravopis": {
    razlaga: ["Katera so zahtevnejša pravopisna pravila?", "Kdaj pišem skupaj, kdaj narazen?", "Kako pravilno ločujem?"],
    vaje: ["Pravopis mi dela težave", "Ne vem kdaj pisati skupaj ali narazen", "Ločila mi ne gredo"],
    placeholder: "Npr. pravopis mi dela težave, ne vem kdaj pisati skupaj...",
  },
  "slovenscina/6/porocanje": {
    razlaga: ["Kaj je poročilo?", "Kaj je novica?", "Kako napišem obvestilo?"],
    vaje: ["Pisanje poročil mi dela težave", "Ne znam napisati novice", "Struktura poročila mi ne gre"],
    placeholder: "Npr. pisanje poročil mi dela težave, ne razumem strukture...",
  },
  "slovenscina/6/opisovanje": {
    razlaga: ["Kako napišem navodila?", "Kako opišem postopek?", "Kaj je razlaga?"],
    vaje: ["Pisanje navodil mi dela težave", "Opis postopka mi ne gre", "Ne znam razložiti pojma"],
    placeholder: "Npr. pisanje navodil mi dela težave, opis postopka mi ne gre...",
  },
  "slovenscina/6/knjizevnost": {
    razlaga: ["Kaj je pripovedna proza?", "Kako dramatiziram besedilo?", "Kakšna je razlika med pesmijo in prozo?"],
    vaje: ["Pripovedna proza mi dela težave", "Ne razumem dramatizacije", "Ne ločim pesmi od proze"],
    placeholder: "Npr. ne ločim pesmi od proze, dramatizacija mi ne gre...",
  },
  "slovenscina/7/stavcni-cleni": {
    razlaga: ["Kaj je prislovno določilo?", "Kako prepoznam predmet?", "Kako analiziram stavek?"],
    vaje: ["Prislovna določila mi delajo težave", "Ne prepoznam predmeta v stavku", "Analiza stavka mi ne gre"],
    placeholder: "Npr. prislovna določila mi delajo težave, analiza stavka mi ne gre...",
  },
  "slovenscina/7/premi-odvisni-govor": {
    razlaga: ["Kaj je premi govor?", "Kaj je odvisni govor?", "Kako pretvorim premega v odvisnega?"],
    vaje: ["Pretvarjanje govora mi dela težave", "Ne ločim premega od odvisnega govora", "Ločila pri premem govoru mi ne gredo"],
    placeholder: "Npr. pretvarjanje premega govora v odvisnega mi ne gre...",
  },
  "slovenscina/7/knjizni-jezik": {
    razlaga: ["Kaj je zborni jezik?", "Kaj je pogovorni jezik?", "Kako prepoznam jezikovno zvrst?"],
    vaje: ["Ne ločim zbornega od pogovornega jezika", "Jezikovne zvrsti mi delajo težave", "Ne prepoznam sloga"],
    placeholder: "Npr. ne ločim zbornega od pogovornega jezika...",
  },
  "slovenscina/7/umetnostna-besedila": {
    razlaga: ["Kaj je lirika?", "Kaj je verz?", "Kaj je rima?"],
    vaje: ["Analiza pesmi mi dela težave", "Ne razumem verznih oblik", "Rime mi ne gredo"],
    placeholder: "Npr. analiza pesmi mi dela težave, ne prepoznam rime...",
  },
  "slovenscina/7/tvorjenje-besedil": {
    razlaga: ["Kaj je razprava?", "Kako napišem komentar?", "Kako napišem dopis?"],
    vaje: ["Pisanje razprave mi dela težave", "Ne znam napisati komentarja", "Struktura dopisa mi ne gre"],
    placeholder: "Npr. pisanje razprave mi dela težave, ne znam napisati dopisa...",
  },
  "slovenscina/8/zlozene-povedi": {
    razlaga: ["Kaj je priredje?", "Kaj je podredje?", "Katere veznike uporabljamo?"],
    vaje: ["Ne ločim priredja od podredja", "Vezniki mi delajo težave", "Zložene povedi mi ne gredo"],
    placeholder: "Npr. ne ločim priredja od podredja, vezniki me zmedejo...",
  },
  "slovenscina/8/glagolski-vid": {
    razlaga: ["Kaj je dovršni glagol?", "Kaj je nedovršni glagol?", "Kako prepoznam glagolski vid?"],
    vaje: ["Ne ločim dovršnega od nedovršnega glagola", "Glagolski vid mi dela težave", "Ne znam tvoriti vidskih parov"],
    placeholder: "Npr. ne ločim dovršnega od nedovršnega glagola...",
  },
  "slovenscina/8/pravorecje": {
    razlaga: ["Kaj je pravorečje?", "Kako pravilno izgovarjam?", "Kaj je naglas?"],
    vaje: ["Pravilna izgovorjava mi dela težave", "Naglas me zmede", "Ne vem kje je poudarek"],
    placeholder: "Npr. pravilna izgovorjava mi dela težave, naglas me zmede...",
  },
  "slovenscina/8/knjizevnost-epika": {
    razlaga: ["Kaj je roman?", "Kaj je novela?", "Katere pripovedne tehnike poznamo?"],
    vaje: ["Ne ločim romana od novele", "Pripovedne tehnike mi delajo težave", "Analiza epskega besedila mi ne gre"],
    placeholder: "Npr. ne ločim romana od novele, analiza mi ne gre...",
  },
  "slovenscina/8/neumetnostna-besedila": {
    razlaga: ["Kako napišem življenjepis?", "Kako napišem prošnjo?", "Kaj je pritožba?"],
    vaje: ["Pisanje življenjepisa mi dela težave", "Ne znam napisati prošnje", "Pritožba mi ne gre"],
    placeholder: "Npr. pisanje prošnje mi dela težave, ne znam napisati življenjepisa...",
  },
  "slovenscina/9/besedotvorje": {
    razlaga: ["Kaj je predpona?", "Kaj je pripona?", "Kako so besede sestavljene?"],
    vaje: ["Ne razumem besedotvorja", "Predpone in pripone mi delajo težave", "Ne znam razčleniti besede"],
    placeholder: "Npr. predpone in pripone mi delajo težave, ne razumem besedotvorja...",
  },
  "slovenscina/9/jezikovna-zvrstnost": {
    razlaga: ["Kaj so narečja?", "Kaj je sociolekt?", "Kaj je žargon?"],
    vaje: ["Ne razumem jezikovne zvrstnosti", "Narečja mi delajo težave", "Ne ločim sociolekta od žargona"],
    placeholder: "Npr. ne razumem jezikovne zvrstnosti, narečja mi delajo težave...",
  },
  "slovenscina/9/esej": {
    razlaga: ["Kako napišem esej?", "Kakšna je struktura eseja?", "Kako argumentiram?"],
    vaje: ["Pisanje eseja mi dela težave", "Ne znam argumentirati", "Struktura eseja mi ne gre"],
    placeholder: "Npr. pisanje eseja mi dela težave, ne znam argumentirati...",
  },
  "slovenscina/9/knjizevnost-dramatika": {
    razlaga: ["Kaj je drama?", "Kaj je gledališka igra?", "Katere dramske prvine poznamo?"],
    vaje: ["Ne razumem drame", "Dramske prvine mi delajo težave", "Analiza dramskega besedila mi ne gre"],
    placeholder: "Npr. ne razumem drame, analiza dramskega besedila mi ne gre...",
  },
  "slovenscina/9/literarna-zgodovina": {
    razlaga: ["Katera literarna obdobja poznamo?", "Kdo je bil Prešeren?", "Kaj je slovenska književnost?"],
    vaje: ["Literarna obdobja mi delajo težave", "Ne poznam slovenskih avtorjev", "Analiza literarnih del mi ne gre"],
    placeholder: "Npr. literarna obdobja mi delajo težave, ne poznam avtorjev...",
  },

  // ═══════════════════════════════════════════════════════════
  //  ANGLEŠČINA
  // ═══════════════════════════════════════════════════════════
  "anglescina/2/pozdravi-predstavitev": {
    razlaga: ["How do I say hello?", "How do I introduce myself?", "How do I say goodbye?"],
    vaje: ["I need help with greetings", "I don't know how to introduce myself", "Practice greetings with me"],
    placeholder: "E.g. I don't know how to say hello, I can't introduce myself...",
  },
  "anglescina/2/barve-stevilke": {
    razlaga: ["What are the colors in English?", "How do I count to 20?", "Show me the colors"],
    vaje: ["I need help with colors", "Numbers are hard for me", "Practice colors with me"],
    placeholder: "E.g. colors are hard for me, I mix up numbers...",
  },
  "anglescina/2/zivali": {
    razlaga: ["What are animal names in English?", "What are pet animals?", "What are wild animals?"],
    vaje: ["I need help with animal names", "I don't know animal words", "Practice animals with me"],
    placeholder: "E.g. I don't know animal names in English...",
  },
  "anglescina/2/druzina": {
    razlaga: ["What are family words?", "What is 'mother', 'father'?", "How do I describe my family?"],
    vaje: ["I need help with family words", "I can't describe my family", "I mix up 'brother' and 'sister'"],
    placeholder: "E.g. I don't know family words in English...",
  },
  "anglescina/3/hrana": {
    razlaga: ["What are fruits in English?", "What are vegetables?", "How do I order food?"],
    vaje: ["I need help with food words", "I don't know fruit names", "Practice food vocabulary with me"],
    placeholder: "E.g. food words are hard for me...",
  },
  "anglescina/3/telo": {
    razlaga: ["What are body parts?", "What is 'head', 'hand', 'leg'?", "How do I describe the body?"],
    vaje: ["I need help with body parts", "I don't know body words", "I mix up body parts"],
    placeholder: "E.g. body part words are hard for me...",
  },
  "anglescina/3/oblacila": {
    razlaga: ["What are clothes in English?", "What is 'shirt', 'shoes', 'hat'?", "How do I describe clothes?"],
    vaje: ["I need help with clothes words", "I don't know clothing names", "Practice clothes with me"],
    placeholder: "E.g. clothes words are hard for me...",
  },
  "anglescina/3/pesmi-rime": {
    razlaga: ["What English songs do we know?", "What does this song mean?", "How do I learn rhymes?"],
    vaje: ["I don't understand the songs", "Rhymes are hard for me", "I don't understand the lyrics"],
    placeholder: "E.g. I don't understand English songs, rhymes are hard...",
  },
  "anglescina/4/sola-dom": {
    razlaga: ["What are school supplies in English?", "How do I describe my room?", "What is 'classroom', 'desk', 'chair'?"],
    vaje: ["I need help with school words", "Describing my home is hard", "Furniture words are difficult"],
    placeholder: "E.g. school and home words are hard for me...",
  },
  "anglescina/4/present-simple": {
    razlaga: ["What is present simple?", "How do I make a sentence?", "How do I make a question?"],
    vaje: ["Present simple is hard for me", "I can't make questions", "Negative sentences are difficult"],
    placeholder: "E.g. present simple is hard, I can't make questions...",
  },
  "anglescina/4/vsakdan": {
    razlaga: ["How do I describe my day?", "What is 'daily routine'?", "How do I tell the time in English?"],
    vaje: ["Describing my day is hard", "Telling time in English is difficult", "Daily activities are confusing"],
    placeholder: "E.g. describing my day is hard, I can't tell the time...",
  },
  "anglescina/4/besedisce": {
    razlaga: ["How do I remember words?", "What words do I need for school?", "How do I use words in a sentence?"],
    vaje: ["Vocabulary is hard for me", "I forget words easily", "I can't use words in sentences"],
    placeholder: "E.g. vocabulary is hard, I keep forgetting words...",
  },
  "anglescina/5/present-continuous": {
    razlaga: ["What is present continuous?", "When do I use it?", "How do I make the -ing form?"],
    vaje: ["Present continuous is hard for me", "I don't know when to use it", "The -ing form is confusing"],
    placeholder: "E.g. present continuous is hard, -ing form confuses me...",
  },
  "anglescina/5/past-simple-uvod": {
    razlaga: ["What is past simple?", "How do I form the past tense?", "What is the '-ed' ending?"],
    vaje: ["Past simple is hard for me", "The -ed ending confuses me", "I don't understand past tense"],
    placeholder: "E.g. past simple is hard, the -ed ending confuses me...",
  },
  "anglescina/5/prosti-cas": {
    razlaga: ["How do I say what I like doing?", "How do I describe hobbies?", "How do I talk about sports?"],
    vaje: ["Hobby words are hard for me", "I can't describe my free time", "Sports vocabulary is difficult"],
    placeholder: "E.g. hobby words are hard, I can't describe free time...",
  },
  "anglescina/5/bralno-razumevanje": {
    razlaga: ["How do I read an English text?", "How do I understand new words?", "How do I summarize what I read?"],
    vaje: ["Reading in English is hard", "I don't understand texts", "Summarizing is difficult"],
    placeholder: "E.g. reading in English is hard, I don't understand texts...",
  },
  "anglescina/6/past-simple": {
    razlaga: ["How do I use irregular verbs?", "How do I make past tense questions?", "What are common irregular verbs?"],
    vaje: ["Irregular verbs are hard for me", "Past tense questions confuse me", "Negatives in past simple are difficult"],
    placeholder: "E.g. irregular verbs are hard, past tense questions confuse me...",
  },
  "anglescina/6/prihodnjik": {
    razlaga: ["How do I talk about the future?", "When do I use 'will'?", "When do I use 'going to'?"],
    vaje: ["I can't tell 'will' from 'going to'", "Future tense is hard for me", "I don't know which form to use"],
    placeholder: "E.g. I can't tell 'will' from 'going to'...",
  },
  "anglescina/6/primerjanje": {
    razlaga: ["How do I compare in English?", "What is a comparative?", "What is a superlative?"],
    vaje: ["Comparatives are hard for me", "Superlatives confuse me", "I can't form comparisons"],
    placeholder: "E.g. comparatives and superlatives are hard...",
  },
  "anglescina/6/opisovanje": {
    razlaga: ["How do I describe a person in English?", "How do I describe a place?", "How do I describe an event?"],
    vaje: ["Describing in English is hard", "I can't describe a person", "I don't have enough vocabulary"],
    placeholder: "E.g. describing things in English is hard...",
  },
  "anglescina/7/present-perfect": {
    razlaga: ["What is present perfect?", "When do I use it?", "How do I form it?"],
    vaje: ["Present perfect is hard for me", "I don't know when to use it", "Past participle confuses me"],
    placeholder: "E.g. present perfect is hard, I don't know when to use it...",
  },
  "anglescina/7/modalni-glagoli": {
    razlaga: ["What are modal verbs?", "When do I use 'must'?", "What's the difference between 'can' and 'could'?"],
    vaje: ["Modal verbs are hard for me", "I can't tell 'must' from 'should'", "I don't know which one to use"],
    placeholder: "E.g. modal verbs are hard, I can't tell 'must' from 'should'...",
  },
  "anglescina/7/besedisce-napredni": {
    razlaga: ["How do I build vocabulary?", "What are word families?", "How do I remember new words?"],
    vaje: ["Vocabulary is hard for me", "I can't form word families", "I keep forgetting new words"],
    placeholder: "E.g. vocabulary is hard, I keep forgetting words...",
  },
  "anglescina/7/pisanje": {
    razlaga: ["How do I write an email in English?", "How do I write a description?", "What's the structure of a short text?"],
    vaje: ["Writing in English is hard", "I can't write an email", "Text structure confuses me"],
    placeholder: "E.g. writing in English is hard, I can't write an email...",
  },
  "anglescina/8/past-perfect": {
    razlaga: ["What is past perfect?", "When do I use it?", "How do I show the order of events?"],
    vaje: ["Past perfect is hard for me", "I mix up past simple and past perfect", "Order of events confuses me"],
    placeholder: "E.g. past perfect is hard, I mix it up with past simple...",
  },
  "anglescina/8/trpnik": {
    razlaga: ["What is the passive voice?", "How do I change a sentence to passive?", "When do I use passive?"],
    vaje: ["Passive voice is hard for me", "Changing to passive confuses me", "I don't know when to use passive"],
    placeholder: "E.g. passive voice is hard, changing sentences confuses me...",
  },
  "anglescina/8/pogojni-stavki": {
    razlaga: ["What are conditional sentences?", "What is the first conditional?", "What is the second conditional?"],
    vaje: ["Conditionals are hard for me", "I mix up the types", "If-sentences confuse me"],
    placeholder: "E.g. conditionals are hard, I mix up the types...",
  },
  "anglescina/8/esej": {
    razlaga: ["How do I write an essay in English?", "What is the essay structure?", "How do I argue in English?"],
    vaje: ["Essay writing is hard for me", "Essay structure confuses me", "Arguing in English is difficult"],
    placeholder: "E.g. essay writing in English is hard...",
  },
  "anglescina/9/vsi-casi": {
    razlaga: ["What tenses are there?", "How do I choose the right tense?", "When do I use which tense?"],
    vaje: ["Tenses are hard for me", "I mix up tenses", "I can't choose the right tense"],
    placeholder: "E.g. tenses are hard, I keep mixing them up...",
  },
  "anglescina/9/frazni-glagoli": {
    razlaga: ["What are phrasal verbs?", "What does 'look up' mean?", "How do I remember them?"],
    vaje: ["Phrasal verbs are hard for me", "I don't know their meanings", "I mix up phrasal verbs"],
    placeholder: "E.g. phrasal verbs are hard, I don't know their meanings...",
  },
  "anglescina/9/idiomi": {
    razlaga: ["What are idioms?", "What does 'break the ice' mean?", "How do I use fixed expressions?"],
    vaje: ["Idioms are hard for me", "I don't understand English idioms", "Fixed expressions confuse me"],
    placeholder: "E.g. idioms are hard, I don't understand English expressions...",
  },
  "anglescina/9/formalno-pisanje": {
    razlaga: ["How do I write a formal letter?", "How do I write an application?", "What is a formal tone?"],
    vaje: ["Formal writing is hard for me", "I can't write a formal letter", "Formal tone confuses me"],
    placeholder: "E.g. formal writing is hard, I can't write a letter...",
  },
  "anglescina/9/priprava-npz": {
    razlaga: ["What does the NPZ English exam cover?", "How do I prepare?", "Which exercises are most important?"],
    vaje: ["NPZ preparation is hard for me", "Reading comprehension is difficult", "The writing part is hard"],
    placeholder: "E.g. NPZ preparation is hard, reading comprehension is difficult...",
  },
};
