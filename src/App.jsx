import { useState, useLayoutEffect, lazy, Suspense } from "react";
import SEO from "./components/SEO";
import { containerStyle, sectionStyle, sectionTitle, paragraphStyle, inputStyle, primaryButton, secondaryButton, primaryButtonButton, navItemStyle, navButtonStyle, navDropdownTriggerStyle, goldDropdownMenuStyle, goldDropdownItemStyle, pageWrapStyle, pageTitleStyle, socialIconLinkStyle } from "./pageStyles.js";


import {
  Routes,
  Route,
  Link,
  useNavigate,
  useLocation,
  Navigate,
} from "react-router";

const OApiterePage = lazy(() => import("./pages/OApiterePage.jsx"));
const NasTimPage = lazy(() => import("./pages/NasTimPage.jsx"));
const NaseVcelnicePage = lazy(() => import("./pages/NaseVcelnicePage.jsx"));
const GrantyPage = lazy(() => import("./pages/GrantyPage.jsx"));
const VzdelavaniePage = lazy(() => import("./pages/VzdelavaniePage.jsx"));
const UniverzitaLudskostiPage = lazy(() => import("./pages/UniverzitaLudskostiPage.jsx"));
const VzdelavanieNajmensichPage = lazy(() => import("./pages/VzdelavanieNajmensichPage.jsx"));
const SvetovyDenVcielTrnavaPage = lazy(() => import("./pages/SvetovyDenVcielTrnavaPage.jsx"));
const VedaVyskumPage = lazy(() => import("./pages/VedaVyskumPage.jsx"));

const GDPRPage = lazy(() => import("./components/LegalPages").then(m => ({ default: m.GDPRPage })));
const CookiesPage = lazy(() => import("./components/LegalPages").then(m => ({ default: m.CookiesPage })));

const ProjectRoute = lazy(() => import("./components/VzdelavacieProjekty").then(m => ({
  default: function ProjectRoute({ pathname, fallback }) {
    const path = pathname.replace(/\/+$/, "").toLowerCase();
    const projekt = m.dalsieProjekty.find(item => item.path.toLowerCase() === path);
    return projekt ? <m.VzdelavaciProjektPage projekt={projekt} /> : fallback;
  },
})));

function ProjectOrNotFound() {
  const { pathname } = useLocation();
  return <ProjectRoute pathname={pathname} fallback={<NotFoundPage />} />;
}

function ScrollToRoute() {
  const location = useLocation();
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


  return null;
}

function RouteLoading() {
  return (
    <div role="status" style={{ textAlign: "center", padding: "60px 20px", minHeight: "40vh", color: "#805300" }}>
      Načítavam stránku…
    </div>
  );
}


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



/* =========================================================
   NÁŠ TÍM
   ========================================================= */



/* =========================================================
   NAŠE VČELNICE
   ========================================================= */



/* =========================================================
   GRANTY
   ========================================================= */



/* =========================================================
   VZDELÁVANIE
   ========================================================= */

/* =========================================================
   VZDELÁVANIE
   ========================================================= */



/* =========================================================
   UNIVERZITA ĽUDSKOSTI V ZAVARE
   ========================================================= */



/* =========================================================
   VČELÁRSKE VZDELÁVANIE PRE NAJMENŠÍCH V BRATISLAVE
   ========================================================= */



/* =========================================================
   SVETOVÝ DEŇ VČIEL SO STREDOŠKOLÁKMI V TRNAVE
   ========================================================= */



/* =========================================================
   VEDA A VÝSKUM
   ========================================================= */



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
      <Suspense fallback={<RouteLoading />}>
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

<Route path="*" element={<ProjectOrNotFound />} />

      </Routes>
      <ScrollToRoute />
      </Suspense>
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
              width={1000}
              height={1000}
              fetchPriority="high"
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
              <h2 className="hero-mission-title"
                style={{
                  fontSize: "30px",
                  marginTop: 0,
                  marginBottom: "18px",
                  color: "#9b6300",
                }}
              >
                Naše poslanie
              </h2>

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
