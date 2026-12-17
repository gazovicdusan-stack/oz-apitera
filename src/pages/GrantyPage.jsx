import { Link } from "react-router";
import { paragraphStyle, pageWrapStyle, pageTitleStyle } from "../pageStyles.js";

export default function GrantyPage() {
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
