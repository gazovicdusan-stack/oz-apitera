import { useState, useRef, useId } from "react";

/* =========================================================
   UNIVERZÁLNA FOTOGALÉRIA OZ APITERA
   ========================================================= */

export default function PhotoGallery({
  folder,
  count,
  title = "Fotogaléria z podujatia",
}) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const dialogRef = useRef(null);
  const titleId = useId();

  const photos = Array.from({ length: count }, (_, index) => {
    const number = String(index + 1).padStart(2, "0");

    return {
      full: `${folder}/foto-${number}.webp`,
      thumbnail: `${folder}/thumbs/foto-${number}.webp`,
    };
  });

  /* OTVORENIE FOTOGRAFIE */

  const openPhoto = (index) => {
    setCurrentIndex(index);

    if (dialogRef.current && !dialogRef.current.open) {
      dialogRef.current.showModal();
    }
  };

  /* ZATVORENIE FOTOGRAFIE */

  const closePhoto = () => {
    dialogRef.current?.close();
  };

  /* PREDCHÁDZAJÚCA FOTOGRAFIA */

  const previousPhoto = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? photos.length - 1 : prev - 1
    );
  };

  /* NASLEDUJÚCA FOTOGRAFIA */

  const nextPhoto = () => {
    setCurrentIndex((prev) =>
      prev === photos.length - 1 ? 0 : prev + 1
    );
  };

  /* OVLÁDANIE KLÁVESNICOU */

  const handleKeyDown = (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      previousPhoto();
    }

    if (event.key === "ArrowRight") {
      event.preventDefault();
      nextPhoto();
    }
  };

  if (photos.length === 0) {
    return null;
  }

  return (
    <section className="project-gallery">

      {/* NADPIS GALÉRIE */}

      <div className="gallery-heading">
        <h2>{title}</h2>

        <p>
          Prezrite si fotografie zachytávajúce priebeh podujatia,
          spoločné aktivity a nezabudnuteľné okamihy.
        </p>

        <span className="gallery-count">
          {photos.length} fotografií
        </span>
      </div>


      {/* MRIEŽKA FOTOGRAFIÍ */}

      <div className="gallery-grid">
        {photos.map((photo, index) => (
          <button
            key={photo.full}
            type="button"
            className="gallery-item"
            onClick={() => openPhoto(index)}
            aria-label={`Zväčšiť fotografiu ${index + 1}`}
          >
            <img
              src={photo.thumbnail}
              alt={`Fotografia z podujatia ${index + 1}`}
              loading="lazy"
              decoding="async"
            />

            <span className="gallery-overlay">
              ⊕
            </span>
          </button>
        ))}
      </div>


      {/* ZVÄČŠENÁ FOTOGRAFIA - LIGHTBOX */}

      <dialog
        ref={dialogRef}
        className="gallery-lightbox"
        aria-labelledby={titleId}
        onKeyDown={handleKeyDown}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            closePhoto();
          }
        }}
      >

        <div className="lightbox-content">

          {/* HORNÁ LIŠTA */}

          <div className="lightbox-toolbar">

            <span
              id={titleId}
              className="lightbox-counter"
              aria-live="polite"
            >
              {currentIndex + 1} / {photos.length}
            </span>

            <button
              type="button"
              className="lightbox-close"
              onClick={closePhoto}
              aria-label="Zatvoriť fotografiu"
            >
              ✕
            </button>

          </div>


          {/* FOTOGRAFIA */}

          <div className="lightbox-image-area">

            <button
              type="button"
              className="lightbox-arrow"
              onClick={previousPhoto}
              aria-label="Predchádzajúca fotografia"
            >
              ❮
            </button>

            <img
              src={photos[currentIndex].full}
              alt={`Zväčšená fotografia ${currentIndex + 1}`}
              className="lightbox-image"
            />

            <button
              type="button"
              className="lightbox-arrow"
              onClick={nextPhoto}
              aria-label="Nasledujúca fotografia"
            >
              ❯
            </button>

          </div>


          {/* POMOCNÝ TEXT */}

          <div className="lightbox-hint">
            Na prepínanie fotografií použite šípky.
          </div>

        </div>

      </dialog>

    </section>
  );
}