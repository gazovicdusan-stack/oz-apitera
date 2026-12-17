import { useState, useRef, useId, useLayoutEffect } from "react";

const PAGE_SIZE = 12;

/* Pri zmene galérie sa obnoví počet náhľadov aj stav lightboxu. */
export default function PhotoGallery(props) {
  return <Gallery key={props.folder} {...props} />;
}

function Gallery({
  folder,
  count,
  title = "Fotogaléria z podujatia",
}) {
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isOpen, setIsOpen] = useState(false);

  const dialogRef = useRef(null);
  const gridRef = useRef(null);
  const focusIndexRef = useRef(null);
  const gridId = useId();

  const photos = Array.from({ length: count }, (_, index) => {
    const number = String(index + 1).padStart(2, "0");

    return {
      full: `${folder}/foto-${number}.webp`,
      thumbnail: `${folder}/thumbs/foto-${number}.webp`,
    };
  });

  const shownCount = Math.min(visibleCount, photos.length);
  const hasMore = shownCount < photos.length;

  /* Po pridaní fotografií presunieme fokus na prvú novú fotografiu. */
  useLayoutEffect(() => {
    if (focusIndexRef.current !== null) {
      gridRef.current?.children[focusIndexRef.current]?.focus();
      focusIndexRef.current = null;
    }
  }, [visibleCount]);

  const loadMore = () => {
    focusIndexRef.current = shownCount;
    setVisibleCount((prev) => Math.min(prev + PAGE_SIZE, photos.length));
  };

  const openPhoto = (index) => {
    if (!dialogRef.current || dialogRef.current.open) return;

    setCurrentIndex(index);
    setIsOpen(true);
    dialogRef.current.showModal();
  };

  const closePhoto = () => {
    dialogRef.current?.close();
    setIsOpen(false);
  };

  const handleClose = () => {
    if (!dialogRef.current?.open) {
      setIsOpen(false);
    }
  };

  const previousPhoto = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? photos.length - 1 : prev - 1
    );
  };

  const nextPhoto = () => {
    setCurrentIndex((prev) =>
      prev === photos.length - 1 ? 0 : prev + 1
    );
  };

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

  if (photos.length === 0) return null;

  return (
    <section className="project-gallery">
      <div className="gallery-heading">
        <h2>{title}</h2>

        <span className="gallery-count" aria-live="polite">
          {shownCount} / {photos.length} fotografií
        </span>
      </div>

      {/* Zobrazíme iba aktuálnu dávku náhľadov. */}
      <div className="gallery-grid" id={gridId} ref={gridRef}>
        {photos.slice(0, shownCount).map((photo, index) => (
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

            <span className="gallery-overlay" aria-hidden="true">
              ⊕
            </span>
          </button>
        ))}
      </div>

      {hasMore && (
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            marginTop: "24px",
          }}
        >
          <button
            type="button"
            className="grant-primary-button"
            aria-controls={gridId}
            onClick={loadMore}
            style={{ cursor: "pointer", maxWidth: "100%" }}
          >
            Načítať ďalšie fotografie
          </button>
        </div>
      )}

      {/* Veľký obrázok sa vytvorí až po otvorení lightboxu. */}
      <dialog
        ref={dialogRef}
        className="gallery-lightbox"
        aria-label="Zväčšená fotografia"
        onKeyDown={handleKeyDown}
        onClose={handleClose}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            closePhoto();
          }
        }}
      >
        <div className="lightbox-content">
          <div className="lightbox-toolbar">
            <span className="lightbox-counter" aria-live="polite">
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

          <div className="lightbox-image-area">
            <button
              type="button"
              className="lightbox-arrow"
              onClick={previousPhoto}
              aria-label="Predchádzajúca fotografia"
            >
              ❮
            </button>

            {isOpen && (
              <img
                src={photos[currentIndex].full}
                alt={`Zväčšená fotografia ${currentIndex + 1}`}
                className="lightbox-image"
                decoding="async"
              />
            )}

            <button
              type="button"
              className="lightbox-arrow"
              onClick={nextPhoto}
              aria-label="Nasledujúca fotografia"
            >
              ❯
            </button>
          </div>

          <div className="lightbox-hint">
            Na prepínanie fotografií použite šípky.
          </div>
        </div>
      </dialog>
    </section>
  );
}