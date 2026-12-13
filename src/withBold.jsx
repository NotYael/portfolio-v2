// **phrase** in a content string renders as a coral bold phrase (see .accent-bold in index.css)
export const withBold = (text) =>
  text.split(/\*\*(.+?)\*\*/g).map((part, i) =>
    i % 2 ? (
      <strong key={i} className="accent-bold">
        {part}
      </strong>
    ) : (
      part
    )
  );
