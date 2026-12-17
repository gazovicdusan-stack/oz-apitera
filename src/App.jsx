import {
  useState,
  useLayoutEffect,
  useEffect,
  useRef,
} from "react";
import SEO from "./components/SEO";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import PhotoGallery from "./components/PhotoGallery";

import {
  dalsieProjekty,
  VzdelavaciProjektPage,
} from "./components/VzdelavacieProjekty";

import {
  GDPRPage,
  CookiesPage,
} from "./components/LegalPages";

import {
  Routes,
  Route,
  Link,
  useNavigate,
  useLocation,
  Navigate,
} from "react-router";

/* =========================================================
   DOMOVSKÁ STRÁNKA
   ========================================================= */

function HomePage() {
  return (
    <div>
      <HeroSection />
      <AktualitySection />
      <PodporaSection />
      <KontaktSection />
    </div>
  );
}

/* =========================================================
   O NÁS
   ========================================================= */

function OnasPage() {
  return (
    <div className="page-mobile-wrap" style={pageWrapStyle}>
      <h1 style={pageTitleStyle}>O nás</h1>

      <p style={paragraphStyle}>
        OZ Apitera je občianske združenie zamerané na podporu
        verejnoprospešných aktivít, rozvoj komunity a vytváranie projektov,
        ktoré majú pozitívny dopad.
      </p>

      <p style={paragraphStyle}>
        Našou snahou je prepájať ľudí, nápady a iniciatívy, ktoré pomáhajú
        zlepšovať život v komunite a podporovať spoluprácu medzi jednotlivcami,
        organizáciami a partnermi.
      </p>
    </div>
  );
}

/* =========================================================
   O APITERE
   ========================================================= */

