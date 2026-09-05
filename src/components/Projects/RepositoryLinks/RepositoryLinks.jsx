import "./RepositoryLinks.css";

// The project card is clickable, so links inside it must not bubble up
// and open the modal as well.
const stopPropagation = (event) => event.stopPropagation();

export default function RepositoryLinks({ repositoryLink }) {
  if (!repositoryLink) return null;

  const status = repositoryLink.status?.toLowerCase();

  if (status === "private") {
    return <div className="repository-link private">Private Repo</div>;
  }

  if (status !== "public") return null;

  const links = repositoryLink.links ?? [];

  if (links.length === 1) {
    return (
      <a
        href={links[0]}
        className="repository-link"
        target="_blank"
        rel="noopener noreferrer"
        onClick={stopPropagation}
      >
        Github Repository
      </a>
    );
  }

  if (links.length > 1) {
    return (
      <div className="repository-links-split">
        <a
          href={links[0]}
          className="repository-link-split"
          target="_blank"
          rel="noopener noreferrer"
          onClick={stopPropagation}
        >
          Frontend
        </a>
        <a
          href={links[1]}
          className="repository-link-split"
          target="_blank"
          rel="noopener noreferrer"
          onClick={stopPropagation}
        >
          Backend
        </a>
      </div>
    );
  }

  return null;
}
