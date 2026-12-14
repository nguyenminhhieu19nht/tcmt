const paths = {
  chip: "M5 5H19V19H5Z M9 9H15V15H9Z M8 2V5M12 2V5M16 2V5M8 19V22M12 19V22M16 19V22M2 8H5M2 12H5M2 16H5M19 8H22M19 12H22M19 16H22",
  speed: "M3 18a10 10 0 1 1 18 0H3ZM12 15l5-7M6 13h1M9 8l.5 1M18 13h1",
  code: "M7 7l-5 5 5 5M17 7l5 5-5 5M14 4l-4 16",
  layers: "M2 7l10-5 10 5-10 5ZM2 12l10 5 10-5M2 17l10 5 10-5",
  flow: "M3 3h6v6H3ZM15 15h6v6h-6ZM15 3h6v6h-6ZM9 6h6M18 9v6M6 9v9h9",
  pipe: "M3 4h8v4H3ZM8 10h8v4H8ZM13 16h8v4h-8Z",
  ram: "M2 5h20v12H2ZM5 9v4M9 9v4M13 9v4M17 9v4M5 17v3M9 17v3M15 17v3M19 17v3",
  screen: "M2 4h20v13H2ZM12 17v4M8 21h8M6 9l2 2-2 2M11 13h4",
  settings:
    "M2 7h5m5 0h10M2 17h10m5 0h5M12 7a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0M17 17a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0",
  arrow: "M4 12h16m-6-6 6 6-6 6",
  book: "M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14",
  clock: "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2",
  star: "M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1Z",
  grid: "M3 3h18v18H3ZM3 9h18M3 15h18M9 3v18M15 3v18",
};
function icon(name) {
  return `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="${paths[name]}"/></svg>`;
}
document
  .querySelectorAll("[data-icon]")
  .forEach((i) => (i.innerHTML = icon(i.dataset.icon)));
// Draw the chip in local coordinates so the traces, pins and die share a projection.
function chipArt() {
  const times = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
  const face = (s, y, fill, stroke = "#ffffff88", r = 14) =>
    `<rect x="${-s / 2}" y="${-s / 2}" width="${s}" height="${s}" rx="${r}" transform="translate(0 ${y})" fill="${fill}" stroke="${stroke}" stroke-width="1.6"/>`;
  const sides = (f) =>
    times(4, (i) => `<g transform="rotate(${i * 90})">${f}</g>`);
  const plane = (y, body) =>
    `<g transform="translate(310 ${y}) scale(1 .57) rotate(-37)">${body}</g>`;
  const pins = sides(
    times(
      25,
      (i) =>
        `<rect x="${i * 10 - 122}" y="-157" width="5" height="27" rx="2" fill="url(#pin)"/>`,
    ),
  );
  const traces = sides(
    times(12, (i) => {
      let x = i * 20 - 110,
        z = -190 - 18 * (i % 4),
        v = x + (i < 6 ? -55 : 55);
      return `<path d="M${x} -141V${z}L${v} ${z - 55}v-92"/><circle cx="${v}" cy="${z - 55}" r="4" fill="#8eafff"/>`;
    }),
  );
  const slab = (s, y, h, c, top) =>
    plane(
      y,
      times(h, (i) =>
        face(s, 0, c, "none").replace(
          "translate(0 0)",
          `translate(${-(h - i) * 1.06} ${(h - i) * 1.4})`,
        ),
      ) + face(s, 0, top),
    );
  return `<svg class="art" viewBox="0 0 620 380" aria-hidden="true"><defs>
 ${[
   ["metal", "#1a267d", "#6c9dff", "#30258a"],
   ["blue", "#687bfe", "#2860ed", "#6924df"],
   ["glass", "#d9f8ff", "#92c2ff", "#9980ff"],
   ["pin", "#4751a4", "#f9faff", "#6772d3"],
   ["core", "#1f195f", "#364ccc", "#1b1559"],
 ]
   .map(
     ([id, a, b, c]) =>
       `<linearGradient id="${id}" x2="1" y2=".45"><stop stop-color="${a}"/><stop offset=".5" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></linearGradient>`,
   )
   .join("")}
 <filter id="blur" x="-100%" width="300%" y="-100%" height="300%"><feGaussianBlur stdDeviation="22"/></filter><pattern id="cells" width="7" height="7" patternUnits="userSpaceOnUse"><path d="M0 0h7v7" fill="none" stroke="#bbedff" stroke-opacity=".45"/></pattern></defs>
 ${plane(211, `<g stroke="#84a2ff" stroke-width="1.5" opacity=".55" fill="none">${traces}</g>`)}
 <ellipse cx="310" cy="264" rx="180" ry="70" fill="#5153f5" opacity=".35" filter="url(#blur)"/>
 ${slab(282, 212, 8, "url(#metal)", "url(#glass)")}${plane(202, pins)}${slab(268, 186, 18, "url(#metal)", "url(#blue)")}
 ${plane(185, face(250, 0, "url(#cells)") + sides(times(13, (i) => `<rect x="${i * 15 - 94}" y="-125" width="8" height="14" rx="2" fill="url(#pin)"/>`)))}
 ${slab(214, 159, 19, "url(#core)", "url(#glass)")}${slab(187, 149, 8, "url(#metal)", "url(#blue)")}
 ${plane(149, face(172, 0, "url(#cells)") + face(154, 0, "url(#core)") + `<text font-size="55" letter-spacing="-3" font-weight="700" text-anchor="middle" fill="white" y="19">CPU</text>`)}
 </svg>`;
}