function OApiterePage() {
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

/* =========================================================
   NÁŠ TÍM
   ========================================================= */

function NasTimPage() {

  const teamMembers = [
    {
      name: "Mgr. Alexandra Maruniaková",
      role: "Predsedníčka združenia",
      subtitle: "Odborná a pedagogická činnosť",
      icon: "education",
      description:
        "Zastrešuje odborné a pedagogické smerovanie združenia, tvorbu vzdelávacej metodiky, didaktických materiálov a realizáciu environmentálnych vzdelávacích programov. Venuje sa príprave a koordinácii projektových aktivít, odbornej a publikačnej činnosti a rozvíjaniu vedeckého smerovania združenia.",
    },
    {
      name: "Mgr. Ľuboš Maruniak",
      role: "Včelárska prax",
      subtitle: "Realizácia vzdelávacích aktivít",
      icon: "flower",
      description:
        "Podieľa sa na príprave a realizácii včelárskych workshopov, zabezpečuje ich praktickú a technickú stránku a prispieva k názornému sprostredkovaniu včelárskej praxe účastníkom vzdelávacích programov. Svojimi skúsenosťami podporuje odborné a praktické aktivity združenia.",
    },
    {
      name: "Mgr. Vladimír Maruniak",
      role: "Právna a administratívna agenda",
      subtitle: "Organizačná činnosť",
      icon: "law",
      description:
        "Zabezpečuje právne a administratívne zázemie združenia, prípravu dokumentácie a organizačné náležitosti súvisiace s jeho fungovaním. Podieľa sa na zabezpečovaní formálnych a administratívnych aspektov projektových aktivít a vytváraní podmienok pre stabilné a zodpovedné fungovanie združenia.",
    },
  ];


  /* =======================================================
     IKONY ČLENOV TÍMU
     ======================================================= */

  const renderTeamIcon = (icon) => {

    if (icon === "education") {
      return (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="42"
          height="42"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M22 10 12 5 2 10l10 5 10-5Z" />
          <path d="M6 12v5c3 3 9 3 12 0v-5" />
          <path d="M22 10v6" />
        </svg>
      );
    }


    if (icon === "flower") {
      return (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="42"
          height="42"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="8" r="2" />

          <path d="M10 6C5 1 1 8 7 9" />
          <path d="M14 6C19 1 23 8 17 9" />

          <path d="M10 10C5 15 1 8 7 7" />
          <path d="M14 10C19 15 23 8 17 7" />

          <path d="M12 10v12" />

          <path d="M12 21C7 21 4 18 4 15c5 0 8 2 8 6Z" />
          <path d="M12 21c5 0 8-3 8-6-5 0-8 2-8 6Z" />
        </svg>
      );
    }


    if (icon === "law") {
      return (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="42"
          height="42"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 3v18" />
          <path d="M8 21h8" />
          <path d="M4 7h16" />

          <path d="M4 7 1 14h6L4 7Z" />
          <path d="M20 7l-3 7h6l-3-7Z" />

          <path d="M1 14c0 3 6 3 6 0" />
          <path d="M17 14c0 3 6 3 6 0" />
        </svg>
      );
    }

    return null;
  };


  return (
    <div
      className="page-mobile-wrap"
      style={pageWrapStyle}
    >

      {/* NADPIS STRÁNKY */}

      <h1 style={pageTitleStyle}>
        Náš tím
      </h1>


      {/* ÚVODNÝ TEXT */}

      <p style={paragraphStyle}>
        Za Apiterou stoja traja súrodenci,
        ktorých spája rodinná tradícia včelárenia,
        spoločné hodnoty a odhodlanie rozvíjať
        zmysluplné aktivity.
      </p>

      <p style={paragraphStyle}>
        Každý z nás prináša do združenia vlastné
        odborné skúsenosti, schopnosti a perspektívu.
        Spoločne zabezpečujeme odborné, pedagogické,
        praktické, organizačné a administratívne
        fungovanie združenia.
      </p>


      {/* =================================================
          KARTY ČLENOV TÍMU
          ================================================= */}

      <div className="team-grid">

        {teamMembers.map((member) => (

          <article
            className="team-card"
            key={member.name}
          >

            {/* IKONA */}

            <div className="team-icon">

              {renderTeamIcon(member.icon)}

            </div>


            {/* MENO */}

            <h2 className="team-name">

              {member.name}

            </h2>


            {/* FUNKCIA */}

            <div className="team-position">

              {member.role}

            </div>


            {/* ODBORNÉ ZAMERANIE */}

            <div className="team-subtitle">

              {member.subtitle}

            </div>


            {/* ODDEĽOVACIA ČIARA */}

            <div className="team-divider" />


            {/* MEDAILÓN ČLENA */}

            <p className="team-description">

              {member.description}

            </p>

          </article>

        ))}

      </div>

    </div>
  );
}

/* =========================================================
   NAŠE VČELNICE
   ========================================================= */

function NaseVcelnicePage() {

  const mapRef = useRef(null);

  const locations = [
    {
      name: "Brestovany",
      region: "Trnavský kraj, okres Trnava",
      coordinates: [48.38556, 17.69023],
      link: "https://www.google.com/maps/search/?api=1&query=Brestovany%2C+Slovakia",
    },
    {
      name: "Dolné Lovčice",
      region: "Trnavský kraj, okres Trnava",
      coordinates: [48.36657, 17.67684],
      link: "https://www.google.com/maps/search/?api=1&query=Doln%C3%A9+Lov%C4%8Dice%2C+Slovakia",
    },
  ];


  /* =======================================================
     INTERAKTÍVNA MAPA
     ======================================================= */

  useEffect(() => {

    if (!mapRef.current) return;

    const map = L.map(mapRef.current, {
      scrollWheelZoom: false,
      zoomControl: true,
    });

    L.tileLayer(
      "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
      {
        maxZoom: 19,
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      }
    ).addTo(map);


    /* IKONA VČELY NA MAPE */

    const beeIcon = L.divIcon({
      className: "apiary-map-marker",
      html: '<span aria-hidden="true">🐝</span>',
      iconSize: [42, 42],
      iconAnchor: [21, 21],
      tooltipAnchor: [0, -24],
    });


    /* BRESTOVANY */

    L.marker(
      [48.38556, 17.69023],
      {
        icon: beeIcon,
        title: "Brestovany",
        alt: "Brestovany",
      }
    )
      .addTo(map)
      .bindTooltip("Brestovany", {
        permanent: true,
        direction: "top",
        className: "apiary-map-label",
      })
      .bindPopup(
        "<strong>Brestovany</strong><br>Včelárske pôsobisko Apitery"
      );


    /* DOLNÉ LOVČICE */

    L.marker(
      [48.36657, 17.67684],
      {
        icon: beeIcon,
        title: "Dolné Lovčice",
        alt: "Dolné Lovčice",
      }
    )
      .addTo(map)
      .bindTooltip("Dolné Lovčice", {
        permanent: true,
        direction: "bottom",
        offset: [0, 48],
        className: "apiary-map-label",
      })
      .bindPopup(
        "<strong>Dolné Lovčice</strong><br>Včelárske pôsobisko Apitery"
      );


    /* AUTOMATICKÉ ZOBRAZENIE OBOCH OBCÍ */

    map.fitBounds(
      [
        [48.38556, 17.69023],
        [48.36657, 17.67684],
      ],
      {
        padding: [55, 55],
        maxZoom: 15,
      }
    );


    /* PRISPÔSOBENIE VEĽKOSTI MAPY */

    const resizeObserver = new ResizeObserver(() => {
      map.invalidateSize();
    });

    resizeObserver.observe(mapRef.current);


    /* ODSTRÁNENIE MAPY PRI ODCHODE Z PODSTRÁNKY */

    return () => {
      resizeObserver.disconnect();
      map.remove();
    };

  }, []);


  return (
    <div
      className="page-mobile-wrap"
      style={pageWrapStyle}
    >

      {/* NADPIS STRÁNKY */}

      <h1 style={pageTitleStyle}>
        Naše včelnice
      </h1>

<div className="apiary-intro-grid">

  <div className="apiary-intro-text">

      {/* ÚVODNÝ TEXT */}

      <p style={paragraphStyle}>
        Naše včelnice sa nachádzajú v obciach Brestovany
        a Dolné Lovčice v trnavskom regióne. Práve na
        týchto miestach pokračujeme vo viacgeneračnej
        rodinnej tradícii včelárenia, získavame nové
        skúsenosti a každý rok nanovo objavujeme
        fascinujúci svet včiel.
      </p>

      <p style={paragraphStyle}>
        Včelárenie je pre nás spojením remesla,
        odborného poznania, trpezlivosti a rešpektu
        k prirodzeným procesom v prírode.
        Pri starostlivosti o včelstvá prepájame
        skúsenosti predchádzajúcich generácií
        so súčasnými odbornými poznatkami
        a neustále sa učíme porozumieť potrebám včiel.
      </p>

      <p style={paragraphStyle}>
        Naše včelnice predstavujú praktické zázemie
        Apitery a sú prirodzeným zdrojom inšpirácie
        pre naše vzdelávacie, odborné a výskumné
        aktivity.
      </p>

      <p style={paragraphStyle}>
        Prostredníctvom fotografií vám prinášame
        autentický pohľad do nášho včelárskeho sveta,
        každodennej starostlivosti o včelstvá
        a života na včelniciach v priebehu
        jednotlivých ročných období.
      </p>

  </div>

  {/* HLAVNÁ FOTOGRAFIA VČELNICE */}

  <figure className="apiary-main-photo">

    <img
      src="/images/vcelnice/nase-vcelnice.webp"
      alt="Farebné včelie úle na včelnici Apitery"
      width={1200}
      height={1600}
      decoding="async"
    />

    <figcaption>
      Pohľad do sveta našich včelníc.
    </figcaption>

  </figure>

</div>

      {/* =================================================
          NAŠE VČELÁRSKE PÔSOBISKÁ
          ================================================= */}

      <section className="apiary-section">

        <h2 className="apiary-heading">
          Naše včelárske pôsobiská
        </h2>


        {/* KARTY OBCÍ */}

        <div className="apiary-grid">

          {locations.map((location) => (

            <article
              className="apiary-card"
              key={location.name}
            >

              {/* IKONA POLOHY */}

              <div className="apiary-icon">

                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="30"
                  height="30"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />

                  <circle
                    cx="12"
                    cy="10"
                    r="3"
                  />
                </svg>

              </div>


              {/* NÁZOV OBCE */}

              <h3 className="apiary-name">
                {location.name}
              </h3>


              {/* REGIÓN */}

              <p className="apiary-region">
                {location.region}
              </p>


              {/* ODKAZ NA GOOGLE MAPS */}

              <a
                href={location.link}
                target="_blank"
                rel="noopener noreferrer"
                className="apiary-link"
              >
                Zobraziť obec na mape ↗
              </a>

            </article>

          ))}

        </div>


        {/* =================================================
            INTERAKTÍVNA MAPA
            ================================================= */}

        <div className="apiary-map-wrapper">

          <div
            ref={mapRef}
            className="apiary-map"
            role="region"
            aria-label="Mapa včelárskych pôsobísk v Brestovanoch a Dolných Lovčiciach"
          />

        </div>


        {/* ODKAZ NA VÄČŠIU MAPU */}

        <div className="apiary-map-footer">

          <p>
            Mapa zobrazuje orientačnú polohu obcí,
            nie presné umiestnenie jednotlivých včelníc.
          </p>

          <p
  style={{
    fontSize: "13px",
    lineHeight: "1.6",
    color: "#666",
    marginTop: "10px",
  }}
>
  Mapa využíva externú službu OpenStreetMap.
  Pri jej načítaní sa poskytovateľovi odovzdáva
  IP adresa a technické údaje prehliadača.
  Viac informácií nájdete v časti{" "}
  <Link
    to="/ochrana-osobnych-udajov"
    style={{
      color: "#9b6300",
      fontWeight: "600",
    }}
  >
    Ochrana osobných údajov
  </Link>.
</p>

          <a
            href="https://www.openstreetmap.org/#map=14/48.3761/17.6835"
            target="_blank"
            rel="noopener noreferrer"
            className="apiary-link"
          >
            Otvoriť väčšiu mapu ↗
          </a>

        </div>

      </section>


     {/* =================================================
    FOTOGALÉRIA VČELNÍC
    ================================================= */}

<div className="apiary-gallery">

  <PhotoGallery
    folder="/images/vcelnice"
    count={9}
    title="Život na našich včelniciach"
  />

</div>
    </div>
  );
}

/* =========================================================
   GRANTY
   ========================================================= */

function GrantyPage() {
  return (
    <div
      className="page-mobile-wrap"
      style={pageWrapStyle}
    >

      {/* NADPIS STRÁNKY */}

      <h1 style={pageTitleStyle}>
        Granty
      </h1>


      {/* ÚVODNÝ TEXT */}

      <p style={paragraphStyle}>
        Prostredníctvom získanej grantovej podpory rozvíjame
        odborné, vzdelávacie, environmentálne a komunitné
        aktivity OZ Apitera. Ku každému podporenému projektu
        pristupujeme s dôrazom na odbornosť, transparentnosť,
        zodpovedné využívanie finančných prostriedkov
        a dlhodobú udržateľnosť jeho výsledkov.
      </p>

      <p style={paragraphStyle}>
        Na tejto stránke zverejňujeme prehľad grantových
        projektov, na realizáciu ktorých OZ Apitera získalo
        finančnú podporu. Vážime si dôveru poskytovateľov
        grantov, ktorí nám umožňujú premieňať naše vízie
        na konkrétne aktivity s prínosom pre ľudí,
        spoločnosť a prírodu.
      </p>


      {/* =================================================
          ZÍSKANÉ GRANTY
          ================================================= */}

      <h2
        style={{
          fontSize: "36px",
          color: "#1f1f1f",
          marginTop: "50px",
          marginBottom: "28px",
        }}
      >
        Získané granty
      </h2>


      {/* =================================================
          ROK 2026
          ================================================= */}

      <div className="grant-year">

        <span>
          2026
        </span>

        <div className="grant-year-line" />

      </div>


      {/* =================================================
          GRANT - VČELY ĽUĎOM
          ================================================= */}

      <article className="grant-card">


        {/* LOGO POSKYTOVATEĽA GRANTU */}

        <div className="grant-logo-box">

          <img
            src="/images/granty/nadacia-vub.png"
            alt="Logo Nadácie VÚB"
            className="grant-logo"
          />

        </div>


        {/* NADPIS A STAV PROJEKTU */}

        <div className="grant-title-row">

          <h2>
            Včely ľuďom
          </h2>

          <span className="grant-status">
            ✓ Zrealizovaný
          </span>

        </div>


        {/* INFORMÁCIE O GRANTE */}

        <dl className="grant-details">

          <div className="grant-detail-row">

            <dt>
              Poskytovateľ grantu
            </dt>

            <dd>
              Nadácia VÚB
            </dd>

          </div>


          <div className="grant-detail-row">

            <dt>
              Grantový program
            </dt>

            <dd>
              Atlas envirogranty
            </dd>

          </div>


          <div className="grant-detail-row">

            <dt>
              Prijímateľ grantu
            </dt>

            <dd>
              OZ Apitera
            </dd>

          </div>


          <div className="grant-detail-row">

            <dt>
              Rok realizácie
            </dt>

            <dd>
              2026
            </dd>

          </div>


          <div className="grant-detail-row">

            <dt>
              Stav projektu
            </dt>

            <dd>
              Zrealizovaný
            </dd>

          </div>

        </dl>


        {/* ODKAZY */}

        <div className="grant-actions">

          {/* INTERNÝ ODKAZ NA VZDELÁVANIE */}

          <Link
            to="/vzdelavanie"
            className="grant-primary-button"
          >
            Viac o projekte Včely ľuďom →
          </Link>


          {/* EXTERNÝ ODKAZ NA NADÁCIU VÚB */}

          <a
            href="https://www.nadaciavub.sk/envirogranty/"
            target="_blank"
            rel="noopener noreferrer"
            className="grant-secondary-button"
          >
            Webová stránka Nadácie VÚB ↗
          </a>

        </div>


      </article>

    </div>
  );
}

/* =========================================================
   VZDELÁVANIE
   ========================================================= */

/* =========================================================
   VZDELÁVANIE
   ========================================================= */

function VzdelavaniePage() {
  return (
    <div className="page-mobile-wrap" style={pageWrapStyle}>

      <h1 style={pageTitleStyle}>
        Vzdelávanie
      </h1>

     {/* ÚVOD DO VZDELÁVANIA */}

<p style={paragraphStyle}>
  Veríme, že cesta k ochrane prírody sa začína jej poznávaním.
  Naším poslaním je prebúdzať prirodzenú zvedavosť, približovať
  fascinujúci svet včiel a pomáhať ľuďom porozumieť súvislostiam
  medzi prírodou, biodiverzitou a naším každodenným životom.
</p>

<p style={paragraphStyle}>
  Prostredníctvom vlastných vzdelávacích programov,
  interaktívnych workshopov, prednášok a osvetových podujatí
  prepájame odborné poznatky s praktickými skúsenosťami,
  zážitkovým učením a konkrétnymi krokmi na ochranu prírody.
</p>

<p style={paragraphStyle}>
  Vytvárame priestor, v ktorom sa veda stáva zrozumiteľnou,
  poznávanie zážitkom a získané vedomosti motiváciou
  k zodpovednému konaniu.
</p>

<p style={paragraphStyle}>
  Environmentálne vzdelávanie vnímame ako príležitosť spájať
  generácie, prekonávať bariéry a formovať spoločnosť, ktorá
  rozumie hodnote prírody a uvedomuje si svoju úlohu
  pri jej ochrane.
</p>

      <div
        style={{
          marginTop: "40px",
          background: "#fffaf0",
          border: "1px solid #f1ead8",
          borderRadius: "24px",
          padding: "32px",
          boxShadow: "0 8px 24px rgba(0,0,0,0.06)",
        }}
      >

        {/* NADPIS PROJEKTU */}

        <h2
          style={{
            fontSize: "34px",
            marginTop: 0,
            marginBottom: "14px",
            color: "#1f1f1f",
          }}
        >
          Projekt Včely ľuďom
        </h2>

        {/* =====================================================
    PREDSTAVENIE PROJEKTU VČELY ĽUĎOM
    ===================================================== */}

<p style={paragraphStyle}>
  Projekt <strong>Včely ľuďom</strong> vznikol z presvedčenia,
  že poznávanie prírody a porozumenie jej fungovaniu by malo
  byť dostupné každému. Našou víziou bolo priniesť fascinujúci
  svet včiel priamo medzi ľudí, prebudiť ich záujem o prírodu
  a prepojiť environmentálne vzdelávanie s aktívnou podporou
  biodiverzity.
</p>

<p style={paragraphStyle}>
  V roku 2026 sme vďaka finančnej podpore Nadácie VÚB
  v rámci programu Atlas envirogranty pretavili túto víziu
  do reality. Od apríla do septembra sme zrealizovali
  <strong> 12 včelárskych workshopov</strong>, čím sme
  prekročili pôvodne plánovaný rozsah projektu.
  Navštívili sme materské, základné a stredné školy,
  zariadenia sociálnych služieb, seniorov a prostredníctvom
  verejného podujatia sme oslovili aj širokú verejnosť.
</p>

<p style={paragraphStyle}>
  Vytvorili sme vlastnú vzdelávaciu metodiku, ktorá prepája
  biológiu, ekológiu, včelárstvo, vedecké pozorovanie,
  interaktívne aktivity a tvorivosť. Každý vzdelávací program
  sme prispôsobovali veku, vedomostiam, individuálnym potrebám
  a možnostiam účastníkov. Nechceli sme totiž iba odovzdávať
  informácie, ale vytvárať autentické zážitky, ktoré dokážu
  formovať vzťah človeka k prírode.
</p>

<p style={paragraphStyle}>
  Naše aktivity nezostali iba pri vzdelávaní.
  Spolupracujúcim inštitúciám sme venovali knihy o včelách,
  lipy a osivo na založenie biodiverzitných lúk.
  Zanechávali sme tak nielen nové poznatky a spomienky,
  ale aj konkrétne predpoklady na dlhodobú podporu
  opeľovačov a pokračovanie environmentálneho vzdelávania.
</p>

<p style={paragraphStyle}>
  Projekt Včely ľuďom sa pre nás stal dôkazom,
  že včely dokážu spájať ľudí naprieč generáciami,
  sociálnymi skupinami a životnými okolnosťami.
  Ukázal nám, že aj prostredníctvom malého, fascinujúceho
  organizmu môžeme otvárať veľké témy, akými sú ochrana
  prírody, zodpovednosť, spolupráca a rešpekt k životu.
</p>


{/* HLAVNÁ MYŠLIENKA PROJEKTU */}

<div
  style={{
    marginTop: "32px",
    marginBottom: "32px",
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
      fontSize: "22px",
      lineHeight: "1.7",
      fontWeight: "bold",
      color: "#5a4214",
      fontStyle: "italic",
    }}
  >
    Naším cieľom nebolo iba naučiť ľudí viac o včelách.
    Chceli sme im pomôcť pozerať sa na prírodu inými očami.
  </p>
</div>


{/* NADPIS NAD JEDNOTLIVÝMI PODUJATIAMI */}

<h2
  style={{
    fontSize: "30px",
    color: "#1f1f1f",
    marginTop: "36px",
    marginBottom: "16px",
  }}
>
  Realizované vzdelávacie podujatia
</h2>

<p
  style={{
    ...paragraphStyle,
    marginBottom: "26px",
  }}
>
  Spoznajte jednotlivé podujatia, ktoré sme v roku 2026
  realizovali v rámci projektu Včely ľuďom.
</p>


        {/* MRIEŽKA VZDELÁVACÍCH PROJEKTOV */}

        <div
          className="education-grid"
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "20px",
          }}
        >

          {/* =========================================
              01 - UNIVERZITA ĽUDSKOSTI V ZAVARE
              ========================================= */}

          <Link
            to="/univerzita-ludskosti-v-zavare"
            style={educationCardStyle}
          >

            <div style={educationLabelStyle}>
              Vzdelávací projekt
            </div>

            <h3 style={educationTitleStyle}>
              Univerzita ľudskosti v Zavare
            </h3>

            <div
              style={{
                fontSize: "13px",
                color: "#9b6300",
                marginBottom: "12px",
                fontWeight: "bold",
              }}
            >
              14. apríl 2026
            </div>

            <p style={educationTextStyle}>
              Interaktívny včelársky workshop a spoločné
              objavovanie prírody a sveta včiel na
              Univerzite ľudskosti v Zavare.
            </p>

          </Link>


          {/* =========================================
              02 - BRATISLAVA
              ========================================= */}

          <Link
            to="/vcelarske-vzdelavanie-pre-najmensich-v-bratislave"
            style={educationCardStyle}
          >

            <div style={educationLabelStyle}>
              Vzdelávací projekt
            </div>

            <h3 style={educationTitleStyle}>
              Včelárske vzdelávanie pre najmenších v Bratislave
            </h3>

            <div
              style={{
                fontSize: "13px",
                color: "#9b6300",
                marginBottom: "12px",
                fontWeight: "bold",
              }}
            >
              28. apríl 2026
            </div>

            <p style={educationTextStyle}>
              Malí bádatelia objavujú fascinujúci svet
              včiel prostredníctvom hier a zážitkového
              vzdelávania v Deutsche Schule Bratislava.
            </p>

          </Link>


          {/* =========================================
              03 - SVETOVÝ DEŇ VČIEL V TRNAVE
              ========================================= */}

          <Link
            to="/svetovy-den-vciel-v-trnave"
            style={educationCardStyle}
          >

            <div style={educationLabelStyle}>
              Vzdelávací projekt
            </div>

            <h3 style={educationTitleStyle}>
              Svetový deň včiel so stredoškolákmi v Trnave
            </h3>

            <div
              style={{
                fontSize: "13px",
                color: "#9b6300",
                marginBottom: "12px",
                fontWeight: "bold",
              }}
            >
              20. máj 2026
            </div>

            <p style={educationTextStyle}>
              Oslava Svetového dňa včiel spojená
              s odborným vzdelávaním, praktickým workshopom
              a podporou biodiverzity.
            </p>

          </Link>


          {/* =========================================
              04 - 12 AUTOMATICKY GENEROVANÉ PROJEKTY
              ========================================= */}

          {dalsieProjekty.map((projekt) => (

            <Link
              key={projekt.path}
              to={projekt.path}
              style={educationCardStyle}
            >

              <div style={educationLabelStyle}>
                Vzdelávací projekt
              </div>

              <h3 style={educationTitleStyle}>
                {projekt.title}
              </h3>

              <div
                style={{
                  fontSize: "13px",
                  color: "#9b6300",
                  marginBottom: "12px",
                  fontWeight: "bold",
                }}
              >
                {projekt.date}
              </div>

              <p style={educationTextStyle}>
                {projekt.description}
              </p>

            </Link>

          ))}

        </div>


        {/* FINANČNÁ PODPORA PROJEKTU */}

<div
  style={{
    marginTop: "32px",
    padding: "22px",
    background: "#ffffff",
    border: "1px solid #ead7ac",
    borderRadius: "18px",
  }}
>
  <p
    style={{
      margin: 0,
      fontSize: "17px",
      lineHeight: "1.8",
      color: "#5a4214",
      fontWeight: "bold",
      textAlign: "center",
    }}
  >
    Projekt Včely ľuďom sme v roku 2026 realizovali
    s finančnou podporou Nadácie VÚB v rámci programu
    Atlas envirogranty.
  </p>
</div>

      </div>
    </div>
  );
}

