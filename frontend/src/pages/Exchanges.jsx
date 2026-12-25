import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api, { getError } from "../api";
import { useAuth } from "../context/AuthContext";
import Stars from "../components/Stars";

export default function Exchanges() {
  const { user } = useAuth();
  const [requests, setRequests] = useState([]);
  const [tab, setTab] = useState("incoming");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [drafts, setDrafts] = useState({});

  const load = () => {
    api
      .get("/api/exchanges/my-requests")
      .then((res) => setRequests(res.data.requests || []))
      .catch((err) => setError(getError(err, "Could not load exchanges")));
  };

  useEffect(() => {
    load();
  }, []);

  const updateStatus = async (id, status) => {
    setError("");
    setNotice("");
    try {
      await api.put(`/api/exchanges/${id}/status`, { status });
      setNotice(`Request ${status}.`);
      load();
    } catch (err) {
      setError(getError(err, "Could not update this request"));
    }
  };

  const submitRating = async (exchangeId) => {
    const draft = drafts[exchangeId] || { rating: 5, review: "" };
    setError("");
    setNotice("");
    try {
      await api.post("/api/ratings", {
        exchangeId,
        rating: draft.rating,
        review: draft.review,
      });
      setNotice("Thanks, your review was saved.");
      setDrafts((current) => ({ ...current, [exchangeId]: { ...draft, sent: true } }));
    } catch (err) {
      setError(getError(err, "Could not save the rating"));
    }
  };

  const incoming = requests.filter((item) => item.owner?._id === user?.id);
  const outgoing = requests.filter((item) => item.requester?._id === user?.id);
  const visible = tab === "incoming" ? incoming : outgoing;

  return (
    <div className="stack">
      <div>
        <p className="eyebrow">Exchanges</p>
        <h1>Requests</h1>
      </div>
      <div className="tabs">
        <button type="button" className={tab === "incoming" ? "on" : ""} onClick={() => setTab("incoming")}>
          Incoming ({incoming.length})
        </button>
        <button type="button" className={tab === "outgoing" ? "on" : ""} onClick={() => setTab("outgoing")}>
          Outgoing ({outgoing.length})
        </button>
      </div>
      {notice && <p className="banner ok">{notice}</p>}
      {error && <p className="banner error">{error}</p>}

      {visible.length === 0 ? (
        <div className="empty">Nothing in this list yet.</div>
      ) : (
        <div className="list">
          {visible.map((item) => {
            const other = tab === "incoming" ? item.requester : item.owner;
            const draft = drafts[item._id] || { rating: 5, review: "" };
            const canRate = tab === "outgoing" && item.status === "completed" && !draft.sent;

            return (
              <article key={item._id} className="card stack tight">
                <div className="line">
                  <div>
                    <Link to={`/books/${item.book?._id}`}>
                      <strong>{item.book?.title || "Book"}</strong>
                    </Link>
                    <p className="muted">
                      {other?.name} · {new Date(item.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <span className={`pill status ${item.status}`}>{item.status}</span>
                </div>
                {item.message && <p>{item.message}</p>}
                {item.offeredBook && (
                  <p className="muted">Offered book: {item.offeredBook.title}</p>
                )}
                <div className="row wrap">
                  {tab === "incoming" && item.status === "pending" && (
                    <>
                      <button className="btn" type="button" onClick={() => updateStatus(item._id, "accepted")}>
                        Accept
                      </button>
                      <button className="btn ghost" type="button" onClick={() => updateStatus(item._id, "rejected")}>
                        Reject
                      </button>
                    </>
                  )}
                  {item.status === "accepted" && (
                    <button className="btn" type="button" onClick={() => updateStatus(item._id, "completed")}>
                      Mark completed
                    </button>
                  )}
                  {tab === "outgoing" && ["pending", "accepted"].includes(item.status) && (
                    <button className="btn danger" type="button" onClick={() => updateStatus(item._id, "cancelled")}>
                      Cancel
                    </button>
                  )}
                </div>
                {canRate && (
                  <div className="rate">
                    <Stars
                      value={draft.rating}
                      onChange={(rating) =>
                        setDrafts((current) => ({
                          ...current,
                          [item._id]: { ...draft, rating },
                        }))
                      }
                    />
                    <input
                      placeholder="How was the exchange?"
                      value={draft.review}
                      onChange={(event) =>
                        setDrafts((current) => ({
                          ...current,
                          [item._id]: { ...draft, review: event.target.value },
                        }))
                      }
                    />
                    <button className="btn" type="button" onClick={() => submitRating(item._id)}>
                      Submit review
                    </button>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
