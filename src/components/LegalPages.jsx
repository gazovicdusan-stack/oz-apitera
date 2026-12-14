import { Link } from "react-router";

/* =========================================================
   SPOLOČNÁ ŠABLÓNA PRÁVNYCH PODSTRÁNOK
   ========================================================= */

function LegalLayout({ title, children }) {
  return (
    <main className="legal-page">
      <h1>{title}</h1>

      {children}

      <div className="legal-footer">
        <Link to="/">
          ← Späť na domovskú stránku
        </Link>
      </div>
    </main>
  );
}

function LegalSection({ title, children }) {
  return (
    <section className="legal-section">
      <h2>{title}</h2>
      {children}
    </section>
  );
}


/* =========================================================
   OCHRANA OSOBNÝCH ÚDAJOV
   ========================================================= */

export function GDPRPage() {
  return (
    <LegalLayout title="Ochrana osobných údajov">

      <p>
        Ochrana osobných údajov a súkromia návštevníkov
        našej webovej stránky je pre nás dôležitá.
        Osobné údaje spracúvame v súlade s nariadením
        Európskeho parlamentu a Rady (EÚ) 2016/679
        (GDPR) a zákonom č. 18/2018 Z. z.
        o ochrane osobných údajov.
      </p>


      <LegalSection title="1. Prevádzkovateľ">

        <p>
          <strong>Apitera</strong><br />
          Občianske združenie
        </p>

        <p>
          Sídlo: Lovčická 527/12,
          919 27 Brestovany, Slovenská republika
          <br />
          IČO: 57218595
        </p>

        <p>
          E-mail:{" "}
          <a href="mailto:oz.apitera@gmail.com">
            oz.apitera@gmail.com
          </a>
          <br />

          Telefón:{" "}
          <a href="tel:+421917522771">
            +421 917 522 771
          </a>
        </p>

      </LegalSection>


      <LegalSection title="2. Rozsah spracúvaných údajov">

        <p>
          V závislosti od spôsobu využívania našej
          webovej stránky a komunikácie s občianskym
          združením môžeme spracúvať najmä:
        </p>

        <ul>
          <li>Meno a priezvisko.</li>
          <li>E-mailovú adresu.</li>
          <li>Telefónne číslo.</li>
          <li>Obsah doručenej komunikácie.</li>
          <li>IP adresu a technické údaje prehliadača.</li>
          <li>Technické a prevádzkové záznamy webu.</li>
          <li>
            Fotografie a obrazové záznamy
            z realizovaných aktivít.
          </li>
        </ul>

      </LegalSection>


      <LegalSection title="3. Účely a právne základy spracúvania">

        <h3>Komunikácia s návštevníkmi</h3>

        <p>
          Kontaktné údaje a obsah správ spracúvame
          na účely vybavovania otázok, požiadaviek
          a podnetov týkajúcich sa činnosti združenia.
          Právnym základom je spravidla oprávnený
          záujem na vybavení komunikácie podľa
          článku 6 ods. 1 písm. f) GDPR, prípadne
          vykonanie predzmluvných opatrení na žiadosť
          dotknutej osoby podľa písm. b).
        </p>

        <h3>Prevádzka a bezpečnosť webovej stránky</h3>

        <p>
          Technické údaje môžu byť spracúvané
          na zabezpečenie dostupnosti webovej stránky,
          predchádzanie bezpečnostným incidentom
          a riešenie technických problémov.
          Právnym základom je oprávnený záujem
          na bezpečnej prevádzke webu.
        </p>

        <h3>Dokumentovanie činnosti združenia</h3>

        <p>
          Fotografie z podujatí môžu byť spracúvané
          na účely dokumentovania, prezentácie
          a informovania verejnosti o činnosti
          občianskeho združenia.
        </p>

        <p>
          Právny základ zverejnenia fotografií
          posudzujeme podľa okolností konkrétneho
          podujatia, povahy záberov a práv
          fotografovaných osôb. Ak sa spracúvanie
          zakladá na súhlase, dotknutá osoba ho môže
          kedykoľvek odvolať.
        </p>

        <h3>Plnenie zákonných povinností</h3>

        <p>
          Ak nám spracúvanie osobných údajov
          ukladá právny predpis, právnym základom
          je splnenie zákonnej povinnosti podľa
          článku 6 ods. 1 písm. c) GDPR.
        </p>

      </LegalSection>


      <LegalSection title="4. Doba uchovávania osobných údajov">

        <p>
          Osobné údaje uchovávame iba počas obdobia
          potrebného na splnenie účelu, na ktorý
          boli získané.
        </p>

        <p>
          Pri e-mailovej komunikácii zohľadňujeme
          čas potrebný na vybavenie požiadavky
          a prípadnú nadväzujúcu komunikáciu.
        </p>

        <p>
          Pri fotografiách zohľadňujeme trvanie účelu
          dokumentovania činnosti združenia, právny
          základ ich zverejnenia a práva
          dotknutých osôb.
        </p>

        <p>
          Údaje podliehajúce zákonným povinnostiam
          uchovávame počas lehôt stanovených
          príslušnými právnymi predpismi.
        </p>

      </LegalSection>


      <LegalSection title="5. Príjemcovia osobných údajov">

        <p>
          Pri prevádzke webovej stránky a komunikácii
          využívame služby externých poskytovateľov.
          Medzi relevantné služby patria:
        </p>

        <ul>
          <li>
            <strong>Vercel</strong> – hosting
            webovej stránky.
            <br />
            <a
              href="https://vercel.com/legal/privacy-notice"
              target="_blank"
              rel="noopener noreferrer"
            >
              Informácie o ochrane údajov Vercel
            </a>
          </li>

          <li>
            <strong>Google – Gmail</strong> –
            e-mailová komunikácia.
            <br />
            <a
              href="https://policies.google.com/privacy?hl=sk"
              target="_blank"
              rel="noopener noreferrer"
            >
              Zásady ochrany súkromia Google
            </a>
          </li>

          <li>
            <strong>OpenStreetMap</strong> –
            poskytovanie mapových podkladov.
            <br />
            <a
              href="https://osmfoundation.org/wiki/Privacy_Policy"
              target="_blank"
              rel="noopener noreferrer"
            >
              Zásady ochrany súkromia OpenStreetMap
            </a>
          </li>
        </ul>

        <p>
          Osobné údaje môžu byť sprístupnené aj
          oprávneným orgánom verejnej moci,
          ak to vyžadujú právne predpisy.
        </p>

      </LegalSection>


      <LegalSection title="6. Prenos údajov do tretích krajín">

        <p>
          Niektorí poskytovatelia externých služieb
          môžu spracúvať údaje aj mimo Európskeho
          hospodárskeho priestoru.
        </p>

        <p>
          Pri takomto prenose je potrebné zabezpečiť
          splnenie podmienok kapitoly V GDPR,
          najmä existenciu príslušného rozhodnutia
          o primeranosti alebo vhodných záruk.
        </p>

        <p>
          Informácie o spracúvaní údajov jednotlivými
          poskytovateľmi sú dostupné v ich zásadách
          ochrany osobných údajov.
        </p>

      </LegalSection>


      <LegalSection title="7. Fotografie a obrazové záznamy">

        <p>
          Na webovej stránke prezentujeme fotografie
          z našich vzdelávacích, odborných,
          environmentálnych a komunitných aktivít.
        </p>

        <p>
          Osobitnú pozornosť venujeme ochrane
          súkromia detí a osôb v zraniteľnom postavení.
        </p>

        <p>
          V prípade otázok týkajúcich sa zverejnenej
          fotografie alebo žiadosti o jej odstránenie
          nás môžete kontaktovať na adrese{" "}
          <a href="mailto:oz.apitera@gmail.com">
            oz.apitera@gmail.com
          </a>.
        </p>

      </LegalSection>


      <LegalSection title="8. Práva dotknutých osôb">

        <p>
          Za podmienok ustanovených GDPR máte právo:
        </p>

        <ul>
          <li>Na prístup k osobným údajom.</li>
          <li>Na opravu nesprávnych údajov.</li>
          <li>Na vymazanie osobných údajov.</li>
          <li>Na obmedzenie spracúvania.</li>
          <li>Na prenosnosť osobných údajov.</li>
          <li>Namietať proti spracúvaniu.</li>
          <li>
            Odvolať súhlas, ak je spracúvanie
            založené na súhlase.
          </li>
          <li>
            Podať návrh na začatie konania
            dozornému orgánu.
          </li>
        </ul>

        <p>
          Odvolanie súhlasu nemá vplyv na zákonnosť
          spracúvania pred jeho odvolaním.
        </p>

        <p>
          Svoje práva môžete uplatniť prostredníctvom
          e-mailovej adresy{" "}
          <a href="mailto:oz.apitera@gmail.com">
            oz.apitera@gmail.com
          </a>.
        </p>

        <p>
          Dozorným orgánom je Úrad na ochranu
          osobných údajov Slovenskej republiky.
          <br />

          <a
            href="https://dataprotection.gov.sk/"
            target="_blank"
            rel="noopener noreferrer"
          >
            dataprotection.gov.sk
          </a>
        </p>

      </LegalSection>


      <LegalSection title="9. Automatizované rozhodovanie">

        <p>
          V rámci bežnej prevádzky tejto webovej stránky
          nevykonávame automatizované individuálne
          rozhodovanie s právnymi alebo obdobne
          významnými účinkami na návštevníkov.
        </p>

      </LegalSection>


      <LegalSection title="10. Externé odkazy">

        <p>
          Naša webová stránka obsahuje odkazy
          na externé webové stránky a sociálne siete.
          Po prechode na tieto stránky sa spracúvanie
          údajov riadi pravidlami ich prevádzkovateľov.
        </p>

      </LegalSection>


      <LegalSection title="11. Informácie o cookies">

        <p>
          Podrobnejšie informácie o používaných
          technológiách nájdete na stránke{" "}
          <Link to="/cookies">
            Informácie o cookies
          </Link>.
        </p>

      </LegalSection>

    </LegalLayout>
  );
}


