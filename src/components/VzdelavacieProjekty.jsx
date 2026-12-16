import { Link } from "react-router";
import PhotoGallery from "./PhotoGallery";

/* =========================================================
   VČELY ĽUĎOM – ĎALŠIE VZDELÁVACIE PROJEKTY
   Každý záznam vytvára jednu kartu a jednu podstránku.
   ========================================================= */

export const dalsieProjekty = [
  {
    path: "/svet-vciel-v-modre",
    title: "Celá škola objavovala svet včiel v Modre",
    date: "22. jún 2026",
    place: "Súkromná základná škola EUREKA, Modra",
    description: "Dva vzdelávacie programy prispôsobené žiakom prvého a druhého stupňa základnej školy.",


mainPhoto: {
  src: "/images/modra/modra-hlavna.webp",
  alt: "Spoločná fotografia účastníkov včelárskeho workshopu v škole EUREKA v Modre",
  width: 1600,
  height: 900,
  caption: "Celá škola objavovala svet včiel v Modre – 22. júna 2026",
},

gallery: {
  folder: "/images/modra",
  count: 22,
  title: "Fotogaléria zo základnej školy EUREKA v Modre",
},


    paragraphs: [
      `S projektom Včely ľuďom sme zavítali do súkromnej základnej školy EUREKA v Modre, kde sme do našich vzdelávacích aktivít zapojili žiakov celej školy. Keďže sa workshopov zúčastnili žiaci prvého aj druhého stupňa, pripravili sme dva obsahovo a metodicky odlišné vzdelávacie programy prispôsobené ich veku a vedomostiam.`,
      `Mladší žiaci objavovali svet včiel prostredníctvom didaktických hier, pohybových aktivít a názorných ukážok. Spoločne sme si vyskúšali, ako prebieha opeľovanie rastlín, naučili sme sa komunikovať pomocou včelích tancov a zisťovali sme, ako včely vidia, žijú a bránia svoje včelstvo.`,
      `So staršími žiakmi sme sa do sveta včiel ponorili hlbšie. Venovali sme sa morfológii a anatómii včely medonosnej, organizácii včelstva, významu opeľovačov, včelárskej praxi a včelím produktom. Pri skúmaní stavby tela včely využívali okrem stereomikroskopu aj svetelný mikroskop s preparátmi a 3D anatomický model včely. Svoje získané vedomosti si na záver overili v interaktívnom kvíze Kahoot!.`,
      `Spoločnou súčasťou oboch vzdelávacích programov bolo pozorovanie živých včiel v prezentačnom úli, manipulácia so živými trúdmi, práca s včelárskymi pomôckami, skúšanie ochranného včelárskeho odevu a výroba sviečok z včelieho vosku. Každý žiak si okrem nových poznatkov a zážitkov odniesol vlastnoručne vyrobenú sviečku a malý pohár medu.`,
      `Škole sme zároveň darovali lipu, ktorá bude v budúcnosti zdrojom potravy pre včely a ďalšie opeľovače. Teší nás, že sa nám počas jedného dňa podarilo zapojiť do environmentálneho vzdelávania celú základnú školu v Modre a priblížiť svet včiel rôznym vekovým skupinám. Ďakujeme škole EUREKA za spoluprácu a všetkým žiakom za ich zvedavosť, nadšenie a aktívne zapojenie.`,
    ],
  },
  {
    path: "/vcelie-tance-v-modranke",
    title: "Od včelích tancov ku kvitnúcej lúke v Modranke",
    date: "23. jún 2026",
    place: "Základná škola, Modranka",
    description: "Zážitkové vzdelávanie žiakov prvého stupňa a podpora biodiverzity prostredníctvom kvitnúcej lúky.",


mainPhoto: {
  src: "/images/modranka/modranka-hlavna.webp",
  alt: "Spoločná fotografia žiakov a účastníkov včelárskeho workshopu v Modranke",
  width: 1600,
  height: 1200,
  caption: "Od včelích tancov ku kvitnúcej lúke v Modranke – 23. júna 2026",
},

gallery: {
  folder: "/images/modranka",
  count: 27,
  title: "Fotogaléria zo základnej školy v Modranke",
},


    paragraphs: [
      `Ako vidí včela svet? Ako ostatným včelám prezradí, kde sa nachádzajú kvitnúce rastliny? A prečo sú opeľovače také dôležité pre našu prírodu? Odpovede na tieto aj mnohé ďalšie otázky sme spoločne hľadali so žiakmi prvého stupňa základnej školy v Modranke, kam sme zavítali s projektom Včely ľuďom.`,
      `Prostredníctvom hier, pohybových aktivít a názorných ukážok sa žiaci na chvíľu preniesli do sveta včiel. Vyskúšali si proces opeľovania rastlín, komunikovali pomocou včelích tancov, objavovali zákonitosti života vo včelstve a zisťovali, ako sa včely dokážu brániť pred svojimi nepriateľmi. Veľkým zážitkom bolo skúmanie stavby tela včely pod stereomikroskopom, pozorovanie živého včelstva v prezentačnom úli a manipulácia so živými trúdmi. Žiaci sa zoznámili s včelárskymi pomôckami, vyskúšali si ochranný včelársky odev a v tvorivej dielni si vyrobili vlastné sviečky z včelieho vosku. Nechýbalo ani kreslenie včiel a súťaž o tematické ceny.`,
      `Naše vzdelávanie však nekončí pri samotnom spoznávaní včiel. Dôležitou súčasťou projektu je aj vytváranie priaznivých podmienok pre život opeľovačov. Škole sme preto venovali osivo na založenie biodiverzitnej lúky, ktorá môže v budúcnosti priniesť do školského prostredia viac farieb, života a potravy pre včely, motýle a ďalšie opeľovače. Každý žiak si z workshopu odniesol vlastnoručne vyrobenú sviečku, malý pohár medu a množstvo nových poznatkov. Veríme, že aj vďaka takýmto zážitkom si deti budujú pozitívny vzťah k prírode a uvedomujú si, že k jej ochrane môže prispieť každý z nás.`,
      `Ďakujeme škole za spoluprácu a malým bádateľom za ich zvedavosť, nadšenie a chuť objavovať.`,
    ],
  },
  {
    path: "/vcelarsky-tyzden-v-brestovanoch",
    title: "Včelársky týždeň vyvrcholil v Brestovanoch",
    date: "26. jún 2026",
    place: "Základná škola, Brestovany",
    description: "Včelársky workshop pre najmladších školákov v historickom areáli kaštieľa.",

    mainPhoto: {
  src: "/images/brestovany/brestovany-hlavna.webp",
  alt: "Spoločná fotografia účastníkov včelárskeho workshopu v Brestovanoch",
  width: 1200,
  height: 1600,
  caption: "Včelársky týždeň vyvrcholil v Brestovanoch – 26. júna 2026",
},

gallery: {
  folder: "/images/brestovany",
  count: 24,
  title: "Fotogaléria zo základnej školy v Brestovanoch",
},

    paragraphs: [
      `Po návšteve základných škôl v Modre a Modranke sme náš týždeň plný včiel, objavovania a zážitkového vzdelávania zavŕšili v Brestovanoch. Tentokrát nás privítalo výnimočné prostredie historického areálu kaštieľa, v ktorom sídli aj miestna základná škola.`,
      `So žiakmi prvého stupňa sme sa vydali na dobrodružnú cestu do sveta včiel. Prostredníctvom hier, pohybových aktivít a názorných ukážok sme objavovali, ako včely vnímajú svoje okolie, komunikujú, opeľujú rastliny a spolupracujú pri zabezpečovaní života celého včelstva. Deti sa na chvíľu samy premenili na usilovné opeľovače a vyskúšali si aj komunikáciu pomocou včelích tancov.`,
      `Od pohybových aktivít sme sa presunuli k malým vedeckým objavom. Žiaci skúmali stavbu tela včely pod stereomikroskopom, pozorovali živé včely v prezentačnom úli a učili sa rozlišovať včeliu matku, robotnice a trúdy. Nechýbala ani manipulácia so živými trúdmi, skúšanie včelárskeho odevu a objavovanie včelárskych pomôcok. Svoju kreativitu mohli deti prejaviť pri kreslení včiel a výrobe vlastných sviečok z včelieho vosku.`,
      `V Brestovanoch sme však chceli zanechať aj niečo, čo bude mať význam ďaleko za hranicami jedného vzdelávacieho dňa. Škole sme preto darovali lipu určenú na výsadbu v krásnom historickom areáli kaštieľa. Veríme, že sa stane prirodzenou súčasťou tohto výnimočného prostredia a jej kvety budú v budúcnosti poskytovať potravu mnohým generáciám opeľovačov. Škole sme zároveň venovali knihu o včelách, prostredníctvom ktorej môžu žiaci pokračovať v objavovaní ich fascinujúceho sveta aj po skončení workshopu.`,
      `Každý žiak si z workshopu odniesol vlastnoručne vyrobenú sviečku, malý pohár medu a nové poznatky zo sveta včiel.`,
      `Náš bzučivý týždeň sme tak zakončili na mieste, kde sa stretáva história, vzdelávanie a príroda. Ďakujeme základnej škole v Brestovanoch za spoluprácu a všetkým malým bádateľom za ich zvedavosť, tvorivosť a nadšenie.`,
    ],
  },
  {
    path: "/svet-vciel-v-kniznici-v-trnave",
    title: "Keď knižničná záhrada v Trnave ožila svetom včiel",
    date: "9. júl 2026",
    place: "Knižnica Juraja Fándlyho v Trnave",
    description: "Letný workshop pre deti a rodiny v záhradnej čitárni, na ktorom sa stretlo viac ako 70 účastníkov.",


mainPhoto: {
  src: "/images/kniznica/kniznica-hlavna.webp",
  alt: "Zážitkové včelárske vzdelávanie v záhrade Knižnice Juraja Fándlyho v Trnave",
  width: 1600,
  height: 900,
  caption: "Keď knižničná záhrada v Trnave ožila svetom včiel – 9. júla 2026",
},

gallery: {
  folder: "/images/kniznica",
  count: 16,
  title: "Fotogaléria z Knižnice Juraja Fándlyho v Trnave",
},


    paragraphs: [
      `Kto povedal, že počas letných prázdnin sa deti nechcú učiť? Naše júlové stretnutie v Trnave nás presvedčilo o pravom opaku. V nádhernom prostredí záhradnej čitárne Knižnice Juraja Fándlyho v Trnave sme zažili výnimočné dopoludnie, ktoré spojilo poznávanie prírody, tvorivosť a radosť zo spoločných zážitkov.`,
      `V spolupráci s oddelením pre deti sme v rámci Prázdninového superklubu zorganizovali zážitkový včelársky workshop pre deti a rodiny. Išlo o jediné podujatie v rámci projektu Včely ľuďom určené širokej verejnosti. Mimoriadne nás potešil obrovský záujem, pretože na jednom workshope sa stretlo viac ako 70 účastníkov! Výnimočnosť tohto stretnutia spočívala aj v jeho vekovej rozmanitosti. Na jednom mieste sa stretli deti rôznych vekových kategórií, ktoré spájala zvedavosť a chuť objavovať. Prostredníctvom interaktívnych aktivít sme spoločne spoznávali život včiel, ich jedinečné schopnosti, spôsob komunikácie, fungovanie včelstva a nenahraditeľný význam opeľovačov pre našu prírodu.`,
      `Deti si vyskúšali opeľovanie rastlín, komunikáciu pomocou včelích tancov, skúmali detaily včelieho tela pod stereomikroskopom a pozorovali živé včelstvo v prezentačnom úli. Veľkým lákadlom bola aj možnosť manipulovať so živými trúdmi, spoznávať včelárske pomôcky a vyskúšať si ochranný včelársky odev. Osobité čaro mala záverečná tvorivá dielňa, ktorú sme presunuli priamo do vonkajšieho prostredia parku. Pod holým nebom, obklopení zeleňou a príjemnou letnou atmosférou, sme spoločne vyrábali sviečky z voňavého včelieho vosku. Spojenie tvorivej činnosti s pobytom v prírode dodalo celému podujatiu nezameniteľnú atmosféru. Nechýbala ani sladká odmena v podobe malého pohárika medu. Knižnici sme zároveň venovali knihu o včelách, aby sa jej malí čitatelia mohli k objavovaniu včelieho sveta kedykoľvek vrátiť.`,
      `Toto stretnutie nám ukázalo, že environmentálne vzdelávanie má svoje miesto nielen v školských laviciach, ale aj v knižniciach, parkoch a počas voľných letných dní. Obrovský záujem verejnosti nás nesmierne potešil a stal sa pre nás ďalšou motiváciou pokračovať v aktivitách, ktoré približujú prírodu ľuďom všetkých vekových kategórií.`,
      `Na júlové dopoludnie v Trnave máme dodnes krásne spomienky. Ďakujeme oddeleniu pre deti Knižnice Juraja Fándlyho v Trnave za výbornú spoluprácu a všetkým účastníkom za ich záujem, nadšenie a úžasnú atmosféru.`,
    ],
  },
  {
    path: "/svet-vciel-so-seniormi-v-trnave",
    title: "Láska k prírode nepozná vek ani medzi seniormi v Trnave",
    date: "16. júl 2026",
    place: "Stredisko Evanjelickej diakonie Trnava",
    description: "Osobné stretnutie so seniormi, poznávanie sveta včiel a spoločná výroba voskových sviečok.",

    mainPhoto: {
  src: "/images/diakonia/diakonia-hlavna.webp",
  alt: "Spoločná výroba sviečok so seniormi v Stredisku Evanjelickej diakonie",
  width: 1200,
  height: 1600,
  caption: "Láska k prírode nepozná vek – 16. júla 2026",
},

gallery: {
  folder: "/images/diakonia",
  count: 49,
  title: "Fotogaléria zo Strediska Evanjelickej diakonie v Trnave",
},

    paragraphs: [
      `Na objavovanie nových vecí nikdy nie je neskoro. O tom sme sa opäť presvedčili počas júlového workshopu v zariadení pre seniorov Strediska Evanjelickej diakonie v Trnave, kde nás privítalo krásne prostredie historickej budovy a mimoriadne príjemná rodinná atmosféra. Po sérii vzdelávacích aktivít pre deti a mládež sme tentokrát svet včiel priblížili staršej generácii. Menšia skupina účastníkov nám umožnila vytvoriť osobnejšie prostredie, venovať viac priestoru individuálnemu prístupu, spoločným rozhovorom a objavovaniu vlastným tempom.`,
      `Prostredníctvom názorných ukážok a prezentácie prispôsobenej cieľovej skupine sme spoločne spoznávali fascinujúci život včelieho spoločenstva, jedinečné schopnosti včiel, ich spôsob komunikácie a nenahraditeľnú úlohu opeľovačov v prírode. Venovali sme sa aj včelárstvu, včelím produktom a ich využitiu v každodennom živote. Ani pri tomto stretnutí nechýbalo praktické objavovanie. Účastníci mali možnosť pozorovať detaily včelieho tela pod stereomikroskopom, preskúmať anatomický 3D model včely, sledovať život včelstva v prezentačnom úli a oboznámiť sa so skutočnými včelárskymi pomôckami.`,
      `Jedným z najkrajších momentov nášho stretnutia bola spoločná výroba sviečok z včelieho vosku, ktorú sme si užili priamo na vonkajšej terase zariadenia. V príjemnej letnej atmosfére sme spojili tvorivosť, oddych a radosť zo spoločnej činnosti. Nechýbala ani sladká pozornosť v podobe malého pohárika medu. Aj na tomto mieste sme chceli zanechať niečo trvalé. Zariadeniu sme preto darovali lipu, ktorej kvety budú v budúcnosti poskytovať potravu včelám a ďalším opeľovačom, a zároveň knihu o včelách, ktorá umožní záujemcom pokračovať v spoznávaní ich sveta.`,
      `Tento workshop nám opäť pripomenul, že hodnota vzdelávacieho podujatia nespočíva iba v počte účastníkov, ale predovšetkým v kvalite spoločných zážitkov, osobných stretnutiach a radosti z objavovania. Environmentálne vzdelávanie má svoje miesto v každom období ľudského života. Ďakujeme Stredisku Evanjelickej diakonie v Trnave za milé prijatie a spoluprácu a všetkým účastníkom a účastníčkam za krásne chvíle, ktoré sme spolu strávili. Aj pre nás bolo toto stretnutie obohacujúcim zážitkom, na ktorý budeme radi spomínať.`,
    ],
  },
  {
    path: "/vceli-svet-na-vancurovej-v-trnave",
    title: "Za tajomstvami včelieho sveta na Vančurovu v Trnave",
    date: "23. september 2026",
    place: "Základná škola na Vančurovej ulici, Trnava",
    description: "Biológia včely medonosnej, mikroskopické pozorovania a zážitkové vzdelávanie žiakov druhého stupňa.",

    mainPhoto: {
  src: "/images/vancurova/foto-11.webp",
  alt: "Vzdelávacie podujatie Apitery na ZŠ Vančurova v Trnave",
  width: 1600,
  height: 900,
  caption: "Vzdelávacie podujatie na Vančurovej v Trnave – 23. septembra 2026",
},

gallery: {
  folder: "/images/vancurova",
  count: 12,
  title: "Fotogaléria z Vančurovej v Trnave",
},

    paragraphs: [
      `Po letných prázdninách sme sa s projektom Včely ľuďom opäť vrátili do školských lavíc. Našou septembrovou zastávkou bola základná škola na Vančurovej ulici v Trnave, kde sme so žiakmi druhého stupňa zažili deň plný vedeckých objavov, nových poznatkov a dobrej nálady. Ako funguje včelie telo? Prečo dokáže včelstvo fungovať ako jeden dokonale koordinovaný celok? A čo všetko sa skrýva za vznikom obyčajného pohárika medu? Aj na tieto otázky sme spoločne hľadali odpovede.`,
      `Vzhľadom na vek žiakov sme sa tentokrát ponorili hlbšie do biológie včely medonosnej. Venovali sme sa jej morfológii a anatómii, zmyslovému vnímaniu, spôsobom komunikácie, organizácii včelstva a významu opeľovačov pre fungovanie ekosystémov. Priblížili sme si tiež jednotlivé včelie produkty, ich vznik, vlastnosti a využitie.`,
      `Od teoretických poznatkov sme sa presunuli k praktickému skúmaniu. Pomocou stereomikroskopu a svetelného mikroskopu žiaci objavovali detaily včelieho tela, ktoré voľným okom nedokážeme vidieť. Anatomický 3D model im umožnil lepšie pochopiť vnútornú stavbu včely a prezentačný úľ zase poskytol jedinečnú príležitosť pozorovať fungovanie živého včelstva. Nechýbala ani manipulácia so živými trúdmi a oboznamovanie sa so skutočnými včelárskymi pomôckami.`,
      `Odbornejšie poznatky sme počas celého workshopu prepájali s humorom, interaktivitou a praktickými zážitkami. Svoje novonadobudnuté vedomosti si žiaci mohli preveriť v zábavnom súťažnom kvíze Kahoot. Nechýbala ani obľúbená tvorivá dielňa, počas ktorej si vyrobili vlastné sviečky z včelieho vosku, a sladká pozornosť v podobe malého pohárika medu.`,
      `Aj na Vančurovej sme vzdelávanie prepojili s konkrétnou pomocou prírode. Škole sme darovali lipu, ktorá môže v budúcnosti obohatiť školské prostredie a poskytovať potravu včelám a ďalším opeľovačom. Zároveň sme jej venovali knihu o včelách na podporu ďalšieho vzdelávania žiakov.`,
      `Septembrové stretnutie nám opäť ukázalo, že aj odborné témy z oblasti biológie a ekológie sa dajú sprostredkovať pútavo, zrozumiteľne a s úsmevom. Stačí vytvoriť priestor na zvedavosť, vlastné skúmanie a radosť z objavovania.`,
      `Ďakujeme základnej škole na Vančurovej ulici v Trnave za spoluprácu a žiakom za ich záujem, energiu a výbornú atmosféru počas celého workshopu.`,
    ],
  },
  {
    path: "/vcelarstvo-v-topolcanoch",
    title: "Včelárstvo pod lupou budúcich odborníkov v Topoľčanoch",
    date: "24. september 2026",
    place: "Stredná odborná škola agrotechnická, Topoľčany",
    description: "Prepojenie včelárstva s poľnohospodárskou praxou a odborné skúmanie klieštika včelieho.",


mainPhoto: {
  src: "/images/topolcany/topolcany-hlavna.webp",
  alt: "Účastníci včelárskeho workshopu na SOŠ agrotechnickej v Topoľčanoch",
  width: 1600,
  height: 900,
  caption: "Včelárstvo pod lupou budúcich odborníkov v Topoľčanoch – 24. septembra 2026",
},

gallery: {
  folder: "/images/topolcany",
  count: 29,
  title: "Fotogaléria zo SOŠ agrotechnickej v Topoľčanoch",
},


    paragraphs: [
      `Akú úlohu zohrávajú opeľovače v poľnohospodárskej produkcii? Čo všetko ovplyvňuje zdravotný stav včelstiev? A ako môže nepatrný parazit predstavovať vážnu hrozbu pre celé včelie spoločenstvo? Aj týmto otázkam sme sa venovali počas nášho septembrového workshopu na Strednej odbornej škole agrotechnickej v Topoľčanoch.`,
      `Odborné zameranie školy nám poskytlo výbornú príležitosť posunúť náš vzdelávací program ešte viac do hĺbky. Naším cieľom nebolo iba predstaviť fascinujúci svet včiel, ale predovšetkým prepojiť poznatky z biológie, ekológie a včelárstva s poľnohospodárskou praxou a poukázať na ich vzájomné súvislosti.`,
      `So stredoškolákmi sme sa podrobnejšie venovali morfológii a anatómii včely medonosnej, jej fyziológii, zmyslovému vnímaniu, komunikačným mechanizmom a organizácii včelstva. Osobitnú pozornosť sme venovali ekologickému a hospodárskemu významu opeľovačov, ich úlohe pri zabezpečovaní poľnohospodárskej produkcie a faktorom, ktoré ohrozujú ich populácie.`,
      `Výnimočným prvkom tohto workshopu bolo rozšírenie praktickej časti o oblasť parazitológie. Žiakom sme priniesli exemplár klieštika včelieho (Varroa destructor), jedného z najzávažnejších parazitov včely medonosnej. Pod mikroskopom mali možnosť preskúmať jeho morfologické znaky a oboznámiť sa s jeho negatívnym vplyvom na zdravotný stav včiel a celých včelstiev. Priblížili sme tak aj menej známu stránku včelárstva, ktorá si vyžaduje odborné vedomosti, pravidelnú starostlivosť a zodpovedný prístup.`,
      `Nechýbalo ani skúmanie mikroskopických preparátov jednotlivých častí včelieho tela, práca s anatomickým 3D modelom, pozorovanie živého včelstva v prezentačnom úli a oboznamovanie sa s včelárskymi pomôckami a produktmi. Odborné poznatky sme prepájali s praktickými ukážkami tak, aby si žiaci mohli jednotlivé biologické javy nielen predstaviť, ale aj priamo pozorovať a lepšie pochopiť.`,
      `Napriek odbornejšiemu charakteru workshopu sme nezabudli ani na tvorivosť a zábavu. Žiaci si vyrobili vlastné sviečky z včelieho vosku, preverili svoje vedomosti v interaktívnom kvíze Kahoot a odniesli si aj malý pohárik medu. Škole sme zároveň venovali knihu o včelách na podporu ďalšieho odborného vzdelávania.`,
      `Práve spoluprácu so školami s poľnohospodárskym zameraním považujeme za mimoriadne dôležitú. Medzi ich žiakmi totiž vyrastajú budúci odborníci, ktorí môžu svojimi rozhodnutiami a prístupom k hospodáreniu v krajine významne ovplyvniť stav biodiverzity a životné podmienky opeľovačov.`,
      `V OZ Apitera veríme, že kvalitné environmentálne vzdelávanie dokáže prepájať vedecké poznatky s praktickými skúsenosťami a formovať zodpovedný prístup k prírode. Workshop v Topoľčanoch bol krásnym príkladom toho, ako možno naše vzdelávacie aktivity prispôsobiť nielen veku účastníkov, ale aj ich budúcemu profesijnému zameraniu.`,
      `Ďakujeme Strednej odbornej škole agrotechnickej v Topoľčanoch za spoluprácu a žiakom za ich záujem o odborné témy a aktívne zapojenie do vzdelávacieho programu.`,
    ],
  },
  {
    path: "/mali-vcelari-v-zavare",
    title: "Veľké objavy malých včelárov v Zavare",
    date: "28. september 2026",
    place: "Materská škola, Zavar",
    description: "Hravé objavovanie prírody s deťmi z materskej školy a darovanie lipy pre opeľovače.",


mainPhoto: {
  src: "/images/zavar-skolka/zavar-skolka-hlavna.webp",
  alt: "Včelárske vzdelávanie detí v materskej škole v Zavare",
  width: 1600,
  height: 900,
  caption: "Veľké objavy malých včelárov v Zavare – 28. septembra 2026",
},

gallery: {
  folder: "/images/zavar-skolka",
  count: 18,
  title: "Fotogaléria z materskej školy v Zavare",
},


    paragraphs: [
      `Posledný septembrový pondelok sa v našom projekte Včely ľuďom niesol v znamení mimoriadne pestrého vzdelávacieho dňa. Našou prvou zastávkou bola materská škola v Zavare, kde nás privítali malí bádatelia s obrovskou dávkou zvedavosti, energie a chuti objavovať svet okolo seba.`,
      `Ako sa včielky medzi sebou rozprávajú? Kde bývajú? Ako vzniká med a prečo potrebujeme kvitnúce rastliny? Detská zvedavosť nepozná hranice a práve množstvo otázok, ktoré nám deti počas workshopu kládli, vytvorilo nádhernú atmosféru plnú spoločného objavovania.`,
      `Svet včiel sme deťom približovali prostredníctvom hier, názorných edukačných pomôcok, videí a pohybových aktivít. Spoločne sme si vyskúšali, ako funguje opeľovanie rastlín, spoznávali sme jednotlivých členov včelieho spoločenstva a prostredníctvom pohybu objavovali tajomstvá včelích tancov. Deti sa tak prirodzeným a hravým spôsobom oboznamovali so základnými biologickými a ekologickými súvislosťami.`,
      `Veľkým zážitkom bolo pozorovanie živého včelstva v prezentačnom úli, skúmanie detailov včelieho tela pod stereomikroskopom a oboznamovanie sa so skutočnými včelárskymi pomôckami a produktmi. Nechýbala ani tvorivá dielňa, počas ktorej si deti vyrábali vlastné sviečky z včelieho vosku.`,
      `Mimoriadne nás potešili nádherné kresby včiel, ktoré deti vytvorili počas workshopu. Každá bola jedinečná a odzrkadľovala detskú fantáziu, tvorivosť a vlastný pohľad na svet včiel. Aj prostredníctvom výtvarného prejavu sme deťom umožnili spracovať nové poznatky a zážitky.`,
      `Z materskej školy sme však nechceli odísť bez toho, aby sme v nej zanechali aj niečo trvalejšie. Do jej krásneho areálu sme darovali lipu, ktorá môže spolu s deťmi rásť a v budúcnosti poskytovať potravu včelám a ďalším opeľovačom. Materskej škole sme zároveň venovali knihu o včelách a každého malého účastníka potešili pohárikom medu.`,
      `Veríme, že pozitívny vzťah k prírode sa začína formovať už v ranom detstve. Práve preto považujeme za dôležité vytvárať deťom príležitosti na priame poznávanie prírody, podporovať ich prirodzenú zvedavosť a ukazovať im, že aj ony môžu prispieť k jej ochrane.`,
      `Dopoludnie v Zavare nás naplnilo energiou a povzbudilo do ďalšej práce. Náš vzdelávací deň sa však ešte len dostával do svojej polovice. Popoludní nás totiž čakala ďalšia zastávka a úplne odlišná cieľová skupina, s ktorou nás opäť spojila spoločná téma včiel a prírody.`,
      `Ďakujeme materskej škole v Zavare za milé prijatie a všetkým malým bádateľom za ich krásne kresby, zvedavé otázky a úprimnú radosť z objavovania.`,
    ],
  },
  {
    path: "/finale-projektu-v-strkovci",
    mainPhoto: {
      src: "/images/strkovec/strkovec-spolocna.webp",
      alt: "Účastníci včelárskeho workshopu v Štrkovci",
      caption: "Včelársky workshop v Centre sociálnych služieb Šoporňa – Štrkovec, 28. septembra 2026.",
      width: 1600,
      height: 900,
    },
    gallery: {
      folder: "/images/strkovec",
      count: 26,
      title: "Fotogaléria z podujatia v Štrkovci",
    },
    title: "Veľké finále projektu Včely ľuďom v Štrkovci",
    date: "28. september 2026",
    place: "Centrum sociálnych služieb Šoporňa – Štrkovec",
    description: "Záverečný workshop projektu spájajúci environmentálne vzdelávanie, tvorivosť a spoločné zážitky.",
    paragraphs: [
      `Každá krásna cesta má svoje zavŕšenie a tá naša nás zaviedla do Centra sociálnych služieb Šoporňa – Štrkovec. Práve tu sme 28. septembra 2026 zrealizovali posledný včelársky workshop projektu Včely ľuďom, ktorý sa stal symbolickým zakončením niekoľkomesačnej cesty plnej vzdelávania, nových stretnutí, zážitkov a konkrétnych krokov na podporu biodiverzity.`,
      `Po dopoludňajšom workshope v materskej škole v Zavare sme sa presunuli medzi prijímateľov sociálnych služieb v Štrkovci. V priebehu jediného dňa sme tak dostali príležitosť vzdelávať dve úplne odlišné cieľové skupiny a opäť sa presvedčiť, že záujem o prírodu a radosť z objavovania nepoznajú hranice. Od začiatku projektu bolo naším zámerom prinášať environmentálne vzdelávanie aj ľuďom, ktorí nemajú vždy rovnaké možnosti zúčastňovať sa na podobných aktivitách. Práve preto mali v našom projekte svoje dôležité miesto aj zariadenia sociálnych služieb.`,
      `Vzdelávací program v Štrkovci sme prispôsobili individuálnym potrebám a možnostiam účastníkov. Dôraz sme kládli predovšetkým na názornosť, zrozumiteľnosť, osobný kontakt a získavanie poznatkov prostredníctvom vlastných zážitkov. Spoločne sme objavovali fascinujúci život včely medonosnej, spoznávali jednotlivých členov včelieho spoločenstva, spôsob ich komunikácie a nenahraditeľnú úlohu opeľovačov v prírode. Prostredníctvom názorných edukačných pomôcok sme účastníkom približovali aj základné princípy včelárstva a rozmanitosť včelích produktov.`,
      `Nechýbalo pozorovanie živého včelstva v prezentačnom úli, skúmanie detailov včelieho tela pod stereomikroskopom, práca s anatomickým 3D modelom včely ani oboznamovanie sa so skutočnými včelárskymi pomôckami. Súčasťou stretnutia bola aj tvorivá dielňa zameraná na výrobu sviečok z včelieho vosku. Účastníkov sme potešili malými pohárikmi medu a zariadeniu sme venovali knihu o včelách na podporu ďalšieho vzdelávania. Workshop v Štrkovci však pre nás predstavoval oveľa viac než len odovzdávanie vedomostí. Bol príležitosťou na spoločné trávenie času, vzájomnú komunikáciu, tvorivosť a zdieľanie radosti z nových zážitkov. Aj my sami sme si z tohto stretnutia odniesli množstvo pozitívnej energie, krásnych spomienok a povzbudenia do ďalšej práce.`,
      `Keď sa obzrieme za celou cestou projektu Včely ľuďom, uvedomujeme si, aké rozmanité skupiny ľudí sme mali možnosť osloviť. Od detí v materských školách cez žiakov základných a stredných škôl až po širokú verejnosť, seniorov a prijímateľov sociálnych služieb. Každé stretnutie bolo iné, každé si vyžadovalo osobitný prístup a každé nám prinieslo niečo jedinečné. Práve posledný vzdelávací deň, ktorý sme začali medzi najmenšími v Zavare a zakončili v zariadení sociálnych služieb v Štrkovci, krásne vystihol podstatu celého projektu. Environmentálne vzdelávanie môže spájať generácie, prekonávať bariéry a vytvárať priestor na spoločné poznávanie sveta, ktorého sme všetci súčasťou.`,
      `Ďakujeme Centru sociálnych služieb Šoporňa – Štrkovec za milé prijatie a všetkým účastníkom za výnimočné popoludnie, ktoré sa stalo krásnou bodkou za našou projektovou cestou.`,
      `Naše poďakovanie patrí aj všetkým spolupracujúcim inštitúciám, pedagógom, pracovníkom sociálnych služieb a účastníkom, ktorí boli súčasťou projektu Včely ľuďom. Osobitne ďakujeme Nadácii VÚB, ktorá nám svojou finančnou podporou umožnila pretaviť našu víziu do skutočných vzdelávacích aktivít a konkrétnej pomoci prírode.`,
      `Posledným workshopom sa síce uzatvára jedna významná kapitola OZ Apitera, no naše odhodlanie vzdelávať, inšpirovať a chrániť prírodu pokračuje ďalej.`,
    ],
  },
];