/* =========================================================
   UNIVERZITA ĽUDSKOSTI V ZAVARE
   ========================================================= */

function UniverzitaLudskostiPage() {
  return (
    <div className="page-mobile-wrap" style={pageWrapStyle}>

      <h1 style={pageTitleStyle}>
        Univerzita ľudskosti v Zavare
      </h1>

      <article
        className="article-card"
        style={{
          marginTop: "28px",
          background:
            "linear-gradient(to bottom right, #fffdf7, #fff6e5)",
          border: "1px solid #ead7ac",
          borderRadius: "26px",
          padding: "34px",
          boxShadow: "0 14px 34px rgba(138, 99, 20, 0.10)",
        }}
      >

        {/* NADPIS ČLÁNKU */}

        <h2
          style={{
            fontSize: "34px",
            lineHeight: "1.3",
            marginTop: 0,
            marginBottom: "18px",
            color: "#1f1f1f",
          }}
        >
          Svet včiel na Univerzite ľudskosti v Zavare
        </h2>


        {/* DÁTUM A MIESTO */}

        <div
          style={{
            display: "inline-block",
            background: "#fff3d6",
            color: "#9b6300",
            padding: "8px 14px",
            borderRadius: "16px",
            fontSize: "14px",
            fontWeight: "bold",
            marginBottom: "24px",
            maxWidth: "100%",
          }}
        >
          14. apríl 2026 | Kultúrny dom, Zavar
        </div>


        {/* SPOLOČNÁ ÚVODNÁ FOTOGRAFIA */}

        <figure
          style={{
            margin: "0 0 32px",
          }}
        >
          <img
            className="project-main-photo"
            src="/images/zavar/zavar-spolocna.webp"
            alt="Spoločná fotografia účastníkov Univerzity ľudskosti v Zavare"
            width={1600}
            height={1200}
            style={{
              display: "block",
              width: "100%",
              height: "auto",
              borderRadius: "20px",
              boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
            }}
          />

          <figcaption
            style={{
              marginTop: "12px",
              fontSize: "14px",
              color: "#8a6a2b",
              textAlign: "center",
              fontStyle: "italic",
            }}
          >
            Spoločná fotografia účastníkov Univerzity ľudskosti
            v Zavare – 14. apríla 2026
          </figcaption>
        </figure>


        {/* TEXT ČLÁNKU */}

        <p style={paragraphStyle}>
          Prvým krokom nášho projektu <strong>Včely ľuďom</strong> bol
          interaktívny včelársky workshop, ktorý sme realizovali v rámci
          podujatia Univerzita ľudskosti 2026, organizovaného Domovom
          sociálnych služieb v Zavare. Podujatie spojilo prijímateľov
          sociálnych služieb z 12 zariadení Trnavského kraja a vytvorilo
          priestor na spoločné objavovanie prírody a sveta včiel.
        </p>

        <p style={paragraphStyle}>
          Účastníkom sme priblížili fascinujúci život včely medonosnej,
          jej význam pri opeľovaní rastlín, fungovanie včelstva, vznik medu
          a základy včelárstva. Spoločne sme sa na chvíľu stali bádateľmi
          a pozorovali sme stavbu tela včely pod stereomikroskopom,
          pracovali s 3D anatomickým modelom a prostredníctvom
          prezentačného úľa nahliadli do života skutočného včelstva.
          Nechýbali ani ukážky včelárskeho náradia, včelích produktov
          a tvorivá dielňa, v ktorej si účastníci vyrobili vlastné
          sviečky z včelieho vosku.
        </p>

        <p style={paragraphStyle}>
          Každý účastník si odniesol aj malý pohár medu. Domovu sociálnych
          služieb v Zavare sme na pamiatku darovali lipu určenú na výsadbu
          v areáli zariadenia, ktorá sa v budúcnosti môže stať zdrojom
          potravy pre včely a ďalšie opeľovače.
        </p>

        <p style={paragraphStyle}>
          Ďakujeme za možnosť byť súčasťou Univerzity ľudskosti a za
          príjemné stretnutie plné zvedavosti, nových poznatkov
          a spoločných zážitkov.
        </p>


        {/* FINANČNÁ PODPORA */}

        <div
          style={{
            marginTop: "30px",
            padding: "20px",
            background: "#ffffff",
            border: "1px solid #ead7ac",
            borderRadius: "18px",
          }}
        >
          <p
            style={{
              margin: 0,
              fontSize: "17px",
              lineHeight: "1.8",
              color: "#5a4214",
              fontWeight: "bold",
            }}
          >
            Projekt Včely ľuďom realizujeme s finančnou podporou Nadácie
            VÚB v rámci programu Atlas envirogranty.
          </p>
        </div>

       </article>

      {/* FOTOGALÉRIA Z PODUJATIA */}

      <PhotoGallery
        folder="/images/zavar"
        count={26}
        title="Fotogaléria z Univerzity ľudskosti"
      />

    </div>
  );
}

/* =========================================================
   VČELÁRSKE VZDELÁVANIE PRE NAJMENŠÍCH V BRATISLAVE
   ========================================================= */

