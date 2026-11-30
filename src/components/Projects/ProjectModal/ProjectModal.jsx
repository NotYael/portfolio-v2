import { useEffect, useRef, useState } from "react";
import "./ProjectModal.css";
import TechBubbles from "../TechBubbles/TechBubbles";
import RepositoryLinks from "../RepositoryLinks/RepositoryLinks";
import ProgressBadge from "../ProgressBadge/ProgressBadge";

export default function ProjectModal({ project, onClose }) {
  const [imageIndex, setImageIndex] = useState(0);
  const [failedImages, setFailedImages] = useState([]);
  const dialogRef = useRef(null);

  // Close on Escape, lock background scrolling, and move focus into the dialog
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);
    dialogRef.current?.focus();

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose]);

  // Drop any image that fails to load so a bad URL never shows a broken icon
  const images = [project.image_link, ...(project.other_images ?? [])].filter(
    (image) => image && !failedImages.includes(image)
  );
  const currentIndex = Math.min(imageIndex, Math.max(images.length - 1, 0));

  const handleImageError = (image) => {
    setFailedImages((current) =>
      current.includes(image) ? current : [...current, image]
    );
  };

  const goToPrevious = () =>
    setImageIndex((currentIndex - 1 + images.length) % images.length);
  const goToNext = () => setImageIndex((currentIndex + 1) % images.length);

  return (
    <div className="project-modal-backdrop" onClick={onClose}>
      <div
        className="project-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        tabIndex={-1}
        ref={dialogRef}
        onClick={(event) => event.stopPropagation()}
      >
        <button
          className="project-modal-close"
          onClick={onClose}
          aria-label="Close project details"
        >
          &times;
        </button>

        {images.length > 0 && (
          <div className="project-modal-carousel">
            <img
              src={images[currentIndex]}
              alt={`${project.title} screenshot ${currentIndex + 1}`}
              className="project-modal-image"
              onError={() => handleImageError(images[currentIndex])}
            />
            {images.length > 1 && (
              <>
                <button
                  className="carousel-arrow carousel-arrow-previous"
                  onClick={goToPrevious}
                  aria-label="Previous image"
                >
                  &#8249;
                </button>
                <button
                  className="carousel-arrow carousel-arrow-next"
                  onClick={goToNext}
                  aria-label="Next image"
                >
                  &#8250;
                </button>
                <div className="carousel-dots">
                  {images.map((_, index) => (
                    <button
                      key={index}
                      className={`carousel-dot ${
                        index === currentIndex ? "active" : ""
                      }`}
                      onClick={() => setImageIndex(index)}
                      aria-label={`Go to image ${index + 1}`}
                    />
                  ))}
                </div>
              </>
            )}
          </div>
        )}

        <div className="project-modal-content">
          <div className="project-modal-heading">
            <span className="project-modal-title" id="project-modal-title">
              {project.title}
            </span>
            <ProgressBadge inProgress={project.in_progress} />
          </div>
          <p className="project-modal-description">
            {project.long_description ?? project.short_description}
          </p>
          <TechBubbles technologies={project.technologies} />
          <RepositoryLinks repositoryLink={project.repository_link} />
        </div>
      </div>
    </div>
  );
}
