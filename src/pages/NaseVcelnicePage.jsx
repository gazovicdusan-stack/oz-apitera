import { useEffect, useRef } from "react";
import { Link } from "react-router";
import { paragraphStyle, pageWrapStyle, pageTitleStyle } from "../pageStyles.js";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import PhotoGallery from "../components/PhotoGallery";

export default function NaseVcelnicePage() {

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
