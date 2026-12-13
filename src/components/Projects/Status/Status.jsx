export default function Status({ live }) {
  return (
    <span className={live ? "status live" : "status"}>
      <span className="dot" aria-hidden="true" />
      {live ? "In progress" : "Completed"}
    </span>
  );
}