function VzdelavanieNajmensichPage() {
  return (
    <div className="page-mobile-wrap" style={pageWrapStyle}>

      <h1 style={pageTitleStyle}>
        Včelárske vzdelávanie pre najmenších v Bratislave
      </h1>

      <article
        className="article-card"
        style={{
          marginTop: "28px",
          background:
            "linear-gradient(to bottom right, #fffdf7, #fff6e5)",
          border: "1px solid #ead7ac",
          borderRadius: "26px",
          padding: "34px",
          boxShadow: "0 14px 34px rgba(138, 99, 20, 0.10)",
        }}
      >

        {/* NADPIS ČLÁNKU */}

        <h2
          style={{
            fontSize: "34px",
            lineHeight: "1.3",
            marginTop: 0,
            marginBottom: "18px",
            color: "#1f1f1f",
          }}
        >
          Malí bádatelia vo svete včiel v Deutsche Schule Bratislava
        </h2>


        {/* DÁTUM A MIESTO */}

        <div
          style={{
            display: "inline-block",
            background: "#fff3d6",
            color: "#9b6300",
            padding: "8px 14px",
            borderRadius: "16px",
            fontSize: "14px",
            fontWeight: "bold",
            marginBottom: "24px",
            maxWidth: "100%",
          }}
        >
          28. apríl 2026 | Deutsche Schule Bratislava
        </div>

          {/* HLAVNÁ FOTOGRAFIA */}

<figure style={{ margin: "12px 0 32px" }}>
  <img
    className="project-main-photo"
    src="/images/bratislava/bratislava-hlavna.webp"
    alt="Včelársky workshop pre deti v Deutsche Schule Bratislava"
    width={1600}
    height={1200}
    decoding="async"
    style={{
      display: "block",
      width: "100%",
      height: "auto",
      borderRadius: "20px",
      boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
    }}
  />

  <figcaption
    style={{
      marginTop: "12px",
      fontSize: "14px",
      color: "#8a6a2b",
      textAlign: "center",
    }}
  >
    Malí bádatelia vo svete včiel – 28. apríla 2026
  </figcaption>
</figure>

        {/* TEXT ČLÁNKU */}

        <p style={paragraphStyle}>
          S projektom <strong>Včely ľuďom</strong> sme zavítali medzi
          najmenších bádateľov do materskej školy Deutsche Schule Bratislava.
          Prostredníctvom hier, názorných ukážok a zážitkových aktivít
          sme deťom vo veku od 4 do 6 rokov priblížili fascinujúci svet
          včiel a ich nenahraditeľnú úlohu v prírode. Spoločne sme si
          vyskúšali, ako prebieha opeľovanie rastlín, naučili sme sa
          komunikovať pomocou včelích tancov a zisťovali sme, ako včely
          vidia a ako dokážu brániť svoje včelstvo. Deti sa učili
          rozlišovať včeliu matku, robotnice a trúdy, pričom mali
          jedinečnú príležitosť manipulovať so živými trúdmi,
          ktoré nemajú žihadlo.
        </p>

        <p style={paragraphStyle}>
          Na malých bádateľov čakalo aj pozorovanie včiel pod
          stereomikroskopom, objavovanie života včelstva v prezentačnom
          úli, skúšanie včelárskeho oblečenia a práca s včelárskymi
          pomôckami. V tvorivej dielni si každé dieťa vyrobilo vlastnú
          sviečku z včelieho vosku. Nechýbalo ani kreslenie včielok
          a súťaž o tematické ceny.
        </p>

        <p style={paragraphStyle}>
          Okrem nových poznatkov a zážitkov si deti odniesli vlastnoručne
          vyrobené sviečky a malé poháriky medu. Škole sme zároveň
          venovali knihu o včelách a osivo na založenie biodiverzitnej
          lúky, ktorá môže v budúcnosti poskytovať potravu a životný
          priestor včelám, motýľom a ďalším opeľovačom. Ďakujeme
          Deutsche Schule Bratislava za spoluprácu a deťom za ich
          zvedavosť, nadšenie a chuť objavovať svet prírody.
        </p>


        {/* FINANČNÁ PODPORA */}

        <div
          style={{
            marginTop: "30px",
            padding: "20px",
            background: "#ffffff",
            border: "1px solid #ead7ac",
            borderRadius: "18px",
          }}
        >
          <p
            style={{
              margin: 0,
              fontSize: "17px",
              lineHeight: "1.8",
              color: "#5a4214",
              fontWeight: "bold",
            }}
          >
            Projekt Včely ľuďom realizujeme s finančnou podporou Nadácie
            VÚB v rámci programu Atlas envirogranty.
          </p>
        </div>

            </article>

      {/* FOTOGALÉRIA Z PODUJATIA */}

      <PhotoGallery
        folder="/images/bratislava"
        count={42}
        title="Fotogaléria z Deutsche Schule Bratislava"
      />

    </div>
  );
}

/* =========================================================
   SVETOVÝ DEŇ VČIEL SO STREDOŠKOLÁKMI V TRNAVE
   ========================================================= */

function SvetovyDenVcielTrnavaPage() {
  return (
    <div className="page-mobile-wrap" style={pageWrapStyle}>

      <h1 style={pageTitleStyle}>
        Svetový deň včiel so stredoškolákmi v Trnave
      </h1>

      <article
        className="article-card"
        style={{
          marginTop: "28px",
          background:
            "linear-gradient(to bottom right, #fffdf7, #fff6e5)",
          border: "1px solid #ead7ac",
          borderRadius: "26px",
          padding: "34px",
          boxShadow: "0 14px 34px rgba(138, 99, 20, 0.10)",
        }}
      >

        {/* NADPIS ČLÁNKU */}

        <h2
          style={{
            fontSize: "34px",
            lineHeight: "1.3",
            marginTop: 0,
            marginBottom: "18px",
            color: "#1f1f1f",
          }}
        >
          Svetový deň včiel so stredoškolákmi v Trnave
        </h2>


        {/* DÁTUM A MIESTO */}

        <div
          style={{
            display: "inline-block",
            background: "#fff3d6",
            color: "#9b6300",
            padding: "8px 14px",
            borderRadius: "16px",
            fontSize: "14px",
            fontWeight: "bold",
            marginBottom: "24px",
            maxWidth: "100%",
          }}
        >
          20. máj 2026 | SOŠ poľnohospodárstva a služieb
          na vidieku, Trnava
        </div>


        {/* SPOLOČNÁ ÚVODNÁ FOTOGRAFIA */}

<figure
  style={{
    margin: "0 0 32px",
  }}
>
  <img
    className="project-main-photo"
    src="/images/trnava-sos/trnava-sos-spolocna.webp"
    alt="Spoločná fotografia účastníkov Svetového dňa včiel v Trnave"
    width={1600}
    height={900}
    decoding="async"
    style={{
      display: "block",
      width: "100%",
      height: "auto",
      borderRadius: "20px",
      boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
    }}
  />

  <figcaption
    style={{
      marginTop: "12px",
      fontSize: "14px",
      color: "#8a6a2b",
      textAlign: "center",
      fontStyle: "italic",
    }}
  >
    Svetový deň včiel so stredoškolákmi v Trnave
    – 20. mája 2026.
  </figcaption>
</figure>


        {/* TEXT ČLÁNKU */}

        <p style={paragraphStyle}>
          Svetový deň včiel sme v rámci projektu
          {" "}<strong>Včely ľuďom</strong>{" "}
          oslávili so žiakmi Strednej odbornej školy
          poľnohospodárstva a služieb na vidieku v Trnave.
          Tentokrát sme sa do sveta včiel ponorili o niečo
          hlbšie a venovali sa nielen ich významu pre prírodu,
          ale aj morfológii, anatómii, komunikácii, fungovaniu
          včelstva a zaujímavostiam zo života včely medonosnej.
          Žiakom sme priblížili aj včelársku prax, jednotlivé
          včelie produkty a rozmanitosť druhov medu.
        </p>

        <p style={paragraphStyle}>
          V praktickej časti si žiaci vyskúšali prácu
          so stereomikroskopom a svetelným mikroskopom,
          pomocou ktorého pozorovali preparáty včelích krídel,
          nôh a ústneho ústrojenstva. Svoje poznatky si
          rozšírili prácou s 3D anatomickým modelom včely
          a pozorovaním živých včiel v prezentačnom úli.
          Nechýbali ani ukážky včelárskeho náradia,
          skúšanie ochranného včelárskeho odevu a výroba
          vlastných sviečok z včelieho vosku. Na záver si
          žiaci overili získané vedomosti v interaktívnom
          kvíze Kahoot!, v ktorom súťažili o tematické ceny.
        </p>

        <p style={paragraphStyle}>
          Každý účastník si z workshopu odniesol vlastnoručne
          vyrobenú sviečku a malý pohár medu. Škole sme zároveň
          darovali lipu malolistú určenú na výsadbu v školskej
          záhrade, ktorá bude v budúcnosti zdrojom potravy
          pre včely a ďalšie opeľovače. Ďakujeme škole
          za spoluprácu a žiakom za aktívne zapojenie,
          zvedavosť a záujem o svet včiel. Sme radi, že sme
          Svetový deň včiel mohli osláviť práve spoločným
          vzdelávaním a podporou biodiverzity.
        </p>


        {/* FINANČNÁ PODPORA */}

        <div
          style={{
            marginTop: "30px",
            padding: "20px",
            background: "#ffffff",
            border: "1px solid #ead7ac",
            borderRadius: "18px",
          }}
        >
          <p
            style={{
              margin: 0,
              fontSize: "17px",
              lineHeight: "1.8",
              color: "#5a4214",
              fontWeight: "bold",
            }}
          >
            Projekt Včely ľuďom realizujeme s finančnou
            podporou Nadácie VÚB v rámci programu
            Atlas envirogranty.
          </p>
        </div>

      </article>


      {/* FOTOGALÉRIA Z PODUJATIA */}

<PhotoGallery
  folder="/images/trnava-sos"
  count={47}
  title="Fotogaléria zo Svetového dňa včiel v Trnave"
/>


    </div>
  );
}

/* =========================================================
   VEDA A VÝSKUM
   ========================================================= */

