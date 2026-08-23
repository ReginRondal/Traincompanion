// ─── TRAINCOMPANION: Copenhagen → Storebælt → Funen → Jutland → Padborg → Flensburg → Hamburg → Köln → Paris ───

export const STEDER = [

  {
    id: "koebenhavn",
    navn: "Copenhagen Central Station",
    lat: 55.6726, lon: 12.5648,
    triggerKm: 0.5,
    side: "foran",
    kortSek: 90,
    langSek: 360,
    kategori: "by",
    kort: `We're leaving Denmark's capital. Copenhagen Central Station is Northern Europe's busiest railway hub with 350,000 passengers daily. The station, built in 1911 and designed by Heinrich Wenck in national romantic style, features characteristic red brick and two towers. To the left you can see Tivoli, founded in 1843 — Georg Carstensen convinced the king with the words: "When people amuse themselves, they don't think about politics." To the right stands the City Hall from 1905 with Jens Olsen's World Clock, which can calculate planetary movements 570,000 years into the future. We're heading for Paris.`,
    lang: `We settle in and leave Denmark's capital on a journey that will take us through a thousand years of European history. Copenhagen Central Station is Northern Europe's busiest railway hub with over 350,000 passengers daily. The station was inaugurated in 1911 and designed by Heinrich Wenck in national romantic style with its characteristic red brickwork and two towers.

To the left you can see Tivoli, founded on August 15, 1843 by Georg Carstensen. He convinced King Christian VIII with the famous argument: "When people amuse themselves, they don't think about politics." Tivoli is the world's second oldest amusement park still in operation — only Bakken in Klampenborg is older. Five million guests visit the gardens every year.

To the right stands Copenhagen City Hall from 1905 with its 105-metre tower. Inside the city hall hangs Jens Olsen's World Clock, an astronomical marvel that took 27 years to build and can calculate planetary movements 570,000 years into the future. It is one of the world's most complex mechanical clocks.

Copenhagen has undergone a remarkable transformation in recent decades. The harbour front, once an industrial port, is now a vibrant urban space with the Opera House, the Playhouse and Islands Brygge Harbour Bath. The city's cycling culture is world-famous — 62% of all journeys to work and education are made by bicycle, and the city is internationally recognised as the world's best cycling city.

In 2009 Copenhagen hosted COP15, the world's largest climate summit with representatives from 192 countries. In 2024 the Øresund region hosted large parts of the Eurovision Song Contest. And Noma, located in the old free port, has repeatedly been named the world's best restaurant.

We're now heading west towards Roskilde.`
  },

  {
    id: "roskilde",
    navn: "Roskilde",
    lat: 55.6415, lon: 12.0803,
    triggerKm: 3,
    side: "højre",
    kortSek: 60,
    langSek: 300,
    kategori: "by",
    kort: `To the right you can see Roskilde Cathedral — every Danish king since Harald Bluetooth is buried here, 39 royal sarcophagi in the crypts. UNESCO World Heritage. Roskilde Fjord was a strategic waterway in the Viking Age — five Viking ships were deliberately sunk to block the fjord and are today exhibited at the Viking Ship Museum. Roskilde Festival is Northern Europe's largest music festival — 130,000 guests every year since 1971.`,
    lang: `To the right Roskilde Cathedral rises above the old town with its two Gothic spires — and it's hard to imagine a more compact expression of Danish royal power and church history. The cathedral is a UNESCO World Heritage Site and one of Northern Europe's most important Gothic cathedrals.

Since Harald Bluetooth founded a stone church here in the 900s, almost all Danish kings and queens have been buried in Roskilde. Today the crypts hold 39 royal sarcophagi from the Middle Ages to the present. King Frederick IX, who died in 1972, rests here. A new chapel for Queen Margrethe II is under construction.

But Roskilde is much more than royal graves. In the Viking Age Roskilde was Denmark's most important city and one of Northern Europe's most significant trading centres. Around 1070, five Viking ships were deliberately sunk to block the fjord's narrowest point against enemy fleets. In 1962 archaeologists found the ships, and they are today exhibited at the magnificent Viking Ship Museum.

Roskilde Festival is a chapter in itself. Since 1971 the festival has gathered music's biggest names — from Bob Dylan and Bruce Springsteen to Kendrick Lamar and Billie Eilish. With up to 130,000 guests it is Northern Europe's largest music festival. It is non-profit, run by 30,000 volunteers, and proceeds go to humanitarian causes worldwide.`
  },

  {
    id: "ringsted",
    navn: "Ringsted",
    lat: 55.4444, lon: 11.7896,
    triggerKm: 2,
    side: "venstre",
    kortSek: 45,
    langSek: 180,
    kategori: "by",
    kort: `To the left you can see Saint Bendts Church from 1170 — Denmark's oldest brick church and royal burial church for the Valdemars. King Valdemar the Great, Valdemar the Victorious and Canute the Holy are buried here. Ringsted was in the Middle Ages one of Denmark's most important religious centres and assembly place for Zealand. The new Copenhagen-Ringsted railway from 2019 is the first new railway line in Denmark since the 1920s.`,
    lang: `Ringsted is a town that hides more history than its modest size suggests. Saint Bendts Church, rising to the left, dates from 1170 and is Denmark's oldest brick church. It serves as the burial church for the Valdemars — the dynastic family that in the 12th and 13th centuries elevated Denmark to great power status in Northern Europe.

Here rests Valdemar the Great, who united a divided Denmark and drove the Wends from the Baltic Sea. His son Valdemar Sejr — the Victorious — is buried here. It was he who dictated the Jutland Law in 1241, one of the earliest codifications of Danish law. And legend says it was during his campaign in Estonia that the Dannebrog flag fell from the sky at the Battle of Lyndanisse in 1219.

Ringsted was in the Middle Ages the assembly place for Zealand — the place where the country's noblemen met and decisions were made. The town's central location on Zealand made it a natural gathering point.

Today Ringsted is an important railway junction. The new railway from Copenhagen to Ringsted, inaugurated in 2019 and Denmark's first new railway line since the 1920s, has significantly shortened travel times and enabled more frequent train services.`
  },

  {
    id: "storebaelt",
    navn: "The Great Belt Bridge",
    lat: 55.3419, lon: 10.9969,
    triggerKm: 2,
    side: "begge",
    kortSek: 90,
    langSek: 300,
    kategori: "bro",
    kort: `We're crossing the Great Belt — the strait that for decades divided Denmark in two. The Great Belt Bridge opened in 1998 and is still one of the world's longest suspension bridges with a main span of 1,624 metres. Before the bridge, the ferry crossing took two hours. Now the train passage takes eight minutes. To the left and right the Great Belt stretches out — to the north Kattegat, to the south the Langeland Belt. In bad weather winds here can reach hurricane force.`,
    lang: `We are now in the middle of the Great Belt Bridge, and this is a moment that deserves putting the phone down and looking out. To both sides the Great Belt stretches out in all its wide, grey magnificence — one of Denmark's most dramatic natural landscapes and historically one of the most important maritime routes in Northern Europe.

The Great Belt Bridge opened on June 14, 1998 after ten years of construction at a cost of 21.4 billion kroner. The suspension bridge — the bridge we're travelling over — has a main span of 1,624 metres and is still one of the world's five longest suspension bridges. Below us is the tunnel carrying road traffic. The total structure is 18 kilometres long.

Before the bridge, the only way to travel by train from Zealand to Funen was a ferry crossing from Korsør to Nyborg that took two hours. Now the train passage takes eight minutes. The connection transformed Danes' travel habits and integrated the two regions in a way that was previously impossible.

The Great Belt has played an enormous historical role. Vikings sailed here, Hanseatic merchants, the Dutch. Here Swedish forces repeatedly tried to break through. In the winter of 1658, during the Great Winter, the Great Belt froze over, and Swedish king Charles X Gustav marched his army across the ice to Zealand — an achievement without parallel in Nordic military history. It forced Denmark into the Peace of Roskilde and the cession of Scania, Blekinge and Bornholm.

To the north you can see towards Kattegat and Samsø, to the south towards the Langeland Belt and Ærø. In severe storms wind speeds here can reach hurricane force, and the bridge is equipped with the most advanced wind monitoring equipment in Denmark.`
  },

  {
    id: "nyborg",
    navn: "Nyborg — Funen",
    lat: 55.3126, lon: 10.7896,
    triggerKm: 3,
    side: "venstre",
    kortSek: 45,
    langSek: 180,
    kategori: "by",
    kort: `We're now on Funen — "Denmark's garden" with its hilly landscapes, manor houses and fruit orchards. To the left you can see Nyborg Castle from 1170, Denmark's oldest royal castle still partially preserved. Here Eric Clipping signed Denmark's first "constitution" in 1282 — the Charter of Liberties — under pressure from disgruntled noblemen. Funen is Hans Christian Andersen's island — he was born in Odense in 1805 and is today the world's most translated Danish author.`,
    lang: `We are now on Funen — Denmark's garden, as the island has been called for generations. The hilly, fertile landscape with its fields, forests, manor houses and fruit orchards gives Funen a character that distinctly sets it apart from the flat Zealand we came from and the heathery Jutland we're heading for.

To the left you can glimpse Nyborg Castle, from 1170 Denmark's oldest partially preserved royal castle. Nyborg was in the Middle Ages one of Denmark's most important cities — it was here that the Zealand-Funen kingdom met the Funen-Jutland one, and here that the Danehof, the medieval assembly, regularly gathered.

In 1282 the unpopular Eric Clipping signed at Nyborg the first Danish Charter of Liberties under pressure from disgruntled noblemen. It is the closest Denmark has come to a medieval magna carta. The king committed to observing the laws and not arbitrarily imprisoning his subjects. The following year dissatisfied noblemen murdered him in a barn in Finderup — the first and so far only regicide in Denmark.

Funen is Hans Christian Andersen's island. He was born in Odense in 1805 as the son of a poor shoemaker and a washerwoman. His fairy tales — The Little Mermaid, The Ugly Duckling, Thumbelina, The Emperor's New Clothes — have been translated into 125 languages and have made him the world's most widely read Danish author. Odense today is a vibrant HCA tourist destination with a museum designed by Japanese architect Kengo Kuma, opened in 2021.`
  },

  {
    id: "odense",
    navn: "Odense",
    lat: 55.4038, lon: 10.4024,
    triggerKm: 2,
    side: "begge",
    kortSek: 60,
    langSek: 240,
    kategori: "by",
    kort: `Odense — Denmark's third largest city and Hans Christian Andersen's birthplace. He was born here in 1805 as the son of a shoemaker and is today the world's most translated Dane. But Odense is also much older — the name comes from Odin, and here lay one of Denmark's most important pagan cult sites. Saint Canute's Church holds the remains of Canute the Holy, murdered in 1086 and canonised as Denmark's only saint. Odense is today Denmark's robot capital — Universal Robots and a cluster of tech companies.`,
    lang: `Odense is Denmark's third largest city and bears a name that reveals its pagan past — Odense is a contraction of "Odin's vi," meaning Odin's sanctuary. Here in ancient times lay one of Denmark's most important cult centres for the Norse gods, and burial mounds and finds from the Iron Age testify to a long settlement history.

H.C. Andersen is the city's most famous son. He was born on April 2, 1805 in Odense's poorest quarter as the son of shoemaker Hans Andersen and washerwoman Anne Marie. The family lived in a single-room apartment, and the future prospects were modest. But the boy had an imagination and a storytelling ability that would later conquer the world.

His fairy tales — The Little Mermaid, The Ugly Duckling, Thumbelina, The Emperor's New Clothes, The Little Match Girl — have been translated into 125 languages and rank second only to the Bible and Shakespeare in worldwide translations. Today Odense has been transformed into a vibrant HCA destination with the H.C. Andersen House designed by Japanese architect Kengo Kuma, opened in 2021.

Saint Canute's Church holds the remains of Canute the Holy, King of Denmark, murdered in 1086 in a church in Odense by rebellious Jutlanders. He was canonised in 1101 and is Denmark's only royal saint. His relics are preserved in the church to this day.

Odense surprises today with its position as Denmark's robot capital. Universal Robots, which produces the collaborative robots used in factories around the world, was founded here. A cluster of drone and robotics technology companies has followed.`
  },

  {
    id: "lillebaelt",
    navn: "The Little Belt",
    lat: 55.5037, lon: 9.7562,
    triggerKm: 2,
    side: "begge",
    kortSek: 45,
    langSek: 180,
    kategori: "bro",
    kort: `We're crossing the Little Belt — the narrower strait between Funen and Jutland. The old railway bridge from 1935 to the left and the new motorway bridge from 1970 to the right. The Little Belt is famous for its harbour porpoises — one of Northern Europe's largest populations lives here permanently, and in summer you can see them jumping in the waves. Middelfart on the Funen side is today one of Denmark's most sustainable municipalities.`,
    lang: `We're now crossing the Little Belt, the narrower strait that separates Funen from Jutland. To the left you can see the old Little Belt Bridge from 1935 — a beautiful steel construction that for almost 40 years was the only fixed link here. To the right the new Little Belt Bridge from 1970 carries the motorway.

The Little Belt is celebrated in biological circles for its porpoise population. The narrow strait with its mixed salt and freshwater and abundant fish stocks is an ideal habitat for these marine mammals, and the Little Belt hosts one of Northern Europe's densest populations. In summer you can see the porpoises jumping from the bridge or the shore. Denmark's only marine biological porpoise monitoring station is located in Middelfart.

Middelfart on the Funen side is a town that has reinvented itself. From having housed one of Denmark's most important whaling industries in the 1800s, Middelfart is today internationally recognised for its sustainability efforts. The town is one of Denmark's most CO2-neutral municipalities.

Historically the crossing of the Little Belt was one of Denmark's most important strategic points. During the Schleswig wars of the 1800s and during the occupation 1940-45, the bridge was a key objective.`
  },

  {
    id: "fredericia",
    navn: "Fredericia",
    lat: 55.5637, lon: 9.7537,
    triggerKm: 2,
    side: "venstre",
    kortSek: 60,
    langSek: 240,
    kategori: "by",
    kort: `Fredericia — Denmark's only planned fortress town, founded by Frederick III in 1650. The bastioned ramparts are still intact and surround the inner city. It was here that the decisive battle of the First Schleswig War took place on July 6, 1849 — the Danish army broke out of the fortress and drove the Schleswig-Holstein troops to flight. The monument "The Brave Foot Soldier" in the city centre is one of Denmark's most famous sculptures. Today Fredericia is the Nordic region's largest railway junction.`,
    lang: `Fredericia is a city created by military logic. King Frederick III founded it in 1650 as a planned fortress town in the latest bastioned style — a geometric system of ramparts, moats and bastions designed to make the town impregnable. Those ramparts are still intact today and form a unique heritage site surrounding the entire inner city. You can walk all the way around on the ramparts and see the city's geometry from outside.

Fredericia's great hour struck on July 6, 1849 during the First Schleswig War. The Schleswig-Holstein rebels, supported by Prussian troops, had besieged Fredericia for weeks. During the night of July 5-6, the Danish garrison under General Rye broke out of the fortress in a surprise attack. The battle lasted three hours. When morning broke, the enemy had been defeated and put to flight.

General Rye himself fell in the battle. His monument and the "Brave Foot Soldier" memorial by sculptor Hermann Wilhelm Bissen from 1858 is today one of Denmark's most well-known sculptural works. The foot soldier's facial expression — tired but undaunted — has become a symbol of the ordinary Danish soldier.

Fredericia is today the Nordic region's largest railway junction. Almost all railway traffic that travels from Zealand to Jutland and back passes through here. Large freight trains from all over Europe meet and are sorted in Fredericia. Under our feet the railway is not just a means of transport — it is a logistical lifeline.`
  },

  {
    id: "vejle_fjord",
    navn: "Vejle Fjord",
    lat: 55.7126, lon: 9.5342,
    triggerKm: 3,
    side: "begge",
    kortSek: 45,
    langSek: 180,
    kategori: "natur",
    kort: `We're travelling along Vejle Fjord — one of Jutland's most beautiful fjords with forest-clad slopes and mirror-smooth water. The railway here is built directly into the fjord landscape and is one of the most beautiful railway stretches in Denmark. Vejle is known for the Jelling Stones — the two runestones lying 10 km northwest of here that are called Denmark's birth certificate. Harald Bluetooth had them erected around 965 as proof that he had made the Danes Christian.`,
    lang: `We are now travelling along Vejle Fjord, and this is one of the absolute gems on the Danish part of our journey. The fjord cuts deep into the East Jutland hill country with forest-clad slopes falling directly to the water, and the railway has been laid directly into this dramatic terrain. This gives a train perspective on the landscape that can hardly be surpassed anywhere in Denmark.

Vejle city, situated at the end of the fjord, is today a modern Danish city with 60,000 inhabitants, but its proximity to Jelling gives it a historical rank that far exceeds its size.

Jelling, lying 10 kilometres northwest of us, is Denmark's birth certificate. Here Harald Bluetooth — Harald Blåtand — erected two runestones around 965. The large stone bears the famous inscription: "Harald, who won all of Denmark and Norway and made the Danes Christian." It is the oldest known place that mentions Denmark by name, and the moment when the pagan North officially entered Christian European civilisation.

The runestone is today a UNESCO World Heritage Site. And Harald Bluetooth's name lives on in an unexpected way — the Bluetooth technology that connects our phones and speakers is named after him. The logo is a combination of his initials in runes: H and B.

Vejle Fjord is today a popular sailing and kayaking area, and the fjord towns along the shore are sought-after places to live. Climate change, however, threatens to raise water levels and flood the low-lying areas.`
  },

  {
    id: "kolding",
    navn: "Kolding — Koldinghus Castle",
    lat: 55.4904, lon: 9.4721,
    triggerKm: 2,
    side: "højre",
    kortSek: 45,
    langSek: 180,
    kategori: "bygning",
    kort: `To the right you can see the ruins of Koldinghus — Denmark's best preserved royal castle from the Middle Ages, erected by Christopher I in 1268. The castle burned down in dramatic circumstances in 1808 when Spanish soldiers, quartered here as Napoleon's allies, lit fires indoors to keep warm — and burned the castle down. The ruins are preserved and integrated into a museum annex. Kolding was in the Middle Ages a border fortress against the duchies of Schleswig and Holstein.`,
    lang: `To the right the ruins and partially restored Koldinghus rise above Kolding city — one of Denmark's most dramatic and historically charged buildings. The castle dates from 1268, erected by King Christopher I as a royal residence and checkpoint at the border with the duchies of Schleswig and Holstein.

Koldinghus was in the Middle Ages and Renaissance one of Denmark's most frequently used royal castles. Christian III, who introduced the Reformation in 1536, resided here. Christian IV, the building-enthusiastic Renaissance king, expanded and modernised the castle. The striking tower dates from his time.

But Koldinghus's most dramatic hour came in 1808. Denmark was then allied with Napoleon following the British bombardment of Copenhagen in 1807 and the theft of the Danish fleet. Spanish auxiliary troops, Napoleon's allied soldiers from the Iberian Peninsula, were quartered at Koldinghus during the cold winter. One evening a group of soldiers lit fires inside the building to keep warm. The fire got out of control. Koldinghus burned in a fierce inferno.

The ruins stood open for 150 years. In the 1970s a partial restoration began, and today the preserved ruin is combined with a modern museum annex in an architectural solution that has won international recognition.`
  },

  {
    id: "soenderjylland",
    navn: "South Jutland",
    lat: 55.2426, lon: 9.4898,
    triggerKm: 8,
    side: "begge",
    kortSek: 60,
    langSek: 300,
    kategori: "moderne",
    kort: `We are now in South Jutland — the region that more than any other bears traces of Europe's national struggles. This area was German from 1864 to 1920 and is today a living example of peaceful border demarcation. The German minority on the Danish side and the Danish minority on the German side are internationally recognised as a model for minority protection. The graves of First World War's fallen South Jutlanders — forced into the German army — are scattered across the battlefields in France and Flanders.`,
    lang: `We are now travelling through South Jutland — a region that like no other in Denmark bears the traces of the national struggles that shaped modern Europe, and which today is internationally recognised as an example of peaceful resolution of minority and border issues.

South Jutland's history is deeply connected to the Schleswig-Holstein question, which in 19th century European diplomacy was so complicated that only three people claimed to understand it: British Prime Minister Lord Palmerston, German statesman Bismarck — and a lunatic.

In 1864 Prussia and Austria attacked Denmark. The small Danish army fought bravely but in vain. Denmark lost Schleswig, Holstein and Lauenburg — a third of its territory and almost half of its population. It was a national catastrophe that left deep marks on Danish self-understanding.

During the First World War, 35,000 South Jutlanders were forced to serve in the German army. They fought and died on the Western Front in France and Flanders — in wars that weren't really theirs. Over 5,000 fell. Memorials for these forced German soldiers with Danish hearts are scattered throughout South Jutland.

After the war in 1920, the population voted by referendum on their allegiance. Northern Schleswig voted Danish and was reunited with Denmark. Southern Schleswig voted German and remained in Germany. The reunification on June 15, 1920 is still a holiday in South Jutland.

The German minority in Denmark and the Danish minority in Southern Schleswig are today internationally recognised as a model for peaceful coexistence.`
  },

  {
    id: "aabenraa",
    navn: "Aabenraa",
    lat: 55.0447, lon: 9.4153,
    triggerKm: 3,
    side: "venstre",
    kortSek: 45,
    langSek: 180,
    kategori: "by",
    kort: `Aabenraa by the fjord — a charming South Jutland market town that in the 1800s was one of Denmark's most important seafaring cities. Fleets of merchant ships sailed from here to the whole world, and many Aabenraa captains became wealthy from maritime trade. The town's beautiful half-timbered houses bear witness to this prosperity. During the occupation 1940-45, Aabenraa was a centre for active resistance work, and the nearby Frøslev Camp served as an internment camp for Danish-minded South Jutlanders.`,
    lang: `Aabenraa is one of South Jutland's most beautiful and historically interesting market towns. Located at the bottom of Aabenraa Fjord, which cuts into the landscape to the west, the town had maritime ambitions that far exceeded its modest size.

In the latter half of the 1800s Aabenraa was one of Denmark's most important seafaring cities. A fleet of over 100 merchant ships sailed from here to all the world's oceans — to the Mediterranean with grain, to the West Indies with goods, to the Baltic with timber. The town's citizens invested in ships and seafaring, and the prosperity is reflected in the many well-preserved half-timbered houses in the old town centre.

During the German period 1864-1920, Aabenraa was a centre for the German-minded population in Northern Schleswig. But there were also many Danish-minded people, and the conflict between the two groups characterised the town's social life.

During the German occupation 1940-45, Aabenraa took on a special role. The nearby Frøslev Camp, built by the Germans in 1944, served as an internment camp for Danish-minded South Jutlanders and later for Danish resistance fighters. Over 12,000 Danes were interned here during the war. The camp is today a museum and memorial.`
  },

  {
    id: "padborg_graense",
    navn: "Padborg — The Danish-German Border",
    lat: 54.8282, lon: 9.3574,
    triggerKm: 2,
    side: "begge",
    kortSek: 90,
    langSek: 360,
    kategori: "moderne",
    kort: `We're now crossing the Danish-German border — today an invisible line in open Schengen Europe, but historically one of the continent's most disputed borders. Padborg on the Danish side, Kruså and Flensburg on the German side. After Brexit and during the migration crisis of 2015-16, Denmark temporarily reintroduced border controls here. Dybbøl Mill lies 15 km to the east — it's the place that more than any other defined the Danish national self-image after the defeat of 1864.`,
    lang: `We are now crossing the Danish-German border — and it is a moment that for thoughtful travellers carries a weight far beyond the routine. Today we pass unimpeded, perhaps without noticing. But this border line has for 150 years been one of Europe's most disputed, bloody and nationally charged territorial questions.

The border here, drawn in 1920 after the referendum, is the result of one of history's first successful attempts to let populations decide their own allegiance. It has since been called "the just border" — and unlike most other European borders it has held without major controversy.

Dybbøl, lying 15 kilometres to the east, is the place that has shaped the Danish national self-image more than any other single battle. On April 18, 1864 Prussian and Austrian troops stormed the Danish entrenchments at Dybbøl Mill after a six-week artillery bombardment. The Danes fought bravely but in vain. The loss of Dybbøl and subsequently the defeat in the war left deep psychological marks — and it is the reason that Dybbøl to this day is a national memorial of the first order.

The refugee crisis of 2015 put the border in focus again. Hundreds of thousands of Syrian, Afghan and Iraqi refugees walked northward through Europe. Many passed precisely here. In September 2015 Denmark chose to temporarily reintroduce border controls — thereby challenging the Schengen agreement's principle of freedom. The border controls have since been repeatedly extended.

Today this point is Europe's busiest border crossing for vans and lorries — hundreds of trucks cross every day with goods between Scandinavia and the continent.`
  },

  {
    id: "flensburg",
    navn: "Flensburg",
    lat: 54.7833, lon: 9.4333,
    triggerKm: 2,
    side: "begge",
    kortSek: 60,
    langSek: 240,
    kategori: "by",
    kort: `Flensburg — Germany's northernmost city and the centre for the Danish minority in Southern Schleswig. 15,000 Danes live here with their own schools, libraries and political parties. Flensburg Fjord is a beautiful inlet from the Baltic Sea. The city is world-famous for two things: the penalty points register for German drivers — "Punkte in Flensburg" is a fixed expression in German — and Flensburger Pilsener, brewed here since 1888 and distributed in characteristic swing-top bottles.`,
    lang: `Flensburg is a city that geographically belongs to Germany but culturally is a hybrid belonging to two nations. With 90,000 inhabitants it is Schleswig-Holstein's fourth largest city, and it contains a lively Danish minority of 15,000-20,000 people.

The Danish minority in Southern Schleswig is internationally recognised as functioning well. The South Schleswig Voters' Association represents the minority politically and sits in the Schleswig-Holstein Landtag in Kiel. There are 57 Danish schools, three grammar schools, a Danish-language daily newspaper, libraries and cultural associations.

Flensburg Fjord is one of the most beautiful fjords in Northern Europe — a long, narrow inlet from the Baltic surrounded by forested hills. In summer the fjord is full of sailing boats, and the old Hanseatic warehouses along the harbour have been converted into cultural institutions and restaurants.

Flensburg is synonymous throughout Germany with two things. First, the central driving licence register — "Punkte in Flensburg" is the fixed expression for penalty points on your licence, and over seven million Germans have registered points in the Flensburg system. Second, Flensburger Pilsener, brewed here since 1888 in characteristic swing-top bottles with a special closure mechanism. The beer is distributed in Germany without advertising campaigns — it sells itself on quality and a steady, loyal customer base.

During the Second World War Flensburg was history's shortest-lived "imperial capital." When Hitler killed himself on April 30, 1945, the German government under Admiral Dönitz fled to Flensburg-Mürwik and attempted from there for three weeks to govern a collapsing empire. On May 23, 1945 British troops arrested Dönitz and his ministers. The Third Reich had finally ceased to exist.`
  },

  {
    id: "schleswig",
    navn: "Schleswig",
    lat: 54.5226, lon: 9.5563,
    triggerKm: 4,
    side: "venstre",
    kortSek: 45,
    langSek: 180,
    kategori: "by",
    kort: `On the horizon to the left you can glimpse Schleswig — the city that gave its name to one of the 19th century's great European conflicts. Schleswig Cathedral from the 11th century is one of the North's most beautiful. Near Schleswig lies Hedeby, the Vikings' mightiest trading city in Northern Europe with up to 1,500 inhabitants around 900 AD. Hedeby is today a UNESCO World Heritage Site. Schleswig is also the starting point for the ancient Hærvej trade routes running down through Jutland to the continent.`,
    lang: `Schleswig — in Danish Slesvig — is one of the cities in Northern Europe that carries the greatest historical weight relative to its modest size. Located at the Schlei, which cuts deep from the Baltic Sea, Schleswig has for over a thousand years been a hub for trade, power and cultural encounter.

Schleswig Cathedral, rising above the town's skyline, dates from the 11th century and is one of the finest Romanesque-Gothic cathedrals in Northern Europe. The cathedral contains the tomb of Duke Frederick I of Schleswig-Holstein, and its interior reflects the region's mixed cultural heritage.

But Schleswig's most important historical monument is not in the town itself — it lies a couple of kilometres to the southeast, at Haddeby Nor. Here lay Hedeby, the mightiest Viking city in Northern Europe. Around 900 AD Hedeby was a thriving trading city with up to 1,500 permanent inhabitants — a considerable size for its time. Here Scandinavians, Saxons, Frisians and Slavs met in trade with silver, furs, slaves and crafted goods.

Hedeby is today a UNESCO World Heritage Site and excavations reveal a rich and complex society. In 1049-50 Hedeby was plundered and burned and was replaced by Schleswig city on the opposite bank of the Schlei.

The Hærvej — the ancient travel and droving routes running along Jutland's spine from Viborg to Schleswig and further south — had Schleswig as their natural destination and starting point for journeys to the continent.`
  },

  {
    id: "kiel_kanal",
    navn: "The Kiel Canal",
    lat: 54.3126, lon: 9.7234,
    triggerKm: 3,
    side: "begge",
    kortSek: 60,
    langSek: 240,
    kategori: "moderne",
    kort: `We're now crossing over the Kiel Canal — the world's most heavily trafficked artificial waterway with over 35,000 ships per year. The 98-kilometre canal connects the Baltic Sea with the North Sea and opened in 1895, inaugurated by Kaiser Wilhelm II. The canal gives ships a shortcut of 700 km instead of sailing around Jutland. Strategically the canal was crucial for the German navy in both world wars — the German battle fleet could now move quickly between the two seas.`,
    lang: `We are passing over the Kiel Canal — Kaiser-Wilhelm-Kanal in German — and below us flows one of the world's busiest artificial waterways. With over 35,000 ships per year the Kiel Canal surpasses even the Panama Canal and Suez Canal in traffic intensity, even though it is naturally far shorter and narrower.

The canal is 98 kilometres long and connects Kiel Fjord at the Baltic Sea with Brunsbüttel at the mouth of the Elbe in the North Sea. It opened on June 21, 1895 and was inaugurated by Kaiser Wilhelm II with great pomp and ceremony. For ships the canal saves up to 700 kilometres compared to sailing around Cape Skagen and the Jutland Peninsula.

The strategic motivation behind the canal was military. The German fleet under construction in the 1880s and 1890s wanted to be able to move warships quickly between the Baltic and the North Sea without being dependent on the dangerous and roundabout route around Jutland. The canal was a key factor in German naval strategy in both world wars.

During the First World War the British Royal Navy attempted to block access to the Kiel Canal as part of the blockade of Germany. It failed. During the Second World War the canal was an important target for Allied air bombardments, and the lock installations at Brunsbüttel and Kiel were bombed several times.

Today the canal is a peaceful infrastructure that facilitates international trade. Container ships, tankers, cruise ships and pleasure boats pass side by side.`
  },

  {
    id: "neumünster",
    navn: "Neumünster",
    lat: 54.0714, lon: 9.9834,
    triggerKm: 2,
    side: "begge",
    kortSek: 45,
    langSek: 150,
    kategori: "moderne",
    kort: `Neumünster — a mid-Holstein industrial town that in 1989 played a surprising role in German reunification. When the Berlin Wall fell on November 9, 1989, East Germans streamed westward. The transit camp in Neumünster received thousands of East Germans who sought to cross the border via the Czech embassy in Prague. In the 19th century Neumünster was an important textile town and is today a centre for Holstein's agriculture and food industry.`,
    lang: `Neumünster is not a city that normally steals the spotlight on a European train journey. But its location in the middle of Schleswig-Holstein gives it a discreet but important role in the region's infrastructure and industry.

In the 19th century Neumünster was an important textile town. Wool spinning mills and weaving factories attracted workers from the whole region, and the town grew considerably. The textile industry's decline from the 1960s hit Neumünster hard, as it did so many European industrial towns.

Neumünster's most dramatic historical moment came in the autumn of 1989. When thousands of East Germans sought refuge at the West German embassy in Prague and were subsequently given permission to travel to West Germany by train, the trains with refugees passed through DDR and on to West Germany. Neumünster was one of the reception points, and the transit camp here received thousands of people in the dramatic weeks leading up to the fall of the Wall on November 9, 1989.

Today Neumünster is the centre of Holstein's agriculture and food industry. Large pig and cattle slaughterhouses, dairies and processing companies are based here. Agriculture is Schleswig-Holstein's most important industry, and Neumünster is the region's logistical hub.`
  },

  {
    id: "hamburg",
    navn: "Hamburg",
    lat: 53.5530, lon: 10.0022,
    triggerKm: 3,
    side: "begge",
    kortSek: 120,
    langSek: 480,
    kategori: "by",
    kort: `Hamburg — Germany's gateway to the world and the country's second largest city. The harbour is Europe's second largest. Speicherstadt — the red warehouses from the 1880s — is a UNESCO World Heritage Site. The Elbphilharmonie from 2017 is Europe's newest architectural icon. The Beatles played here in 1960-61 and learned to rock. Operation Gomorrah in 1943 killed 42,000 civilians in eight days. Hamburg is today an open, cosmopolitan city — and Hamburg's port is fighting increasing competition from Rotterdam and Antwerp.`,
    lang: `Hamburg — Germany's gateway to the world and the country's second largest city with 1.8 million inhabitants. Hamburg is not like other German cities. It is a city-state, a Freie und Hansestadt with a self-consciousness and pride reminiscent of an independent nation rather than a state in the Federal Republic. Hamburg was actually an independent trading republic in the Hanseatic League for centuries.

The harbour to the left is Europe's second largest after Rotterdam. Every year up to 9 million TEU — standard containers — pass through, and the port is crucial for all of Northern Europe's trade. But Hamburg port is today struggling with the fact that the Elbe is too shallow for the very largest container ships. Dredging the shipping channel is both technically difficult and environmentally controversial.

Speicherstadt — the "warehouse city" — is the characteristic dark red warehouses along the canals in HafenCity. They were built from the 1880s as the world's absolute largest warehouse complex for coffee, tea, spices and Oriental carpets from the colonies. Today they house museums, design studios, offices and Miniatur Wunderland, the world's largest model railway. HafenCity as a whole is Europe's largest urban development project — 157 hectares of new urban district on former port areas.

The Elbphilharmonie opened in January 2017. The white wave-shaped glass facade rising above the old warehouses cost 789 million euros and was ten years delayed, but is today unquestionably one of Europe's most admired architectural works.

The Beatles and Hamburg are inextricably linked. John Lennon, Paul McCartney, George Harrison and Ringo Starr played in several clubs on Reeperbahn — Kaiserkeller, Top Ten Club, Star-Club — in 1960 and 1961. They played seven hours a night, five nights a week, and it was this gruelling scene that shaped them into the band that subsequently conquered the world.

Operation Gomorrah in July 1943 was one of the war's most destructive air operations. The RAF and USAAF dropped 9,000 tons of bombs over Hamburg in eight days and nights. Firestorms with temperatures up to 800 degrees Celsius devastated the Hammerbrook district. 42,000 civilians died and 250,000 buildings were destroyed. Hamburg was in ruins.`
  },

  {
    id: "lueneburger_heide",
    navn: "Lüneburg Heath",
    lat: 53.1, lon: 10.1,
    triggerKm: 8,
    side: "begge",
    kortSek: 60,
    langSek: 240,
    kategori: "natur",
    kort: `We're now travelling through the Lüneburg Heath — heather moorland, pine forest and birch scrub. From August to September the heather blooms in an intense purple colour. Below us is salt — Lüneburg was the most important salt town of the Middle Ages, and the exhausted salt mines caused the town to sink. Lüneburg is still sinking by centimetres every year. It was here on the Lüneburg Heath that the German army signed the surrender for Northern Germany and Denmark on May 4, 1945 in Field Marshal Montgomery's tent.`,
    lang: `We are now travelling through the Lüneburg Heath, and outside there is something melancholically beautiful about this open, understated North German heath plateau. The heather moorland with low birches and junipers stretches over 7,400 square kilometres. From August to September the heather blooms in an intense purple colour that can be seen at great distance and has inspired generations of German romantics.

Below the flat landscape dramatic stories are hidden. Lüneburg, the old medieval town lying to the east, was for 800 years Northern Europe's most important salt town. Salt was the gold of the era — it preserved meat and fish, financed wars and created fortunes. The salt trade brought Lüneburg into the Hanseatic League and gave its citizens resources for magnificent buildings.

But the price of salt was high. For almost 1,000 years salt was extracted from springs deep under Lüneburg. As the underground was depleted, the town began to sink. Lüneburg today is crooked in a way that is unique in Europe — houses lean, floors slope, towers bend, and geologists still measure a subsidence of a few centimetres per year.

It was here, on the Lüneburg Heath, that the war's flame was extinguished for Northern Germany and Denmark. On May 4, 1945 German General Hans-Georg von Friedeburg arrived at Field Marshal Montgomery's tent and signed the surrender document. At 8:35 pm that same evening BBC radio brought the news to Denmark. "Denmark is liberated!" Five years and one month of occupation were over.`
  },

  {
    id: "hannover",
    navn: "Hannover",
    lat: 52.3759, lon: 9.7320,
    triggerKm: 3,
    side: "begge",
    kortSek: 60,
    langSek: 240,
    kategori: "by",
    kort: `Hannover — Lower Saxony's capital and Europe's most important trade fair city. CeBIT was for decades the world's largest IT trade fair. Expo 2000, the first world exposition of the new millennium, was held here with 180 nations. Hannover was the home city of Gottfried Wilhelm Leibniz, the philosopher and mathematician who invented differential calculus (at the same time as Newton, which led to a bitter priority dispute). Leibniz also invented the binary number system — the foundation of all computer technology.`,
    lang: `Hannover is a city that surprises the traveller who expects a boring German provincial city. It is Lower Saxony's capital, one of Northern Germany's most important cities, and it carries two world-historical legacies within it.

Gottfried Wilhelm Leibniz lived and worked in Hannover from 1676 until his death in 1716. He was one of the Enlightenment's greatest universal geniuses — philosopher, mathematician, diplomat, historian and inventor all in one. He independently of Newton developed differential calculus, which led to a bitter priority dispute that split the European scientific world for decades. But Leibniz also invented something even more fundamental: the binary number system. The idea that all information can be expressed with just two symbols — 0 and 1 — is the foundation of all modern computer technology. Leibniz thought of it in 1679, 250 years before it would change the world.

Hannover is Europe's trade fair city par excellence. Hannover Messe, the large industrial trade fair, is the world's largest of its kind. CeBIT was for decades the world's largest IT trade fair. And Expo 2000, the first world exposition of the third millennium, drew 40 million visitors to Hannover and set the agenda for future thinking about technology, sustainability and global coexistence.

During the Second World War Hannover was a frequent target for RAF bombers. Large parts of the historic city centre were destroyed. Reconstruction happened quickly but not always beautifully.`
  },

  {
    id: "muenster",
    navn: "Münster — City of Peace",
    lat: 51.9607, lon: 7.6261,
    triggerKm: 3,
    side: "venstre",
    kortSek: 60,
    langSek: 240,
    kategori: "by",
    kort: `Münster — "City of Peace." It was here that the Peace of Westphalia was signed on October 24, 1648, ending the Thirty Years' War, which had cost up to eight million European lives. The peace settlement laid the foundation for the modern state system with sovereign nation states. Münster is today Europe's cycling capital — 40% of all journeys in the city are made by bicycle, and the cycle parking at the station holds 3,300 spaces.`,
    lang: `Münster is the "City of Peace" — and with good reason. It was here, in Münster's town hall and in the neighbouring town of Osnabrück, that the Peace of Westphalia was negotiated and signed on October 24, 1648. And it is hard to overestimate this event's significance for the world we live in.

The Thirty Years' War, 1618-1648, was Europe's bloodiest war up to that point. It started as a religious war between Protestants and Catholics in the Holy Roman Empire and developed into an all-destructive conflict that drew in almost all European great powers. Certain German regions lost half their population to war, plague and famine. Total estimates reach eight million dead.

The Peace of Westphalia did not just end the war — it reformed the entire European state system. For the first time the peace treaty recognised the principle of sovereign nation states that must not interfere in each other's internal affairs. This principle is the foundation of the modern international system — state sovereignty, non-interference, diplomatic equality. Everything we take for granted in international politics derives from Münster 1648.

The town hall in Münster, the Friedenssaal — the Peace Hall — is preserved almost unchanged and can be visited today. The portraits of the 68 peace negotiators still hang there.

But Münster is today famous for something quite different: bicycles. 40% of all journeys in Münster are made by bicycle. That is the highest share in any city in Northern Europe. The cycle parking at the railway station holds 3,300 spaces and is always full.`
  },

  {
    id: "dortmund",
    navn: "Dortmund",
    lat: 51.5136, lon: 7.4653,
    triggerKm: 4,
    side: "begge",
    kortSek: 45,
    langSek: 180,
    kategori: "by",
    kort: `Dortmund — once Europe's steel city, today home to Borussia Dortmund and Signal Iduna Park, one of Europe's most beautiful football stadiums with Europe's largest standing terrace, "Die Gelbe Wand" — The Yellow Wall — with 24,000 standing spectators. Dortmund also brewed beer on a grand scale — Union, DAB and Dortmunder Export were big names. Today the Ruhr area is reinventing itself as a technology and culture region.`,
    lang: `Dortmund is the Ruhr area's largest city and carries within it the story of Europe's most dramatic industrial rise and fall.

In the latter half of the 19th century Dortmund grew explosively. The coal mines beneath the city and the steel mills along the Emscher river transformed a medium-sized medieval city into an industrial giant. Dortmund became the centre for Krupp-supplied steel production and exported steel to the whole world.

But Dortmund's identity is today inextricably linked with Borussia Dortmund — BVB. The club founded in 1909 in the working-class district of Borsigplatz is one of Europe's most passionately supported. Signal Iduna Park is home to Die Gelbe Wand — The Yellow Wall — Europe's largest standing football terrace with space for 24,454 spectators. The sound of the 80,000 fans filling the stadium for top matches is one of Europe's most overwhelming sporting atmospheres.

Dortmund was also Northern Europe's most important beer city. Dortmunder Export, a pale lager, was in the first half of the 20th century the world's most exported beer type. Breweries like Union, DAB and Dortmunder Union exported worldwide.

Today Dortmund is reinventing itself. Tech companies and logistics centres are replacing coal mines and steel mills. Dortmund University's technology park is one of Northwestern Germany's fastest growing entrepreneurial clusters.`
  },

  {
    id: "essen_zollverein",
    navn: "Essen — Zollverein",
    lat: 51.4818, lon: 7.0450,
    triggerKm: 4,
    side: "venstre",
    kortSek: 60,
    langSek: 240,
    kategori: "moderne",
    kort: `A little way to the left you can glimpse Zollverein — the world's most beautiful coal mine and UNESCO World Heritage Site. Built in 1932 in strict Bauhaus functionalism, Zollverein was once the world's most productive coal mine. It closed in 1986. Today the impressive industrial complex has been converted into a cultural centre, design museum and ice skating rink. Essen was European Capital of Culture in 2010. The Krupp family, who produced steel and weapons for two world wars from Essen, left behind an entire district of villas and workers' housing.`,
    lang: `Zollverein coal mine at Essen is one of the most fascinating industrial heritage sites in Europe and an example of how industrial heritage can be transformed into something beautiful and meaningful. It is also a monument to the Ruhr area's rise and fall.

The complex was built in 1932 in a strict Bauhaus functionalism that is captivating in its pure geometric clarity. Architects Fritz Schupp and Martin Kremmer designed the entire complex as a cohesive architectural unit — the coal sorting, the headframe, the engine room, the administration buildings — all in the same minimalist industrial spirit. Zollverein was not just a coal mine. It was a statement.

At its peak Zollverein was the world's most productive coal mine. Up to 12,000 miners worked here in three shifts, and up to 12,000 tonnes of coal were extracted per day. But the market changed. Cheap coal from Poland and Australia undermined the German mines. Zollverein closed on December 23, 1986.

Instead of demolishing the complex, the decision was made to preserve and transform it. Today Zollverein is a living cultural complex with a design museum designed by Norman Foster, a Ruhr museum about the region's industrial and social history, art installations, restaurants — and in winter one of Northern Germany's most popular ice skating rinks on top of the old coal sorting facility.

UNESCO recognised Zollverein as a World Heritage Site in 2001. Essen was European Capital of Culture in 2010 — and chose Zollverein precisely as a symbol of the region's cultural rebirth.`
  },

  {
    id: "duisburg",
    navn: "Duisburg — Rhine meets Ruhr",
    lat: 51.4344, lon: 6.7623,
    triggerKm: 3,
    side: "venstre",
    kortSek: 45,
    langSek: 180,
    kategori: "moderne",
    kort: `To the left the Rhine and Ruhr rivers meet at Duisburg — and here lies Europe's largest inland port. Every year 100 million tonnes of goods pass through. The Ruhr occupation in 1923 started here when French and Belgian troops marched in to control coal production as Germany failed to pay war reparations. The Love Parade tragedy in 2010 cost 21 people their lives when a crowd crush in a tunnel proved fatal.`,
    lang: `Duisburg is a place that concentrates the entire dramatic history of the Ruhr area. Here the Rhine and Ruhr rivers meet in a broad, brown waterscape, and at this confluence arose Europe's largest inland port.

Duisburg Port is Europe's absolute inland port champion. Every year over 100 million tonnes of goods are transhipped here — containers, coal, grain, chemicals, steel. The port is directly connected via the Rhine to Rotterdam and thus to the world's oceans, and it is a hub for goods to and from the European continent.

The Ruhr occupation of 1923 started in Duisburg. When the crisis-ridden Weimar Republic could not pay the war reparations imposed at the Versailles Peace Treaty, France and Belgium decided to take matters into their own hands. On January 11, 1923, 60,000 French and Belgian soldiers marched into the Ruhr area to directly control coal production. The German government responded by calling for passive resistance — all workers in the Ruhr should simply lay down their work. The colossal loss of tax revenue contributed directly to the Weimar Republic's hyperinflation that year, and the political radicalisation that followed paved the way for Hitler's rise.

The Love Parade tragedy in Duisburg on July 24, 2010 cost 21 young people their lives and left deep scars in the region's collective memory. The electronic music festival with over a million participants ended in catastrophe when the crowd crush in a tunnel to the festival area proved fatal. It is still Europe's deadliest music festival tragedy.`
  },

  {
    id: "duesseldorf",
    navn: "Düsseldorf",
    lat: 51.2217, lon: 6.7762,
    triggerKm: 3,
    side: "begge",
    kortSek: 45,
    langSek: 180,
    kategori: "by",
    kort: `Düsseldorf — North Rhine-Westphalia's elegant fashion city on the Rhine. The city's motto is "Schöner als Köln" — more beautiful than Cologne. Cologne always responds that Düsseldorf is just Cologne's most beautiful suburb. The rivalry is legendary. Düsseldorf is Japan's most popular European home city — 8,000 Japanese companies have offices here. Heinrich Heine is the most famous son, the poet who fled to Paris in exile. The Rhine promenade is Western Germany's most beautiful urban promenade.`,
    lang: `Düsseldorf is one of those German cities that surprises with its elegance, prosperity and international character. Located on the Rhine, with a beautiful old town centre and a modern skyline reflecting North Rhine-Westphalia's wealth, Düsseldorf is a city that knows what it is.

The rivalry with Cologne is legendary and cultivated with affection from both sides. Düsseldorf calls itself "more beautiful than Cologne," Cologne responds that Düsseldorf is just "Cologne's most beautiful suburb." Kölsch beer from Cologne may only be brewed in Cologne, while Düsseldorf responds with Altbier. The two cities meet every year in the Bundesliga with an intensity that surpasses most derby matches in Europe.

Heinrich Heine is Düsseldorf's most famous son. The poet and essayist who lived 1797-1856 is one of the absolute giants of German literature — and one of its most problematic, because he was Jewish, criticised the German establishment and ended up in voluntary exile in Paris. His poem "Die Loreley" is one of the most well-known German songs, and his ironic wit lives on in quotations to this day.

Düsseldorf is today Europe's Japanese outpost. Up to 8,000 Japanese companies have offices or representations in Düsseldorf, and the Japanese colony in Oberkassel is one of Western Europe's largest. The Japanese came in the 1950s and 1960s attracted by the city's trade orientation, the Rhine port and the proximity to industry.`
  },

  {
    id: "koeln_dom",
    navn: "Cologne Cathedral",
    lat: 50.9413, lon: 6.9583,
    triggerKm: 1,
    side: "højre",
    kortSek: 120,
    langSek: 420,
    kategori: "bygning",
    kort: `To the right Cologne Cathedral rises — 157 metres tall, 632 years under construction (1248-1880), and from 1880 to 1884 the world's tallest man-made structure. The relics of the Three Wise Men are kept here — this drew pilgrims from all over Europe in the Middle Ages. The Hohenzollern Bridge over the Rhine is today covered with 500,000 love locks. The RAF's 1,000-bomber raid in 1942 destroyed Cologne, but the cathedral survived. New Year's Eve 2015 on Cathedral Square changed the German political debate on migration.`,
    lang: `To the right Cologne Cathedral rises above the Rhine in all its overwhelming Gothic splendour — 157 metres tall, with two spires dominating the city's skyline that can be seen from great distances. It is impossible not to be struck by this monument that more than anything else in Europe symbolises the medieval Christian civilisation's ambitions and patience.

Construction began on August 15, 1248 when Archbishop Konrad von Hochstaden laid the foundation stone. The motivation was religious and political — Cologne wanted to house the relics of the Three Wise Men, brought from Milan in 1164, and create Europe's mightiest pilgrimage church. Pilgrims streamed from across the continent.

But construction proceeded slowly. Very slowly. In 1560 the work stopped completely, and a crane at the top of the half-finished southern tower stood for over 300 years as the city's landmark. It was the Romantic movement's renewed interest in the Middle Ages and Prussian royal support that revived the project in 1842. On October 15, 1880 — 632 years after the laying of the foundation stone — Cologne Cathedral was finally complete.

From 1880 to 1884, for four years, Cologne Cathedral was the world's tallest man-made structure. Then came the Washington Monument and later the Eiffel Tower to take the record.

The Hohenzollern Bridge you can see to the left over the Rhine is today covered with an estimated 500,000 love locks — padlocks placed by couples from all over the world as a symbol of eternal love. The weight is becoming a concern for the structure.

The RAF's 1,000-bomber raid on the night of May 31, 1942 was a turning point in the air war. 1,046 bombers dropped 1,455 tonnes of bombs. 600 hectares of Cologne burned. But Cologne Cathedral survived — apparently because British pilots used it as a navigation landmark and deliberately spared it.

New Year's Eve 2015-16 on Cathedral Square was an event that changed the German political debate. Hundreds of women were sexually harassed and robbed by groups of men of primarily North African origin. The event came to define the debate on migration and integration in the years that followed.`
  },

  {
    id: "bonn",
    navn: "Bonn — Beethoven's City",
    lat: 50.7374, lon: 7.0982,
    triggerKm: 2,
    side: "venstre",
    kortSek: 60,
    langSek: 240,
    kategori: "by",
    kort: `Bonn — West Germany's provisional capital from 1949 to 1990 and Ludwig van Beethoven's birthplace. Beethoven was born here on December 17, 1770 and is the most famous musical genius who ever lived. He was already hard of hearing when he composed his masterworks and completely deaf when he conducted the premiere of the 9th Symphony. When Berlin was reunified in 1990, Berlin took over the role of capital, but many ministries and UN institutions remained in Bonn.`,
    lang: `Bonn is a city with two great stories. One is about a musical genius who overcame the impossible. The other is about a democracy that grew from the ruins.

Ludwig van Beethoven was born in Bonn on December 17, 1770 as the son of a court musician. His talent was apparent early, but his childhood was not happy — his father was an alcoholic who tried to present him as a new Mozart child prodigy. In 1792, aged 21, Beethoven moved to Vienna and never returned to Bonn.

In Vienna he created some of music history's most central works — the Moonlight Sonata, the Waldstein Sonata, the Fidelio opera, the Eroica Symphony dedicated to Napoleon (and later erased when Napoleon crowned himself emperor). But tragedy lurked. From the late 1790s he began to lose his hearing. In 1802 he was so desperate that he contemplated suicide — he described it in the moving Heiligenstadt Testament.

But Beethoven did not give up. He continued composing as his hearing faded. When he conducted the premiere of the 9th Symphony with the triumphant "Ode to Joy" in April 1824, he was completely deaf. The audience rose in thunderous applause — he did not turn around, for he heard nothing. A soloist had to turn him around to show him the audience's reaction. He broke down weeping.

Bonn became West Germany's "provisional" capital in 1949 — chosen precisely because it was insignificant enough not to signal permanence. For 40 years the Federal Republic was governed from here. When the Wall fell in 1989 and reunification came in 1990, Berlin gradually took over the role, but many ministries and UN institutions remained. Bonn is today a beautiful, quiet university city on the Rhine.`
  },

  {
    id: "aachen",
    navn: "Aachen — Charlemagne's City",
    lat: 50.7753, lon: 6.0839,
    triggerKm: 3,
    side: "højre",
    kortSek: 90,
    langSek: 360,
    kategori: "by",
    kort: `Aachen — Charlemagne's capital and the place that more than anywhere else can call itself the cradle of European community. Aachen Cathedral from 796 is a UNESCO World Heritage Site and Western Europe's oldest cathedral still in continuous use. Charlemagne is buried here. The Charlemagne Prize is awarded every year to the person who has done most for European cohesion. In 1944 Aachen was the first German city captured by the Allies. Aachen University RWTH is one of Europe's largest technical universities.`,
    lang: `Aachen is one of those European cities that with full justification can call itself the cradle and spiritual centre of the European community. No other city can boast Charlemagne's personal connection in this way.

Charlemagne — Carolus Magnus, Karl der Große — ruled an empire stretching from the Atlantic to the Elbe, from the North Sea to the Mediterranean. He is the person who more than any other created medieval Europe as a cultural and political entity. His administration, his support for the church and education, his standardisation of weights and currency — all this laid the foundation for the Europe we know.

On Christmas Day 800 Pope Leo III crowned Charles as "Emperor of the Romans" in Saint Peter's Basilica in Rome. It was an epoch-marking moment — the Western Empire had been reborn 324 years after the fall of the Roman Empire. Charles himself said afterwards that he didn't know it would happen that day — but nobody believed that.

Aachen Cathedral, begun in 796, is the place Charlemagne chose as his court chapel and burial church. The octagonal Carolingian Octagon is the original chapel, and here you sit in 1,200 years of European history. Charlemagne's throne in the second floor is preserved. The cathedral is a UNESCO World Heritage Site.

The Charlemagne Prize is awarded every year since 1950 to the person who has done most for European integration. Konrad Adenauer, Winston Churchill, Jean Monnet, Helmut Schmidt, François Mitterrand and Helmut Kohl have received it. Emmanuel Macron received it in 2018 after his pro-European launch speech at the Sorbonne.

Aachen University RWTH (Rheinisch-Westfälische Technische Hochschule) is one of Europe's most prestigious technical universities with 45,000 students. Here the engineers who design the cars, processors and energy systems of the future are trained.`
  },

  {
    id: "liege",
    navn: "Liège — City on the Meuse",
    lat: 50.6326, lon: 5.5797,
    triggerKm: 3,
    side: "begge",
    kortSek: 60,
    langSek: 300,
    kategori: "by",
    kort: `Liège on the Meuse river — a Belgian industrial city with a dramatic war history. In August 1914 Belgian forts held Liège for 12 crucial days and perhaps saved France. Liège-Guillemins station is designed by Santiago Calatrava and is an architectural masterpiece. The flood disaster in July 2021 inundated the Liège region catastrophically and killed 36 people — the brutality of climate change demonstrated in the heart of Europe.`,
    lang: `Liège is a Belgian city that bears a past of industrial pride, dramatic war history and recent natural disasters. Located at the Meuse, at the point where the river cuts through the Walloon hills, Liège has always been a strategic point.

In August 1914 the German army executed the Schlieffen Plan — the great swing through Belgium to bypass the French defensive line and reach Paris in six weeks. The plan assumed Belgium would not resist. This proved fatally wrong.

The Belgian forts at Liège, built by engineer genius Henri Alexis Brialmont in the 1880s, were rings of heavily armoured concrete fortifications controlling all approaches. From August 5, 1914 the Belgian garrison under General Gérard Leman held the German attacks for twelve days. In those twelve days France mobilised its reserves, British troops landed in France, and the Russian army began pressing from the east.

The Schlieffen Plan's timetable completely collapsed. Instead of a six-week war came four years of trench warfare and ten million dead.

Liège-Guillemins station, opened in 2009 and designed by Spanish architect Santiago Calatrava, is one of Europe's most admired modern station buildings. The white steel construction with its sweeping roof is both functional and beautiful.

The flood disaster in July 2021 was a shocking reminder of the consequences of climate change. 200mm of rain in two days caused the Meuse and its tributaries to overflow their banks as not seen in recorded history. 36 people died in Belgium, and thousands lost their homes and possessions. It is events like these that give abstract climate warnings a human face.`
  },

  {
    id: "spa",
    navn: "Spa — World's Oldest Spa Town",
    lat: 50.4924, lon: 5.8626,
    triggerKm: 8,
    side: "højre",
    kortSek: 45,
    langSek: 180,
    kategori: "by",
    kort: `In the Ardennes to the right lies Spa — the world's oldest spa town, whose name has become a universal concept for luxury and wellbeing. Since the 1300s royals and aristocrats have flocked here for the mineral-rich springs. Peter the Great visited Spa in 1717. The name "spa" is today synonymous with wellness centres worldwide. The Circuit de Spa-Francorchamps, 10 km from the town, is one of Formula 1's most beautiful and dangerous tracks with the infamous Eau Rouge corner.`,
    lang: `The word "spa" is today a global concept for wellness, relaxation and luxury treatments. But few who use the word know it comes from a small Belgian mountain town in the Ardennes.

Spa has had its name since the 1300s. The iron-rich mineral springs in the area, first mentioned as a cure in 1326, quickly attracted the aristocracy from all over Europe. The water's iron content and natural carbonic acid — called "Pouhon" — helped with paralysis, gout and "nervous diseases," which in 18th century language covered everything from depression to boredom.

Spa's heyday was the 17th and 18th centuries. The English Parliament tried to regulate the export of water from Spa — too much of it was disappearing to England, they thought. Peter the Great visited Spa in 1717 and drank the spring water in large quantities. Charles II of England sought cure here. It was here the concept of "casino" was first formally used in Europe.

Gradually the designation "spa" spread as a generic term for bathhouses and wellness venues. Today "spa" is a word in over 50 languages with the same meaning — relaxation and wellbeing. From a small nail salon in China to a luxury resort on the Maldives.

The Circuit de Spa-Francorchamps, 10 kilometres from the town, is Formula 1's perhaps most beautiful and most respected track. The notorious Eau Rouge corner, where racing cars fly over a hilltop at unimaginable speed, is one of motorsport's iconic locations. Many drivers consider Spa the world's best racing circuit.`
  },

  {
    id: "bastogne",
    navn: "Bastogne — NUTS!",
    lat: 50.0025, lon: 5.7206,
    triggerKm: 15,
    side: "venstre",
    kortSek: 60,
    langSek: 240,
    kategori: "slag",
    kort: `15 km to the west in the Ardennes lies Bastogne — symbol of the Americans' resistance during the Battle of the Bulge in December 1944. When the German army surrounded the 101st Airborne Division, General von Lüttwitz demanded surrender. American General McAuliffe replied with a single word: "NUTS!" Bastogne held. It was Hitler's last desperate offensive and cost 80,000 Americans their lives. The Mardasson Memorial near Bastogne is one of Europe's most beautiful war memorials.`,
    lang: `Bastogne is a name that resonates in America with the same force as Thermopylae in Greece or Trafalgar in England. It is the symbol of unbreakable resistance.

The Battle of the Bulge began on December 16, 1944 and completely surprised the Allies. 200,000 German soldiers with 600 tanks broke through on a 130-kilometre wide front. It was Hitler's desperation turned into a war plan — an attempt to split the British and American armies and reach Antwerp, the Allied supply port.

Bastogne was a road junction of strategic importance. The 101st American Airborne Division — "The Screaming Eagles" — was ordered to capture and hold the town. When they arrived on December 19, they were surrounded by German forces. Ammunition, food and medicine ran out. It was December and bitterly cold. The sky was overcast and made air supply impossible.

On December 22 the German General Heinrich von Lüttwitz sent a formal note to the American commander demanding surrender to avoid "total annihilation." The 42-year-old General Anthony McAuliffe read the note, chuckled and replied with a single word: "NUTS!"

His staff officer had to explain to the confused German parliamentary officers what it meant. "It is a negative. In other words: your offer is flatly rejected."

Bastogne held. On December 26 General Patton's 3rd Army broke through and relieved the town. The offensive had failed. The Allies lost over 80,000 soldiers — dead, wounded and captured — but held. It was Nazi Germany's last major offensive.

The Mardasson Memorial near Bastogne, a five-pointed star-shaped monument bearing the names of the 76,890 Americans who fought and fell in the Ardennes, is one of Europe's most beautiful and moving war memorials.`
  },

  {
    id: "namur",
    navn: "Namur — Heart of Belgium",
    lat: 50.4660, lon: 4.8674,
    triggerKm: 5,
    side: "venstre",
    kortSek: 45,
    langSek: 180,
    kategori: "by",
    kort: `Namur at the confluence of the Meuse and Sambre — Belgium's geographical centre and Walloon capital. The citadel above the city is one of the best preserved military constructions in Belgium, built and rebuilt by the Burgundians, Spanish, French and Dutch. Namur was a hub in almost all European wars from the 1400s to 1940. Today the city is the centre of Wallonia's political and cultural life.`,
    lang: `Namur is a city that seems designed to understand the Belgian and the European. Located precisely at the confluence of the Meuse and Sambre, with an impressive citadel dominating the junction of the two rivers, Namur is a geographical and historical centre.

The citadel above Namur is one of the most mixed military constructions in Belgium — and that is deliberately formulated. Namur has for four centuries belonged to and been besieged by virtually every European great power that has ever had interests in the region. The Burgundians fortified it in the 1400s. The Spanish, who ruled the Netherlands, rebuilt it in the 1500s-1600s. The French under Vauban, Louis XIV's famous fortification engineer, revolutionised the complex in the 1700s. The Dutch added their mark. The English under Wellington used it during the Napoleonic wars.

Namur was simply the point one had to control to dominate Belgium. Whoever held Namur controlled communications between north and south, east and west.

Today Namur is Wallonia's political and cultural centre. Wallonia, the French-speaking part of Belgium south of the language border, has its regional parliament and institutions here. Belgium's linguistic and cultural dual conflicts are a persistent source of political crisis in the country, and Namur is in many ways the Walloons' answer to the Flemish Bruges.`
  },

  {
    id: "belgien_frankrig_graense",
    navn: "The Belgian-French Border",
    lat: 49.8748, lon: 4.1582,
    triggerKm: 3,
    side: "begge",
    kortSek: 45,
    langSek: 180,
    kategori: "moderne",
    kort: `We're now crossing the border between Belgium and France — a border that is completely invisible in open Schengen Europe today, but was historically one of the world's most contested. The Western Front's trenches from the First World War ran precisely along this border. Throughout the war the German army held France occupied up to the border. The graves of the millions who fell here are everywhere in this landscape.`,
    lang: `We are now crossing the Belgian-French border and find ourselves in one of Europe's most historically charged border landscapes. Today there is nothing to see — no barrier, no guard, no marking except perhaps a small sign. The Schengen Agreement from 1985, in force from 1995, effectively abolished the inner European borders.

But it only takes a little imagination to sense what this terrain carries within it.

On August 4, 1914 the German army crossed the Belgian border. Three weeks later Belgium is occupied and German troops are at the Marne north of Paris. The French army and British troops resist. The front stabilises. For the next four years two million soldiers dig themselves into trenches running from the North Sea to the Swiss border — and many of these trenches run precisely through this landscape we're looking out at.

It is hard to imagine it now. The rolling fields of wheat and sunflowers, the peaceful village churches, the quiet country roads. But below us, under the plough layer, there are still grenades, shell casings and human bones. Every spring French and Belgian farmers plough up bones from the fields. Sapeurs — engineer corps specialised in explosive disposal — still remove hundreds of unexploded shells from the First World War every year.

Over 10 million soldiers fell in the First World War. A disproportionately large share of them in the landscape we are now passing through.`
  },

  {
    id: "laon",
    navn: "Laon — Cathedral City on the Rock",
    lat: 49.5638, lon: 3.6248,
    triggerKm: 6,
    side: "venstre",
    kortSek: 45,
    langSek: 180,
    kategori: "bygning",
    kort: `To the north you can glimpse Laon — a medieval city that sits atop a striking rock 100 metres above the plain. Laon's Gothic cathedral from 1160 is one of France's oldest and directly influenced the design of Notre-Dame de Paris. The towers' carved oxen celebrate the animals that hauled material up the cliff during construction. During the First World War Laon was the centre of the German occupation of Northern France.`,
    lang: `Laon is one of those French medieval cities that has preserved its character in a way that is almost miraculous. Located on an isolated rocky outcrop rising 100 metres above the surrounding Picardy plain, Laon is visible from great distances and has always had a natural strategic advantage.

Laon's Gothic cathedral, Notre-Dame de Laon, dates from 1160 and is one of France's oldest Gothic cathedrals. It is a technical and artistic milestone — it was here that Gothic architects first experimented with the constructions that later defined the style. Notre-Dame de Paris is directly inspired by Laon.

The most charming feature of the cathedral is the oxen. The 16 carved oxen that adorn the towers are a tribute to the animals that for years hauled the heavy stones up the cliff to the building site. They are unusual in Gothic architecture — normally saints and angels are depicted, not working animals. But the architects in Laon wanted to honour the true builders.

During the First World War the German army occupied Laon from 1914 to 1918. Laon was the centre for the German administration of the occupied French territories — a parallel France under German control. When the war ended in November 1918 and the German troops withdrew, large parts of Northern France had been systematically plundered of machines, raw materials and art objects.`
  },

  {
    id: "reims",
    navn: "Reims — Coronation City",
    lat: 49.2583, lon: 4.0317,
    triggerKm: 8,
    side: "højre",
    kortSek: 90,
    langSek: 360,
    kategori: "by",
    kort: `To the right you can glimpse Reims — France's coronation cathedral, the city of champagne and the site of Germany's surrender in 1945. Notre-Dame de Reims from 1211 is the coronation church for almost all French kings since Clovis in 496. Joan of Arc escorted Charles VII to his coronation here in 1429. During the First World War the cathedral was almost totally destroyed. On May 7, 1945 German generals signed Germany's unconditional surrender in Reims. The champagne houses Taittinger and Ruinart store millions of bottles in the chalk subsoil.`,
    lang: `Reims is one of those French cities that is hard to overestimate. Here France is in its most concentrated, sacred and proudest form — kingdom, church, champagne and war history gathered in one place.

Notre-Dame de Reims, begun in 1211, is one of the absolute masterworks of French Gothic. But its significance goes beyond architecture. Since Clovis — the first Frankish king — was baptised here in 496, almost all French kings have been crowned in Reims. The coronation ritual with the holy oil, supposedly brought by a dove from heaven according to tradition, was crucial for legitimising the French royal power as divinely sanctioned.

Joan of Arc is inextricably linked with Reims. In 1429, during the Hundred Years' War, she led the French army to victory at Orléans. She then escorted the crown prince Charles through hostile territory to reach Reims, where he was crowned Charles VII on July 17, 1429. That was her mission. The following year she was captured and burned as a witch in Rouen.

The First World War was a catastrophe for Reims. From September 1914 the German front line stood only a few kilometres from the city, and for four years German artillery systematically bombarded Reims and the cathedral. A German captain in his diary: "We fire on the cathedral because the French use the tower as an observation post." That is probably true — but the explanation has never been forgiven in France.

On May 7, 1945, at 2:41 am, German General Alfred Jodl signed Germany's unconditional surrender in a red schoolhouse in Reims — Eisenhower's headquarters. The war in Europe was officially over. Stalin insisted on a ceremonial repetition in Berlin the night of May 9 — and that is why V-E Day is celebrated on May 8 in the West and May 9 in Russia and Eastern Europe.

The champagne region beneath Reims contains a labyrinth of chalk tunnels — "crayères" — where the champagne houses store millions of bottles. Taittinger, Ruinart (the world's oldest champagne house, founded 1729), and Mumm are all here. Champagne-Ardenne is a UNESCO World Heritage Site.`
  },

  {
    id: "epernay",
    navn: "Épernay — Capital of Champagne",
    lat: 49.0400, lon: 3.9597,
    triggerKm: 5,
    side: "begge",
    kortSek: 45,
    langSek: 180,
    kategori: "by",
    kort: `We're passing close to Épernay — the undisputed capital of champagne. Avenue de Champagne is the world's richest street measured by underground storage: under the 1.5-km avenue lie 200 million bottles of champagne in the chalk subsoil. Here Moët & Chandon, Perrier-Jouët and Pol Roger have their cellars. Dom Pérignon was a monk at the monastery near Épernay who according to legend discovered the champagne method. He allegedly cried to his brothers: "Brothers, come quickly, I am drinking stars!"`,
    lang: `Épernay is a quiet provincial town that does not immediately signal wealth. But under the streets hides one of the world's most extravagant undergrounds.

Avenue de Champagne, running from the town centre eastward, is according to Napoleon III's contemporaries the world's richest street — and this is not a figure of speech, it is literally true. Under the 1.5 kilometres of the avenue, below the elegant 19th century facades, lie in the chalk subsoil an estimated 200 million bottles of champagne. Moët & Chandon, Perrier-Jouët, Pol Roger, Mercier — all with their cellars directly under the street.

The champagne method — méthode champenoise — requires that the wine undergoes its second fermentation in the bottle. That is what creates the bubbles. The process takes years. The bottles are regularly turned to collect yeast sediment in the neck. And the chalk subsoil of Épernay is perfect — constant temperature of 10-12 degrees, constant humidity, darkness. Nature's own wine cellar.

Dom Pérignon, Benedictine monk at the abbey of Hautvillers near Épernay, is legendarily associated with the discovery of champagne. The story goes that in 1688 he tasted a wine that had started to bubble and cried to his brothers: "Brothers, come quickly, I am drinking stars!" It is probably a legend — but Moët & Chandon named its prestige champagne after him, and today Dom Pérignon is one of the world's most recognised luxury brand names.

During the First World War the German front reached close to Épernay. The champagne houses evacuated parts of their stocks and hid bottles behind bricked-up walls in the cellars. It worked. Most survived.`
  },

  {
    id: "marne",
    navn: "The Marne River",
    lat: 48.9500, lon: 3.5000,
    triggerKm: 5,
    side: "venstre",
    kortSek: 60,
    langSek: 240,
    kategori: "slag",
    kort: `We're crossing the Marne river — with it one of the First World War's most decisive battlefields. The First Battle of the Marne in September 1914 stopped the German march on Paris — 600 Parisian taxis drove French reserve soldiers to the front. The Second Battle of the Marne in July 1918 turned the entire course of the war. Château-Thierry a little downstream was the first place American troops fought against German forces in 1918. The Marne Canal is today a popular sailing and canoe route.`,
    lang: `The Marne river is a relatively modest waterway that winds peacefully through the champagne landscape. But it carries two of the First World War's absolutely most decisive battles in its name — and thereby in some sense the course of world history.

The First Battle of the Marne took place September 5-12, 1914. The German Schlieffen Plan required France to be defeated in six weeks. The German army had reached the Marne, only 40 kilometres from Paris. France seemed on the brink of collapse.

General Joseph Joffre gathered his scattered troops for a counterattack against the German flank. The critical moment came when the German 1st and 2nd Armies lost coordination and created a gap in the front. British and French troops pressed into the gap.

And here comes the taxi legend. General Joseph Gallieni, the military governor of Paris, lacked transport to move reserve soldiers to the front. He simply requisitioned all available taxis in Paris — about 600 Renault AG vehicles. During the night of September 6-7, they made two trips with a total of 6,000 soldiers. The taxis are probably not decisive in themselves, but they are a wonderful symbol of France's desperate improvisation.

The German army retreated. The Schlieffen Plan had failed. Instead of a six-week war came four years.

The Second Battle of the Marne in July 1918 was the final turning point. On July 15 the German army launched its last great offensive. On July 18 the French and Americans struck back. The German army began a retreat it never recovered from. Four months later the war was over.

Today the Marne flows peacefully towards the Seine. Along the river there are campsites and canoe hire. It is hard to believe that this quiet river was once stained red.`
  },

  {
    id: "meaux",
    navn: "Meaux — Home of Brie",
    lat: 48.9600, lon: 2.8800,
    triggerKm: 5,
    side: "højre",
    kortSek: 30,
    langSek: 120,
    kategori: "by",
    kort: `Meaux — an ancient cathedral city on the Marne that has entered culinary history as the home of Brie de Meaux, "queen of cheeses." Napoleon had a personal connection to the cheese. Meaux Cathedral from the 13th century is a beautiful Gothic cathedral. At the Congress of Vienna in 1815, Talleyrand declared Brie de Meaux "king of cheeses" in a diplomatic manoeuvre that says more about French gastronomic nationalism than geopolitics.`,
    lang: `Meaux is a quiet market town on the Marne that does not immediately seem to offer world-historical drama. But Meaux has its very own chapter in the French national self-understanding — and it concerns cheese.

Brie de Meaux is one of France's most revered cheeses and carries AOC — Appellation d'Origine Contrôlée — protection, meaning it may only be produced in a specific geographical area around Meaux. The creamy, white, soft cheese with its characteristic white mould has been produced in this region for at least 800 years.

Napoleon was a personal fan. During a diplomatic dinner apparently around 1815 he commented that Brie de Meaux was the only cheese that never disappointed him, even during his campaigns.

The most famous episode related to the Congress of Vienna in 1815, when Europe's leaders met to redraw the continent after Napoleon's fall. The French diplomat Charles-Maurice de Talleyrand, master at manoeuvring the defeated France to honourable terms, organised a cheese competition. Representatives of the participating nations brought cheeses from their homelands, and Talleyrand presented Brie de Meaux. The judges declared it "queen of cheeses."

It is a good story. It may be apocryphal. But it illustrates the French view of gastronomy as statecraft.`
  },

  {
    id: "seine_saint_denis",
    navn: "Seine-Saint-Denis — Paris Suburbs",
    lat: 48.9100, lon: 2.4000,
    triggerKm: 5,
    side: "begge",
    kortSek: 45,
    langSek: 180,
    kategori: "moderne",
    kort: `We're approaching Paris and now travelling through Seine-Saint-Denis — France's most diverse and socially challenged department. Up to 1.6 million people from 180 nations live here. The banlieue riots of 2005 started in Clichy-sous-Bois here and spread to all of France for three weeks with car burnings. Paris 2024 Olympics had the Stade de France here as its centre. The Basilica of Saint-Denis holds the graves of all French kings from Dagobert to Louis XVIII.`,
    lang: `We are now entering the Paris metropolitan area and passing through Seine-Saint-Denis — département 93 in the French system, and one of the most fascinating and complex social laboratories in Europe.

Seine-Saint-Denis contains 1.6 million people from approximately 180 nations. It is one of France's poorest and most socially challenged departments, with high unemployment, low education levels and housing that doesn't meet needs. It is also where France confronts its post-colonial self — a large proportion of the population originates from Morocco, Algeria, Tunisia and sub-Saharan Africa.

The banlieue riots that began in Clichy-sous-Bois on October 27, 2005 were an explosion that came but didn't surprise those who knew the reality of these suburbs. Two young men — Zyed Benna and Bouna Traoré — fled from police and hid in an electrical substation. They died from electric shock. For three weeks afterwards cars burned in Seine-Saint-Denis and subsequently throughout France. Over 9,000 cars and public buildings burned. The government declared a state of emergency.

Paris 2024 Summer Olympics placed the Stade de France — France's national stadium, capacity 80,000 — and a number of venues in Seine-Saint-Denis. It was a deliberate political decision to place Olympic pride in a marginalised area.

The Basilica of Saint-Denis, which we are now passing, is France's royal burial church. Since Dagobert I in the 600s virtually all French kings have been buried here. Marie Antoinette, Louis XVI, Louis XVIII — all rest here.`
  },

  {
    id: "sacre_coeur",
    navn: "Sacré-Cœur and Montmartre",
    lat: 48.8867, lon: 2.3431,
    triggerKm: 3,
    side: "højre",
    kortSek: 45,
    langSek: 180,
    kategori: "bygning",
    kort: `To the right, on Montmartre's white hill above Paris, you can see Sacré-Cœur — the white Byzantine-Romanesque basilica that has dominated Paris's northern horizon since 1914. Sacré-Cœur is a monument to a national trauma — France's humiliation in 1870-71 during the Prussian war and the Paris Commune. Montmartre was at the turn of the 20th century Europe's artistic centre — Picasso, Modigliani, Toulouse-Lautrec and Utrillo lived and worked here. The Moulin Rouge is at the foot of the hill.`,
    lang: `To the right, where Paris's northern suburbs rise toward the 130-metre high Montmartre butte, white and majestic, Sacré-Cœur Basilica rests. Seen from a distance it is one of the most characteristic elements of Paris's silhouette.

Sacré-Cœur is a monument to a national trauma. In 1870-71 France suffered a humiliating defeat to Prussia — Paris was besieged for four months, France lost Alsace-Lorraine, and a Prussian victory parade marched down the Champs-Élysées. Immediately afterwards arose the Paris Commune, the radical socialist self-government experiment that for 72 days controlled Paris, before the French army crushed it in a bloody week that cost 10,000 Communards their lives.

Sacré-Cœur was pious bourgeois Frenchmen's reconciliatory offering to God for France's sins — that is the official motivation, and it is controversial to this day. Construction began in 1875 and was completed in 1914. The white stone is a particular limestone that becomes whiter in contact with rain, giving the basilica its characteristic colour.

Montmartre, the hill Sacré-Cœur stands on, was in the early 20th century Europe's most creative neighbourhood. Rents were low, the atmosphere bohemian. Pablo Picasso lived in the "Bateau-Lavoir" from 1904 to 1909 and painted here "Les Demoiselles d'Avignon," which founded Cubism. Amedeo Modigliani, Henri de Toulouse-Lautrec, Maurice Utrillo — all drew and painted Montmartre's streets.

The Moulin Rouge, the cabaret with the famous red windmill, opened in 1889 at the foot of the Montmartre hill and is still in operation. Toulouse-Lautrec's posters of its dancers are iconic.`
  },

  {
    id: "paris_nord",
    navn: "Paris Gare du Nord",
    lat: 48.8809, lon: 2.3553,
    triggerKm: 1,
    side: "foran",
    kortSek: 90,
    langSek: 360,
    kategori: "by",
    kort: `We're arriving at Paris Gare du Nord — Europe's busiest station with 700,000 passengers daily. The station opened in 1864 and was the departure point for millions of soldiers in both world wars. Today Eurostar to London, Thalys to Brussels and Amsterdam, and TGV to all of France depart from here. Notre-Dame reopened restored in December 2024 after the fire in 2019. And Paris 2024 Olympics transformed the Seine into a swimming pool with the Eiffel Tower as backdrop. Welcome to the world city.`,
    lang: `We are arriving at Paris Gare du Nord — and with it at the end of one of Europe's most historically rich railway corridors. From the Vikings' Roskilde to the Hanseatic League's Lübeck, from Cologne Cathedral's 632-year construction history to the Battle of the Bulge's last desperate fighting, from champagne's chalk subsoil to the Marne Miracle's bloody riverbanks — we have traversed a thousand years of European civilisation in the course of a day.

Paris Gare du Nord is Europe's busiest railway station with over 700,000 passengers daily — and that figure is not just a record, it is twice as many as London's Victoria Station, which is otherwise one of Europe's busiest. The station serves Northern France, Belgium, the Netherlands, England and as terminus for the train we travelled on, a journey through Northern Germany and Scandinavia.

The building dates from 1864, designed by architect Jacques Ignace Hittorff in neo-classical style. The 23 large statues at the top of the facade represent the cities the station serves — European capitals and French provincial cities side by side as a monument to the railway's unifying power.

During the First World War Gare du Nord was the primary departure point for French and British soldiers to the front in Flanders and Picardy. Millions said farewell to families on these platforms. During the Second World War Nazi Germany deported Jews from Gare du Nord to extermination camps in the east — platforms 2 and 3 were particularly used for the deportation trains.

Eurostar to London has departed from here since 1994. The Channel Tunnel has made Paris two hours and fifteen minutes from London — and London is in a sense closer than Nice.

Notre-Dame de Paris burned on April 15, 2019 in an inferno that shocked the entire world. The spire and roof structure collapsed. But the towers stood. 340,000 donors from 150 countries contributed a total of one billion euros to the restoration. On December 7, 2024 — five years and eight months after the fire — Notre-Dame reopened in restored splendour.

Paris 2024 Summer Olympics was a declaration by a city and a nation about their self-understanding. The opening ceremony along the Seine, the swimmers diving into the river, the marathon route past the great monuments — it was Paris telling the world: we are still the world city.

Welcome to Paris.`
  }

];

export default STEDER;
