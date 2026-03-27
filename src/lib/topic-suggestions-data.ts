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
    razlaga: ["Kako se pozdravim?", "Kako se predstavim?", "Kako rečem 'goodbye'?"],
    vaje: ["Pozdravi mi delajo težave", "Ne znam se predstaviti", "Ne razumem pozdravov"],
    placeholder: "Npr. ne znam se pozdraviti, ne znam se predstaviti...",
  },
  "anglescina/2/barve-stevilke": {
    razlaga: ["Kako rečem barve v angleščini?", "Kako štejem do 20?", "Pokaži mi barve"],
    vaje: ["Barve mi delajo težave", "Številke v angleščini mi ne gredo", "Zamenjujem barve"],
    placeholder: "Npr. barve v angleščini mi delajo težave, številke mi ne gredo...",
  },
  "anglescina/2/zivali": {
    razlaga: ["Kako rečem živalim v angleščini?", "Katere domače živali poznamo?", "Katere divje živali poznamo?"],
    vaje: ["Imena živali mi delajo težave", "Ne poznam angleških imen za živali", "Zamenjujem živali"],
    placeholder: "Npr. ne poznam angleških imen za živali...",
  },
  "anglescina/2/druzina": {
    razlaga: ["Kako rečem družinskim članom?", "Kaj je 'mother', 'father'?", "Kako opišem svojo družino?"],
    vaje: ["Ne poznam besed za družinske člane", "Opis družine mi dela težave", "Zamenjujem 'brother' in 'sister'"],
    placeholder: "Npr. ne poznam besed za družinske člane v angleščini...",
  },
  "anglescina/3/hrana": {
    razlaga: ["Kako rečem sadju v angleščini?", "Kako rečem zelenjavi?", "Kako naročim hrano?"],
    vaje: ["Imena hrane mi delajo težave", "Ne poznam sadja v angleščini", "Besede za obroke mi ne gredo"],
    placeholder: "Npr. imena hrane v angleščini mi delajo težave...",
  },
  "anglescina/3/telo": {
    razlaga: ["Kako rečem delom telesa?", "Kaj je 'head', 'hand', 'leg'?", "Kako opišem telo?"],
    vaje: ["Deli telesa mi delajo težave", "Ne poznam angleških besed za telo", "Zamenjujem dele telesa"],
    placeholder: "Npr. deli telesa v angleščini mi delajo težave...",
  },
  "anglescina/3/oblacila": {
    razlaga: ["Kako rečem oblačilom?", "Kaj je 'shirt', 'shoes', 'hat'?", "Kako opišem oblačila?"],
    vaje: ["Oblačila v angleščini mi delajo težave", "Ne poznam besed za oblačila", "Zamenjujem oblačila"],
    placeholder: "Npr. besede za oblačila v angleščini mi delajo težave...",
  },
  "anglescina/3/pesmi-rime": {
    razlaga: ["Katere angleške pesmice poznamo?", "Kaj pomeni ta pesmica?", "Kako se naučim rime?"],
    vaje: ["Pesmic ne razumem", "Rime mi delajo težave", "Ne razumem besedila pesmic"],
    placeholder: "Npr. angleških pesmic ne razumem, rime mi delajo težave...",
  },
  "anglescina/4/sola-dom": {
    razlaga: ["Kako rečem šolskim potrebščinam?", "Kako opišem svojo sobo?", "Kaj je 'classroom', 'desk', 'chair'?"],
    vaje: ["Besede za šolo mi delajo težave", "Opis doma v angleščini mi ne gre", "Pohištvo mi dela težave"],
    placeholder: "Npr. besede za šolo in dom v angleščini mi delajo težave...",
  },
  "anglescina/4/present-simple": {
    razlaga: ["Kaj je present simple?", "Kako tvorim trdilni stavek?", "Kako tvorim vprašalni stavek?"],
    vaje: ["Present simple mi dela težave", "Ne znam tvoriti vprašanj", "Nikalni stavki mi ne gredo"],
    placeholder: "Npr. present simple mi dela težave, ne znam tvoriti vprašanj...",
  },
  "anglescina/4/vsakdan": {
    razlaga: ["Kako opišem svoj dan?", "Kaj pomeni 'daily routine'?", "Kako povem uro v angleščini?"],
    vaje: ["Opis dneva mi dela težave", "Ura v angleščini mi ne gre", "Vsakodnevne dejavnosti mi delajo težave"],
    placeholder: "Npr. opis dneva v angleščini mi dela težave, ne znam povedati ure...",
  },
  "anglescina/4/besedisce": {
    razlaga: ["Kako si zapomniti besede?", "Katere besede potrebujem za šolo?", "Kako uporabljam besede v stavku?"],
    vaje: ["Besedišče mi dela težave", "Pozabim besede", "Ne znam besed uporabiti v stavku"],
    placeholder: "Npr. besedišče mi dela težave, pozabljam besede...",
  },
  "anglescina/5/present-continuous": {
    razlaga: ["Kaj je present continuous?", "Kdaj ga uporabim?", "Kako tvorim -ing obliko?"],
    vaje: ["Present continuous mi dela težave", "Ne vem kdaj ga uporabiti", "Oblika -ing mi ne gre"],
    placeholder: "Npr. present continuous mi dela težave, -ing oblika mi ne gre...",
  },
  "anglescina/5/past-simple-uvod": {
    razlaga: ["Kaj je past simple?", "Kako tvorim preteklik?", "Kaj je '-ed' končnica?"],
    vaje: ["Past simple mi dela težave", "Končnica -ed mi ne gre", "Ne razumem preteklika"],
    placeholder: "Npr. past simple mi dela težave, končnica -ed mi ne gre...",
  },
  "anglescina/5/prosti-cas": {
    razlaga: ["Kako povem kaj rad počnem?", "Kako opišem hobije?", "Kako govorim o športu?"],
    vaje: ["Besede za hobije mi delajo težave", "Ne znam opisati prostega časa", "Šport v angleščini mi ne gre"],
    placeholder: "Npr. besede za hobije mi delajo težave, ne znam opisati prostega časa...",
  },
  "anglescina/5/bralno-razumevanje": {
    razlaga: ["Kako berem angleško besedilo?", "Kako razumem neznane besede?", "Kako povzamem prebrano?"],
    vaje: ["Branje v angleščini mi dela težave", "Ne razumem besedil", "Povzemanje mi ne gre"],
    placeholder: "Npr. branje v angleščini mi dela težave, ne razumem besedil...",
  },
  "anglescina/6/past-simple": {
    razlaga: ["Kako spregam nepravilne glagole?", "Kako tvorim vprašanja v pretekliku?", "Kateri so najpogostejši nepravilni glagoli?"],
    vaje: ["Nepravilni glagoli mi delajo težave", "Vprašanja v pretekliku mi ne gredo", "Nikanje v past simple mi ne gre"],
    placeholder: "Npr. nepravilni glagoli mi delajo težave, vprašanja v pretekliku mi ne gredo...",
  },
  "anglescina/6/prihodnjik": {
    razlaga: ["Kako izrazim prihodnost?", "Kdaj uporabim 'will'?", "Kdaj uporabim 'going to'?"],
    vaje: ["Ne ločim 'will' od 'going to'", "Prihodnjik mi dela težave", "Ne vem kdaj uporabiti katero obliko"],
    placeholder: "Npr. ne ločim 'will' od 'going to', prihodnjik mi ne gre...",
  },
  "anglescina/6/primerjanje": {
    razlaga: ["Kako primerjam v angleščini?", "Kaj je primernik?", "Kaj je presežnik?"],
    vaje: ["Primerniki mi delajo težave", "Presežniki mi ne gredo", "Ne znam tvoriti primerjav"],
    placeholder: "Npr. primerniki in presežniki mi delajo težave...",
  },
  "anglescina/6/opisovanje": {
    razlaga: ["Kako opišem osebo v angleščini?", "Kako opišem kraj?", "Kako opišem dogodek?"],
    vaje: ["Opisovanje v angleščini mi dela težave", "Ne znam opisati osebe", "Besedišče za opis mi ne gre"],
    placeholder: "Npr. opisovanje v angleščini mi dela težave, nimam dovolj besed...",
  },
  "anglescina/7/present-perfect": {
    razlaga: ["Kaj je present perfect?", "Kdaj ga uporabim?", "Kako ga tvorim?"],
    vaje: ["Present perfect mi dela težave", "Ne vem kdaj ga uporabiti", "Past participle mi ne gre"],
    placeholder: "Npr. present perfect mi dela težave, ne vem kdaj ga uporabiti...",
  },
  "anglescina/7/modalni-glagoli": {
    razlaga: ["Kaj so modalni glagoli?", "Kdaj uporabim 'must'?", "Kakšna je razlika med 'can' in 'could'?"],
    vaje: ["Modalni glagoli mi delajo težave", "Ne ločim 'must' od 'should'", "Ne vem kdaj uporabiti katerega"],
    placeholder: "Npr. modalni glagoli mi delajo težave, ne ločim 'must' od 'should'...",
  },
  "anglescina/7/besedisce-napredni": {
    razlaga: ["Kako gradim besedišče?", "Kaj so besedne družine?", "Kako si zapomniti nove besede?"],
    vaje: ["Besedišče mi dela težave", "Ne znam tvoriti besednih družin", "Pozabljam nove besede"],
    placeholder: "Npr. besedišče mi dela težave, pozabljam nove besede...",
  },
  "anglescina/7/pisanje": {
    razlaga: ["Kako napišem email v angleščini?", "Kako napišem opis?", "Kakšna je struktura krajšega besedila?"],
    vaje: ["Pisanje v angleščini mi dela težave", "Ne znam napisati emaila", "Struktura besedila mi ne gre"],
    placeholder: "Npr. pisanje v angleščini mi dela težave, ne znam napisati emaila...",
  },
  "anglescina/8/past-perfect": {
    razlaga: ["Kaj je past perfect?", "Kdaj ga uporabim?", "Kako določim zaporedje dogodkov?"],
    vaje: ["Past perfect mi dela težave", "Ne ločim past simple od past perfect", "Zaporedje dogodkov mi ne gre"],
    placeholder: "Npr. past perfect mi dela težave, ne ločim ga od past simple...",
  },
  "anglescina/8/trpnik": {
    razlaga: ["Kaj je trpnik?", "Kako pretvorim stavek v trpnik?", "Kdaj uporabim trpnik?"],
    vaje: ["Trpnik mi dela težave", "Pretvarjanje v trpnik mi ne gre", "Ne razumem kdaj uporabiti trpnik"],
    placeholder: "Npr. trpnik mi dela težave, pretvarjanje stavkov mi ne gre...",
  },
  "anglescina/8/pogojni-stavki": {
    razlaga: ["Kaj so pogojni stavki?", "Kaj je prvi pogojnik?", "Kaj je drugi pogojnik?"],
    vaje: ["Pogojni stavki mi delajo težave", "Ne ločim tipov pogojnikov", "If-stavki mi ne gredo"],
    placeholder: "Npr. pogojni stavki mi delajo težave, ne ločim tipov...",
  },
  "anglescina/8/esej": {
    razlaga: ["Kako napišem esej v angleščini?", "Kakšna je struktura eseja?", "Kako argumentiram v angleščini?"],
    vaje: ["Pisanje eseja mi dela težave", "Struktura eseja mi ne gre", "Argumentacija v angleščini mi ne gre"],
    placeholder: "Npr. pisanje eseja v angleščini mi dela težave...",
  },
  "anglescina/9/vsi-casi": {
    razlaga: ["Katere glagolske čase poznamo?", "Kako izberem pravi čas?", "Kdaj uporabim kateri čas?"],
    vaje: ["Glagolski časi mi delajo težave", "Zamenjujem čase", "Ne znam izbrati pravega časa"],
    placeholder: "Npr. glagolski časi mi delajo težave, zamenjujem jih...",
  },
  "anglescina/9/frazni-glagoli": {
    razlaga: ["Kaj so frazni glagoli?", "Kaj pomeni 'look up'?", "Kako si jih zapomniti?"],
    vaje: ["Frazni glagoli mi delajo težave", "Ne poznam pomenov fraznih glagolov", "Zamenjujem frazne glagole"],
    placeholder: "Npr. frazni glagoli mi delajo težave, ne poznam pomenov...",
  },
  "anglescina/9/idiomi": {
    razlaga: ["Kaj so idiomi?", "Kaj pomeni 'break the ice'?", "Kako uporabljam stalne zveze?"],
    vaje: ["Idiomi mi delajo težave", "Ne razumem angleških idiomov", "Stalne zveze mi ne gredo"],
    placeholder: "Npr. idiomi mi delajo težave, ne razumem angleških izrazov...",
  },
  "anglescina/9/formalno-pisanje": {
    razlaga: ["Kako napišem formalno pismo?", "Kako napišem prošnjo?", "Kakšen je formalni ton?"],
    vaje: ["Formalno pisanje mi dela težave", "Ne znam napisati formalnega pisma", "Formalni ton mi ne gre"],
    placeholder: "Npr. formalno pisanje mi dela težave, ne znam napisati pisma...",
  },
  "anglescina/9/priprava-npz": {
    razlaga: ["Kaj zajema NPZ iz angleščine?", "Kako se pripravim?", "Katere vaje so najpomembnejše?"],
    vaje: ["Priprava na NPZ mi dela težave", "Bralno razumevanje mi ne gre", "Pisni del mi dela težave"],
    placeholder: "Npr. priprava na NPZ mi dela težave, bralno razumevanje mi ne gre...",
  },
};