function VedaVyskumPage() {
  return (
    <div className="page-mobile-wrap" style={pageWrapStyle}>
      <h1 style={pageTitleStyle}>Veda a výskum</h1>

      {/* =====================================================
    ÚVOD DO SEKCIE VEDA A VÝSKUM
    ===================================================== */}

<p style={paragraphStyle}>
  Naše odborné záujmy a praktické skúsenosti chceme
  rozvíjať aj na akademickej úrovni a pretavovať ich
  do vedeckých a odborných výstupov. Venujeme sa témam,
  ktoré nás prirodzene sprevádzajú v našej činnosti,
  pričom hľadáme nové možnosti ich skúmania
  a interdisciplinárneho prepojenia.
</p>

<p style={paragraphStyle}>
  Prostredníctvom vedeckej a publikačnej činnosti
  chceme prispievať k rozširovaniu poznatkov v oblasti
  včelárstva, apiterapie a súvisiacich vedných disciplín,
  otvárať nové výskumné otázky a prinášať podnety
  pre odbornú diskusiu.
</p>

<p style={paragraphStyle}>
  V tejto sekcii postupne predstavujeme naše vedecké
  publikácie, odborné výstupy a výskumné aktivity.
</p>


{/* NADPIS VEDECKÝCH PUBLIKÁCIÍ */}

<h2
  style={{
    fontSize: "36px",
    color: "#1f1f1f",
    marginTop: "50px",
    marginBottom: "24px",
  }}
>
  Vedecké publikácie
</h2>

      <div
        className="article-card"
        style={{
          marginTop: "40px",
          background:
            "linear-gradient(to bottom right, #fffdf7, #fff6e5)",
          border: "1px solid #ead7ac",
          borderRadius: "26px",
          padding: "34px",
          boxShadow: "0 14px 34px rgba(138, 99, 20, 0.10)",
        }}
      >
        <div
          style={{
            display: "inline-block",
            fontSize: "13px",
            fontWeight: "bold",
            letterSpacing: "1px",
            color: "#9b6300",
            background: "#fff1cc",
            padding: "8px 12px",
            borderRadius: "999px",
            marginBottom: "18px",
          }}
        >
          VEDECKÝ ČLÁNOK
        </div>

        <h2
          style={{
            fontSize: "34px",
            lineHeight: "1.3",
            marginTop: 0,
            marginBottom: "10px",
            color: "#1f1f1f",
          }}
        >
          Apiterapia ako inovatívny prvok rozvoja rekreačného cestovného ruchu
        </h2>

        <p
          style={{
            fontSize: "17px",
            lineHeight: "1.8",
            color: "#555",
            marginBottom: "12px",
          }}
        >
          <strong>Pôvodný názov:</strong>{" "}
          APITHERAPY AS AN INNOVATIVE ELEMENT IN RECREATIONAL TOURISM DEVELOPMENT
        </p>

        <p
          style={{
            fontSize: "18px",
            lineHeight: "1.8",
            color: "#555",
            marginBottom: "26px",
            maxWidth: "920px",
          }}
        >
          Štúdia sa zameriava na apiterapiu ako inovatívny prvok rekreačného
          turizmu, pričom analyzuje skúsenosti 122 respondentov z rôznych
          regiónov Slovenska, ktorí absolvovali terapiu v apidomčekoch.
          Výsledky poukazujú na štatisticky významné zlepšenie psychickej aj
          fyzickej pohody, ako aj zvýšenie pocitu relaxácie a komfortu počas
          a po terapii. Zistenia zároveň naznačujú vysokú mieru akceptácie
          apiterapie naprieč rôznymi skupinami návštevníkov a jej potenciál
          ako súčasti udržateľného turizmu a regionálneho rozvoja. Štúdia
          poukazuje na potrebu ďalšieho výskumu a zvyšovania povedomia
          o možnostiach využitia apiterapie v oblasti cestovného ruchu.
        </p>

        <div
          className="article-actions"
          style={{
            display: "flex",
            gap: "14px",
            flexWrap: "wrap",
            marginBottom: "28px",
          }}
        >
          <a
            href="https://www.researchgate.net/publication/391287457_APITHERAPY_AS_AN_INNOVATIVE_ELEMENT_IN_RECREATIONAL_TOURISM_DEVELOPMENT"
            target="_blank"
            rel="noreferrer"
            style={{
              display: "inline-block",
              background: "#956000",
              color: "white",
              textDecoration: "none",
              fontWeight: "bold",
              padding: "14px 22px",
              borderRadius: "14px",
              boxShadow: "0 6px 16px rgba(194,124,0,0.25)",
            }}
          >
            Otvoriť článok
          </a>

          <a
            href="https://doi.org/10.11118/978-80-7701-025-2-0034"
            target="_blank"
            rel="noreferrer"
            style={{
              display: "inline-block",
              background: "#ffffff",
              color: "#5a4214",
              textDecoration: "none",
              fontWeight: "bold",
              padding: "14px 22px",
              borderRadius: "14px",
              border: "1px solid #ead7ac",
            }}
          >
            Otvoriť DOI
          </a>
        </div>

        <div
          style={{
            background: "#ffffff",
            border: "1px solid #eadfbe",
            borderRadius: "20px",
            padding: "24px",
          }}
        >
          <h3
            style={{
              marginTop: 0,
              marginBottom: "14px",
              fontSize: "22px",
              color: "#5a4214",
            }}
          >
            Citácia
          </h3>

          <p
            style={{
              margin: 0,
              fontSize: "16px",
              lineHeight: "1.85",
              color: "#444",
            }}
          >
            Maruniaková, A., Kvasničák, R., Iľko, I., &amp; Peterková, V.
            (2025).
            <em>
              {" "}
              APITHERAPY AS AN INNOVATIVE ELEMENT IN RECREATIONAL TOURISM
              DEVELOPMENT
            </em>
            . In{" "}
            <em>
              Public recreation and landscape protection - with respect hand
              in hand…
            </em>
            . DOI: 10.11118/978-80-7701-025-2-0034
          </p>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   STRÁNKA 404 – STRÁNKA SA NENAŠLA
   ========================================================= */

function NotFoundPage() {
  const buttonStyle = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    minHeight: "48px",
    padding: "12px 22px",
    boxSizing: "border-box",
    borderRadius: "14px",
    fontSize: "16px",
    fontWeight: "bold",
    textDecoration: "none",
    lineHeight: "1.5",
    textAlign: "center",
  };

  return (
    <section
      aria-labelledby="not-found-title"
      style={{
        maxWidth: "960px",
        margin: "0 auto",
        padding: "clamp(28px, 7vw, 72px) 20px",
        boxSizing: "border-box",
        minHeight: "55vh",
        display: "grid",
        alignItems: "center",
      }}
    >
      <div
        style={{
          padding: "clamp(24px, 6vw, 56px)",
          textAlign: "center",
          border: "1px solid #ead7ac",
          borderRadius: "24px",
          background: "linear-gradient(145deg, #fffdf7, #fff7e8)",
          boxShadow: "0 12px 36px rgba(138, 99, 20, 0.10)",
        }}
      >
        <p
          style={{
            margin: "0 0 18px",
            fontSize: "clamp(72px, 18vw, 142px)",
            lineHeight: "1",
            fontWeight: "bold",
            letterSpacing: "-0.04em",
            color: "#9b6300",
          }}
        >
          404
        </p>

        <h1
          id="not-found-title"
          style={{
            margin: "0 0 20px",
            color: "#2f2416",
            fontSize: "clamp(26px, 5vw, 40px)",
            lineHeight: "1.2",
          }}
        >
          Stránka sa nenašla
        </h1>

        <p
          style={{
            margin: "0 auto 30px",
            maxWidth: "560px",
            fontSize: "17px",
            lineHeight: "1.7",
            color: "#555",
          }}
        >
          Je nám ľúto, požadovaná stránka neexistuje alebo bola presunutá.
          Pokračujte na domovskú stránku, kde nájdete naše aktivity,
          projekty a všetky informácie o OZ Apitera.
        </p>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "12px",
            justifyContent: "center",
          }}
        >
          <Link
            to="/"
            style={{
              ...buttonStyle,
              color: "#ffffff",
              background: "#9b6300",
              border: "1px solid #9b6300",
            }}
          >
            Späť na domovskú stránku
          </Link>

          <Link
            to="/vzdelavanie"
            style={{
              ...buttonStyle,
              color: "#5f4a1d",
              background: "#ffffff",
              border: "1px solid #ead7ac",
            }}
          >
            Vzdelávacie aktivity
          </Link>
        </div>

        <p style={{ margin: "24px 0 0", color: "#555", lineHeight: "1.6" }}>
          Potrebujete pomoc?{" "}
          <Link
            to="/#kontakt"
            style={{ color: "#805300", fontWeight: "bold" }}
          >
            Kontaktujte nás
          </Link>
        </p>
      </div>
    </section>
  );
}

/* =========================================================
   HLAVNÝ KOMPONENT
   ========================================================= */