/* =========================================================
   INFORMÁCIE O COOKIES
   ========================================================= */

export function CookiesPage() {
  return (
    <LegalLayout title="Informácie o cookies">

      <p>
        Táto stránka poskytuje informácie o súboroch
        cookies a podobných technológiách v súvislosti
        s používaním webovej stránky občianskeho
        združenia Apitera.
      </p>


      <LegalSection title="1. Čo sú cookies">

        <p>
          Cookies sú malé dátové súbory, ktoré môžu
          byť ukladané do zariadenia návštevníka
          prostredníctvom webového prehliadača.
          Slúžia napríklad na zabezpečenie fungovania
          webových stránok, uchovávanie nastavení
          alebo získavanie štatistických informácií.
        </p>

      </LegalSection>


      <LegalSection title="2. Nevyhnutné technológie">

        <p>
          Technológie nevyhnutné na poskytnutie
          požadovanej služby alebo na uskutočnenie
          prenosu komunikácie možno používať
          za podmienok stanovených zákonom
          bez predchádzajúceho súhlasu.
        </p>

      </LegalSection>


      <LegalSection title="3. Analytické a marketingové cookies">

        <p>
          Analytické a marketingové cookies nie sú
          nevyhnutné na základné zobrazovanie
          obsahu našej webovej stránky.
        </p>

        <p>
          Ak v budúcnosti zavedieme technológie
          vyžadujúce predchádzajúci súhlas,
          umožníme návštevníkom ich prijatie,
          odmietnutie a zmenu nastavení.
        </p>

      </LegalSection>


      <LegalSection title="4. Interaktívne mapy">

        <p>
          Na podstránke Naše včelnice využívame
          mapové podklady OpenStreetMap.
          Pri načítaní mapy môže poskytovateľ
          získať IP adresu a technické údaje
          zariadenia návštevníka.
        </p>

        <p>
          Viac informácií:
          <br />

          <a
            href="https://osmfoundation.org/wiki/Privacy_Policy"
            target="_blank"
            rel="noopener noreferrer"
          >
            Ochrana súkromia OpenStreetMap
          </a>
        </p>

      </LegalSection>


      <LegalSection title="5. Sociálne siete">

        <p>
          Webová stránka obsahuje odkazy na Facebook
          a Instagram. Pri kliknutí na tieto odkazy
          prejdete na webové stránky tretích strán,
          ktoré môžu používať vlastné cookies
          a ďalšie technológie.
        </p>

      </LegalSection>


      <LegalSection title="6. Správa cookies">

        <p>
          Ukladanie cookies môžete spravovať
          v nastaveniach svojho webového prehliadača.
          Existujúce cookies môžete odstrániť
          alebo obmedziť ich ďalšie ukladanie.
        </p>

        <p>
          Obmedzenie niektorých technológií môže
          ovplyvniť fungovanie webových služieb.
        </p>

      </LegalSection>


      <LegalSection title="7. Kontaktné údaje">

        <p>
          V prípade otázok týkajúcich sa súkromia
          a používania cookies nás kontaktujte:
        </p>

        <p>
          Apitera – občianske združenie
          <br />
          <a href="mailto:oz.apitera@gmail.com">
            oz.apitera@gmail.com
          </a>
        </p>

        <p>
          Ďalšie informácie nájdete na stránke{" "}
          <Link to="/ochrana-osobnych-udajov">
            Ochrana osobných údajov
          </Link>.
        </p>

      </LegalSection>

    </LegalLayout>
  );
}