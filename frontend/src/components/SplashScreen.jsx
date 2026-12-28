import { useEffect, useRef, useState } from "react";
import { motion, MotionConfig } from "framer-motion";
import "./SplashScreen.css";

// Total length of the intro in seconds.
const DURATION = 3.2;
const EASE = [0.22, 1, 0.36, 1];

// Covers shown in the background. Swap these for your own image URLs, or pass
// a list with <SplashScreen covers={[...]} />.
const OPEN_LIBRARY = "https://covers.openlibrary.org/b";
const DEFAULT_COVERS = [
  `${OPEN_LIBRARY}/id/10240969-M.jpg`, // Zero to One
  `${OPEN_LIBRARY}/id/14860492-M.jpg`, // Ego Is the Enemy
  `${OPEN_LIBRARY}/id/8138391-M.jpg`, // Competing Against Luck
  `${OPEN_LIBRARY}/id/12886417-M.jpg`, // Atomic Habits
  `${OPEN_LIBRARY}/id/8594920-M.jpg`, // Sapiens
  `${OPEN_LIBRARY}/id/15091614-M.jpg`, // The Alchemist
  `${OPEN_LIBRARY}/id/8314077-M.jpg`, // Educated
  `${OPEN_LIBRARY}/isbn/9780307887894-M.jpg?default=false`, // The Lean Startup
  `${OPEN_LIBRARY}/isbn/9780374533557-M.jpg?default=false`, // Thinking, Fast and Slow
];

const pick = (list) => list[Math.floor(Math.random() * list.length)];

// Covers sit on an invisible grid, so random positions still line up.
function createGrid() {
  const { innerWidth: w, innerHeight: h } = window;
  const phone = w < 640;
  const cover = phone ? { width: 84, height: 126 } : { width: 124, height: 186 };
  const cellW = cover.width + (phone ? 30 : 48);
  const cellH = cover.height + (phone ? 28 : 44);
  const cols = Math.max(1, Math.floor(w / cellW));
  const rows = Math.max(1, Math.floor(h / cellH));
  const cells = [];

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const x = (col - (cols - 1) / 2) * cellW;
      const y = (row - (rows - 1) / 2) * cellH;
      // Keep the area around the logo empty.
      const clearX = Math.abs(x) - cover.width / 2 > 230;
      const clearY = Math.abs(y) - cover.height / 2 > 85;
      if (clearX || clearY) {
        cells.push({
          key: `${col}-${row}`,
          col,
          row,
          left: w / 2 + x - cover.width / 2,
          top: h / 2 + y - cover.height / 2,
        });
      }
    }
  }
  return { cover, cells, count: Math.min(phone ? 3 : 7, cells.length) };
}

let nextId = 0;

function createCover(current, images, grid, delay, previous) {
  const free = grid.cells.filter(
    (cell) =>
      cell.key !== previous?.cell.key &&
      !current.some((item) => item.cell.key === cell.key)
  );
  // Prefer cells with no cover directly beside, above or below them.
  const spaced = free.filter(
    (cell) =>
      !current.some(
        ({ cell: c }) => Math.abs(c.col - cell.col) + Math.abs(c.row - cell.row) === 1
      )
  );
  const unused = images.filter(
    (src) => src !== previous?.src && !current.some((item) => item.src === src)
  );

  return {
    id: nextId++,
    cell: pick(spaced.length ? spaced : free.length ? free : grid.cells),
    src: pick(unused.length ? unused : images),
    delay,
  };
}

function CoverGrid({ covers }) {
  const [items, setItems] = useState([]);
  const imagesRef = useRef([]);
  const gridRef = useRef(null);
  const coverKey = covers.join("|");

  useEffect(() => {
    const grid = createGrid();
    const images = [];
    let active = true;
    gridRef.current = grid;
    imagesRef.current = images;
    setItems([]);

    // A cover is only shown once its image has fully loaded.
    covers.forEach((src) => {
      const img = new Image();
      img.onload = () => {
        if (!active) return;
        images.push(src);
        setItems((current) =>
          current.length < grid.count
            ? [...current, createCover(current, images, grid, current.length * 0.12)]
            : current
        );
      };
      img.src = src;
    });

    return () => {
      active = false;
    };
    // coverKey stands in for covers, so a new array with the same URLs is ignored.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [coverKey]);

  // When a cover has faded out, another one fades in somewhere else.
  const replace = (id) =>
    setItems((current) => {
      const previous = current.find((item) => item.id === id);
      if (!previous) return current;
      const others = current.filter((item) => item.id !== id);
      return [
        ...others,
        createCover(others, imagesRef.current, gridRef.current, 0.1, previous),
      ];
    });

  return (
    <div className="splash-covers">
      {items.map((item) => (
        <motion.img
          key={item.id}
          className="splash-cover"
          src={item.src}
          alt=""
          style={{
            left: item.cell.left,
            top: item.cell.top,
            ...gridRef.current?.cover,
          }}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: [0, 1, 1, 0], y: [10, 0, 0, 0] }}
          transition={{
            duration: 2.4,
            delay: item.delay,
            times: [0, 0.3, 0.7, 1],
            ease: "easeInOut",
          }}
          onAnimationComplete={() => replace(item.id)}
        />
      ))}
    </div>
  );
}

export default function SplashScreen({ onComplete, covers = DEFAULT_COVERS }) {
  // A ref keeps the timer from restarting if the parent passes a new function.
  const onCompleteRef = useRef(onComplete);
  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    const timer = setTimeout(() => onCompleteRef.current?.(), DURATION * 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        className="splash-screen"
        role="status"
        aria-label="Loading BookLoop"
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.6, ease: "easeInOut" }}
      >
        <div aria-hidden="true">
          <CoverGrid covers={covers} />

          <div className="splash-brand">
            <motion.div
              className="splash-lockup"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: EASE }}
            >
              <span className="splash-mark">BL</span>
              <span className="splash-words">
                <span className="splash-name">BookLoop</span>
                <span className="splash-tagline">Read. Share. Repeat.</span>
              </span>
            </motion.div>

            <div className="splash-progress">
              <motion.div
                className="splash-progress-fill"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: DURATION - 0.2, ease: "easeInOut" }}
              />
            </div>
          </div>
        </div>
      </motion.div>
    </MotionConfig>
  );
}