export default function OZApiteraWebsite() {
  const navigate = useNavigate();
  const location = useLocation();

  /* STAVY NAVIGAČNÉHO MENU */

  const [showAboutMenu, setShowAboutMenu] = useState(false);
  const [showActivitiesMenu, setShowActivitiesMenu] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [showMobileAbout, setShowMobileAbout] = useState(false);
  const [showMobileActivities, setShowMobileActivities] = useState(false);

  /* AUTOMATICKÉ POSUNUTIE STRÁNKY */

  useLayoutEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      if (location.hash) {
        const sectionId = location.hash.slice(1);
        const section = document.getElementById(sectionId);

        if (section) {
          section.scrollIntoView({
            behavior: "instant",
            block: "start",
          });
        }
      } else {
        window.scrollTo({
          top: 0,
          left: 0,
          behavior: "instant",
        });
      }
    });

    return () => window.cancelAnimationFrame(frame);
  }, [location.pathname, location.hash, location.key]);

  /* ZATVORENIE MOBILNÉHO MENU */

  const closeMobileMenu = () => {
    setShowMobileMenu(false);
    setShowMobileAbout(false);
    setShowMobileActivities(false);
  };

  /* DOMOV */

  const goHome = (e) => {
    e.preventDefault();

    if (location.pathname !== "/" || location.hash) {
      navigate("/");
    } else {
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: "smooth",
      });
    }
  };

  /* PRESUN NA SEKCIU */

  const goToSection = (sectionId) => (e) => {
    e.preventDefault();

    const hash = `#${sectionId}`;

    if (
      location.pathname !== "/" ||
      location.hash !== hash
    ) {
      navigate({
        pathname: "/",
        hash: hash,
      });
    } else {
      const section = document.getElementById(sectionId);

      if (section) {
        section.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    }
  };

  return (
    <div
      style={{
        fontFamily: "Arial, sans-serif",
        background: "linear-gradient(to bottom, #fffdf7, #ffffff)",
        color: "#222",
        minHeight: "100vh",
      }}
    >

      {/* =====================================================
          HEADER
          ===================================================== */}

      <a
        className="skip-to-content"
        href="#main-content"
        onClick={(event) => {
          event.preventDefault();
          const main = document.getElementById("main-content");
          main?.focus({ preventScroll: true });
          main?.scrollIntoView({ block: "start" });
        }}
      >
        Preskočiť na obsah
      </a>

      <header
        className="main-header"
        style={{
          position: "sticky",
          top: 0,
          background: "rgba(255,255,255,0.95)",
          borderBottom: "1px solid #eee",
          backdropFilter: "blur(8px)",
          zIndex: 10,
        }}
      >
        <div
          className="header-inner"
          style={{
            maxWidth: "1280px",
            margin: "0 auto",
            padding: "18px 24px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "nowrap",
            gap: "20px",
          }}
        >

          {/* LOGO */}

          <div
            className="brand-area"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "14px",
            }}
          >
            <img
              className="header-logo"
              src="/logo.webp"
              alt="Logo OZ Apitera"
              style={{
                width: "120px",
                height: "120px",
                objectFit: "cover",
                borderRadius: "50%",
                border: "2px solid #f0dfb4",
              }}
            />

            <div>
              <div
                style={{
                  fontSize: "28px",
                  fontWeight: "bold",
                  color: "#956000",
                }}
              >
                Apitera
              </div>

              <div
                style={{
                  fontSize: "14px",
                  color: "#666",
                }}
              >
                Včelárstvom spájame ľudí, prírodu a poznanie.
              </div>
            </div>
          </div>

          {/* HAMBURGER */}

          <button
            type="button"
            className="mobile-menu-button"
            aria-expanded={showMobileMenu}
            aria-controls={showMobileMenu ? "mobile-navigation" : undefined}
            onKeyDown={(event) => {
              if (event.key === "Escape") closeMobileMenu();
            }}
            onClick={() => {
              if (showMobileMenu) {
                closeMobileMenu();
              } else {
                setShowMobileMenu(true);
              }
            }}
            aria-label={
              showMobileMenu ? "Zatvoriť menu" : "Otvoriť menu"
            }
          >
            {showMobileMenu ? "✕" : "☰"}
          </button>

          {/* DESKTOP MENU */}

          <nav
            className="main-nav"
            aria-label="Hlavná navigácia"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              flexWrap: "nowrap",
              marginLeft: "auto",
              width: "fit-content",
              minWidth: "620px",
              justifyContent: "space-between",
              background: "rgba(255,255,255,0.95)",
              padding: "10px 12px",
              borderRadius: "18px",
              border: "1px solid #ead7ac",
              boxShadow: "0 10px 28px rgba(138, 99, 20, 0.14)",
            }}
          >
            <a href="/" onClick={goHome} style={navItemStyle}>
              Domov
            </a>

            {/* O NÁS */}

            <div
              style={{
                position: "relative",
                display: "flex",
                alignItems: "center",
              }}
              onMouseEnter={() => setShowAboutMenu(true)}
              onMouseLeave={(event) => {
                if (!event.currentTarget.contains(document.activeElement)) {
                  setShowAboutMenu(false);
                }
              }}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) {
                  setShowAboutMenu(false);
                }
              }}
              onKeyDown={(event) => {
                if (event.key === "Escape") {
                  event.stopPropagation();
                  event.currentTarget.querySelector("button")?.focus();
                  setShowAboutMenu(false);
                }
              }}
              onClick={(event) => {
                if (event.target.closest("a")) {
                  setShowAboutMenu(false);
                  if (event.detail === 0) {
                    requestAnimationFrame(() => document.getElementById("main-content")?.focus({ preventScroll: true }));
                  }
                }
              }}
            >
              <button
                type="button"
                aria-expanded={showAboutMenu}
                aria-controls={showAboutMenu ? "desktop-about-submenu" : undefined}
                onClick={(event) => {
                  if (event.detail === 0) {
                    setShowAboutMenu((open) => !open);
                  } else {
                    setShowAboutMenu(true);
                  }
                }}
                style={navDropdownTriggerStyle}
              >
                O nás
              </button>

              {showAboutMenu && (
                <div id="desktop-about-submenu" style={goldDropdownMenuStyle}>
                  <Link
                    to="/o-apitere"
                    style={goldDropdownItemStyle}
                  >
                    O Apitere
                  </Link>

                  <Link
                    to="/nas-tim"
                    style={goldDropdownItemStyle}
                  >
                    Náš tím
                  </Link>

                  <Link
                    to="/nase-vcelnice"
                    style={goldDropdownItemStyle}
                  >
                    Naše včelnice
                  </Link>
                </div>
              )}
            </div>

            {/* AKTIVITY */}

            <div
              style={{
                position: "relative",
                display: "flex",
                alignItems: "center",
              }}
              onMouseEnter={() => setShowActivitiesMenu(true)}
              onMouseLeave={(event) => {
                if (!event.currentTarget.contains(document.activeElement)) {
                  setShowActivitiesMenu(false);
                }
              }}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) {
                  setShowActivitiesMenu(false);
                }
              }}
              onKeyDown={(event) => {
                if (event.key === "Escape") {
                  event.stopPropagation();
                  event.currentTarget.querySelector("button")?.focus();
                  setShowActivitiesMenu(false);
                }
              }}
              onClick={(event) => {
                if (event.target.closest("a")) {
                  setShowActivitiesMenu(false);
                  if (event.detail === 0) {
                    requestAnimationFrame(() => document.getElementById("main-content")?.focus({ preventScroll: true }));
                  }
                }
              }}
            >
              <button
                type="button"
                aria-expanded={showActivitiesMenu}
                aria-controls={showActivitiesMenu ? "desktop-activities-submenu" : undefined}
                onClick={(event) => {
                  if (event.detail === 0) {
                    setShowActivitiesMenu((open) => !open);
                  } else {
                    setShowActivitiesMenu(true);
                  }
                }}
                style={navDropdownTriggerStyle}
              >
                Aktivity
              </button>

              {showActivitiesMenu && (
                <div id="desktop-activities-submenu" style={goldDropdownMenuStyle}>
                  <Link
                    to="/vzdelavanie"
                    style={goldDropdownItemStyle}
                  >
                    Vzdelávanie
                  </Link>

                  <Link
                    to="/veda-a-vyskum"
                    style={goldDropdownItemStyle}
                  >
                    Veda a výskum
                  </Link>
                </div>
              )}
            </div>

            <Link to="/granty" style={navItemStyle}>
              Granty
            </Link>

            <a
              href="/#podpora"
              onClick={goToSection("podpora")}
              style={navItemStyle}
            >
              Podporte nás
            </a>

            <a
              href="/#kontakt"
              onClick={goToSection("kontakt")}
              style={navButtonStyle}
            >
              Kontakt
            </a>
          </nav>

          {/* =================================================
              MOBILNÉ MENU
              ================================================= */}

          {showMobileMenu && (
            <div
              className="mobile-menu"
              id="mobile-navigation"
              role="navigation"
              aria-label="Mobilná navigácia"
              onKeyDown={(event) => {
                if (event.key === "Escape") {
                  closeMobileMenu();
                  document.querySelector(".mobile-menu-button")?.focus();
                }
              }}
              onClick={(event) => {
                if (event.detail === 0 && event.target.closest("a")) {
                  requestAnimationFrame(() => document.getElementById("main-content")?.focus({ preventScroll: true }));
                }
              }}
            >

              <a
                href="/"
                className="mobile-menu-item"
                onClick={(e) => {
                  goHome(e);
                  closeMobileMenu();
                }}
              >
                Domov
              </a>

              {/* O NÁS */}

              <button
                type="button"
                className="mobile-menu-dropdown-button"
                aria-expanded={showMobileAbout}
                aria-controls={showMobileAbout ? "mobile-about-submenu" : undefined}
                onClick={() => setShowMobileAbout((open) => !open)}
              >
                <span>O nás</span>
                <span aria-hidden="true">{showMobileAbout ? "−" : "+"}</span>
              </button>

              {showMobileAbout && (
                <div className="mobile-submenu" id="mobile-about-submenu">
                  <Link
                    to="/o-apitere"
                    className="mobile-submenu-item"
                    onClick={closeMobileMenu}
                  >
                    O Apitere
                  </Link>

                  <Link
                    to="/nas-tim"
                    className="mobile-submenu-item"
                    onClick={closeMobileMenu}
                  >
                    Náš tím
                  </Link>

                  <Link
                    to="/nase-vcelnice"
                    className="mobile-submenu-item"
                    onClick={closeMobileMenu}
                  >
                    Naše včelnice
                  </Link>
                </div>
              )}

              {/* AKTIVITY */}

              <button
                type="button"
                className="mobile-menu-dropdown-button"
                aria-expanded={showMobileActivities}
                aria-controls={showMobileActivities ? "mobile-activities-submenu" : undefined}
                onClick={() => setShowMobileActivities((open) => !open)}
              >
                <span>Aktivity</span>
                <span aria-hidden="true">{showMobileActivities ? "−" : "+"}</span>
              </button>

              {showMobileActivities && (
                <div className="mobile-submenu" id="mobile-activities-submenu">
                  <Link
                    to="/vzdelavanie"
                    className="mobile-submenu-item"
                    onClick={closeMobileMenu}
                  >
                    Vzdelávanie
                  </Link>

                  <Link
                    to="/veda-a-vyskum"
                    className="mobile-submenu-item"
                    onClick={closeMobileMenu}
                  >
                    Veda a výskum
                  </Link>
                </div>
              )}

              <Link
                to="/granty"
                className="mobile-menu-item"
                onClick={closeMobileMenu}
              >
                Granty
              </Link>

              <a
                href="/#podpora"
                className="mobile-menu-item"
                onClick={(e) => {
                  goToSection("podpora")(e);
                  closeMobileMenu();
                }}
              >
                Podporte nás
              </a>

              <a
                href="/#kontakt"
                className="mobile-menu-contact"
                onClick={(e) => {
                  goToSection("kontakt")(e);
                  closeMobileMenu();
                }}
              >
                Kontakt
              </a>
            </div>
          )}
        </div>
      </header>

      {/* =====================================================
          ROUTES - PODSTRÁNKY
          ===================================================== */}

<SEO />

      <main id="main-content" tabIndex={-1}>
      <Routes>

        <Route
         path="/ochrana-osobnych-udajov"
         element={<GDPRPage />}
        />

        <Route
          path="/cookies"
          element={<CookiesPage />}
        />

        <Route path="/" element={<HomePage />} />

        <Route
  path="/o-nas"
  element={<Navigate to="/o-apitere" replace />}
/>

        <Route path="/o-apitere" element={<OApiterePage />} />

        <Route path="/nas-tim" element={<NasTimPage />} />

        <Route path="/nase-vcelnice" element={<NaseVcelnicePage />} />

        <Route path="/vzdelavanie" element={<VzdelavaniePage />} />

        <Route path="/veda-a-vyskum" element={<VedaVyskumPage />} />

        <Route path="/granty" element={<GrantyPage />} />

        <Route
          path="/univerzita-ludskosti-v-zavare"
          element={<UniverzitaLudskostiPage />}
        />

        <Route
          path="/vcelarske-vzdelavanie-pre-najmensich-v-bratislave"
          element={<VzdelavanieNajmensichPage />}
        />

        <Route
  path="/svetovy-den-vciel-v-trnave"
  element={<SvetovyDenVcielTrnavaPage />}
/>

{/* ĎALŠIE VZDELÁVACIE PROJEKTY */}

{dalsieProjekty.map((projekt) => (
  <Route
    key={projekt.path}
    path={projekt.path}
    element={
      <VzdelavaciProjektPage projekt={projekt} />
    }
  />
))}

        <Route path="*" element={<NotFoundPage />} />

      </Routes>
      </main>

      {/* =====================================================
          FOOTER
          ===================================================== */}

      <footer
        style={{
          borderTop: "1px solid #eee",
          padding: "24px",
          textAlign: "center",
          color: "#666",
          background: "#fffdf9",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "16px",
            marginBottom: "14px",
          }}
        >

          {/* FACEBOOK */}

          <a
            href="https://www.facebook.com/profile.php?id=61583201130492"
            target="_blank"
            rel="noreferrer"
            style={socialIconLinkStyle}
            aria-label="Facebook"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M22 12.07C22 6.49 17.52 2 12 2S2 6.49 2 12.07C2 17.11 5.66 21.29 10.44 22v-7.06H7.9v-2.87h2.54V9.41c0-2.52 1.49-3.91 3.78-3.91 1.1 0 2.25.2 2.25.2v2.48h-1.27c-1.25 0-1.64.78-1.64 1.58v1.89h2.79l-.45 2.87h-2.34V22C18.34 21.29 22 17.11 22 12.07z" />
            </svg>
          </a>

          {/* INSTAGRAM */}

          <a
            href="https://www.instagram.com/apitera.oz/"
            target="_blank"
            rel="noreferrer"
            style={socialIconLinkStyle}
            aria-label="Instagram"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2zm0 1.8A3.95 3.95 0 0 0 3.8 7.75v8.5a3.95 3.95 0 0 0 3.95 3.95h8.5a3.95 3.95 0 0 0 3.95-3.95v-8.5a3.95 3.95 0 0 0-3.95-3.95h-8.5zm8.95 1.35a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2zM12 6.86A5.14 5.14 0 1 1 6.86 12 5.14 5.14 0 0 1 12 6.86zm0 1.8A3.34 3.34 0 1 0 15.34 12 3.34 3.34 0 0 0 12 8.66z" />
            </svg>
          </a>
        </div>

          <div className="footer-legal-links">
  <Link to="/ochrana-osobnych-udajov">
    Ochrana osobných údajov
  </Link>

  <span aria-hidden="true">|</span>

  <Link to="/cookies">
    Informácie o cookies
  </Link>
</div>

        <div>
          © {new Date().getFullYear()} OZ Apitera.
          Všetky práva vyhradené.
        </div>
      </footer>
    </div>
  );
}

/* =========================================================
   HERO SECTION
   ========================================================= */

