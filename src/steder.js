// ─── TOGKAMMERAT: København → Storebælt → Fyn → Jylland → Padborg → Flensburg → Hamburg → Köln → Paris ───
// Rute A: Den klassiske internationale jernbanekorridor

export const STEDER = [

  // ════════════════════════════════════════════
  //  1. KØBENHAVN
  // ════════════════════════════════════════════
  {
    id: "koebenhavn",
    navn: "København H",
    lat: 55.6726, lon: 12.5648,
    triggerKm: 0.5,
    side: "foran",
    kortSek: 90,
    langSek: 360,
    kategori: "by",
    kort: `Vi forlader Danmarks hovedstad. København H er Nordeuropas travleste jernbaneknudepunkt med 350.000 passagerer dagligt. Stationen fra 1911 er tegnet af Heinrich Wenck i nationalromantisk stil. Til venstre ses Tivoli, grundlagt 1843 — Georg Carstensen overbeviste kongen med ordene: "Når folk morer sig, tænker de ikke på politik." Til højre rådhuset fra 1905 med Jens Olsens Verdensur, der kan beregne planeternes gang 570.000 år frem. Vi er på vej til Paris.`,
    lang: `Vi sætter os til rette og forlader Danmarks hovedstad på en rejse der vil føre os gennem tusinde år af europæisk historie. København Hovedbanegård er Nordeuropas travleste jernbaneknudepunkt med over 350.000 passagerer dagligt. Stationen blev indviet i 1911 og er tegnet af Heinrich Wenck i nationalromantisk stil med de karakteristiske røde mursten og to tårne.

Til venstre ser du Tivoli, grundlagt den 15. august 1843 af Georg Carstensen. Han overbeviste Kong Christian VIII med det berømte argument: "Når folk morer sig, tænker de ikke på politik." Tivoli er verdens næstældste forlystelsespark i drift — kun Bakken i Klampenborg er ældre. Hvert år besøger fem millioner gæster haven.

Til højre ses Københavns Rådhus fra 1905 med sin 105 meter høje tårn. I rådhusets indre hænger Jens Olsens Verdensur, et astronomisk vidunder der tog 27 år at konstruere og kan beregne planeternes bevægelse 570.000 år frem i tiden. Det er en af verdens mest komplekse mekaniske ure.

København har de seneste årtier gennemgået en bemærkelsesværdig transformation. Havnefronten, der engang var industrihavn, er nu et livligt byrum med Operaen, Skuespilhuset og Islands Brygge Havnebad. Byens cykelkultur er verdensberømt — 62% af alle ture til arbejde og uddannelse foretages på cykel, og byen er internationalt anerkendt som verdens bedste cykelby.

I 2009 var København vært for COP15, verdens hidtil største klimatopmøde med repræsentanter fra 192 lande. I 2024 var Øresundsregionen vært for store dele af Eurovision Song Contest. Og Noma, der har ligget i den gamle frihavn, er gentagne gange kåret som verdens bedste restaurant.

Vi kører nu mod vest og Roskilde. Til venstre passerer vi Frederiksberg — teknisk set en selvstændig kommune omgivet af København på alle sider, et kuriosum i dansk kommunalforvaltning.`
  },

  // ════════════════════════════════════════════
  //  2. ROSKILDE
  // ════════════════════════════════════════════
  {
    id: "roskilde",
    navn: "Roskilde",
    lat: 55.6415, lon: 12.0803,
    triggerKm: 3,
    side: "højre",
    kortSek: 60,
    langSek: 300,
    kategori: "by",
    kort: `Til højre ser du Roskilde Domkirke — alle danske konger siden Harald Bluetooth er begravet her, 39 kongelige sarkofager i krypterne. UNESCO Verdensarv. Roskilde Fjord var i vikingetiden et strategisk farvand — fem vikingeskibe blev sænket med vilje for at spærre fjorden og er i dag udstillet på Vikingeskibsmuseet. Roskilde Festival er Nordeuropas største musikfestival — 130.000 gæster hvert år siden 1971.`,
    lang: `Til højre løfter Roskilde Domkirke sig over den gamle by med sine to gotiske spir — og det er vanskeligt at forestille sig et mere kompakt udtryk for dansk kongemagt og kirkehistorie. Domkirken er UNESCO Verdensarv og en af Nordeuropas vigtigste gotiske katedraler.

Siden Harald Bluetooth grundlagde en stenkirke her i 900-tallet er næsten alle danske konger og dronninger begravet i Roskilde. I dag rummer krypterne 39 kongelige sarkofager fra middelalderen til nutiden. Kong Frederik IX, der døde i 1972, ligger her. Domkirken vokser stadig — en ny kapelanlæg til Dronning Margrethe II er under opførelse.

Men Roskilde er meget mere end kongegrave. I vikingetiden var Roskilde Danmarks vigtigste by og en af Nordeuropas betydeligste handelspladser. Roskilde Fjord, som du kan skimte bag domkirken, var et strategisk farvand der skulle beskyttes mod fjendtlige flåder. Omkring 1070 sænkede man fem vikingeskibe med vilje for at spærre fjordens smalleste sted. I 1962 fandt arkæologer skibene, og de er i dag udstillet på det pragtfulde Vikingeskibsmuseum.

Roskilde Festival er et kapitel for sig. Siden 1971 har festivalen samlet musikverdenens største navne — fra Bob Dylan og Bruce Springsteen til Kendrick Lamar og Billie Eilish. Med op til 130.000 gæster er den Nordeuropas største musikfestival. Den er non-profit, drives af 30.000 frivillige, og overskuddet går til humanitære formål verden over.`
  },

  // ════════════════════════════════════════════
  //  3. RINGSTED
  // ════════════════════════════════════════════
  {
    id: "ringsted",
    navn: "Ringsted",
    lat: 55.4444, lon: 11.7896,
    triggerKm: 2,
    side: "venstre",
    kortSek: 45,
    langSek: 180,
    kategori: "by",
    kort: `Til venstre ser du Sankt Bendts Kirke fra 1170 — Danmarks ældste teglstenskirke og kongegravkirke for Valdemarerne. Her ligger Valdemar den Store, Valdemar Sejr og Knud den Hellige. Ringsted var i middelalderen et af Danmarks vigtigste religiøse centre og tingsted for Sjælland. Jernbaneknudepunktet her er i dag afgørende — den nye København-Ringsted bane fra 2019 er den første nye jernbanestrækning i Danmark siden 1920erne.`,
    lang: `Ringsted er en by der gemmer på mere historie end dens beskedne størrelse antyder. Sankt Bendts Kirke, der rejser sig til venstre, er fra 1170 og er Danmarks ældste teglstenskirke. Den er kongegravkirke for Valdemarerne — den dynastiske slægt der i 1100- og 1200-tallet løftede Danmark til stormagtsstatus i Nordeuropa.

Her hviler Valdemar den Store, der samlede et splittet Danmark og drev venderne ud af Østersøen. Hans søn Valdemar Sejr — Sejrherren — er begravet her. Det var ham der dikterede Jyske Lov i 1241, en af de tidligste kodificeringer af dansk ret. Og legenden siger at det var under hans felttog i Estland at Dannebrog faldt ned fra himlen ved Slaget ved Lyndanisse i 1219.

Ringsted var i middelalderen Sjællands tingsted — det sted hvor landets stormænd mødtes og beslutninger blev taget. Byens centrale placering på Sjælland gjorde den naturlig som samlingssted.

I dag er Ringsted et vigtigt jernbaneknudepunkt. Den nye jernbane fra København til Ringsted, indviet i 2019 og Danmarks første nye jernbanestrækning siden 1920erne, har forkortet rejsetiden markant og muliggjort hyppigere togdrift på strækningen.`
  },

  // ════════════════════════════════════════════
  //  4. KORSØR / STOREBÆLT
  // ════════════════════════════════════════════
  {
    id: "storebaelt",
    navn: "Storebæltsbroen",
    lat: 55.3419, lon: 10.9969,
    triggerKm: 2,
    side: "begge",
    kortSek: 90,
    langSek: 300,
    kategori: "bro",
    kort: `Vi krydser nu Storebælt — det farvand der i årtier delte Danmark i to. Storebæltsbroen åbnede i 1998 og er stadig én af verdens længste hængebroer med et hovedspænd på 1624 meter. Inden broen tog overfarten med færge to timer. Nu tager togpassagen otte minutter. Til venstre og højre strækker Storebælt sig — til nord Kattegat, til syd Langelands Bælt. I dårligt vejr kan vindene her nå orkanstyrke.`,
    lang: `Vi befinder os nu midt på Storebæltsbroen, og det er et øjeblik der fortjener at man lægger telefonen væk og kigger ud. Til begge sider strækker Storebælt sig i al sin brede, grå pragt — et af Danmarks mest dramatiske naturlandskaber og historisk set en af de vigtigste maritime ruter i Nordeuropa.

Storebæltsbroen åbnede den 14. juni 1998 efter ti års byggearbejde og til en pris af 21,4 milliarder kroner. Hængebroen — den bro vi kører over — har et hovedspænd på 1624 meter og er stadig en af verdens fem længste hængebroer. Under os er tunnelen der fører biltrafikken. Det samlede anlæg er 18 kilometer langt.

Inden broen var den eneste måde at komme fra Sjælland til Fyn med tog en færgeovergang fra Korsør til Nyborg der tog to timer. Nu tager togpassagen otte minutter. Forbindelsen forvandlede danskernes rejseadfærd og integrerede de to landsdele på en måde der tidligere var umulig.

Storebælt har spillet en enorm historisk rolle. Her sejlede vikingerne, hanseaterne, hollænderne. Her forsøgte svenske styrker gentagne gange at trænge igennem. I vinteren 1658, under Den Store Vinter, frøs Storebælt til, og den svenske kong Karl X Gustav marcherede sin hær over isen til Sjælland — en bedrift uden sidestykke i nordisk militærhistorie. Det tvang Danmark til freden i Roskilde og afståelsen af Skåne, Blekinge og Bornholm.

Til nord ser du mod Kattegat og Samsø, til syd mod Langelands Bælt og Ærø. I stærk storm kan vindhastighederne her nå orkanstyrke, og broen er udstyret med det mest avancerede vindovervågningsudstyr i Danmark.`
  },

  // ════════════════════════════════════════════
  //  5. NYBORG / FYN
  // ════════════════════════════════════════════
  {
    id: "nyborg",
    navn: "Nyborg — Fyn",
    lat: 55.3126, lon: 10.7896,
    triggerKm: 3,
    side: "venstre",
    kortSek: 45,
    langSek: 180,
    kategori: "by",
    kort: `Vi er nu på Fyn — "Danmarks have" med sine bakkede landskaber, herregårde og frugtplantager. Til venstre ses Nyborg Slot fra 1170, Danmarks ældste kongeslot endnu delvist bevaret. Her underskrev Erik Klipping i 1282 den første danske "grundlov" — Håndfæstningen — under pres fra de utilfredse stormænd. Fyn er Hans Christian Andersens ø — han blev født i Odense i 1805 og er i dag verdens mest oversatte danske forfatter.`,
    lang: `Vi befinder os nu på Fyn — Danmarks have, som øen er blevet kaldt i generationer. Det bakkede, frodige landskab med marker, skove, herregårde og frugtplantager giver Fyn et særpræg der adskiller den markant fra det flade Sjælland vi kom fra og det lyngklædte Jylland vi stiler mod.

Til venstre kan du skimte Nyborg Slot, fra 1170 Danmarks ældste delvist bevarede kongeslot. Nyborg var i middelalderen en af Danmarks vigtigste byer — det var her det sjællandsk-fynske kongerige mødte det fynsk-jyske, og her Danehoffet, det middelalderlige rigsmøde, regelmæssigt samledes.

I 1282 underskrev den upopulære Erik Klipping i Nyborg den første danske håndfæstning under pres fra utilfredse stormænd. Det er det nærmeste Danmark har været på en middelalderlig magna carta. Kongen forpligtede sig til at overholde lovene og ikke vilkårligt fængsle sine undersåtter. Året efter myrdede misfornøjede adelsmænd ham i en lade i Finderup — det første og hidtil eneste kongemord i Danmark.

Fyn er Hans Christian Andersens ø. Han blev født i Odense i 1805 som søn af en fattig skomager og en vaskerkvinde. Hans eventyr — Den Lille Havfrue, Den Grimme Ælling, Tommelise, Kejserens Nye Klæder — er oversat til 125 sprog og har gjort ham til verdens mest kendte danske forfatter. Odense er i dag en levende HCA-turistdestination med museum, statue og en hel bydel dedikeret til hans liv.`
  },

  // ════════════════════════════════════════════
  //  6. ODENSE
  // ════════════════════════════════════════════
  {
    id: "odense",
    navn: "Odense",
    lat: 55.4038, lon: 10.4024,
    triggerKm: 2,
    side: "begge",
    kortSek: 60,
    langSek: 240,
    kategori: "by",
    kort: `Odense — Danmarks tredjestørste by og H.C. Andersens fødeby. Han blev født her i 1805 som søn af en skomager og er i dag verdens mest oversatte dansker. Men Odense er også meget ældre — navnet kommer af Odin, og her lå et af Danmarks vigtigste hedenske kultsteder. Sankt Knuds Kirke rummer resterne af Knud den Hellige, myrdet i 1086 og kanoniseret som Danmarks eneste helgen. Odense er i dag Danmarks robothovedstad — Universal Robots og en klynge af tech-virksomheder.`,
    lang: `Odense er Danmarks tredjestørste by og bærer et navn der afslører dens hedenske fortid — Odense er en sammentrækning af "Odins vi," det vil sige Odins helligdom. Her lå i oldtiden et af Danmarks vigtigste kultcentre for den nordiske gudeverden, og gravhøje og fund fra jernalderen vidner om en lang bosætningshistorie.

H.C. Andersen er byens mest berømte søn. Han blev født den 2. april 1805 i Odenses fattigste kvarter som søn af skomager Hans Andersen og vaskerkvinden Anne Marie. Familien levede i en enkeltværelses lejlighed, og fremtidsudsigterne var beskedne. Men drengen havde en fantasiverden og en fortælleevne der siden skulle erobre verden.

Hans eventyr — Den Lille Havfrue, Den Grimme Ælling, Tommelise, Kejserens Nye Klæder, Den Lille Pige med Svovlstikkerne — er oversat til 125 sprog og er næst efter Bibelen og Shakespeare det mest oversatte på verdensbasis. I dag er Odense omdannet til en levende HCA-destination med H.C. Andersens Hus tegnet af den japanske arkitekt Kengo Kuma og åbnede i 2021.

Sankt Knuds Kirke rummer resterne af Knud den Hellige, kong af Danmark, myrdet i 1086 i kirken i Odense af oprørske jyder. Han blev kanoniseret i 1101 og er Danmarks eneste helgonkonge. Hans relikvier er bevaret i kirken den dag i dag.

Odense overrasker i dag med sin position som Danmarks robothovedstad. Universal Robots, der producerer de samarbejdende robotter der bruges i fabrikker over hele verden, er grundlagt her. En klynge af drone- og robotteknologivirksomheder har fulgt efter.`
  },

  // ════════════════════════════════════════════
  //  7. MIDDELFART / LILLEBÆLT
  // ════════════════════════════════════════════
  {
    id: "lillebaelt",
    navn: "Lillebælt",
    lat: 55.5037, lon: 9.7562,
    triggerKm: 2,
    side: "begge",
    kortSek: 45,
    langSek: 180,
    kategori: "bro",
    kort: `Vi krydser nu Lillebælt — det smallere farvand mellem Fyn og Jylland. Den gamle jernbanebro fra 1935 til venstre og den ny motorvejsbro fra 1970 til højre. Lillebælt er berømt for sine marsvin — en af Nordeuropas største bestande lever her permanent, og om sommeren kan man se dem hoppe i bølgerne. Middelfart på Fynsiden har en charmerende gammel havn og er i dag en af Danmarks mest bæredygtige kommuner.`,
    lang: `Vi passerer nu Lillebælt, det smallere farvand der adskiller Fyn fra Jylland. Til venstre ser du den gamle Lillebæltsbro fra 1935 — en smuk stålkonstruktion der i næsten 40 år var den eneste faste forbindelse her. Til højre den nye Lillebæltsbro fra 1970 der bærer motorvejen.

Lillebælt er berømt i biologiske kredse for sin bestand af marsvin. Det snævre farvand med sin blandede salt- og ferskvand og rigelige fiskestimler er et ideelt habitat for disse havpattedyr, og Lillebælt huser en af Nordeuropas tætteste bestande. Om sommeren kan man fra broen eller kysten se marsvinene springe. Danmarks eneste marinbiologiske marsvin-overvågningsstation ligger ved Middelfart.

Middelfart på Fynsiden er en by der har genopfundet sig selv. Fra at have huset en af Danmarks vigtigste hvalfangerindustrier i 1800-tallet — hvorfra byens navn angiveligt stammer, "middle fart" betyder "mellemste farted/overfart" — er Middelfart i dag internationalt anerkendt for sin bæredygtighedsindsats. Byen er en af Danmarks mest CO2-neutrale kommuner.

Historisk var overfarten over Lillebælt en af Danmarks vigtigste strategiske punkter. Under de slesvigske krige i 1800-tallet og under besættelsen 1940-45 var broen et nøgleobjekt.`
  },

  // ════════════════════════════════════════════
  //  8. FREDERICIA
  // ════════════════════════════════════════════
  {
    id: "fredericia",
    navn: "Fredericia",
    lat: 55.5637, lon: 9.7537,
    triggerKm: 2,
    side: "venstre",
    kortSek: 60,
    langSek: 240,
    kategori: "by",
    kort: `Fredericia — Danmarks eneste planlagte fæstningsby, grundlagt af Frederik III i 1650. De bastionære volde er stadig intakte og omgiver den indre by. Det var her det afgørende slag i Treårskrigen stod den 6. juli 1849 — den danske hær brød ud af fæstningen og drev de slesvig-holstenske tropper på flugt. Monumentet "Den tapre Landsoldat" i byens centrum er et af Danmarks mest kendte skulpturer. I dag er Fredericia Nordens største jernbaneknudepunkt.`,
    lang: `Fredericia er en by der er skabt af militær logik. Kong Frederik III grundlagde den i 1650 som en planlagt fæstningsby i den nyeste bastionære stil — et geometrisk system af volde, grave og bastioner der skulle gøre byen uindtagelig. De volde er stadig intakte og er i dag et unikt kulturarvsanlæg der omgiver hele den indre by. Man kan vandre hele vejen rundt på voldene og se byens geometri udefra.

Fredericias store time slog den 6. juli 1849 under Treårskrigen, den første slesvigske krig. De slesvig-holstenske oprørere, støttet af preussiske tropper, havde belejret Fredericia i ugevis. Om natten den 5.-6. juli brød den danske garnison under general Rye ud af fæstningen i et overraskelsesangreb. Slaget varede tre timer. Da morgenen grydede, var fjenden slået og sat på flugt.

General Rye selv faldt i kampen. Hans monument og mindesmærket "Den tapre Landsoldat" af billedhugger Hermann Wilhelm Bissen fra 1858 er i dag et af Danmarks mest kendte skulpturværker. Landsoldat figurens ansigtsudtryk — træt men uforfærdet — er blevet symbol på den jævne danske soldat.

Fredericia er i dag Nordens største jernbaneknudepunkt. Næsten al jernbanetrafik der skal fra Sjælland til Jylland og omvendt passerer her. Store godstog fra hele Europa mødes og sorteres i Fredericia. Under vores fødder er jernbanen ikke bare et transportmiddel — den er en logistisk livsnerve.`
  },

  // ════════════════════════════════════════════
  //  9. VEJLE FJORD
  // ════════════════════════════════════════════
  {
    id: "vejle_fjord",
    navn: "Vejle Fjord",
    lat: 55.7126, lon: 9.5342,
    triggerKm: 3,
    side: "begge",
    kortSek: 45,
    langSek: 180,
    kategori: "natur",
    kort: `Vi kører langs Vejle Fjord — en af Jyllands smukkeste fjorde med skovklædte skrænter og spejlblankt vand. Jernbanen her er bygget direkte ind i fjordlandskabet og er en af de smukkeste jernbanestrækninger i Danmark. Vejle er kendt for Jelling-stenene — de to runesten der ligger 10 km nordvest herfra og er kaldet Danmarks dåbsattest. Harald Bluetooth lod dem rejse ca. 965 som bevis på at han havde gjort danskerne kristne.`,
    lang: `Vi kører nu langs Vejle Fjord, og det er en af de absolutte perler på den danske del af vores rejse. Fjorden skærer dybt ind i det østjyske bakkeland med skovklædte skrænter der falder direkte ned til vandet, og jernbanen er lagt direkte ind i dette dramatiske terræn. Det giver et togperspektiv på landskabet som næppe kan overgås nogen steder i Danmark.

Vejle by, der ligger for enden af fjorden, er i dag en moderne dansk by med 60.000 indbyggere, men dens nærhed til Jelling giver den en historisk rang der langt overstiger størrelsen.

Jelling, der ligger 10 kilometer nordvest for os, er Danmarks dåbsattest. Her rejste Harald Blåtand — Harald Bluetooth — to runesten ca. år 965. Den store sten bærer den berømte indskrift: "Harald, som vandt sig al Danmark og Norge og gjorde danerne kristne." Det er det ældste kendte sted der nævner Danmark ved navn, og det øjeblik hvor det hedenske Norden officielt trådte ind i den kristne europæiske civilisation.

Runestenen er i dag UNESCO Verdensarv. Og Harald Bluetooths navn lever videre på uventet vis — Bluetooth-teknologien der forbinder vores telefoner og højttalere er opkaldt efter ham. Logoet er en kombination af hans initialer i runer: H og B.

Vejle Fjord er i dag et populært sejl- og kajakområde, og fjordbyerne langs kysten er eftertragtet som bosteder. Klimaforandringerne truer dog med at hæve vandstanden og oversvømme de lavtliggende arealer.`
  },

  // ════════════════════════════════════════════
  //  10. KOLDING
  // ════════════════════════════════════════════
  {
    id: "kolding",
    navn: "Kolding — Koldinghus",
    lat: 55.4904, lon: 9.4721,
    triggerKm: 2,
    side: "højre",
    kortSek: 45,
    langSek: 180,
    kategori: "bygning",
    kort: `Til højre ses ruinerne af Koldinghus — Danmarks bedst bevarede kongeborg fra middelalderen, rejst af Christoffer I i 1268. Borgen brændte under en dramatisk omstændighed i 1808 da spanske soldater, der var indkvarteret her som Napoleons allierede, tændte bål indendørs for at holde varmen — og brændte borgen ned. Ruinerne er bevaret og integreret i en museumsanneks. Kolding var i middelalderen grænsefort mod hertugdømmerne Slesvig og Holsten.`,
    lang: `Til højre rejser ruinerne og den delvist restaurerede Koldinghus sig over Kolding by — et af Danmarks mest dramatiske og historisk ladede bygningsværker. Borgen er fra 1268, rejst af kong Christoffer I som en kongelig residens og kontrolpost ved grænsen til hertugdømmerne Slesvig og Holsten.

Koldinghus var i middelalderen og renæssancen et af Danmarks mest benyttede kongeslottes. Christian III, der indførte reformationen i 1536, residerede her. Christian IV, den byggelystne renæssancekonge, udvidede og moderniserede borgen. Det er fra hans tid at det markante tårn stammer.

Men Koldinghus's mest dramatiske time kom i 1808. Danmark var da i alliance med Napoleon efter englændernes bombardement af København i 1807 og røveriet af den danske flåde. Spanske hjælpetropper, Napoleons allierede soldater fra den iberiske halvø, var indkvarteret på Koldinghus den kolde vinter. En aften tændte en gruppe soldater bål inde i bygningen for at holde varmen. Ilden kom ud af kontrol. Koldinghus brændte i et voldsomt inferno.

Ruinerne stod åbne i 150 år. I 1970erne begyndte en delvis restaurering, og i dag er den bevarede ruin kombineret med en moderne museumsanneks i en arkitektonisk løsning der har vundet international anerkendelse.`
  },

  // ════════════════════════════════════════════
  //  11. HADERSLEV / SØNDERJYLLAND
  // ════════════════════════════════════════════
  {
    id: "soenderjylland",
    navn: "Sønderjylland",
    lat: 55.2426, lon: 9.4898,
    triggerKm: 8,
    side: "begge",
    kortSek: 60,
    langSek: 300,
    kategori: "moderne",
    kort: `Vi er nu i Sønderjylland — den landsdel der som ingen anden bærer spor af Europas nationale kampe. Denne egn var tysk fra 1864 til 1920 og er i dag et levende eksempel på fredelig grænsedragning. Den tyske mindretal på dansk side og det danske mindretal på tysk side er internationalt anerkendt model for mindretalsbeskyttelse. Haderslev Domkirke ses i horisonten. Gravene fra Første Verdenskrigs faldne sønderjyder — tvunget ind i den tyske hær — er spredt over slagmarkerne i Frankrig og Flandern.`,
    lang: `Vi kører nu gennem Sønderjylland — en landsdel der som ingen anden i Danmark bærer sporene af de nationale kampe der formede det moderne Europa, og som i dag er et internationalt anerkendt eksempel på fredelig løsning af mindretal- og grænseproblemer.

Sønderjyllands historie er dybt forbundet med Slesvig-Holstein-spørgsmålet, der i 1800-tallets europæiske diplomati var så indviklet at kun tre mennesker sagde at forstå det: den britiske premierminister Lord Palmerston, den tyske statsmand Bismarck — og en sindssyg person.

I 1864 angreb Preussen og Østrig Danmark. Den lille danske hær kæmpede tappert, men forgæves. Danmark mistede Slesvig, Holsten og Lauenborg — en tredjedel af sit territorium og næsten halvdelen af sin befolkning. Det var en national katastrofe der satte dybe spor i den danske selvforståelse.

Under Første Verdenskrig blev 35.000 sønderjyder tvunget til at tjene i den tyske hær. De kæmpede og døde på vestfronten i Frankrig og Flandern — i krige der egentlig ikke var deres. Over 5.000 faldt. Mindesmærker for disse tvungne tyske soldater med danske hjerter er spredt over hele Sønderjylland.

Efter krigen i 1920 stemte befolkningen ved folkeafstemning om tilhørsforhold. Nordslesvig stemte dansk og blev genforenet med Danmark. Sydslesvig stemte tysk og forblev i Tyskland. Genforeningen den 15. juni 1920 er stadig en festdag i Sønderjylland.

Det tyske mindretal i Danmark og det danske mindretal i Sydslesvig er i dag internationalt anerkendt som model for fredelig sameksistens.`
  },

  // ════════════════════════════════════════════
  //  12. AABENRAA
  // ════════════════════════════════════════════
  {
    id: "aabenraa",
    navn: "Aabenraa",
    lat: 55.0447, lon: 9.4153,
    triggerKm: 3,
    side: "venstre",
    kortSek: 45,
    langSek: 180,
    kategori: "by",
    kort: `Aabenraa ved fjorden — en charmerende sønderjysk købstad der i 1800-tallet var et af Danmarks vigtigste skipperbyer. Herfra sejlede flåder af handelsskibe til hele verden, og mange aabenraa-kaptajner blev rige på søfartshandelen. Byens smukke bindingsværkshuse vidner om denne velstand. Under besættelsen 1940-45 var Aabenraa centrum for et aktivt modstandsarbejde, og den nærliggende Frøslevlejr fungerede som internationslejr for dansksindede sønderjyder.`,
    lang: `Aabenraa er en af Sønderjyllands smukkeste og mest historisk interessante købstæder. Beliggende ved bunden af Aabenraa Fjord, der skærer sig ind i landskabet mod vest, har byen haft maritime ambitioner der langt overstiger dens beskedne størrelse.

I 1800-tallets anden halvdel var Aabenraa et af Danmarks vigtigste skipperbyer. Herfra sejlede en flåde af over 100 handelsskibe til alle verdenshavne — til Middelhavet med korn, til Vestindien med gods, til Østersøen med trælast. Byens borgere investerede i skibe og sejlads, og velstanden afspejler sig i de mange velbevarede bindingsværkshuse i den gamle bykerne.

Under den tyske tid 1864-1920 var Aabenraa centrum for den tysksindede befolkning i Nordslesvig. Men der var også mange dansksindede, og konflikten mellem de to grupper prægede byens sociale liv.

Under den tyske besættelse 1940-45 fik Aabenraa en særlig rolle. Den nærliggende Frøslevlejr, bygget af tyskerne i 1944, fungerede som interneringslejr for dansksindede sønderjyder og siden for danske modstandsfolk. Over 12.000 danskere sad interneret her under krigen. Lejren er i dag museum og mindested.`
  },

  // ════════════════════════════════════════════
  //  13. PADBORG / DEN DANSK-TYSKE GRÆNSE
  // ════════════════════════════════════════════
  {
    id: "padborg_graense",
    navn: "Padborg — Den dansk-tyske grænse",
    lat: 54.8282, lon: 9.3574,
    triggerKm: 2,
    side: "begge",
    kortSek: 90,
    langSek: 360,
    kategori: "moderne",
    kort: `Vi krydser nu den dansk-tyske grænse — i dag en usynlig linje i et åbent Europa, men historisk en af kontinentets mest omstridte grænser. Padborg på dansk side, Kruså og Flensburg på tysk. Efter Brexit og under migrationskrisen 2015-16 genindførte Danmark midlertidigt grænsekontrol her. Dybbøl Mølle ligger 15 km mod øst — det er det sted der mere end noget andet definerede dansk nationalt selvbillede efter nederlaget i 1864.`,
    lang: `Vi krydser nu den dansk-tyske grænse — og det er et øjeblik der for eftertænksomme rejsende bærer en tyngde langt ud over det rutinepræget. I dag passerer vi ubesværet, måske uden at lægge mærke til det. Men denne grænselinje har i 150 år været en af Europas mest omstridte, blodige og nationalt ladede territoriale spørgsmål.

Grænsen her, trukket i 1920 efter folkeafstemningen, er resultatet af et af historiens første succesfulde forsøg på at lade befolkningerne selv afgøre deres tilhørsforhold. Den er siden blevet kaldt "den retfærdige grænse" — og i modsætning til de fleste andre europæiske grænser har den holdt uden større kontroverser.

Dybbøl, der ligger 15 kilometer mod øst, er det sted der har formet dansk nationalt selvbillede mere end noget andet enkelt slag. Den 18. april 1864 stormede preussiske og østrigske tropper de danske skanser ved Dybbøl Mølle efter en seks ugers artilleribeskydning. Danskerne kæmpede tappert men forgæves. Tabet af Dybbøl og siden nederlaget i krigen satte dybe psykologiske spor — og det er grunden til at Dybbøl den dag i dag er et nationalt mindested af første rang.

Flygtningekrisen 2015 satte grænsen igen i fokus. Hundredtusindvis af syriske, afghanske og irakiske flygtninge vandrede nordpå gennem Europa. Mange passerede netop her. I september 2015 slog Danmark til midlertidigt at genindføre grænsekontrol — og dermed udfordre Schengen-aftalens frihedsprincip. Grænsekontrollen er siden forlænget gentagne gange.

I dag er dette punkt Europas travleste grænseovergang for varebiler og lastbiler — hundredvis af lastbiler krydser hvert døgn med varer mellem Skandinavien og kontinentet.`
  },

  // ════════════════════════════════════════════
  //  14. FLENSBURG
  // ════════════════════════════════════════════
  {
    id: "flensburg",
    navn: "Flensburg",
    lat: 54.7833, lon: 9.4333,
    triggerKm: 2,
    side: "begge",
    kortSek: 60,
    langSek: 240,
    kategori: "by",
    kort: `Flensburg — den nordligste tyske by og centrum for det danske mindretal i Sydslesvig. 15.000 danskere bor her og har egne skoler, biblioteker og politiske partier. Flensburg Fjord er en smuk indskæring fra Østersøen. Byen er verdensberømt for to ting: Fejlpunktregistret for tyske bilister — "Punkte in Flensburg" er fast udtryk i tysk — og Flensburger Pilsener, der brygges her siden 1888 og distribueres i de karakteristiske patentflasker.`,
    lang: `Flensburg er en by der geografisk tilhører Tyskland men kulturelt er en hybrid der tilhører to nationer. Med 90.000 indbyggere er det Slesvig-Holstens fjerdestørste by, og den rummer en levende dansk minoritet på 15.000-20.000 mennesker.

Det danske mindretal i Sydslesvig er internationalt anerkendt som velfungerende. Sydslesvigsk Vælgerforening repræsenterer mindretallet politisk og sidder i det schleswig-holstenske Landtag i Kiel. Der er 57 danske skoler, tre gymnasier, et dansksproget dagblad, biblioteker og kulturforeninger.

Flensburg Fjord er en af de smukkeste fjorde i det nordlige Europa — et langt, smalt indsnit fra Østersøen omgivet af skovklædte bakker. Om sommeren er fjorden fyldt med sejlbåde, og de gamle hanseatiske pakhuse langs havnen er omdannet til kulturinstitutioner og restauranter.

Flensburg er i hele Tyskland synonym med to ting. For det første det centrale kørekortregister — "Punkte in Flensburg" er det faste udtryk for prikker i kørekortet, og over syv millioner tysker har registreret punkter i Flensburg-systemet. For det andet Flensburger Pilsener, der brygges her siden 1888 i de karakteristiske patentflasker med den specielle lukkemekanisme. Øllet distribueres i Tyskland uden reklamekampagner — det sælger sig selv på kvalitet og en jævn, loyal kundeskare.

Under Anden Verdenskrig var Flensburg historiens korteste "rigshovedstad." Da Hitler dræbte sig selv den 30. april 1945, flygteede den tyske regering under admiral Dönitz til Flensburg-Mürwik og forsøgte herfra i tre uger at styre et kollapsende rige. Den 23. maj 1945 anholdt britiske tropper Dönitz og hans ministre. Det Tredje Rige var endeligt ophørt med at eksistere.`
  },

  // ════════════════════════════════════════════
  //  15. SCHLESWIG / SLESVIG
  // ════════════════════════════════════════════
  {
    id: "schleswig",
    navn: "Schleswig / Slesvig",
    lat: 54.5226, lon: 9.5563,
    triggerKm: 4,
    side: "venstre",
    kortSek: 45,
    langSek: 180,
    kategori: "by",
    kort: `Til venstre i horisonten kan du skimte Slesvig — den by der gav navn til en af 1800-tallets store europæiske konflikter. Slesvig Domkirke fra 1100-tallet er en af Nordens smukkeste. Tæt ved Slesvig ligger Hedeby, vikingernes mægtigste handelsby i det nordlige Europa med op til 1500 indbyggere ca. år 900. Hedeby er i dag UNESCO Verdensarv. Slesvig er også udgangspunkt for Hærvejene — de oldgamle vandre- og trækruter der løber ned gennem Jylland til kontinentet.`,
    lang: `Slesvig — på tysk Schleswig — er en af de byer i Nordeuropa der bærer størst historisk tyngde i forhold til sin beskedne størrelse. Beliggende ved Slien, der skærer sig dybt ind fra Østersøen, har Slesvig i mere end tusind år været et knudepunkt for handel, magt og kulturmøde.

Slesvig Domkirke, der rejser sig over byens skyline, er fra 1100-tallet og er en af de fineste romansk-gotiske katedraler i det nordlige Europa. Domkirken rummer gravmælet over hertug Frederik 1. af Slesvig-Holsten, og dens interiør afspejler regionens blandede kulturarv.

Men Slesvigs vigtigste historiske monument er ikke i selve byen — det ligger et par kilometer sydøst, ved Haddeby Nor. Her lå Hedeby, den mægtigste vikingeby i det nordlige Europa. Omkring år 900 var Hedeby en blomstrende handelsby med op til 1.500 fast bosatte indbyggere — en betragtelig størrelse for sin tid. Her mødtes skandinaver, saxer, friser og slaver i handel med sølv, pelse, slaver og håndværksvarer.

Hedeby er i dag UNESCO Verdensarv og udgravningerne afslører et rigt og komplekst samfund. I 1049-50 blev Hedeby plyndret og brændt og erstattedes af Slesvig by på den modsatte bred af Slien.

Hærvejene — de oldgamle rejse- og trækruter der løber langs Jyllands rygrad fra Viborg til Slesvig og videre mod syd — havde Slesvig som naturligt mål og udgangspunkt for rejser mod kontinentet.`
  },

  // ════════════════════════════════════════════
  //  16. KIEL-KANALEN / NORD-OSTSEE-KANAL
  // ════════════════════════════════════════════
  {
    id: "kiel_kanal",
    navn: "Kiel-kanalen",
    lat: 54.3126, lon: 9.7234,
    triggerKm: 3,
    side: "begge",
    kortSek: 60,
    langSek: 240,
    kategori: "moderne",
    kort: `Vi krydser nu over Kiel-kanalen — verdens mest trafikerede kunstige vandvej med over 35.000 skibe om året. Den 98 km lange kanal forbinder Østersøen med Nordsøen og åbnede i 1895, indviet af kejser Wilhelm II. Kanalen giver skibene en genvej på 700 km i stedet for at sejle rundt om Jylland. Strategisk var kanalen afgørende for den tyske flåde i begge verdenskrige — den tyske krigsflåde kunne nu flytte sig hurtigt mellem de to have.`,
    lang: `Vi passerer nu over Kiel-kanalen — Kaiser-Wilhelm-Kanal på tysk — og under os sejler et af verdens travleste stykker kunstigt vand. Med over 35.000 skibe om året overgår Kiel-kanalen endog Panamakanalen og Suezkanalen i trafikintensitet, selv om den naturligvis er langt kortere og snævrere.

Kanalen er 98 kilometer lang og forbinder Kielerfjord ved Østersøen med Brunsbüttel ved Elbens munding i Nordsøen. Den åbnede den 21. juni 1895 og blev indviet af kejser Wilhelm II med stor pomp og ceremoni. For skibe giver kanalen en besparelse på op til 700 kilometer i forhold til at sejle rundt om Skagen og den jyske halvø.

Den strategiske motivation bag kanalen var militær. Den tyske flåde under opbygning i 1880erne og 90erne ønskede at kunne flytte krigsskibe hurtigt mellem Østersøen og Nordsøen uden at være afhængig af det farlige og omvejsfyldte ruten rundt om Jylland. Kanalen var en nøglefaktor i den tyske flådestrategi i begge verdenskrige.

Under Første Verdenskrig forsøgte den britiske Royal Navy at spærre adgangen til Kiel-kanalen som led i blokaden af Tyskland. Det mislykkedes. Under Anden Verdenskrig var kanalen et vigtigt mål for de allierede luftbombardementer, og sluseanlæggene ved Brunsbüttel og Kiel blev bombet adskillige gange.

I dag er kanalen en fredfyldt infrastruktur der letter international handel. Containerskibe, tankskibe, krydstogtskibe og lystsejlere passerer side om side.`
  },

  // ════════════════════════════════════════════
  //  17. NEUMÜNSTER
  // ════════════════════════════════════════════
  {
    id: "neumünster",
    navn: "Neumünster",
    lat: 54.0714, lon: 9.9834,
    triggerKm: 2,
    side: "begge",
    kortSek: 45,
    langSek: 150,
    kategori: "moderne",
    kort: `Neumünster — en midtjysk industriby der i 1989 spillede en overraskende rolle i den tyske genforening. Da Berlinmuren faldt den 9. november 1989, strømmede østtyskere mod vest. Transitlejren i Neumünster modtog tusindvis af østtyskere der søgte over grænsen via den tjekkiske ambassade i Prag. Neumünster var i 1800-tallet en vigtig tekstilby og er i dag centrum for Holsteins landbrug og fødevareindustri.`,
    lang: `Neumünster er ikke en by der normalt stjæler opmærksomheden på en europæisk togrejse. Men dens placering midt i Slesvig-Holstein giver den en diskret men vigtig rolle i regionens infrastruktur og industri.

I 1800-tallet var Neumünster en vigtig tekstilby. Uldspinderier og væverfabrikker tiltrak arbejdere fra hele regionen, og byen voksede markant. Tekstilindustriens tilbagegang fra 1960erne ramte Neumünster hårdt, ligesom det gik for så mange europæiske industribyer.

Neumünsters mest dramatiske historiske øjeblik kom i efteråret 1989. Da tusindvis af østtyskere søgte tilflugt på den vesttyske ambassade i Prag og siden fik tilladelse til at rejse til Vesttyskland med tog, passerede togene med flygtningene netop igennem DDR og videre til Vesttyskland. Neumünster var et af modtagestederne, og transitlejren her modtog tusindvis af mennesker i de dramatiske uger op til murens fald den 9. november 1989.

I dag er Neumünster centrum for Holsteins landbrugs- og fødevareindustri. Store svine- og kvægslagterier, mejerier og forarbejdningsvirksomheder har hjemsted her. Landbrug er Slesvig-Holsteins vigtigste erhverv, og Neumünster er regionens logistiske omdrejningspunkt.`
  },

  // ════════════════════════════════════════════
  //  18. HAMBURG
  // ════════════════════════════════════════════
  {
    id: "hamburg",
    navn: "Hamburg",
    lat: 53.5530, lon: 10.0022,
    triggerKm: 3,
    side: "begge",
    kortSek: 120,
    langSek: 480,
    kategori: "by",
    kort: `Hamburg — Tysklands portby til verden og landets næststørste by. Havnen er Europas næststørste. Speicherstadt — de røde pakhuse fra 1880erne — er UNESCO Verdensarv. Elbphilharmonie fra 2017 er Europas nyeste arkitektoniske ikon. Beatles spillede her i 1960-61 og lærte at rocke. Operation Gomorrah 1943 dræbte 42.000 civile på otte dage. Hamburg er i dag en åben, kosmopolitisk by — og Hamburgs havn kæmper med stigende konkurrence fra Rotterdam og Antwerpen.`,
    lang: `Hamburg — Tysklands portby til verden og landets næststørste by med 1,8 millioner indbyggere. Hamborg, som danskerne siger, er ikke som andre tyske byer. Den er en bystat, en Freie und Hansestadt med en selvbevidsthed og stolthed der minder om en selvstændig nation snarere end en delstat i Forbundsrepublikken. Hamburg var faktisk en selvstændig handelsrepublik i Hanseforbundet i århundreder.

Havnen til venstre er Europas næststørste efter Rotterdam. Hvert år passerer op mod 9 millioner TEU — standardcontainere — og havnen er afgørende for hele Nordeuropas handel. Men Hamburg havn kæmper i dag med at Elben er for lavvandet til de allerstørste containerskibe. Udgravning af sejlrenden er både teknisk vanskeligt og miljømæssigt kontroversielt.

Speicherstadt — "Lagerbyen" — er de karakteristiske mørkerøde pakhuse langs kanalerne i HafenCity. De blev bygget fra 1880erne som verdens absolut største lagerkompleks til kaffe, te, krydderier og orientalske tæpper fra kolonierne. I dag rummer de museer, designstudier, kontorer og Miniatur Wunderland, verdens største modeljernbane. HafenCity som helhed er Europas største byudviklingsprojekt — 157 hektar nyt bykvarter på tidligere havnearealer.

Elbphilharmonie åbnede januar 2017. Den hvide bølgeformede glasfacade der rejser sig over de gamle pakhuse kostede 789 millioner euro og var ti år forsinket, men er i dag ubestrideligt et af Europas mest beundrede arkitekturværker. Den tyske kritiker Feuilletonist Jan Zeh kaldte den "det smukkeste bygningsværk bygget i dette land siden krigen."

Beatles og Hamburg er uløseligt forbundet. John Lennon, Paul McCartney, George Harrison og Ringo Starr spillede i adskillige klubber på Reeperbahn — Kaiserkeller, Top Ten Club, Star-Club — i 1960 og 1961. De spillede syv timer om natten, fem nætter om ugen, og det var denne hammerhårde scene der formede dem til det band der siden conquerede verden.

Operation Gomorrah i juli 1943 var en af krigens mest destruktive luftoperationer. RAF og USAAF kastede 9.000 tons bomber over Hamburg i otte dage og nætter. Firestorme med temperaturer op til 800 grader hærgede bydelen Hammerbrook. 42.000 civile omkom, og 250.000 bygninger blev ødelagt. Hamburg var i ruiner.`
  },

  // ════════════════════════════════════════════
  //  19. LÜNEBURGER HEIDE
  // ════════════════════════════════════════════
  {
    id: "lueneburger_heide",
    navn: "Lüneburger Heide",
    lat: 53.1, lon: 10.1,
    triggerKm: 8,
    side: "begge",
    kortSek: 60,
    langSek: 240,
    kategori: "natur",
    kort: `Vi kører nu gennem Lüneburger Heide — lynghede, fyrreskov og birkekrat. Fra august til september blomstrer lyngen i en intens lilla farve. Under os er salt — Lüneburg var middelalderens vigtigste saltby, og de udtømte saltminer fik byen til at synke. Lüneburg synker stadig med centimeter om året. Her på Lüneburger Heide underskrev den tyske hær overgivelsen for Nordtyskland og Danmark den 4. maj 1945 i feltmarskal Montgomerys telt.`,
    lang: `Vi kører nu gennem Lüneburger Heide, og udenfor er der noget melankolsk smukt ved dette åbne, lavmælte nordtyske hedeplateau. Lyngeheden med lave birke og enebær strækker sig over 7.400 kvadratkilometer. Fra august til september blomstre lyngen i en intens lilla farve der kan ses på lang afstand og har inspireret generationer af tyske romantikere.

Under det flade landskab gemmer der sig dramatiske historier. Lüneburg, den gamle middelalterby der ligger mod øst, var i 800 år Nordeuropas vigtigste saltby. Salt var datidens guld — det bevarede kød og fisk, finansierede krige og skabte formuer. Salthandelen bragte Lüneburg i Hanseforbundet og gav borgerne råd til pragtfulde bygninger.

Men prisen for saltet var høj. I næsten 1000 år udvandt man salt fra saltkilder dybt under Lüneburg. Efterhånden som undergrunden udtømmedes, begyndte byen at synke. Lüneburg er i dag skæv på en måde der er unik i Europa — huse hælder, gulve skråner, tårne bøjer sig, og geologer måler stadig en sænkning på et par centimeter om året.

Det var her, på Lüneburger Heide, at krigsflammen sluktes for Nordtysklands og Danmarks vedkommende. Den 4. maj 1945 mødte den tyske general Hans-Georg von Friedeburg op i feltmarskal Montgomerys telt og underskrev overgivelsesdokumentet. Klokken 20:35 samme aften bragte BBC's radio nyheden til Danmark. "Danmark er befriet!" Fem år og én måned med besættelse var slut.`
  },

  // ════════════════════════════════════════════
  //  20. HANNOVER
  // ════════════════════════════════════════════
  {
    id: "hannover",
    navn: "Hannover",
    lat: 52.3759, lon: 9.7320,
    triggerKm: 3,
    side: "begge",
    kortSek: 60,
    langSek: 240,
    kategori: "by",
    kort: `Hannover — Niedersachsens hovedstad og Europas vigtigste messeby. CeBIT var i årtier verdens største it-messe. Expo 2000, den første verdensudstilling i det nye årtusind, var her med 180 nationer. Hannover var hjemby for Gottfried Wilhelm Leibniz, filosoffen og matematikeren der opfandt differentialregning (samme tid som Newton, hvilket gav anledning til en bitter prioritetsstrid). Leibniz opfandt også det binære talsystem — grundlaget for al computerteknologi.`,
    lang: `Hannover er en by der overrasker den rejsende der forventer en kedsommelig tysk provinsby. Den er Niedersachsens hovedstad, en af Nordtysklands vigtigste byer, og den bærer to verdenshistoriske arv i sig.

Gottfried Wilhelm Leibniz boede og arbejdede i Hannover fra 1676 til sin død i 1716. Han var en af oplysningstidens største universalgenier — filosof, matematiker, diplomat, historiker og opfinder på én gang. Han udviklede uafhængigt af Newton differentialregningen, hvilket gav anledning til en bitter prioritetsstrid der splittede den europæiske videnskabsverden i årtier. Men Leibniz opfandt også noget endnu mere fundamentalt: det binære talsystem. Den ide at al information kan udtrykkes med blot to symboler — 0 og 1 — er grundlaget for al moderne computerteknologi. Leibniz tænkte i 1679 på det der 250 år senere skulle forandre verden.

Hannover er Europas messeby frem for nogen anden. Hannover Messe, den store industrimesse, er verdens største af sin slags. CeBIT var i årtier verdens største it-messe. Og Expo 2000, den første verdensudstilling i det tredje årtusind, trak 40 millioner besøgende til Hannover og satte rammer for fremtidstænkning om teknologi, bæredygtighed og global sameksistens.

Under Anden Verdenskrig var Hannover et hyppigt mål for RAF's bombefly. Store dele af den historiske bykerne blev ødelagt. Genopbygningen skete hurtigt men ikke altid smukt.`
  },

  // ════════════════════════════════════════════
  //  21. MÜNSTER
  // ════════════════════════════════════════════
  {
    id: "muenster",
    navn: "Münster — Fredens by",
    lat: 51.9607, lon: 7.6261,
    triggerKm: 3,
    side: "venstre",
    kortSek: 60,
    langSek: 240,
    kategori: "by",
    kort: `Münster — "Fredens by." Det var her den Westfalske Fred blev underskrevet den 24. oktober 1648 og afsluttede Trediveårskrigen, der havde kostet op mod otte millioner europæere livet. Fredsslutningen lagde grundlaget for det moderne statssystem med suveræne nationalstater. Münster er i dag Europas cykelhovedstad — 40% af alle ture i byen foregår på cykel, og cykelparkeringen ved stationen rummer 3.300 pladser.`,
    lang: `Münster er "Fredens by" — og med god grund. Det var her, i Münsters rådhus og i den nærliggende by Osnabrück, at den Westfalske Fred blev forhandlet og underskrevet den 24. oktober 1648. Og det er svært at overvurdere denne begivenheds betydning for den verden vi lever i.

Trediveårskrigen, 1618-1648, var Europas hidtil blodigste krig. Det startede som en religionskrig mellem protestanter og katolikker i det Hellige Romerske Rige og udviklede sig til en altødelæggende konflikt der inddrog næsten alle europæiske stormagter. Visse tyske regioner mistede halvdelen af deres befolkning til krig, pest og hungersnød. I alt er estimaterne på otte millioner døde.

Den Westfalske Fred afsluttede ikke bare krigen — den omformede hele det europæiske statssystem. For første gang anerkendte fredsaftalen princippet om suveræne nationalstater der ikke måtte blande sig i hinandens indre anliggender. Det er dette princip der er grundlaget for det moderne internationale system — staters suverænitet, ikke-indblanding, diplomatisk ligeværdighed. Alt det vi tager for givet i international politik stammer fra Münster 1648.

Rådhuset i Münster, Friedenssaal — Fredsrummet — er bevaret nærmest uændret og kan besøges den dag i dag. Portrætterne af de 68 fredsforhandlere hænger stadig der.

Men Münster er i dag berømt for noget ganske andet: cykler. 40% af alle ture i Münster foregår på cykel. Det er den højeste andel i nogen by i Nordeuropa. Cykelparkeringen ved banegården rummer 3.300 pladser og er altid fyldt to.`
  },

  // ════════════════════════════════════════════
  //  22. DORTMUND
  // ════════════════════════════════════════════
  {
    id: "dortmund",
    navn: "Dortmund",
    lat: 51.5136, lon: 7.4653,
    triggerKm: 4,
    side: "begge",
    kortSek: 45,
    langSek: 180,
    kategori: "by",
    kort: `Dortmund — engang Europas stålby, i dag hjemsted for Borussia Dortmund og Signal Iduna Park, en af Europas smukkeste fodboldstadioner med Europas største fodbolstående tribune, "Die Gelbe Wand" — Den Gule Væg — med 24.000 stående tilskuere. Dortmund bryggede også øl i stor stil — Union, DAB og Dortmunder Export var store navne. I dag er Ruhrgebiet ved at genopfinde sig som teknologi- og kulturregion.`,
    lang: `Dortmund er Ruhrgebietets største by og bærer på sig historien om Europas mest dramatiske industrielle op- og nedgang.

I 1800-tallets anden halvdel voksede Dortmund eksplosivt. Kulminerne under byen og stålværkerne langs floden Emscher forvandlede en middelstor middelalderby til en industriel gigant. Dortmund blev centrum for Krupp-forsynede stålproduktion og eksporterede stål til hele verden.

Men Dortmunds identitet er i dag uløseligt forbundet med Borussia Dortmund — BVB. Klubben grundlagt i 1909 i arbejderkvarteret Borsigplatz er en af Europas mest lidenskabeligt støttede. Signal Iduna Park er hjemsted for Die Gelbe Wand — Den Gule Væg — Europas største stående fodboldtribune med plads til 24.454 tilskuere. Synden af de 80.000 fans der fylder stadion til topkampe er en af Europas mest overvældende sportsatmosfærer.

Dortmund var også Nordeuropas vigtigste ølby. Dortmunder Export, en lys lagerøl, var i 1900-tallets første halvdel verdens mest eksporterede øltype. Bryggerier som Union, DAB og Dortmunder Union eksporterede til hele verden.

I dag er Dortmund ved at genopfinde sig selv. Tech-virksomheder og logistikcentre erstatter kulminer og stålværker. Dortmund Universitetets teknologipark er en af Nordvesttysklands hurtigst voksende iværksætterklynger.`
  },

  // ════════════════════════════════════════════
  //  23. ESSEN / ZOLLVEREIN
  // ════════════════════════════════════════════
  {
    id: "essen_zollverein",
    navn: "Essen — Zollverein",
    lat: 51.4818, lon: 7.0450,
    triggerKm: 4,
    side: "venstre",
    kortSek: 60,
    langSek: 240,
    kategori: "moderne",
    kort: `Til venstre et stykke væk kan du skimte Zollverein — verdens smukkeste kulminen og UNESCO Verdensarv. Bygget i 1932 i streng Bauhaus-funktionalisme, var Zollverein engang verdens mest produktive kulminen. Den lukkede i 1986. I dag er de imponerende industrianlæg omdannet til kulturcenter, designmuseum og isskøjtebane. Essen var Europæisk Kulturhovedstad i 2010. Krupp-familien, der producerede stål og våben til to verdenskrige fra Essen, efterlod sig en hel bydel af villaer og arbejderboliger.`,
    lang: `Zollverein kulminen ved Essen er én af de mest fascinerende industrimindessteder i Europa og et eksempel på at industriel arv kan omdannes til noget smukt og meningsfuldt. Det er også et monument over Ruhrgebietets op- og nedgang.

Anlægget blev bygget i 1932 i en streng Bauhaus-funktionalisme der er betagende i sin rene geometriske klarhed. Arkitekterne Fritz Schupp og Martin Kremmer designede hele komplekset som en sammenhængende arkitektonisk enhed — kulsorteringen, løbetårnet, maskinrummet, administrationsbygningerne — alt i samme minimalistiske industrielle ånd. Zollverein var ikke bare en kulminen. Den var et statement.

I sin storhedstid var Zollverein verdens mest produktive kulminen. Op til 12.000 minearbejdere arbejdede her i tre skift, og man udvandt op til 12.000 ton kul om dagen. Men markedet forandrede sig. Billig kul fra Polen og Australien underminerede de tyske miner. Zollverein lukkede den 23. december 1986.

I stedet for at rive anlægget ned valgte man at bevare og omdanne det. I dag er Zollverein et levende kulturkompleks med designmuseum tegnet af Norman Foster, et Ruhr-museum om regionens industrielle og sociale historie, kunstinstallationer, restauranter — og om vinteren en af Nordtysklands mest populære isskøjtebaner oven på den gamle kulsortering.

UNESCO anerkendte Zollverein som verdensarv i 2001. Essen var Europæisk Kulturhovedstad i 2010 — og valgte netop Zollverein som symbol på regionens kulturelle genfødsel.`
  },

  // ════════════════════════════════════════════
  //  24. DUISBURG
  // ════════════════════════════════════════════
  {
    id: "duisburg",
    navn: "Duisburg — Rhinen møder Ruhr",
    lat: 51.4344, lon: 6.7623,
    triggerKm: 3,
    side: "venstre",
    kortSek: 45,
    langSek: 180,
    kategori: "moderne",
    kort: `Til venstre flyder Rhinen og Ruhr sammen ved Duisburg — og her ligger Europas største indlandshavn. Hvert år passerer 100 millioner ton gods. Ruhrbesættelsen i 1923 startede her da franske og belgiske tropper marcherede ind for at kontrollere kulproduktionen da Tyskland ikke betalte krigsskadeserstatningerne. Love Parade-tragedien 2010 kostede 21 mennesker livet da trængslen i en tunnel blev fatal.`,
    lang: `Duisburg er et sted der koncentrerer Ruhrgebietets hele dramatiske historie. Her mødes Rhinen og Ruhr i et bredt, brunt vandlandskab, og ved dette møde opstod Europas største indlandshavn.

Duisburg Havn er Europas absolutte indlandshavnmester. Hvert år omlades over 100 millioner ton gods her — containere, kul, korn, kemikalier, stål. Havnen er forbundet med Rhinen direkte til Rotterdam og dermed til verdenshavene, og den er et knudepunkt for gods til og fra det europæiske kontinent.

Ruhrbesættelsen 1923 startede i Duisburg. Da det krisehærgede Weimarrepublik ikke kunne betale de krigsskadeserstatninger der var pålagt ved Versaillesfreden, besluttede Frankrig og Belgien at tage sagen i egen hånd. Den 11. januar 1923 marcherede 60.000 franske og belgiske soldater ind i Ruhrgebiet for at kontrollere kulproduktionen direkte. Den tyske regering svarede med at opfordre til passiv modstand — alle arbejdere i Ruhr skulle simpelthen lægge arbejdet ned. Det kolossale tab af skatteindtægter bidrog direkte til Weimar-republikkens hyperinflation det år, og den politiske radikalisering der fulgte banede vejen for Hitlers fremkomst.

Love Parade-tragedien i Duisburg den 24. juli 2010 kostede 21 unge mennesker livet og satte dybe ar i regionens kollektive hukommelse. Den elektroniske musikfestival med over en million deltagere endte i katastrofe da trængslen i en tunnel til festivalområdet blev fatal. Panik opstod, folk faldt og blev trampet. Det er stadig Europas dødeligste musikfestivaltragedi.`
  },

  // ════════════════════════════════════════════
  //  25. DÜSSELDORF
  // ════════════════════════════════════════════
  {
    id: "duesseldorf",
    navn: "Düsseldorf",
    lat: 51.2217, lon: 6.7762,
    triggerKm: 3,
    side: "begge",
    kortSek: 45,
    langSek: 180,
    kategori: "by",
    kort: `Düsseldorf — Nordrhein-Westfalens elegante modeby ved Rhinen. Byens motto er "Schöner als Köln" — smukkere end Köln. Köln svarer altid med at Düsseldorf kun er Kölns smukkeste forstad. Rivaliseringen er legendarisk. Düsseldorf er Japans mest populære europæiske hjemby — 8.000 japanske virksomheder har kontor her. Heinrich Heine er den mest berømte søn, digteren der flugtede til Paris i eksil. Rheinpromenaden er Vesttysklands smukkeste bypromenade.`,
    lang: `Düsseldorf er én af de tyske byer der overrasker med sin elegance, velstand og internationale karakter. Beliggende ved Rhinen, med en smuk gammel bykerne og en moderne skyline der afspejler Nordrhein-Westfalens rigdom, er Düsseldorf en by der ved hvad den er.

Rivaliseringen med Köln er legendarisk og dyrkes med affektion fra begge sider. Düsseldorf kalder sig "smukkere end Köln", Köln svarer at Düsseldorf bare er "Kölns smukkeste forstad." Kölsch-øllet fra Köln må kun brygges i Köln, mens Düsseldorf svarer med Altbier. De to byer mødes hvert år i Bundesliga med et intensitet der overgår de fleste derbyopgør i Europa.

Heinrich Heine er Düsseldorfs mest berømte søn. Digteren og essayisten der levede 1797-1856 er en af den tyske litteraturs absolutte giganter — og en af dens mest problematiske, fordi han var jøde, kritiserede det tyske establishment og endte i frivilligt eksil i Paris. Hans digt "Die Loreley" er en af de mest kendte tyske sange, og hans ironiske slagfærdighed lever som citater den dag i dag.

Düsseldorf er i dag Europas japanske udpost. Op mod 8.000 japanske virksomheder har kontor eller repræsentation i Düsseldorf, og den japanske koloni i Oberkassel er en af Vesteuropas største. Japanerne kom i 1950erne og 60erne tiltrukket af byens handelsorientering, Rhinhavnen og nærheden til industrien.`
  },

  // ════════════════════════════════════════════
  //  26. KÖLN — DOM OG RHINEN
  // ════════════════════════════════════════════
  {
    id: "koeln_dom",
    navn: "Kölner Dom",
    lat: 50.9413, lon: 6.9583,
    triggerKm: 1,
    side: "højre",
    kortSek: 120,
    langSek: 420,
    kategori: "bygning",
    kort: `Til højre rejser Kölner Dom sig — 157 meter høj, 632 år under bygning (1248-1880), og fra 1880 til 1884 verdens højeste menneskeskabte struktur. De Hellige Tre Kongers relikvier gemmes her — det trak pilgrimme fra hele Europa i middelalderen. Hohenzollernbrücken over Rhinen er i dag dækket af 500.000 hængelåse. RAF's 1000-bombers-raid i 1942 ødelagde Köln, men domen overlevede. Silvesternacht 2015 på Domplads forandrede den tyske politiske debat om migration.`,
    lang: `Til højre rejser Kölner Dom sig over Rhinen i al sin overvældende gotiske pragt — 157 meter høj, med to spir der dominerer byens skyline og kan ses på lang afstand. Det er umuligt ikke at blive grebet af dette monument der mere end noget andet i Europa symboliserer den middelalderlige kristne civilisations ambitioner og tålmodighed.

Byggeriet begyndte den 15. august 1248 da ærkebiskop Konrad von Hochstaden lagde grundstenen. Motivationen var religiøs og politisk — Köln ville huse relikvierne af De Hellige Tre Konger, bragt fra Milano i 1164, og skabe Europas mægtigste valfartskirke. Pilgrimme fra hele kontinentet strømmede til.

Men byggeriet gik langsomt. I 1560 standsede arbejdet fuldstændigt, og en kran øverst på det halvfærdige søndre tårn blev i over 300 år byens vartegn. Det var romantikkens genopvækkede interesse for middelalderen og preussisk kongestøtte der satte ny gang i byggeriet i 1842. Den 15. oktober 1880 — 632 år efter grundstenens nedlæggelse — var domen færdig. Fra 1880 til 1884, i fire år, var Kölner Dom verdens højeste menneskeskabte konstruktion.

Hohenzollernbrücken, jernbanebroen du ser til venstre med sine to ridderstatuer, er i dag belagt med anslået 500.000 hængelåse — kærlighedslåse sat af par fra hele verden. Vægten er begyndt at bekymre ingeniørerne.

RAF's 1000-bombers-raid natten til den 31. maj 1942 var et vendepunkt i luftkrigen. 1046 bombefly kastede 1455 tons bomber. 600 hektar af Köln brændte. Men Kölner Dom overlevede — angiveligt fordi de britiske piloter brugte den som navigationsmærke og bevidst sparede den.

Silvesternacht 2015-16 på Domplads var en begivenhed der forandrede den tyske politiske debat. Hundredevis af kvinder blev seksuelt chikaneret og bestjålet af grupper af mænd af primært nordafrikansk oprindelse. Begivenheden kom til at definere debatten om migration og integration i de følgende år.`
  },

  // ════════════════════════════════════════════
  //  27. BONN
  // ════════════════════════════════════════════
  {
    id: "bonn",
    navn: "Bonn — Beethovens by",
    lat: 50.7374, lon: 7.0982,
    triggerKm: 2,
    side: "venstre",
    kortSek: 60,
    langSek: 240,
    kategori: "by",
    kort: `Bonn — Vesttysklands provisoriske hovedstad fra 1949 til 1990 og Ludwig van Beethovens fødeby. Beethoven blev født her den 17. december 1770 og er det mest berømte musik-geni der nogensinde levede. Han var allerede tunghør da han komponerede sine mesterværker og helt døv da han dirigerede urpremieren på 9. symfoni. Da Berlin blev genforenet i 1990, overtog Berlin rollen som hovedstad, men mange ministerier og FN-institutioner forblev i Bonn.`,
    lang: `Bonn er en by med to store historier. Den ene handler om et musikgeni der overvandt det umulige. Den anden om et demokrati der voksede frem af ruinerne.

Ludwig van Beethoven blev født i Bonn den 17. december 1770 som søn af en hofmusiker. Hans talent var åbenbart tidligt, men hans barndom var ikke lykkelig — hans far var alkoholiker der forsøgte at fremstille ham som et nyt Mozartwunderkind. I 1792, 21 år gammel, rejste Beethoven til Wien og vendte aldrig tilbage til Bonn.

I Wien skabte han nogle af musikhistoriens mest centrale værker — Måneskinssonaten, Waldstein-sonaten, Fidelio-operaen, Eroica-symfonien dedikeret til Napoleon (og siden slettet da Napoleon kronede sig selv til kejser). Men tragedien lurede. Fra slutningen af 1790erne begyndte han at miste hørelsen. I 1802 var han så fortvivlet at han overvejede selvmord — han beskrev det i det berørende Heiligenstadt-testamente.

Men Beethoven opgav ikke. Han blev ved med at komponere mens hørelsen svandt. Da han dirigerede urpremieren på den 9. symfoni med det triumfale "Ode til Glæde" i april 1824, var han fuldstændig døv. Tilskuerne rejste sig i stormende bifald — han vendte sig ikke om, for han hørte ingenting. En solist måtte trække ham rundt for at vise ham publikums reaktion. Han brød grædende sammen.

Bonn blev Vesttysklands "provisoriske" hovedstad i 1949 — valgt netop fordi den var ubetydelig nok til ikke at signalere permanens. I 40 år styrede Forbundsrepublikken herfra. Da muren faldt i 1989 og genforeningen kom i 1990, overtog Berlin gradvist rollen, men mange ministerier og FN-institutioner forblev. Bonn er i dag en smuk, rolig universitetsby ved Rhinen.`
  },

  // ════════════════════════════════════════════
  //  28. AACHEN
  // ════════════════════════════════════════════
  {
    id: "aachen",
    navn: "Aachen — Karl den Stores by",
    lat: 50.7753, lon: 6.0839,
    triggerKm: 3,
    side: "højre",
    kortSek: 90,
    langSek: 360,
    kategori: "by",
    kort: `Aachen — Karl den Stores hovedstad og det sted der mere end noget andet kan kalde sig det europæiske fællesskabs vugge. Aachener Dom fra 796 er UNESCO Verdensarv og Vesteuropas ældste katedral i fortsat brug. Karl den Store er begravet her. Karlsprisen uddeles hvert år til den person der har gjort mest for europæisk sammenhold. I 1944 var Aachen den første tyske by de allierede erobrede. Aachen Universitet RWTH er et af Europas største tekniske universiteter.`,
    lang: `Aachen er én af de byer i Europa der med rette kan kalde sig det europæiske fællesskabs vugge og åndelige centrum. Ingen anden by kan bryste sig af Karl den Stores personlige tilknytning på denne måde.

Karl den Store — Carolus Magnus, Karl der Große — regerede et rige der strakte sig fra Atlanterhavet til Elben, fra Nordsøen til Middelhavet. Han er den person der mere end nogen anden skabte det middelalderlige Europa som kulturel og politisk enhed. Hans administration, hans støtte til kirken og uddannelse, hans standardisering af mål og mønt — alt dette lagde grundlaget for det Europa vi kender.

Julen år 800 kronede pave Leo III Karl til "Romernes Kejser" i Sankt Peters Basilika i Rom. Det var et epochemarkerende øjeblik — Vestens kejserdømme var genopstået 324 år efter Romerrigets fald. Karl selv sagde bagefter at han ikke vidste at det ville ske den dag — men det troede ingen på.

Aachener Dom, påbegyndt i 796, er det sted Karl den Store valgte som sin hofkirke og gravkirke. Den otte-kantede Karolingiske Oktagon er det originale kapel, og her sidder man i 1200 år gammel europæisk historie. Karl den Stores tron i anden sal er bevaret. Domen er UNESCO Verdensarv.

Karlsprisen — Charlemagneprisen — uddeles hvert år siden 1950 til den person der har gjort mest for europæisk integration. Konrad Adenauer, Winston Churchill, Jean Monnet, Helmut Schmidt, François Mitterrand og Helmut Kohl har fået den. Emmanuel Macron modtog den i 2018 efter sin pro-europæiske lanceringsstale i Sorbonne.

Aachen Universitet RWTH (Rheinisch-Westfälische Technische Hochschule) er et af Europas mest prestiefulde tekniske universiteter med 45.000 studerende. Her uddannes ingeniørerne der designer fremtidens biler, processorer og energisystemer.`
  },

  // ════════════════════════════════════════════
  //  29. LIÈGE
  // ════════════════════════════════════════════
  {
    id: "liege",
    navn: "Liège — Maas-byen",
    lat: 50.6326, lon: 5.5797,
    triggerKm: 3,
    side: "begge",
    kortSek: 60,
    langSek: 300,
    kategori: "by",
    kort: `Liège ved Maas-floden — en belgisk industriby med en dramatisk krigshistorie. I august 1914 holdt belgiske forter Liège i 12 afgørende dage og reddede måske Frankrig. Liège-Guillemins station er designet af Santiago Calatrava og er et arkitektonisk mesterværk. Stormfloden i juli 2021 oversvømmede Liège-regionen katastrofalt og dræbte 36 mennesker — klimaforandringernes brutalitet demonstreret midt i hjertet af Europa.`,
    lang: `Liège er en belgisk by der bærer en fortid af industriel stolthed, dramatisk krigshistorie og nylige naturkatastrofer. Beliggende ved Maas, i det punkt hvor floden skærer sig igennem de valonske bakker, har Liège altid været et strategisk punkt.

I august 1914 gennemførte den tyske hær Schlieffen-planen — det store sving gennem Belgien for at omgå den franske forsvarslinje og nå Paris på seks uger. Planen forudsatte at Belgien ikke ville modstå. Det tog man alvorligt fejl i.

De belgiske forter ved Liège, bygget af ingeniørgeniet Henri Alexis Brialmont i 1880erne, var ringe af stærkt armerede betonfæstninger der kontrollerede alle indfaldsveje. Fra den 5. august 1914 holdt den belgiske garnison under General Gérard Leman de tyske angreb tilbage i tolv dage. I disse tolv dage mobiliserede Frankrig sine reserver, landede britiske tropper i Frankrig, og den russiske hær begyndte at presse fra øst.

Schlieffen-planens tidsplan brød fuldstændig sammen. I stedet for en seksugers krig kom fire år med skyttegravsskrig og ti millioner døde. Ingen ved hvad der ville være sket hvis Liège var faldet med det samme — men man kan forestille sig.

Liège-Guillemins station, åbnet i 2009 og designet af den spanske arkitekt Santiago Calatrava, er en af Europas mest beundrede moderne stationsbygninger. Den hvide stålkonstruktion med det svungne tag er funktionel og smuk på samme tid.

Stormfloden i juli 2021 var en chokerende påmindelse om klimaforandringernes konsekvenser. 200 mm regn på to dage fik Maas og dens bifloder til at gå over bredderne som ikke set i historisk tid. 36 mennesker omkom i Belgien, og tusindvis mistede hjem og ejendele. Det er begivenheder som disse der giver abstrakte klimaadvarsler et ansigt.`
  },

  // ════════════════════════════════════════════
  //  30. SPA OG ARDENNERNE NORD
  // ════════════════════════════════════════════
  {
    id: "spa",
    navn: "Spa — Verdens ældste kurby",
    lat: 50.4924, lon: 5.8626,
    triggerKm: 8,
    side: "højre",
    kortSek: 45,
    langSek: 180,
    kategori: "by",
    kort: `Mod højre i Ardennerbjergene ligger Spa — verdens ældste kurby, hvis navn er blevet et universelt begreb for luksus og velvære. Siden 1300-tallet har kongelige og aristokrater valfartede hertil for de mineralholdige kilder. Peter den Store besøgte Spa 1717. Navnet "spa" er i dag synonym med wellnesscentre verden over. Circuit de Spa-Francorchamps, 10 km fra byen, er en af Formel 1's smukkeste og farligste baner med det berygtede sving Eau Rouge.`,
    lang: `Ordet "spa" er i dag et globalt begreb for wellness, afslapning og luksusbehandlinger. Men få der bruger ordet ved at det stammer fra en lille belgisk bjergby i Ardennerne.

Spa har haft sit navn siden 1300-tallet. De jernholdige mineralkilder i området, der første gang nævnes som kur i 1326, tiltrak hurtigt aristokratiet fra hele Europa. Vandets jernindhold og naturlige kulsyre — "Pouhon" som det kaldtes — hjalp mod lammelse, gigt og "nervøse sygdomme," hvilket i 1700-tallets sprogbrug dækkede over alt fra depression til kædsomhed.

Spa's storhedstid var 1600- og 1700-tallet. Det engelske parlament forsøgte at regulere eksporten af vand fra Spa — for meget af det forsvandt til England, mente man. Peter den Store besøgte Spa i 1717 og drak kildernes vand i store mængder. Karl II af England søgte kur her. Det var her begrebet "casino" første gang formelt brugte i Europa.

Efterhånden bredte betegnelsen "spa" sig som generisk term for badeanstalter og wellnesssteder. I dag er "spa" et ord i over 50 sprog med i alt samme betydning — afslapning og velvære. Alt fra et lille hulmønter i Kina til en luksusresort på Maldiverne.

Circuit de Spa-Francorchamps, 10 kilometer fra byen, er Formel 1's måske smukkeste og mest respektindgydende bane. Det berygtede Eau Rouge-sving, hvor racerbilerne med ufattelig hastighed fyker over en bakketop, er et af motorsportens ikoniske steder. Mange fører anser Spa for verdens bedste racerbane.`
  },

  // ════════════════════════════════════════════
  //  31. BASTOGNE
  // ════════════════════════════════════════════
  {
    id: "bastogne",
    navn: "Bastogne — NUTS!",
    lat: 50.0025, lon: 5.7206,
    triggerKm: 15,
    side: "venstre",
    kortSek: 60,
    langSek: 240,
    kategori: "slag",
    kort: `Mod vest i Ardennerne, 15 km fra ruten, ligger Bastogne — symbol på amerikanernes modstand under Ardenneroffensiven december 1944. Da den tyske hær omringede den 101. luftbårne division, krævede General von Lüttwitz overgivelse. Den amerikanske general McAuliffe svarede med et enkelt ord: "NUTS!" — skrub af. Bastogne holdt. Det var Hitlers sidste desperate offensiv og kostede 80.000 amerikanere livet. Mardasson Memorial ved Bastogne er et af de smukkeste krigsmindesmærker i Europa.`,
    lang: `Bastogne er et navn der i Amerika resonerer med samme styrke som Thermopylæ i Grækenland eller Trafalgar i England. Det er symbolet på ubrydelig modstandsvilje.

Ardenneroffensiven — "Battle of the Bulge" på engelsk — begyndte den 16. december 1944 og overraskede de allierede fuldstændigt. 200.000 tyske soldater med 600 kampvogne slog igennem i en 130 kilometer bred front. Det var Hitlers desperation gjort til krigsplan — et forsøg på at splitte de britiske og amerikanske hære og nå Antwerpen, den allierede forsyningshavn.

Bastogne var et vejknudepunkt af strategisk betydning. Den 101. amerikanske luftbårne division — "The Screaming Eagles" — blev beordret til at besætte og holde byen. Da de ankom den 19. december, var de omringet af tyske styrker. Ammunition, mad og medicin slap op. Det var december og skærende koldt. Himlen var overskyet og umuliggjorde luftforsyning.

Den 22. december sendte den tyske general Heinrich von Lüttwitz en formel note til den amerikanske kommandant og krævede overgivelse for at undgå "total annihilation." Den 42-årige general Anthony McAuliffe læste noten, skrattede og svarede med et enkelt ord: "NUTS!"

Hans stabsofficer måtte forklare de forvirrede tyske parlamentærer hvad det betød. "Det er en negation. Med andre ord: Jeres tilbud er blankt afvist."

Bastogne holdt. Den 26. december brød General Pattons 3. armé igennem og undsatte byen. Offensiven var mislykket. De allierede tabte over 80.000 soldater — døde, sårede og fangne — men holdt. Det var Nazitysklands sidste store offensiv.

Mardasson Memorial ved Bastogne, en femkantet stjerneformet monument med navnene på de 76.890 amerikanere der kæmpede og faldt i Ardennerne, er et af de smukkeste og mest gribende krigsmindesmærker i Europa.`
  },

  // ════════════════════════════════════════════
  //  32. NAMUR / MAAS-DALEN
  // ════════════════════════════════════════════
  {
    id: "namur",
    navn: "Namur — Belgiens hjerte",
    lat: 50.4660, lon: 4.8674,
    triggerKm: 5,
    side: "venstre",
    kortSek: 45,
    langSek: 180,
    kategori: "by",
    kort: `Namur ved sammenløbet af Maas og Sambre — Belgiens geografiske centrum og valonsk hovedstad. Citadellet over byen er en af de bedst bevarede militærkonstruktioner i Belgien, bygget og ombygget af burgunderne, spanierne, franskmændene og hollænderne. Namur var et knudepunkt i næsten alle europæiske krige fra 1400-tallet til 1940. I dag er byen centrum for Valloniens politiske og kulturelle liv.`,
    lang: `Namur er en by der synes skabt til at forstå det belgiske og det europæiske. Beliggende præcis ved sammenløbet af Maas og Sambre, med et imponerende citadel der dominerer de to floders sammenstød, er Namur et geografisk og historisk centrum.

Citadellet over Namur er en af de mest blandede militærkonstruktioner i Belgien — og det er bevidst formuleret. Namur har i fire århundreder tilhørt og været belejret af stort set alle europæiske stormagter der nogen sinde har haft interesser i regionen. Burgunderne befæstede det i 1400-tallet. Spanierne, der regerede Nederlandene, ombyggede det i 1500-1600-tallet. Franskmændene under Vauban, Ludvig XIV's berømte fæstningsingeniør, revolutionerede anlægget i 1700-tallet. Hollænderne satte deres præg. Englænderne under Wellington brugte det under Napoleonskrigene.

Namur var simpelthen det punkt man måtte kontrollere for at behærske Belgien. Den der holdt Namur kontrollerede kommunikationen mellem nord og syd, øst og vest.

I dag er Namur Valloniens politiske og kulturelle centrum. Vallonien, den fransktalende del af Belgien syd for sproggrænsen, har sit regionale parlament og sine institutioner her. Det belgiske sprog- og kulturduale stridigheder er en vedvarende kilde til politisk krise i landet, og Namur er på mange måder valoniernes svar på flamingernes Brugge.`
  },

  // ════════════════════════════════════════════
  //  33. GRÆNSEN BELGIEN / FRANKRIG
  // ════════════════════════════════════════════
  {
    id: "belgien_frankrig_graense",
    navn: "Grænsen Belgien–Frankrig",
    lat: 49.8748, lon: 4.1582,
    triggerKm: 3,
    side: "begge",
    kortSek: 45,
    langSek: 180,
    kategori: "moderne",
    kort: `Vi krydser nu grænsen mellem Belgien og Frankrig — en grænse der i dag er fuldstændig usynlig i det åbne Schengen-Europa, men som historisk var en af de mest omstridte i verden. Westfrontens skyttegrave fra Første Verdenskrig løb præcis langs denne grænse. Under hele krigen lå den tyske hær med Frankrig besat og Belgien besat til grænsen. Gravene fra de millioner der faldt her er overalt i dette landsskab.`,
    lang: `Vi passerer nu den belgisk-franske grænse og befinder os i et af Europas historisk mest ladede grænselandskaber. I dag er der intet at se — ingen skranke, ingen vogter, ingen markering bortset fra måske et lille skilt. Schengen-aftalen fra 1985 og i kraft fra 1995 afskaffede i praksis de indre europæiske grænser.

Men det kræver kun lidt fantasi at forestille sig hvad dette terræn bærer på sig.

Den 4. august 1914 krydser den tyske hær den belgiske grænse. Tre uger efter er Belgien besat og tyske tropper er ved Marne nord for Paris. Den franske hær og de britiske tropper modsætter sig. Fronten stabiliserer sig. I det næste fire år graver to millioner soldater sig ned i skyttegrave der løber fra Nordsøen til den schweiziske grænse — og mange af disse grave løber præcis igennem dette landsskab vi kigger ud på.

Det er svært at forestille sig det nu. De bølgende marker med hvede og solsikker, de rolige landsbykirker, de fredelige landeveje. Men under os, under pløjelaget, er der stadig granater, patronhylstre og menneskeknogler. Hvert forår pløjer franske og belgiske bønder knogler op fra markerne. Sapeurs — genierkorps specialiseret i eksplosivrydning — fjerner stadig hvert år hundredvis af ikke-eksploderede granater fra Første Verdenskrig.

Over 10 millioner soldater faldt i Første Verdenskrig. En uforholdsmæssig stor del af dem i det landsskab vi nu passerer.`
  },

  // ════════════════════════════════════════════
  //  34. LAON OG DE PICARDIEBAKKER
  // ════════════════════════════════════════════
  {
    id: "laon",
    navn: "Laon — Katedralstaden på klippen",
    lat: 49.5638, lon: 3.6248,
    triggerKm: 6,
    side: "venstre",
    kortSek: 45,
    langSek: 180,
    kategori: "bygning",
    kort: `Til venstre mod nord kan du skimte Laon — en middelalderby der tronker på en markant klippe 100 meter over sletten. Laons gotiske katedral fra 1160 er en af Frankrigs ældste og påvirkede direkte udformningen af Notre-Dame de Paris. Oksernes tårne med de udskårne oksehoveder fejrer de dyr der trak materialet op ad klippen under byggeriet. Under Første Verdenskrig var Laon centrum for den tyske besættelse af Nordfrankrig.`,
    lang: `Laon er en af de franske middelaldersbyer der har bevaret sin karakter på en måde der er næsten mirakuløs. Beliggende på en isoleret klippeknold der rejser sig 100 meter over den omgivende Picardie-slette, er Laon synlig på lang afstand og har altid haft en naturlig strategisk fordel.

Laons gotiske katedral, Notre-Dame de Laon, er fra 1160 og er en af Frankrigs ældste gotiske katedraler. Den er teknisk og kunstnerisk en milepæl — det var her de gotiske arkitekter for første gang eksperimenterede med de konstruktioner der siden definerede stilen. Notre-Dame de Paris er direkte inspireret af Laon.

Det mest charmerende ved katedralen er okserne. De 16 udskårne okser der pryider tårnene er en hyldest til de dyr der i årevis trak de tunge sten op ad klippen til bygningspladsen. De er usædvanlige i gotisk arkitektur — normalt afbildes helgener og engle, ikke arbejdsdyr. Men arkitekterne i Laon ville ære de sande bygmestre.

Under Første Verdenskrig besatte den tyske hær Laon fra 1914 til 1918. Laon var centrum for den tyske administration af de besatte franske territorier — et parallelt Frankrig under tysk kontrol. Da krigen sluttede i november 1918 og de tyske tropper trak sig ud, var store dele af Nordfrankrig systematisk plyndret for maskiner, råvarer og kunstgenstande.`
  },

  // ════════════════════════════════════════════
  //  35. REIMS
  // ════════════════════════════════════════════
  {
    id: "reims",
    navn: "Reims — Kroningsbyen",
    lat: 49.2583, lon: 4.0317,
    triggerKm: 8,
    side: "højre",
    kortSek: 90,
    langSek: 360,
    kategori: "by",
    kort: `Til højre skimter du Reims — Frankrigs kroningskatedral, champagnens by og stedet for Tysklands overgivelse i 1945. Notre-Dame de Reims fra 1211 er kroningskirke for næsten alle franske konger siden Clovis i 496. Joan of Arc eskorterede Karl VII til kroning her i 1429. Under Første Verdenskrig blev katedralen nærmest totalt ødelagt. Den 7. maj 1945 underskrev tyske generaler Tysklands betingelsesløse overgivelse i Reims. Champagnehusene Taittinger og Ruinart lagrer millioner af flasker i kridtunderjorden.`,
    lang: `Reims er en af de franske byer som det er svært at overvurdere. Her er Frankrig i sin mest koncentrerede, helligste og stolteste form — kongerige, kirke, champagne og krigshistorie samlet på ét sted.

Notre-Dame de Reims, påbegyndt i 1211, er en af den franske gotiks absolutte mesterværker. Men dens betydning handler ikke kun om arkitektur. Siden Klodvig — Clovis — den første frankiske kong lod sig døbe her i 496, er næsten alle franske konger kronet i Reims. Kroningsritualet med den hellige olie, legende fra den hellige ampel bragt af en due fra himlen ifølge traditionen, var afgørende for at legitimere den franske kongemagt som guddommeligt sanktioneret.

Joan of Arc er uløseligt forbundet med Reims. I 1429, under Hundredårskrigen, ledede hun den franske hær til sejr ved Orléans. Dernæst eskorterede den unge bondepige fra Orléans kronprinsen Karl gennem fjendtligt territorium for at nå frem til Reims, hvor han den 17. juli 1429 blev kronet som Karl VII. Det var hendes mission. Næste år blev hun fanget og brændt som heks i Rouen.

Første Verdenskrig var en katastrofe for Reims. Fra september 1914 stod den tyske frontlinje kun få kilometer fra byen, og i fire år beskød tysk artilleri systematisk Reims og katedralen. En tysk kaptajn i sin dagbog: "Vi skyder på katedralen fordi franskmændene bruger tårnet som observationspost." Det er sandsynligvis sandt — men forklaringen er aldrig tilgivet i Frankrig.

Den 7. maj 1945, klokken 02:41, underskrev den tyske general Alfred Jodl Tysklands betingelsesløse overgivelse i et rødt skolebygning i Reims — Eisenhowers hovedkvarter. Krigen i Europa var officielt slut. Stalin insisterede dog på en ceremoniel gentagelse i Berlin natten til den 9. maj — og det er grunden til at V-E Day fejres den 8. maj i Vest og den 9. maj i Rusland og Østeuropa.

Champagneregionen under Reims rummer en labyrint af kridttunneller — "crayères" — hvor champagnehusene lagrer millioner af flasker. Taittinger, Ruinart (det ældste champagnehus i verden, grundlagt 1729), og Mumm er alle her. Champagne-Ardenne er UNESCO Verdensarv.`
  },

  // ════════════════════════════════════════════
  //  36. ÉPERNAY — CHAMPAGNENS HOVEDSTAD
  // ════════════════════════════════════════════
  {
    id: "epernay",
    navn: "Épernay — Champagnens by",
    lat: 49.0400, lon: 3.9597,
    triggerKm: 5,
    side: "begge",
    kortSek: 45,
    langSek: 180,
    kategori: "by",
    kort: `Vi passerer tæt forbi Épernay — champagnens udiskutable hovedstad. Avenue de Champagne er verdens rigeste gade målt på underlager: under den 1,5 km lange avenue ligger 200 millioner flasker champagne i kridtunderjorden. Her har Moët & Chandon, Perrier-Jouët og Pol Roger deres kældre. Dom Pérignon var munk i klostret ved Épernay der ifølge legenden opdagede champagnemetoden. Han råbte angiveligt til sine brødre: "Brødre, kom hurtigt, jeg drikker stjernerne!"`,
    lang: `Épernay er en rolig provins by der ikke umiddelbart signalerer ridom. Men under gaderne gemmer sig en af verdens mest ekstravagante undergrunde.

Avenue de Champagne, der løber fra bycentrum mod øst, er ifølge Napoleons III's samtidige verdens rigeste gade — og det er ikke et billede, det er bogstaveligt. Under de 1,5 kilometer af alléen, under de elegante 1800-tals facader, ligger i kridtunderjorden estimeret 200 millioner flasker champagne. Moët & Chandon, Perrier-Jouët, Pol Roger, Mercier — alle med deres kældre direkte under gaden.

Champagnemetoden — méthode champenoise — kræver at vinen gennemgår sin anden gæring på flasken. Det er dét der skaber boblerne. Processen tager år. Flaskerne vendes regelmæssigt for at samle gærrester i halsen. Og kridtundergrunden ved Épernay er perfekt — konstant temperatur på 10-12 grader, konstant fugtighed, mørke. Naturens eget vinkælder.

Dom Pérignon, benediktinermunk ved abbediet Hautvillers tæt ved Épernay, er legendarisk forbundet med champagnens opdagelse. Historien siger at han i 1688 smagte en vin der begyndte at boble og råbte til sine brødre: "Brødre, kom hurtigt, jeg drikker stjernerne!" Det er sikkert en legende — men Moët & Chandon opkaldte sit prestigechampagne efter ham, og i dag er Dom Pérignon et af verdens mest kendte luksusbrandsnavne.

Under Første Verdenskrig nåede den tyske front til kort afstand fra Épernay. Champagnehusene evakuerede dele af lagrene og gemte flasker bag murede vægge i kældrene. Det lykkedes. Det meste overlevede.`
  },

  // ════════════════════════════════════════════
  //  37. MARNE-FLODEN
  // ════════════════════════════════════════════
  {
    id: "marne",
    navn: "Marne-floden",
    lat: 48.9500, lon: 3.5000,
    triggerKm: 5,
    side: "venstre",
    kortSek: 60,
    langSek: 240,
    kategori: "slag",
    kort: `Vi krydser Marne-floden — og med den et af Første Verdenskrigs mest afgørende slagsteder. Første Slag ved Marne i september 1914 stoppede den tyske march mod Paris — 600 parisiske taxaer kørte franske reservesoldater til fronten. Det anden Slag ved Marne i juli 1918 vendte hele krigens gang. Château-Thierry lidt ned ad floden var det første sted amerikanske tropper gik i kamp mod tyske styrker i 1918. Marne-kanalen er i dag en populær sejl- og kanorute.`,
    lang: `Marne-floden er en relativt beskeden flod der bugter sig roligt gennem det champagnske landskab. Men den bærer to af Første Verdenskrigs absolut mest afgørende slag i sit navn — og dermed på sit vis verdenshistoriens gang.

Første Slag ved Marne fandt sted den 5.-12. september 1914. Den tyske Schlieffen-plan krævede at Frankrig nedkæmpes på seks uger. Den tyske hær havde nået Marne, kun 40 kilometer fra Paris. Frankrig syntes på randen af kollaps.

General Joseph Joffre samlede sine spredte tropper til et modangreb mod den tyske flanke. Det kritiske øjeblik kom da den tyske 1. og 2. arme kom ud af koordination og skabte et hul i fronten. Britiske og franske tropper pressede ind i hullet.

Og her kommer taxilegenden. General Joseph Gallieni, militærguvernøren i Paris, manglede transport til at flytte reservesoldater til fronten. Han rekvirerede simpelthen alle ledige taxaer i Paris — ca. 600 Renault AG'er. I løbet af natten den 6.-7. september kørte de to ture med i alt 6.000 soldater. Taxierne er sandsynligvis ikke afgørende i sig selv, men de er et vidunderligt symbol på Frankrigs fortvivlede improvisation.

Den tyske hær trak sig tilbage. Schlieffen-planens tidsplan var slået fejl. I stedet for en seksugers krig kom fire år.

Andet Slag ved Marne i juli 1918 var det endelige vendepunkt. Den 15. juli lancerede den tyske hær sit sidste store offensiv. Den 18. juli slog franskmændene og amerikanerne tilbage. Den tyske hær begyndte et tilbagetog den aldrig vendte fra. Fire måneder efter var krigen slut.

I dag flyder Marne fredeligt mod Seine. Langs floden er der campingpladser og kanolejere. Det er svært at tro at denne rolige flod engang blev farvet rød.`
  },

  // ════════════════════════════════════════════
  //  38. MEAUX
  // ════════════════════════════════════════════
  {
    id: "meaux",
    navn: "Meaux — Brie-ostens hjemby",
    lat: 48.9600, lon: 2.8800,
    triggerKm: 5,
    side: "højre",
    kortSek: 30,
    langSek: 120,
    kategori: "by",
    kort: `Meaux — en gammel bispeby ved Marne der er indgået i kulinarisk historie som hjemby for Brie de Meaux, "ostenes dronning." Napoleon forbandt sig personlig med osten. Meaux Domkirke fra 1200-tallet er en smuk gotisk katedral. Ved Vienna-kongressen i 1815 erklærede Talleyrand Brie de Meaux til "ostenes konge" i et diplomatisk spil der handler mere om fransk gastronomi-nationalisme end geopolitik.`,
    lang: `Meaux er en rolig markedsby ved Marne der umiddelbart ikke synes at byde på verdenshistorisk drama. Men Meaux har sit helt eget kapitel i den franske nationale selvforståelse — og det handler om ost.

Brie de Meaux er en af Frankrigs mest ærede oste og bærer AOC — Appellation d'Origine Contrôlée — beskyttelse, der betyder at den kun må produceres i et bestemt geografisk område omkring Meaux. Den cremede, hvide, bløde ost med den karakteristiske hvide skimmelsvamp er produceret i denne region i mindst 800 år.

Napoleon var personlig fan. Under en diplomatisk middag angiveligt ca. 1815 kommenterede han at Brie de Meaux var den eneste ost der aldrig skuffede ham, selv under felttogene.

Den mest berømte episode knyttede sig til Wienerkongressen i 1815, da Europas ledere mødtes for at omtegne kontinentet efter Napoleons fald. Den franske diplomat Charles-Maurice de Talleyrand, som var mester i at manøvrere det besejrede Frankrig til hæderfulde vilkår, organiserede et ostevalg. Repræsentanter for de deltagende nationer bragte oste fra deres hjemlande, og Talleyrand præsenterede Brie de Meaux. Dommerne erklærede den til "ostenes dronning" — "la reine des fromages."

Det er en god historie. Den er muligvis apokryfisk. Men den illustrerer det franske syn på gastronomi som statsmandskunst.`
  },

  // ════════════════════════════════════════════
  //  39. SEINE-SAINT-DENIS / PARIS FORSTÆDER
  // ════════════════════════════════════════════
  {
    id: "seine_saint_denis",
    navn: "Seine-Saint-Denis — Paris forstæder",
    lat: 48.9100, lon: 2.4000,
    triggerKm: 5,
    side: "begge",
    kortSek: 45,
    langSek: 180,
    kategori: "moderne",
    kort: `Vi nærmer os Paris og kører nu gennem Seine-Saint-Denis — Frankrigs mest mangfoldige og socialt udfordrede department. Her bor op mod 1,6 millioner mennesker fra 180 nationer. Banlieue-urolighederne i 2005 startede i Clichy-sous-Bois her og spredte sig til hele Frankrig i tre uger med bilafbrændinger. Paris 2024 OL havde Stade de France her som center. Saint-Denis Basilika rummer alle franske kongers grave fra Dagobert til Louis XVIII.`,
    lang: `Vi kører nu ind i Paris storbyregion og passerer Seine-Saint-Denis — département 93 i det franske system, og ét af de mest fascinerende og komplekse sociale laboratorier i Europa.

Seine-Saint-Denis rummer 1,6 millioner mennesker fra ca. 180 nationer. Det er et af Frankrigs fattigste og mest socialt udfordrede departementer, med høj arbejdsløshed, ringe uddannelsesniveau og boliger der ikke svarer til behovene. Det er også her Frankrig konfronteres med sit postkoloniale selv — en stor del af befolkningen stammer fra Marokko, Algeriet, Tunesien og subsaharisk Afrika.

Banlieue-urolighederne der begyndte i Clichy-sous-Bois den 27. oktober 2005 var en eksplosion der kom men ikke overraskede de der kendte virkeligheden i disse forstæder. To unge mænd — Zyed Benna og Bouna Traoré — flygtede fra politiet og gemte sig i et elværk. De døde af elektrisk stød. I tre uger derefter brændte biler i Seine-Saint-Denis og siden i hele Frankrig. Over 9.000 biler og offentlige bygninger brændte. Regeringen erklærede undtagelsestilstand.

Paris 2024 Sommer-OL placerede Stade de France — Frankrigs nationalstadion, kapacitet 80.000 — og en række venues i Seine-Saint-Denis. Det var en bevidst politisk beslutning om at placere olympisk stolthed i et marginaliseret område.

Saint-Denis Basilika, det sted vi passerer nu, er Frankrigs kongelige gravkirke. Siden Dagobert I i 600-tallet er praktisk talt alle franske konger begravet her. Marie Antoinette, Louis XVI, Louis XVIII — alle hviler her.`
  },

  // ════════════════════════════════════════════
  //  40. SACRÉ-CŒUR / MONTMARTRE
  // ════════════════════════════════════════════
  {
    id: "sacre_coeur",
    navn: "Sacré-Cœur og Montmartre",
    lat: 48.8867, lon: 2.3431,
    triggerKm: 3,
    side: "højre",
    kortSek: 45,
    langSek: 180,
    kategori: "bygning",
    kort: `Til højre, på Montmartres hvide bakke over Paris, ses Sacré-Cœur — den hvide byzantinsk-romanske basilika der har domineret Paris' nordlige horisont siden 1914. Sacré-Cœur er et monument over et nationalt traume — den franske ydmygelse i 1870-71 under den preussiske krig og Paris-Kommunen. Montmartre var i begyndelsen af 1900-tallet Europas kunstneriske centrum — her boede og arbejdede Picasso, Modigliani, Toulouse-Lautrec og Utrillo. Moulin Rouge ligger i foden af bakken.`,
    lang: `Til højre, der hvor Paris' nordlige forstæder stiger op mod den 130 meter høje Montmartrebutte, hvid og majestætisk, hviler Sacré-Cœur Basilika. Den er set fra afstand et af de mest karakteristiske elementer i Paris' silhuet.

Sacré-Cœur er et monument over et nationalt traume. I 1870-71 led Frankrig en ydmygende nederlaget til Preussen — Paris var belejret i fire måneder, Frankrig mistede Alsace-Lorraine, og en preussisk sejrsparade gik ad Champs-Élysées. Umiddelbart derefter opstod Paris-Kommunen, det radikale socialistiske selvstyreeksperiment der i 72 dage kontrollerede Paris, inden den franske hær slog det ned i en blodig uge der kostede 10.000 kommunarders liv.

Sacré-Cœur var fromme borgerlige franskmænds forsonende offergave til Gud for Frankrigs synder — det er den officielle motivation, og den er kontroversiell den dag i dag. Konstruktionen begyndte i 1875 og afsluttedes i 1914. Den hvide sten er et særligt calcaire der bliver hvidere i kontakt med regn, hvilket giver basilikaen dens karakteristiske farve.

Montmartre, bakken Sacré-Cœur tronker på, var i begyndelsen af 1900-tallet Europas mest kreative kvarter. Huslejerne var lave, atmosfæren bohemeagtig. Pablo Picasso boede i "Bateau-Lavoir" fra 1904 til 1909 og malede her "Les Demoiselles d'Avignon," der grundlagde kubismen. Amedeo Modigliani, Henri de Toulouse-Lautrec, Maurice Utrillo — alle tegnede og malede Montmartres gader.

Moulin Rouge, kabareten med den berømte røde mølle, åbnede i 1889 i foden af Montmartrebakken og er stadig i drift. Toulouse-Lautrecs plakater af dets dansere er ikoniske.`
  },

  // ════════════════════════════════════════════
  //  41. PARIS GARE DU NORD
  // ════════════════════════════════════════════
  {
    id: "paris_nord",
    navn: "Paris Gare du Nord",
    lat: 48.8809, lon: 2.3553,
    triggerKm: 1,
    side: "foran",
    kortSek: 90,
    langSek: 360,
    kategori: "by",
    kort: `Vi ankommer til Paris Gare du Nord — Europas travleste station med 700.000 passagerer dagligt. Stationen åbnede i 1864 og var udgangspunkt for millioner af soldater i begge verdenskrige. I dag udgår herfra Eurostar til London, Thalys til Bruxelles og Amsterdam, og TGV'en til hele Frankrig. Notre-Dame genåbnede restaureret december 2024 efter branden i 2019. Og Paris 2024 OL forvandlede Seine til svømmebane med Eiffeltårnet som baggrund. Velkommen til verdensbyen.`,
    lang: `Vi ankommer til Paris Gare du Nord — og dermed til afslutningen på én af Europas mest historisk rige jernbanekorridorer. Fra vikingernes Roskilde til hanseaternes Lübeck, fra Kölner Doms 632-årige byggehistorie til Ardenneroffensivens sidste desperate slag, fra champagnens kridtunderjord til Marne-miraklernes blodige flodbredder — vi har tilbagelagt tusinde år af europæisk civilisation i løbet af en dag.

Paris Gare du Nord er Europas travleste jernbanestation med over 700.000 passagerer dagligt — og det tal er ikke bare rekord, det er dobbelt så mange som Londons Victoria Station, der ellers er en af Europas travleste. Stationen betjener det nordlige Frankrig, Belgien, Holland, England og som endestation for toget vi rejste med, en tur igennem Nordtyskland og Skandinavien.

Bygningen er fra 1864, tegnet af arkitekt Jacques Ignace Hittorff. De 23 store statuer øverst på facaden repræsenterer de byer stationen betjener — europæiske storbyer og franske provinsbyer side om side som et monument over jernbanens sammenbindende kraft.

Under Første Verdenskrig var Gare du Nord det primære afsendelsespunkt for franske og britiske soldater til fronten i Flandern og Picardie. Millioner tog afsked med familier på disse perroner. Under Anden Verdenskrig deporterede nazi-Tyskland jøder fra Gare du Nord til udryddelseslejrene i øst — perron 2 og 3 var særligt brugt til deportationstogene.

Eurostar til London udgår herfra siden 1994. Kanalundertunnelen har gjort Paris til to timer og femten minutter fra London — og London er på en måde nærmere end Nice.

Notre-Dame de Paris brændte den 15. april 2019 i et inferno der chokerede hele verden. Spir og tagkonstruktion kollapsede. Men tårnene stod. 340.000 donorer fra 150 lande bidrog med i alt én milliard euro til restaureringen. Den 7. december 2024 — fem år og otte måneder efter branden — genåbnede Notre-Dame i restaureret skønhed.

Paris 2024 Sommer-OL var en erklæring om en by og en nations selvforståelse. Åbningsceremonien langs Seine, svømmernes dyk i floden, maratonruten forbi de store monumenter — det var Paris der fortalte verden: vi er stadig verdensbyen.

Velkommen til Paris.`
  }

];

export default STEDER;
