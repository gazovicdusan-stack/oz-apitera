import { paragraphStyle, pageWrapStyle, pageTitleStyle } from "../pageStyles.js";
import PhotoGallery from "../components/PhotoGallery";

export default function SvetovyDenVcielTrnavaPage() {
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
