import { paragraphStyle, pageWrapStyle, pageTitleStyle } from "../pageStyles.js";
import PhotoGallery from "../components/PhotoGallery";

export default function UniverzitaLudskostiPage() {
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