const podporaText = "Projekt Včely ľuďom realizujeme s finančnou podporou Nadácie VÚB v rámci programu Atlas envirogranty.";

/* =========================================================
   SPOLOČNÁ ŠABLÓNA PODSTRÁNOK
   Využíva existujúce triedy v responsive.css.
   ========================================================= */

export function VzdelavaciProjektPage({ projekt }) {
  return (
    <div
      className="page-mobile-wrap"
      style={{ maxWidth: "1100px", margin: "0 auto", padding: "80px 24px" }}
    >
      <Link to="/vzdelavanie" style={backLinkStyle}>
        ← Späť na vzdelávanie
      </Link>

      <h1 style={pageTitleStyle}>{projekt.title}</h1>

      <article className="article-card" style={articleStyle}>
        <div style={dateStyle}>
          {projekt.date} | {projekt.place}
        </div>

        {projekt.mainPhoto && (
          <figure style={{ margin: "12px 0 32px" }}>
            <img
              className="project-main-photo"
              src={projekt.mainPhoto.src}
              alt={projekt.mainPhoto.alt}
              width={projekt.mainPhoto.width}
              height={projekt.mainPhoto.height}
              decoding="async"
              style={{
                display: "block",
                width: "100%",
                maxWidth: "100%",
                height: "auto",
                borderRadius: "20px",
                boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
              }}
            />
            <figcaption style={{
              marginTop: "12px",
              fontSize: "14px",
              color: "#8a6a2b",
              textAlign: "center",
              fontStyle: "italic",
            }}>
              {projekt.mainPhoto.caption}
            </figcaption>
          </figure>
        )}

        {projekt.paragraphs.map((paragraph, index) => (
          <p key={index} style={paragraphStyle}>
            {paragraph}
          </p>
        ))}

        <div style={supportStyle}>
          <p style={supportTextStyle}>{podporaText}</p>
        </div>
      </article>

      {projekt.gallery && (
        <PhotoGallery
          folder={projekt.gallery.folder}
          count={projekt.gallery.count}
          title={projekt.gallery.title}
        />
      )}

      <Link to="/vzdelavanie" style={{ ...backLinkStyle, marginTop: "28px" }}>
        ← Späť na všetky vzdelávacie projekty
      </Link>
    </div>
  );
}

