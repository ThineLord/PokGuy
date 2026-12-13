// The mountains, forests and their reflections are pre-rendered together.
// Keep the few moving elements on small layers, independent of game updates.
export function LakeScene({ motion }: { motion: boolean }) {
  return (
    <div className="lake-scene" aria-hidden="true" data-motion={motion}>
      <div className="lake-orb" />
      <svg className="lake-flock" viewBox="0 0 114 43" fill="currentColor">
        <path d="M0 9Q7 9 11 14Q14 10 21 10Q14 12 11 17Q9 12 0 9M30 25Q36 25 40 28Q43 24 48 24Q43 26 40 31Q36 27 30 25M45 1Q50 0 54 4Q58 1 61 2Q57 3 54 6Q50 3 45 1M69 38Q73 37 76 40Q78 37 82 37Q78 38 76 42Q73 39 69 38M104 16Q108 16 109 18Q111 15 114 16Q111 17 109 20Q107 17 104 16" />
      </svg>
      <div className="lake-mist" />
      <div className="lake-glints" />
    </div>
  );
}
