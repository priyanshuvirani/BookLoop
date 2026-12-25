import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api, { getError } from "../api";
import { useAuth } from "../context/AuthContext";
import Stars from "../components/Stars";

export default function Reviews() {
  const { userId } = useParams();
  const { user } = useAuth();
  const targetId = userId || user?.id;
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!targetId) return;
    setError("");
    api
      .get(`/api/ratings/${targetId}`)
      .then((res) => setData(res.data))
      .catch((err) => setError(getError(err, "Could not load reviews")));
  }, [targetId]);

  const mine = !userId || userId === user?.id;

  return (
    <div className="stack narrow">
      <div>
        <p className="eyebrow">Reputation</p>
        <h1>{mine ? "Reviews about you" : "Reader reviews"}</h1>
        {data && (
          <p className="muted">
            <Stars value={data.averageRating} /> {data.averageRating} from {data.totalRatings} review
            {data.totalRatings === 1 ? "" : "s"}
          </p>
        )}
      </div>
      {error && <p className="banner error">{error}</p>}
      {data && data.ratings.length === 0 && (
        <div className="empty">
          {mine
            ? "No one has reviewed you yet. Reviews appear after a completed exchange."
            : "This reader has no reviews yet."}
        </div>
      )}
      {data?.ratings?.map((item) => (
        <article key={item._id} className="review card">
          <Stars value={item.rating} />
          <p>{item.review || "No written review."}</p>
          <small>
            {item.reviewer?.name} · {new Date(item.createdAt).toLocaleDateString()}
          </small>
        </article>
      ))}
    </div>
  );
}
