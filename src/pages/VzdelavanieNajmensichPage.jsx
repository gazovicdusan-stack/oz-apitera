import { paragraphStyle, pageWrapStyle, pageTitleStyle } from "../pageStyles.js";
import PhotoGallery from "../components/PhotoGallery";

export default function VzdelavanieNajmensichPage() {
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
