export default function Stars({ value = 0, onChange, size = "md" }) {
  const rounded = Math.round(value);

  return (
    <span className={`stars stars-${size}`} role={onChange ? "radiogroup" : "img"} aria-label={`${value} out of 5`}>
      {[1, 2, 3, 4, 5].map((star) => {
        const active = star <= rounded;
        if (!onChange) {
          return (
            <span key={star} className={active ? "star on" : "star"}>
              ★
            </span>
          );
        }

        return (
          <button
            key={star}
            type="button"
            className={active ? "star on" : "star"}
            onClick={() => onChange(star)}
            aria-label={`${star} star${star > 1 ? "s" : ""}`}
          >
            ★
          </button>
        );
      })}
    </span>
  );
}
