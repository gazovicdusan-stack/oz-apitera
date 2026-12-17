import { paragraphStyle, pageWrapStyle, pageTitleStyle } from "../pageStyles.js";

export default function OApiterePage() {
  const aboutHeadingStyle = {
    fontSize: "30px",
    lineHeight: "1.3",
    color: "#9b6300",
    marginTop: 0,
    marginBottom: "20px",
  };

  const aboutSectionStyle = {
    marginTop: "36px",
    padding: "30px",
    background:
      "linear-gradient(to bottom right, #fffdf7, #fff8ea)",
    border: "1px solid #ead7ac",
    borderRadius: "24px",
    boxShadow: "0 8px 24px rgba(138, 99, 20, 0.06)",
  };

  return (
    <div className="page-mobile-wrap" style={pageWrapStyle}>

      <h1 style={pageTitleStyle}>
        O Apitere
      </h1>


      {/* =================================================
          NAŠE KORENE A PRÍBEH
          ================================================= */}

      <section
        className="about-section"
        style={aboutSectionStyle}
      >

        <h2 style={aboutHeadingStyle}>
          Naše korene a príbeh
        </h2>

        <p style={paragraphStyle}>
          Apitera je občianske združenie so sídlom
          v Brestovanoch pri Trnave, ktoré vzniklo
          z iniciatívy troch súrodencov pokračujúcich
          vo viacgeneračnej rodinnej tradícii včelárenia.
          Včely a starostlivosť o ne sa stali prirodzenou
          súčasťou nášho života, formovali náš vzťah
          k prírode a postupne v nás prebúdzali záujem
          o hlbšie poznávanie ich fascinujúceho sveta.
        </p>

        <p style={paragraphStyle}>
          Založenie občianskeho združenia bolo prirodzeným
          vyústením našich spoločných záujmov, praktických
          skúseností a odborného smerovania. Chceli sme
          vytvoriť priestor, v ktorom by sme mohli rodinnú
          tradíciu nielen zachovávať, ale aj aktívne
          rozvíjať a dávať jej nový rozmer.
        </p>

      </section>


      {/* =================================================
          OD VČELÁRSKEJ PRAXE K ODBORNÉMU POZNANIU
          ================================================= */}

      <section
        className="about-section"
        style={aboutSectionStyle}
      >

        <h2 style={aboutHeadingStyle}>
          Od včelárskej praxe k odbornému poznaniu
        </h2>

        <p style={paragraphStyle}>
          Včelárstvu sa aktívne venujeme na vlastných
          včelniciach. Naše skúsenosti neustále
          rozširujeme prostredníctvom odborného
          vzdelávania, samoštúdia a poznávania nových
          prístupov k starostlivosti o včelstvá.
          Dôležitou súčasťou našej identity je
          celoživotné učenie a presvedčenie, že aj
          tradičné remeslo sa môže a má rozvíjať
          v kontexte súčasného vedeckého poznania.
        </p>

        <p style={paragraphStyle}>
          Prepojenie včelárskej praxe s akademickým
          prostredím a didaktikou biológie nám zároveň
          otvorilo nové možnosti v oblasti
          environmentálneho vzdelávania, tvorby
          vlastných didaktických materiálov
          a výskumnej činnosti. Naše odborné záujmy
          chceme postupne pretavovať aj do vedeckých
          a odborných publikačných výstupov.
          Osobitnú pozornosť venujeme apiterapii,
          poznávaniu včelích produktov, biológii
          včely medonosnej, ochrane opeľovačov
          a možnostiam zlepšovania životných
          podmienok včelstiev.
        </p>

      </section>


      {/* =================================================
          VČELÁRSTVO SO SPOLOČENSKÝM PRESAHOM
          ================================================= */}

      <section
        className="about-section"
        style={aboutSectionStyle}
      >

        <h2 style={aboutHeadingStyle}>
          Včelárstvo so spoločenským presahom
        </h2>

        <p style={paragraphStyle}>
          Významným impulzom pre rozvoj našej
          vzdelávacej činnosti bolo stretnutie
          s klientmi zariadenia sociálnych služieb
          v Zavare. Prvé skúsenosti so zážitkovým
          vzdelávaním nám ukázali, aký veľký
          potenciál má svet včiel pri práci
          s ľuďmi rôzneho veku, schopností
          a životných okolností.
        </p>

        <p style={paragraphStyle}>
          Uvedomili sme si, že nie každý má možnosť
          navštíviť včelnicu a zažiť bezprostredný
          kontakt so svetom včiel. Aj preto sme sa
          rozhodli prinášať tento svet priamo
          medzi ľudí. Prostredníctvom našich aktivít
          chceme vytvárať príležitosti na poznávanie,
          objavovanie a získavanie autentických
          skúseností. Záleží nám na tom, aby
          environmentálne vzdelávanie nebolo
          výsadou určitej skupiny, ale príležitosťou
          dostupnou deťom, mladým ľuďom, dospelým,
          seniorom aj ľuďom so zdravotným znevýhodnením.
        </p>

      </section>


      {/* =================================================
          KAM SMERUJEME
          ================================================= */}

      <section
        className="about-section"
        style={aboutSectionStyle}
      >

        <h2 style={aboutHeadingStyle}>
          Kam smerujeme
        </h2>

        <p style={paragraphStyle}>
          Našou dlhodobou ambíciou je budovať stabilné
          a odborne ukotvené občianske združenie,
          ktoré bude prispievať k rozvoju včelárstva,
          environmentálneho vzdelávania, apiterapie,
          vedeckého poznania a ochrany biodiverzity
          na Slovensku.
        </p>

        <p style={paragraphStyle}>
          Chceme rozvíjať spoluprácu so vzdelávacími
          inštitúciami, akademickým prostredím,
          odbornou verejnosťou, zariadeniami
          sociálnych služieb a organizáciami,
          s ktorými nás spájajú spoločné hodnoty.
        </p>


        {/* ZÁVEREČNÁ MYŠLIENKA */}

        <div
          className="about-final-message"
          style={{
            marginTop: "30px",
            padding: "26px",
            background:
              "linear-gradient(to bottom right, #fff8e5, #fff1cc)",
            borderLeft: "5px solid #956000",
            borderRadius: "16px",
          }}
        >

          <p
            style={{
              margin: 0,
              fontSize: "20px",
              lineHeight: "1.8",
              color: "#5a4214",
              fontWeight: "bold",
              fontStyle: "italic",
            }}
          >
            Apitera je pre nás viac než občianske
            združenie. Je pokračovaním rodinného
            príbehu, priestorom pre odborný
            a osobnostný rast a predovšetkým
            príležitosťou odovzdávať ďalej to,
            čo má pre nás skutočnú hodnotu.
          </p>

        </div>

      </section>

    </div>
  );
}