const pageTitleStyle = {
  fontSize: "48px",
  lineHeight: "1.2",
  margin: "24px 0",
  color: "#1f1f1f",
  overflowWrap: "anywhere",
};

const articleStyle = {
  marginTop: "28px",
  background: "linear-gradient(to bottom right, #fffdf7, #fff6e5)",
  border: "1px solid #ead7ac",
  borderRadius: "26px",
  padding: "34px",
  boxShadow: "0 14px 34px rgba(138, 99, 20, 0.10)",
};

const dateStyle = {
  display: "inline-block",
  background: "#fff3d6",
  color: "#9b6300",
  padding: "8px 14px",
  borderRadius: "16px",
  fontSize: "14px",
  fontWeight: "bold",
  marginBottom: "12px",
  maxWidth: "100%",
  overflowWrap: "anywhere",
};

const paragraphStyle = {
  fontSize: "18px",
  lineHeight: "1.8",
  color: "#555",
  maxWidth: "850px",
};

const supportStyle = {
  marginTop: "30px",
  padding: "20px",
  background: "#ffffff",
  border: "1px solid #ead7ac",
  borderRadius: "18px",
};

const supportTextStyle = {
  margin: 0,
  fontSize: "17px",
  lineHeight: "1.8",
  color: "#5a4214",
  fontWeight: "bold",
};

const backLinkStyle = {
  display: "inline-block",
  color: "#805000",
  background: "#fff3d6",
  border: "1px solid #ead7ac",
  borderRadius: "12px",
  padding: "12px 16px",
  textDecoration: "none",
  fontWeight: "bold",
  maxWidth: "100%",
};
