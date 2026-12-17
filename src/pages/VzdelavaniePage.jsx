import { Link } from "react-router";
import { paragraphStyle, pageWrapStyle, pageTitleStyle, educationCardStyle, educationLabelStyle, educationTitleStyle, educationTextStyle } from "../pageStyles.js";
import { dalsieProjekty } from "../components/VzdelavacieProjekty";

export default function VzdelavaniePage() {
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
