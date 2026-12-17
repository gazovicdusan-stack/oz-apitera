import { paragraphStyle, pageWrapStyle, pageTitleStyle } from "../pageStyles.js";

export default function NasTimPage() {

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