function HeroSection() {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <section
      className="hero-section"
      style={{
        maxWidth: "1100px",
        margin: "0 auto",
        padding: "80px 24px 60px",
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
        gap: "40px",
        alignItems: "center",
      }}
    >

      {/* TEXT */}

      <div className="hero-text">
        <div
          style={{
            display: "inline-block",
            background: "#fff3d6",
            color: "#9b6300",
            padding: "8px 14px",
            borderRadius: "999px",
            fontSize: "14px",
            fontWeight: "bold",
            marginBottom: "18px",
          }}
        >
          Včelárstvo s tradíciou, víziou a poslaním
        </div>

        <h1
          style={{
            fontSize: "56px",
            lineHeight: "1.1",
            margin: "0 0 18px",
            color: "#1f1f1f",
          }}
        >
          Apitera
        </h1>

        <p
          style={{
            fontSize: "20px",
            lineHeight: "1.7",
            color: "#555",
            marginBottom: "28px",
            maxWidth: "600px",
          }}
        >
          Sme občianske združenie, ktoré vyrástlo z viacgeneračnej
          rodinnej tradície včelárenia. Naše skúsenosti a nadšenie pre
          svet včiel rozvíjame prostredníctvom včelárskej praxe,
          vzdelávania, environmentálnej osvety, apiterapie a vedeckej
          činnosti. Včelárstvo vnímame nielen ako remeslo, ale aj ako
          príležitosť prinášať nové poznanie, chrániť prírodu a
          obohacovať život ľudí.
        </p>

        <div
          style={{
            display: "flex",
            gap: "14px",
            flexWrap: "wrap",
          }}
        >
          <Link to="/o-apitere" style={primaryButton}>
  Zistiť viac
</Link>

          <a href="/#kontakt" style={secondaryButton}>
            Kontaktovať nás
          </a>
        </div>
      </div>

      {/* OTOČNÁ KARTA */}

      <div
        className="hero-card"
        style={{
          background: "white",
          borderRadius: "28px",
          padding: "24px",
          boxShadow: "0 12px 35px rgba(0,0,0,0.12)",
          textAlign: "center",
          perspective: "1000px",
          cursor: "pointer",
        }}
        onMouseEnter={() => setIsFlipped(true)}
        onMouseLeave={() => setIsFlipped(false)}
        onClick={() => setIsFlipped((prev) => !prev)}
      >
        <div
          className="hero-flip-inner"
          style={{
            position: "relative",
            width: "100%",
            height: "500px",
            transformStyle: "preserve-3d",
            transition: "transform 0.7s",
            transform: isFlipped
              ? "rotateY(180deg)"
              : "rotateY(0deg)",
          }}
        >

          {/* PREDNÁ STRANA */}

          <div
            style={{
              position: "absolute",
              width: "100%",
              height: "100%",
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <img
              src="/logo.webp"
              alt="Logo Apitera"
              style={{
                width: "100%",
                maxWidth: "450px",
                borderRadius: "20px",
                objectFit: "cover",
              }}
            />
          </div>

          {/* ZADNÁ STRANA */}

          <div
            className="hero-back"
            style={{
              position: "absolute",
              width: "100%",
              height: "100%",
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
              transform: "rotateY(180deg)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "30px",
              boxSizing: "border-box",
            }}
          >
            <div>
              <h3
                style={{
                  fontSize: "30px",
                  marginTop: 0,
                  marginBottom: "18px",
                  color: "#9b6300",
                }}
              >
                Naše poslanie
              </h3>

              <p
                style={{
                  fontSize: "18px",
                  lineHeight: "1.8",
                  color: "#555",
                  marginBottom: "20px",
                }}
              >
                Chceme, aby poznanie sveta včiel bolo dostupné každému.
                Aby včelárske tradície zostávali živé, vedecké poznatky
                nachádzali svoje uplatnenie v praxi a ochrana prírody
                sa stala prirodzenou súčasťou nášho každodenného života.
              </p>

              <p
                style={{
                  fontSize: "18px",
                  lineHeight: "1.7",
                  color: "#9b6300",
                  fontWeight: "bold",
                  fontStyle: "italic",
                  marginBottom: 0,
                }}
              >
                To, čo sami poznávame a s nadšením rozvíjame,
                chceme odovzdávať ďalej.
              </p>
            </div>
          </div>
        </div>

        <div className="mobile-flip-hint">
          Ťuknite na obrázok pre viac informácií
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   AKTUALITY
   ========================================================= */

function AktualitySection() {

  const aktuality = [
    {
      label: "Projektové aktivity",

      title:
        "Úspešné zavŕšenie projektu Včely ľuďom",

      description:
        "Od apríla do septembra 2026 sme zrealizovali 12 včelárskych workshopov, ktorými sme prekročili pôvodne plánovaný rozsah projektu. Vďaka podpore Nadácie VÚB sme priniesli svet včiel medzi rôzne generácie a prepojili vzdelávanie s praktickou podporou biodiverzity.",

      link: "/vzdelavanie",

      buttonText: "Spoznajte náš projekt",
    },

    {
      label: "Vzdelávanie",

      title:
        "Veľké finále projektu Včely ľuďom v Štrkovci",

      description:
        "Našu niekoľkomesačnú vzdelávaciu cestu sme zavŕšili medzi prijímateľmi sociálnych služieb v Štrkovci. Výnimočné stretnutie nám opäť pripomenulo, že poznávanie prírody dokáže spájať ľudí bez ohľadu na ich vek či životné okolnosti.",

      link: "/finale-projektu-v-strkovci",

      buttonText: "Prečítať článok",
    },

    {
      label: "Veda a výskum",

      title:
        "Apiterapia v kontexte rekreačného cestovného ruchu",

      description:
        "Naše odborné záujmy pretavujeme aj do vedeckej publikačnej činnosti. Predstavujeme vedecký článok venovaný apiterapii ako inovatívnemu prvku rozvoja rekreačného cestovného ruchu.",

      link: "/veda-a-vyskum",

      buttonText: "Viac o vedeckej publikácii",
    },
  ];


  return (
    <section
      id="aktivity"
      className="aktuality-section"
      style={{
        ...sectionStyle,
        background: "#fffaf0",
        scrollMarginTop: "170px",
      }}
    >

      <div style={containerStyle}>

        {/* NADPIS SEKCIE */}

        <h2 style={sectionTitle}>
          Aktuality
        </h2>


        {/* ÚVODNÝ TEXT */}

        <p
          style={{
            ...paragraphStyle,
            marginBottom: "32px",
          }}
        >
          Čo je nové v Apitere? Prinášame vám
          najnovšie informácie o našich aktivitách,
          projektoch, odborných výstupoch
          a pripravovaných iniciatívach.
        </p>


        {/* MRIEŽKA AKTUALÍT */}

        <div className="aktuality-grid">

          {aktuality.map((aktualita) => (

            <AktualitaCard
              key={aktualita.link}
              label={aktualita.label}
              title={aktualita.title}
              link={aktualita.link}
              buttonText={aktualita.buttonText}
            >

              {aktualita.description}

            </AktualitaCard>

          ))}

        </div>

      </div>

    </section>
  );
}


/* =========================================================
   UNIVERZÁLNA KARTA AKTUALITY
   ========================================================= */

function AktualitaCard({
  label,
  title,
  children,
  link,
  buttonText,
}) {

  return (
    <Link
      to={link}
      className="aktualita-card aktualita-link-card"
    >

      {/* KATEGÓRIA AKTUALITY */}

      <div className="aktualita-label">

        {label}

      </div>


      {/* NADPIS AKTUALITY */}

      <h3 className="aktualita-title">

        {title}

      </h3>


      {/* TEXT AKTUALITY */}

      <p className="aktualita-description">

        {children}

      </p>


      {/* SPODNÁ ČASŤ KARTY */}

      <div className="aktualita-card-footer">

        <span className="aktualita-read-more">

          {buttonText}

          <span
            className="aktualita-arrow"
            aria-hidden="true"
          >
            →
          </span>

        </span>

      </div>

    </Link>
  );
}

/* =========================================================
   PODPORTE NÁS
   ========================================================= */

function PodporaSection() {
  return (
    <section
      id="podpora"
      className="podpora-section"
      style={{
        padding: "80px 24px",
        background: "#2f2416",
        color: "white",
        scrollMarginTop: "170px",
      }}
    >

      <div className="support-container">

        {/* =================================================
            ÚVOD SEKCIE
            ================================================= */}

        <div className="support-intro">

          <h2 className="support-heading">
            Podporte nás
          </h2>

          <p>
            Pomôžte nám rozvíjať včelárstvo,
            prinášať environmentálne vzdelávanie
            medzi ľudí, podporovať biodiverzitu
            a pretavovať naše odborné záujmy
            do zmysluplných projektov.
          </p>

          <p>
            Aj vďaka vašej podpore môžeme vytvárať
            nové príležitosti na vzdelávanie,
            rozvíjať vedeckú a odbornú činnosť
            a sprístupňovať svet včiel ľuďom
            bez ohľadu na ich vek či životné okolnosti.
          </p>

          <p>
            Každá forma podpory nám pomáha pokračovať
            v tom, čomu veríme a čo má pre nás
            skutočný zmysel.
          </p>

        </div>


        {/* =================================================
            DARUJTE NÁM 2 % Z DANE
            ================================================= */}

        <article className="support-tax-card">

          <h3 className="support-tax-title">
            Darujte nám 2 % z dane
          </h3>


          {/* VÝRAZNÉ 2 % */}

          <div
            className="support-tax-number"
            aria-hidden="true"
          >
            2 %
          </div>


          {/* HLAVNÝ TEXT */}

          <p className="support-tax-lead">
            Vaše 2 % môžu pomôcť rozvíjať svet
            včelárstva, vzdelávania, vedy
            a ochrany prírody.
          </p>

          <p className="support-tax-text">
            Občianske združenie Apitera je oprávneným
            prijímateľom podielu zaplatenej dane.
            Poukázaním 2 % nás môžete podporiť
            bez toho, aby vás to stálo
            čokoľvek navyše.
          </p>

          <p className="support-tax-text">
            Pomôžte nám premieňať naše vízie
            na skutočné aktivity pre ľudí a prírodu.
          </p>


          {/* POĎAKOVANIE */}

          <div className="support-tax-thanks">

            Ďakujeme za vašu dôveru a podporu.

          </div>

        </article>


        {/* =================================================
            ĎALŠIE MOŽNOSTI PODPORY
            ================================================= */}

        <section className="support-other">

          <h3 className="support-other-heading">
            Ďalšie možnosti podpory
          </h3>


          {/* PARTNERSKÁ A ODBORNÁ SPOLUPRÁCA */}

          <article className="support-option">

            <div className="support-option-icon">

              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m11 17 2 2a2 2 0 0 0 3-3" />
                <path d="m14 14 2.5 2.5a2 2 0 0 0 3-3L15 9" />
                <path d="m18 13 3-3-4-5-4 2" />
                <path d="m3 10 4-5 5 2-4 4a2 2 0 0 0 3 3l2-2" />
                <path d="m3 10-1 3 6 6a2 2 0 0 0 3-3" />
              </svg>

            </div>

            <div className="support-option-content">

              <h4>
                Partnerská a odborná spolupráca
              </h4>

              <p>
                Sme otvorení spolupráci s jednotlivcami,
                vzdelávacími a vedeckými inštitúciami,
                organizáciami a partnermi, s ktorými
                nás spájajú spoločné hodnoty a záujmy.
              </p>

              <a
                href="#kontakt"
                className="support-contact-link"
                onClick={(event) => {
                  event.preventDefault();

                  document
                    .getElementById("kontakt")
                    ?.scrollIntoView({
                      behavior: "smooth",
                      block: "start",
                    });
                }}
              >
                Kontaktujte nás →
              </a>

            </div>

          </article>


          {/* ZDIEĽANIE NAŠICH AKTIVÍT */}

          <article className="support-option">

            <div className="support-option-icon">

              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="18" cy="5" r="3" />
                <circle cx="6" cy="12" r="3" />
                <circle cx="18" cy="19" r="3" />
                <path d="m8.6 10.5 6.8-4" />
                <path d="m8.6 13.5 6.8 4" />
              </svg>

            </div>

            <div className="support-option-content">

              <h4>
                Zdieľanie našich aktivít a šírenie
                povedomia o našej činnosti
              </h4>

              <p>
                Podporiť nás môžete aj tým, že o Apitere
                poviete svojim známym alebo budete
                zdieľať naše aktivity. Aj tak nám
                pomáhate rozširovať dosah našej práce.
              </p>


              {/* SOCIÁLNE SIETE */}

              <div className="support-socials">

                {/* FACEBOOK */}

                <a
                  href="https://www.facebook.com/profile.php?id=61583201130492"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="support-social-link"
                  aria-label="Apitera na Facebooku"
                >

                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="23"
                    height="23"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M22 12.07C22 6.49 17.52 2 12 2S2 6.49 2 12.07C2 17.11 5.66 21.29 10.44 22v-7.06H7.9v-2.87h2.54V9.41c0-2.52 1.49-3.91 3.78-3.91 1.1 0 2.25.2 2.25.2v2.48h-1.27c-1.25 0-1.64.78-1.64 1.58v1.89h2.79l-.45 2.87h-2.34V22C18.34 21.29 22 17.11 22 12.07z" />
                  </svg>

                  Facebook

                </a>


                {/* INSTAGRAM */}

                <a
                  href="https://www.instagram.com/apitera.oz/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="support-social-link"
                  aria-label="Apitera na Instagrame"
                >

                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="23"
                    height="23"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    aria-hidden="true"
                  >
                    <rect
                      x="3"
                      y="3"
                      width="18"
                      height="18"
                      rx="5"
                    />

                    <circle
                      cx="12"
                      cy="12"
                      r="4"
                    />

                    <circle
                      cx="17.5"
                      cy="6.5"
                      r="1"
                      fill="currentColor"
                      stroke="none"
                    />

                  </svg>

                  Instagram

                </a>

              </div>

            </div>

          </article>

        </section>


        {/* =================================================
            ZÁVEREČNÁ MYŠLIENKA
            ================================================= */}

        <div className="support-final-message">

          <p>
            Pre včely. Pre ľudí. Pre prírodu.
          </p>

          <span>
            Ďakujeme, že ste súčasťou našej cesty.
          </span>

        </div>

      </div>

    </section>
  );
}

/* =========================================================
   KONTAKT
   ========================================================= */

function KontaktSection() {
  return (
    <section
      id="kontakt"
      className="kontakt-section"
      style={{
        ...sectionStyle,
        scrollMarginTop: "170px",
      }}
    >
      <div
        className="contact-grid"
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "30px",
        }}
      >
        <div>
         {/* =================================================
    KONTAKTNÉ INFORMÁCIE OZ APITERA
    ================================================= */}

<h2 style={sectionTitle}>
  Kontakt
</h2>

<p style={paragraphStyle}>
  Máte záujem o naše vzdelávacie aktivity,
  odbornú či partnerskú spoluprácu alebo
  sa chcete dozvedieť viac o našej činnosti?
  Radi sa s vami spojíme.
</p>


<div className="contact-info-card">

  {/* NÁZOV ZDRUŽENIA */}

  <div className="contact-organization">

    <h3>
      Apitera
    </h3>

    <p>
      Občianske združenie
    </p>

  </div>


  {/* E-MAIL */}

  <div className="contact-info-row">

    <div className="contact-info-icon">

      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="3" y="5" width="18" height="14" rx="3" />
        <path d="m3 7 9 6 9-6" />
      </svg>

    </div>

    <div className="contact-info-content">

      <span className="contact-info-label">
        E-mail
      </span>

      <a
        href="mailto:oz.apitera@gmail.com"
        className="contact-info-link"
      >
        oz.apitera@gmail.com
      </a>

    </div>

  </div>


  {/* TELEFÓN */}

  <div className="contact-info-row">

    <div className="contact-info-icon">

      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M22 16.9v3a2 2 0 0 1-2.2 2
          19.8 19.8 0 0 1-8.6-3.1
          19.5 19.5 0 0 1-6-6
          19.8 19.8 0 0 1-3.1-8.7
          A2 2 0 0 1 4.1 2h3
          a2 2 0 0 1 2 1.7
          l.7 3.2a2 2 0 0 1-.6 2.1
          L7.9 10.3a16 16 0 0 0 6 6
          l1.3-1.3a2 2 0 0 1 2.1-.6
          l3.2.7a2 2 0 0 1 1.5 1.8Z"
        />
      </svg>

    </div>

    <div className="contact-info-content">

      <span className="contact-info-label">
        Telefón
      </span>

      <a
        href="tel:+421917522771"
        className="contact-info-link"
      >
        +421 917 522 771
      </a>

    </div>

  </div>


  {/* SÍDLO ZDRUŽENIA */}

  <div className="contact-info-row">

    <div className="contact-info-icon">

      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M20 10c0 5-8 11-8 11
          S4 15 4 10a8 8 0 1 1 16 0Z"
        />
        <circle cx="12" cy="10" r="3" />
      </svg>

    </div>

    <div className="contact-info-content">

      <span className="contact-info-label">
        Sídlo
      </span>

      <div className="contact-info-value">
        Lovčická 527/12
      </div>

      <div className="contact-info-value">
        919 27 Brestovany
      </div>

    </div>

  </div>


  {/* IČO */}

  <div className="contact-info-row">

    <div className="contact-info-icon">

      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="5" y="3" width="14" height="18" rx="2" />
        <path d="M9 7h6" />
        <path d="M9 11h6" />
        <path d="M9 15h6" />
      </svg>

    </div>

    <div className="contact-info-content">

      <span className="contact-info-label">
        IČO
      </span>

      <div className="contact-info-value">
        57218595
      </div>

    </div>

  </div>

</div>
        </div>

        <div
          className="contact-form-box"
          style={{
            background: "#fff8ea",
            border: "1px solid #f0dfb4",
            borderRadius: "24px",
            padding: "28px",
            boxShadow: "0 8px 24px rgba(0,0,0,0.06)",
          }}
        >
          <h3
            style={{
              fontSize: "28px",
              marginTop: 0,
            }}
          >
            Napíšte nám
          </h3>

          <div
            style={{
              display: "grid",
              gap: "14px",
              marginTop: "18px",
            }}
          >
            <label className="contact-field">
              Meno a priezvisko
              <input
                type="text"
                name="name"
                autoComplete="name"
                style={inputStyle}
              />
            </label>

            <label className="contact-field">
              E-mail
              <input
                type="email"
                name="email"
                autoComplete="email"
                style={inputStyle}
              />
            </label>

            <label className="contact-field">
              Vaša správa
              <textarea name="message" rows="5" style={inputStyle} />
            </label>

            <button style={primaryButtonButton}>
              Odoslať správu
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   SPOLOČNÉ ŠTÝLY
   ========================================================= */

const containerStyle = {
  maxWidth: "1100px",
  margin: "0 auto",
};

const sectionStyle = {
  padding: "80px 24px",
};

const sectionTitle = {
  fontSize: "40px",
  marginBottom: "20px",
  color: "#1f1f1f",
};

const paragraphStyle = {
  fontSize: "18px",
  lineHeight: "1.8",
  color: "#555",
  maxWidth: "850px",
};

const inputStyle = {
  width: "100%",
  padding: "14px 16px",
  borderRadius: "14px",
  border: "1px solid #ddd",
  fontSize: "16px",
  fontFamily: "Arial, sans-serif",
  boxSizing: "border-box",
};

/* =========================================================
   TLAČIDLÁ
   ========================================================= */

const primaryButton = {
  display: "inline-block",
  background: "#956000",
  color: "white",
  padding: "14px 22px",
  borderRadius: "14px",
  textDecoration: "none",
  fontWeight: "bold",
};

const secondaryButton = {
  display: "inline-block",
  background: "white",
  color: "#333",
  padding: "14px 22px",
  borderRadius: "14px",
  textDecoration: "none",
  fontWeight: "bold",
  border: "1px solid #ddd",
};

const primaryButtonButton = {
  background: "#956000",
  color: "white",
  border: "none",
  padding: "14px 20px",
  borderRadius: "14px",
  fontSize: "16px",
  fontWeight: "bold",
  cursor: "pointer",
};

/* =========================================================
   NAVIGÁCIA
   ========================================================= */

const navItemStyle = {
  textDecoration: "none",
  color: "#5f4a1d",
  fontWeight: "bold",
  padding: "10px 14px",
  borderRadius: "12px",
  whiteSpace: "nowrap",
};

const navButtonStyle = {
  textDecoration: "none",
  background: "#956000",
  color: "white",
  fontWeight: "bold",
  padding: "10px 16px",
  borderRadius: "12px",
  boxShadow: "0 6px 16px rgba(194,124,0,0.25)",
  whiteSpace: "nowrap",
};

const navDropdownTriggerStyle = {
  background: "transparent",
  border: "none",
  color: "#5f4a1d",
  fontWeight: "bold",
  padding: "10px 14px",
  borderRadius: "12px",
  cursor: "pointer",
  fontSize: "16px",
  whiteSpace: "nowrap",
  fontFamily: "Arial, sans-serif",
};

const goldDropdownMenuStyle = {
  position: "absolute",
  top: "calc(100% - 2px)",
  left: "0",
  minWidth: "230px",
  background: "linear-gradient(to bottom, #fffdf6, #fff7e8)",
  border: "1px solid #ead7ac",
  borderRadius: "18px",
  boxShadow: "0 16px 34px rgba(138, 99, 20, 0.18)",
  padding: "12px",
  display: "flex",
  flexDirection: "column",
  gap: "8px",
  zIndex: 50,
};

const goldDropdownItemStyle = {
  textDecoration: "none",
  color: "#5a4214",
  fontWeight: "bold",
  padding: "12px 14px",
  borderRadius: "12px",
  whiteSpace: "nowrap",
  display: "block",
  background: "rgba(255,255,255,0.6)",
  border: "1px solid rgba(234, 215, 172, 0.65)",
};

/* =========================================================
   PODSTRÁNKY
   ========================================================= */

const pageWrapStyle = {
  maxWidth: "1100px",
  margin: "0 auto",
  padding: "80px 24px",
};

const pageTitleStyle = {
  fontSize: "48px",
  marginBottom: "24px",
  color: "#1f1f1f",
};

/* =========================================================
   VZDELÁVACIE KARTY
   ========================================================= */

const educationCardStyle = {
  display: "block",
  textDecoration: "none",
  background: "#ffffff",
  border: "1px solid #f1ead8",
  borderRadius: "20px",
  padding: "24px",
  boxShadow: "0 8px 24px rgba(0,0,0,0.05)",
  color: "#222",
};

const educationLabelStyle = {
  fontSize: "14px",
  fontWeight: "bold",
  color: "#956000",
  marginBottom: "10px",
};

const educationTitleStyle = {
  fontSize: "24px",
  marginTop: 0,
  marginBottom: "12px",
  color: "#1f1f1f",
};

const educationTextStyle = {
  fontSize: "16px",
  lineHeight: "1.7",
  color: "#555",
  margin: 0,
};

/* =========================================================
   SOCIÁLNE SIETE
   ========================================================= */

const socialIconLinkStyle = {
  width: "44px",
  height: "44px",
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  borderRadius: "50%",
  background: "#fff7e8",
  color: "#9b6300",
  border: "1px solid #ead7ac",
  textDecoration: "none",
  boxShadow: "0 6px 16px rgba(138, 99, 20, 0.10)",
};