// The cutout in the spade follows the ridge behind the table.
export function PokGuyMark() {
  return (
    <svg
      className="pokguy-mark"
      aria-hidden="true"
      viewBox="0 0 40 40"
      fill="currentColor"
    >
      <path
        fillRule="evenodd"
        d="M20 1C15 8 2 13 2 23a9.3 9.3 0 0 0 16 6.4c-.6 3.8-2.5 6.3-5.1 8.1h14.2c-2.6-1.8-4.5-4.3-5.1-8.1A9.3 9.3 0 0 0 38 23C38 13 25 8 20 1Zm-13 24 9-10 3.1 3 4-5L33 25l-10-8-3.5 4.5-3.6-2.7Z"
      />
    </svg>
  );
}

const paths = {
  table:
    "M12 2C10 5 3 8 3 13a4.7 4.7 0 0 0 8 3c-.2 2-1 4-2.5 5h7c-1.5-1-2.3-3-2.5-5a4.7 4.7 0 0 0 8-3c0-5-7-8-9-11Z",
  scenario:
    "m7 16-2 .5a2 2 0 0 1-2.4-1.6L1 6.7a2 2 0 0 1 1.6-2.4l7.6-1.5a2 2 0 0 1 2.4 1.6l.2 1M11.5 6.4l9 1.8a2 2 0 0 1 1.5 2.3l-2 10a2 2 0 0 1-2.4 1.5l-9-1.8a2 2 0 0 1-1.5-2.3l2-10a2 2 0 0 1 2.4-1.5ZM15 11l1.5 3.1-2.5 2.4-1.6-3Z",
  history: "M3 11a9 9 0 1 1 2 7M3 5v6h6m3-4v5l3.5 2.3",
  stats: "M4 20v-7h3v7zM10.5 20V4h3v16zM17 20V9h3v11z",
  settings:
    "M9 4 10 2h4l1 2 2.3 1.3 2.4-.2 2 3.5-1.4 2V13l1.4 2.4-2 3.4-2.5-.2L15 20l-1 2h-4l-1-2-2.3-1.4-2.4.2-2-3.4L3.7 13v-2.4l-1.4-2 2-3.5 2.4.2ZM15.5 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0Z",
  globe:
    "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM2 12h20M12 2c-5.5 5-5.5 15 0 20 5.5-5 5.5-15 0-20Z",
  players:
    "M15 21v-2a5 5 0 0 0-5-5H7a5 5 0 0 0-5 5v2M12 7.5a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0ZM16 4a3.5 3.5 0 0 1 0 7m2 3.5a5 5 0 0 1 4 5V21",
  restart: "M3 5v6h6M3 11a9 9 0 1 1 2 7",
  chips:
    "M16 6c0 4-14 4-14 0s14-4 14 0ZM2 6v5c0 2 6 3.7 10 2M2 11v5q0 3 8 3M16 6v4m1 3v8m-4-4h8",
  hint: "M8.5 17c0-4-3.5-3.5-3.5-9a7 7 0 0 1 14 0c0 5.5-3.5 5-3.5 9Zm1 4h5M12 17v-6m-2-2 2 2 2-2",
  down: "m6 9 6 6 6-6",
  crown: "M4 17 2 6l6 5 4-8 4 8 6-5-2 11ZM5 21h14",
};

export function Icon({ name }: { name: keyof typeof paths }) {
  return (
    <svg
      aria-hidden="true"
      className="icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <path d={paths[name]} />
    </svg>
  );
}
