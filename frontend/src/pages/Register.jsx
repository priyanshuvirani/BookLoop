import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import api, { getError } from "../api";

const EASE = [0.22, 1, 0.36, 1];

// The card fades up first, then its contents follow one after another.
const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: EASE, delayChildren: 0.12, staggerChildren: 0.06 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: EASE } },
};

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const onChange = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError("");
    try {
      await api.post("/api/auth/register", form);
      navigate("/login", { replace: true, state: { registered: true } });
    } catch (err) {
      setError(getError(err, "Could not register"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <motion.form
        className="auth card form"
        onSubmit={onSubmit}
        variants={cardVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.p className="eyebrow" variants={itemVariants}>
          Join the shelf
        </motion.p>
        <motion.h1 variants={itemVariants}>Create an account</motion.h1>

        <AnimatePresence initial={false}>
          {error && (
            <motion.div
              key="error"
              role="alert"
              style={{ overflow: "hidden" }}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: EASE }}
            >
              <p className="banner error">{error}</p>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.label variants={itemVariants}>
          Name
          <input name="name" value={form.name} onChange={onChange} required />
        </motion.label>
        <motion.label variants={itemVariants}>
          Email
          <input name="email" type="email" value={form.email} onChange={onChange} required />
        </motion.label>
        <motion.label variants={itemVariants}>
          Password
          <input
            name="password"
            type="password"
            minLength={6}
            value={form.password}
            onChange={onChange}
            required
          />
        </motion.label>

        <motion.button
          className="btn"
          type="submit"
          disabled={loading}
          variants={itemVariants}
          whileTap={{ scale: 0.98 }}
        >
          <motion.span
            key={loading ? "loading" : "idle"}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.2 }}
          >
            {loading ? "Creating…" : "Register"}
          </motion.span>
        </motion.button>

        <motion.p className="muted" variants={itemVariants}>
          Already have an account? <Link to="/login">Log in</Link>
        </motion.p>
      </motion.form>
    </MotionConfig>
  );
}