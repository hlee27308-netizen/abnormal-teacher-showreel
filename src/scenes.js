// Scene coordinates are relative to the 1728 x 972 captured player.
const W = 1728,
  H = 972,
  green = "#bdff08",
  white = "#f1f6f6";
const clamp = (x) => Math.max(0, Math.min(1, x));
const progress = (t, a, b) => clamp((t - a) / (b - a));
const ease = (x) => x * x * (3 - 2 * x);
const noise = (i) => {
  const n = Math.sin(i * 78.233 + 7.17) * 43758.5453;
  return n - Math.floor(n);
};
const sans = '"Microsoft YaHei","Noto Sans CJK SC","PingFang SC",sans-serif';
const kai = 'KaiTi,STKaiti,"Noto Serif CJK SC",serif';
function rect(c, x, y, w, h, color) {
  c.fillStyle = color;
  c.fillRect(x, y, w, h);
}
function line(c, x, y, X, Y, color, width = 1) {
  c.beginPath();
  c.moveTo(x, y);
  c.lineTo(X, Y);
  c.strokeStyle = color;
  c.lineWidth = width;
  c.stroke();
}
function text(
  c,
  str,
  x,
  y,
  size,
  color = white,
  font = sans,
  weight = 900,
  align = "center",
) {
  c.font = weight + " " + size + "px " + font;
  c.fillStyle = color;
  c.textAlign = align;
  c.textBaseline = "middle";
  c.fillText(str, x, y);
}
function disc(c, x, y, r, color) {
  c.fillStyle = color;
  c.beginPath();
  c.arc(x, y, r, 0, 2 * Math.PI);
  c.fill();
}
function halo(c, x, y, r, stops) {
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  stops.forEach(([p, k]) => g.addColorStop(p, k));
  rect(c, x - r, y - r, 2 * r, 2 * r, g);
}
function dark(c) {
  rect(c, 0, 0, W, H, "#010404");
  halo(c, W * 0.54, H * 0.5, 1050, [
    [0, "#0b1518"],
    [1, "rgba(0,0,0,0)"],
  ]);
}
function opus(c, t) {
  if (t < 1.48) return;
  c.fillStyle = "#272a2399";
  c.beginPath();
  c.roundRect(804, 27, 120, 36, 18);
  c.fill();
  text(c, "✦ Opus", 864, 46, 25, "#d6d8c7", "Georgia", 700);
}
function player(c, t) {
  if (t > 4.12) return;
  text(
    c,
    "One Sentence, Two AIs: Opus vs GPT Make the Same 15-Second Showreel | What Is Vibe Motion?",
    20,
    -20,
    15,
    "#eee",
    sans,
    600,
    "left",
  );
  line(c, 8, H + 12, W - 8, H + 12, "#666", 3);
  line(c, 8, H + 12, 245 + t * 6, H + 12, "#f03054", 6);
  text(
    c,
    "▶     ❯❚     ◖))      0:0" + Math.floor(t) + "   /   0:16",
    26,
    H + 34,
    16,
    "#eee",
    sans,
    500,
    "left",
  );
  text(c, "⚙     ▣     ⛶", W - 28, H + 35, 19, "#ddd", sans, 600, "right");
}
function grid(c, t) {
  const zoom = ease(progress(t, 2.9, 3.24)),
    pull = ease(progress(t, 3.48, 4.15));
  const cell = 144 * (1 + 2.65 * zoom - 0.98 * pull);
  const ox = 72 + zoom * (386 - 72) + pull * 142,
    oy = 12 + zoom * (483 - 12);
  rect(c, 0, 0, W, H, "#eae3d3");
  for (let i = -12; i < 14; i++)
    for (let j = -5; j < 8; j++) {
      const x = ox + i * cell,
        y = oy + j * cell;
      if (x < -cell || y < -cell || x > W + cell || y > H + cell) continue;
      const radius = Math.max(0, (t - 3.33) * 2800);
      const black =
        radius > 0 && Math.hypot(x - ox, y - oy) + cell * 0.71 < radius;
      if (black)
        rect(
          c,
          x - cell / 2 - 1,
          y - cell / 2 - 1,
          cell + 2,
          cell + 2,
          "#061014",
        );
      else {
        c.strokeStyle = "#a67e7a";
        c.lineWidth = zoom * 2 + 0.9;
        c.strokeRect(x - cell / 2, y - cell / 2, cell, cell);
      }
      if (
        (!zoom && j === 5 && i > 1 + Math.floor(Math.max(0, t - 1.46) * 15)) ||
        (!zoom && j > 5)
      )
        continue;
      const emph = t > 3.05 && i === 0 && j === 0;
      const glyph = emph ? "不" : Math.abs(i) % 2 === 0 ? "常" : "正";
      c.save();
      c.translate(x, y);
      if (!black && !emph) c.rotate((noise(i * 19 + j) - 0.5) * 0.12);
      text(
        c,
        glyph,
        0,
        0,
        cell * (black || emph ? 0.73 : 0.78),
        emph ? green : black ? white : "#211f19",
        black || emph ? sans : kai,
        black || emph ? 900 : 500,
      );
      if (radius > 0 && !black) {
        c.save();
        c.translate(-x, -y);
        c.beginPath();
        c.arc(ox, oy, radius, 0, 2 * Math.PI);
        c.clip();
        rect(c, x - cell / 2, y - cell / 2, cell, cell, "#061014");
        text(c, glyph, x, y, cell * 0.73, emph ? green : white, sans, 900);
        c.restore();
      }
      if (
        t > 1.93 &&
        t < 3.15 &&
        ((i === 9 && j === 1) || (i === 1 && j === 2))
      )
        text(
          c,
          "✓",
          cell * 0.23,
          -cell * 0.12,
          cell * 0.65,
          "#a73e34",
          kai,
          500,
        );
      c.restore();
    }
  halo(c, 860, 420, 1050, [
    [0, "transparent"],
    [0.68, "#24201500"],
    [1, "#29231c55"],
  ]);
  if (t > 1.5 && t < 2.27) {
    disc(c, 864, 486, 48, "#1119");
    text(c, "▶", 867, 488, 32, white);
  }
}
function title(c, str, cx, cy, size, spacing) {
  const total = (str.length - 1) * spacing;
  [...str].forEach((s, i) =>
    text(c, s, cx - total / 2 + i * spacing, cy, size, i ? white : green),
  );
}
function optics(c, t) {
  dark(c);
  const slide = ease(progress(t, 4.52, 5.08));
  if (t < 5.08) title(c, "不正常", 864 - slide * 1450, 486, 238, 298);
  const lensX =
    2050 -
    ease(progress(t, 4.85, 5.42)) * 1510 -
    ease(progress(t, 5.7, 6.84)) * 790;
  const focusX = lensX + 825;
  const spread = ease(progress(t, 5.3, 5.91));
  for (let i = -2.5; i <= 2.5; i++) {
    const y = 486 + i * 174;
    const start = -100,
      tip = -100 + progress(t, 4.35, 5.29) * (lensX + 100);
    line(c, start, y, tip, y, "#a8e1d8", 2.4);
    if (tip > 0 && spread === 0)
      halo(c, tip, y, 32, [
        [0, "#c0fffa"],
        [0.13, "#64cac4"],
        [1, "transparent"],
      ]);
    if (spread > 0) {
      const end = lensX + (825 + ease(progress(t, 5.85, 6.42)) * 900) * spread;
      const ey = y + ((486 - y) * (end - lensX)) / 825;
      line(c, lensX, y, end, ey, "#c2f0e7", 2);
      halo(c, end, ey, 26, [
        [0, "#e5fff8"],
        [0.14, "#65e5ce"],
        [1, "transparent"],
      ]);
    }
  }
  c.beginPath();
  c.ellipse(lensX, 486, 67, 440, 0, 0, Math.PI * 2);
  c.fillStyle = "#75adbb27";
  c.fill();
  c.strokeStyle = "#99d3d588";
  c.lineWidth = 2;
  c.stroke();
  if (t > 5.82) {
    halo(c, focusX, 486, 70 + 145 * ease(progress(t, 6.1, 6.56)), [
      [0, "#ffffda"],
      [0.06, "#d8ff9e"],
      [0.42, "#def98448"],
      [1, "transparent"],
    ]);
  }
  if (t > 5.94 && t < 6.55)
    text(c, "1/u + 1/v = 1/f", 1080, 120, 38, white, "Georgia", 600);
}
const promptLine = "做一个15秒的 不正常老师 的Motion Showreel";
function terminal(c, t) {
  dark(c);
  c.save();
  const tilt = ease(progress(t, 7.81, 8.42));
  c.translate(864 - tilt * 470, 485 - tilt * 526);
  c.transform(1 - 0.25 * tilt, 0.18 * tilt, 0.22 * tilt, 1, 0, 0);
  const words = promptLine.slice(
    0,
    Math.floor(progress(t, 7.13, 7.86) * promptLine.length),
  );
  c.font = "bold 46px " + sans;
  const left = -c.measureText(words).width / 2;
  text(c, "›", left - 55, 0, 52, green);
  let x = left;
  for (const ch of words) {
    text(
      c,
      ch,
      x,
      0,
      46,
      "不正常老师".includes(ch) ? green : white,
      sans,
      700,
      "left",
    );
    x += c.measureText(ch).width;
  }
  rect(c, x + 4, -23, 18, 46, green);
  const code = [
    "// MOTION SYSTEM / OPTICS",
    "export const spring = (frame, fps) => {",
    "  const dt = frame / fps;",
    "  return 1 - Math.exp(-dt * damping);",
    "};",
    "const aperture = buildIris(8);",
    "stage.project(particles, camera);",
  ];
  for (let i = 0; i < Math.floor(tilt * 28); i++)
    text(
      c,
      code[i % code.length],
      -520,
      135 + 42 * i,
      29,
      i % 3 === 1 ? green : "#a9bfbd",
      "monospace",
      500,
      "left",
    );
  c.restore();
}
function particles(c, t) {
  dark(c);
  const p = progress(t, 8.38, 9.33);
  const r = 215 + 160 * Math.sin(p * Math.PI);
  for (let i = 0; i < 1470; i++) {
    const y = 2 * noise(i + 1) - 1,
      angle = noise(i + 2000) * 6.28 + 2.7 * p;
    const ring = Math.sqrt(1 - y * y),
      z = ring * Math.sin(angle),
      factor = 1 / (1.7 - 0.55 * z);
    const swirl = (1 - p) * Math.sin(y * 7 + p * 6);
    const x = 864 + (r * ring * Math.cos(angle) + 340 * swirl) * factor,
      py = 486 + y * r * 1.7 * factor;
    rect(
      c,
      x,
      py,
      (1.4 + 6 * noise(i + 90)) * factor,
      (1 + 4 * noise(i + 70)) * factor,
      i % 7 === 0 ? green : "#a8c1bd",
    );
    if (i % 86 === 0)
      halo(c, x, py, 30 * factor, [
        [0, "white"],
        [0.18, "#c7ff71"],
        [1, "transparent"],
      ]);
  }
  if (t > 9.11)
    halo(c, 864, 486, 120 + progress(t, 9.11, 9.34) * 990, [
      [0, "#fff"],
      [0.22, "#e8ffff"],
      [0.53, "#81d9cebb"],
      [1, "transparent"],
    ]);
}
function iris(c, t) {
  dark(c);
  const reveal = ease(progress(t, 9.67, 10.06)),
    release = ease(progress(t, 10.29, 10.56));
  c.save();
  c.translate(864, 486);
  const r = 480 + 350 * (1 - ease(progress(t, 9.32, 9.68)));
  c.globalAlpha = 1 - release;
  c.strokeStyle = "#28333f";
  c.lineWidth = 20;
  c.beginPath();
  c.arc(0, 0, r, 0, 2 * Math.PI);
  c.stroke();
  for (let i = 0; i < 72; i++) {
    const a = (i * Math.PI) / 36;
    c.save();
    c.rotate(a);
    line(c, r - 28, 0, r - (i % 6 ? 36 : 56), 0, "#758184", 2);
    c.restore();
  }
  c.save();
  c.rotate(-0.048 + 0.07 * progress(t, 10.4, 11.15));
  const w = 330 + 460 * release,
    h = w * (0.76 - 0.34 * progress(t, 10.48, 10.92));
  c.globalAlpha = reveal;
  const sky = c.createLinearGradient(0, -h / 2, 0, h * 0.23);
  sky.addColorStop(0, "#1f2240");
  sky.addColorStop(0.6, "#985367");
  sky.addColorStop(1, "#ffb24d");
  rect(c, -w / 2, -h / 2, w, h, sky);
  rect(c, -w / 2, h * 0.19, w, h * 0.31, "#0c0c10");
  halo(c, w * 0.1, h * 0.09, h * 0.34, [
    [0, "#fff2ae"],
    [0.28, "#f7a45999"],
    [1, "transparent"],
  ]);
  disc(c, w * 0.1, h * 0.09, h * 0.079, "#fff2bf");
  c.strokeStyle = "#b0bac8";
  c.lineWidth = 2;
  c.strokeRect(-w / 2 - 5, -h / 2 - 5, w + 10, h + 10);
  text(c, "4:3", -w / 2, h / 2 + 33, 19, white, "monospace");
  c.restore();
  if (t < 9.72) {
    const fade = 1 - ease(progress(t, 9.33, 9.72));
    c.globalAlpha = fade;
    halo(c, 0, 0, 860, [
      [0, "#edfffe"],
      [0.15, "#8acfc8"],
      [0.56, "#244859"],
      [0.94, "#53689e"],
      [1, "transparent"],
    ]);
  }
  if (release < 1) {
    c.globalAlpha = (1 - release) * ease(progress(t, 9.53, 9.79));
    const hole = 70 + 130 * (1 - ease(progress(t, 9.77, 10.24)));
    for (let i = 0; i < 8; i++) {
      c.save();
      c.rotate((i * Math.PI) / 4 + t * 0.3);
      c.beginPath();
      c.moveTo(hole, 0);
      c.lineTo(r - 18, -100);
      c.arc(0, 0, r - 15, -0.22, 0.57);
      c.lineTo(hole * 0.707, hole * 0.707);
      c.closePath();
      c.fillStyle = i % 2 ? "#1c242a" : "#242b30";
      c.fill();
      c.restore();
    }
  }
  c.restore();
}
const cards = [
  [11.34, "教书"],
  [11.7, "科研"],
  [11.87, "写代码"],
  [12.16, "造AI"],
  [12.39, "做动画"],
  [12.62, "拍短片"],
  [12.88, "讲科学"],
  [13.1, "正常吗?"],
];
function montage(c, t) {
  const idx = cards.findLastIndex((k) => t >= k[0]);
  if (idx < 0) {
    dark(c);
    return;
  }
  const [start, word] = cards[idx],
    lime = idx === 1 || idx === 4,
    ink = lime ? "#0a1006" : white;
  if (lime) rect(c, 0, 0, W, H, green);
  else dark(c);
  text(c, "0" + (idx + 1), 105, 92, 38, ink, "Georgia", 600, "left");
  text(
    c,
    "—   M O T I O N   S T U D Y",
    105,
    125,
    12,
    ink,
    "monospace",
    500,
    "left",
  );
  text(
    c,
    "00:00:" + t.toFixed(2),
    W - 110,
    94,
    16,
    ink,
    "monospace",
    500,
    "right",
  );
  line(c, 104, 903, W - 104, 903, "#83928c66");
  line(c, 104, 903, 104 + idx * 190, 903, lime ? "#192600" : green, 3);
  const push = 1 - ease(progress(t, start, start + 0.073));
  c.save();
  c.translate(864 + push * 330, 486 + (idx % 3 === 1 ? push * 160 : 0));
  c.scale(1 + push * 0.6, 1);
  if (idx === 5) {
    rect(c, -900, -227, 1800, 454, "#252521");
    for (let x = -900; x < 900; x += 86) {
      rect(c, x, -209, 28, 39, white);
      rect(c, x, 168, 28, 39, white);
    }
  }
  if (idx === 3) {
    c.rotate(-0.08);
    text(c, "造", -168, 0, 305, white);
    text(c, "AI", 155, 0, 325, green);
  } else if (idx === 7) {
    text(c, word, -10, 6, 302, "#00c8d9");
    text(c, word, 10, -4, 302, "#fc145a");
    text(c, "正常吗", -106, 0, 302);
    text(c, "?", 470, 0, 320, green);
  } else {
    const label =
      idx === 2
        ? word.slice(0, Math.min(3, 1 + Math.floor((t - start) * 22)))
        : word;
    text(c, label, 0, 0, idx === 5 ? 275 : 316, ink);
    if (idx === 2)
      rect(c, Math.min(label.length, 3) * 158 + 20, -146, 75, 292, green);
    if (idx === 0) rect(c, -350, 180, 700, 7, green);
  }
  c.restore();
}
function ending(c, t) {
  dark(c);
  const p = ease(progress(t, 13.48, 13.91));
  const chars = "不正常老师";
  for (let i = 0; i < 5; i++) {
    c.save();
    const x = 864 + (i - 2) * 277;
    c.translate(x, 481 + (1 - p) * Math.sin(i * 5) * 75);
    c.font = "900 238px " + sans;
    c.textAlign = "center";
    c.textBaseline = "middle";
    if (p < 1) {
      c.strokeStyle = "#a9c0aa";
      c.lineWidth = 1;
      c.strokeText(chars[i], 0, 0);
      line(c, -250 * (1 - p), -95, 350 * (1 - p), -95, "#74827f");
    }
    c.globalAlpha = p;
    text(c, chars[i], 0, 0, 238, i ? white : green);
    c.restore();
  }
  const s = progress(t, 14.12, 14.85);
  line(c, 199, 661, 199 + 1330 * s, 661, "#77858866");
  text(
    c,
    "✦ 不正常工作室".slice(0, Math.ceil(s * 8)),
    202,
    718,
    26,
    white,
    sans,
    600,
    "left",
  );
  if (s > 0.8)
    text(
      c,
      "M O T I O N   S H O W R E E L    /    2 0 2 6",
      1525,
      718,
      18,
      "#899591",
      "monospace",
      500,
      "right",
    );
}
export function drawFrame(c, t) {
  rect(c, 0, 0, 1920, 1080, "black");
  c.save();
  c.translate(96, 54);
  player(c, t);
  c.beginPath();
  c.rect(0, 0, W, H);
  c.clip();
  if (t < 4.16) grid(c, t);
  else if (t < 6.94) optics(c, t);
  else if (t < 8.38) terminal(c, t);
  else if (t < 9.33) particles(c, t);
  else if (t < 11.32) iris(c, t);
  else if (t < 13.32) montage(c, t);
  else if (t < 13.48) rect(c, 0, 0, W, H, "#ecf0ef");
  else ending(c, t);
  opus(c, t);
  c.restore();
}
