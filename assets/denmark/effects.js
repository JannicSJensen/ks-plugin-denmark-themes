// SPDX-License-Identifier: Apache-2.0
const CALENDAR_DIGITS = [
  ["111", "101", "101", "101", "111"],
  ["010", "110", "010", "010", "111"],
  ["111", "001", "111", "100", "111"],
  ["111", "001", "111", "001", "111"],
  ["101", "101", "111", "001", "001"],
  ["111", "100", "111", "001", "111"],
  ["111", "100", "111", "101", "111"],
  ["111", "001", "010", "010", "010"],
  ["111", "101", "111", "101", "111"],
  ["111", "101", "111", "001", "111"]
];

class DenmarkThemeEffects {
  constructor(canvas, options, environment = window) {
    this.canvas = canvas;
    this.context = canvas.getContext("2d");
    if (!this.context) throw new Error("Pixel animation canvas is unavailable.");
    this.options = options;
    this.environment = environment;
    this.elapsed = 0;
    this.lastFrame = null;
    this.stopped = false;
    this.frame = (timestamp) => this.render(timestamp);
    this.visibility = () => this.resume();
    this.onResize = () => this.resize();
    this.onPageHide = () => this.stop();
    environment.document.addEventListener("visibilitychange", this.visibility);
    environment.addEventListener("resize", this.onResize);
    environment.addEventListener("pagehide", this.onPageHide);
    this.resize();
    this.resume();
  }

  resize() {
    const width = this.canvas.clientWidth;
    const height = this.canvas.clientHeight;
    const scale = Math.max(3, width / 480, height / 480);
    this.canvas.width = Math.max(1, Math.round(width / scale));
    this.canvas.height = Math.max(1, Math.round(height / scale));
    this.context.imageSmoothingEnabled = false;
    const christmas = !this.options.theme || this.options.theme === "Christmas";
    const count = christmas ? { Off: 0, Light: 32, Steady: 90, Blizzard: 180 }[this.options.snow] : 0;
    this.flakes = Array.from({ length: count }, () => ({
      x: Math.random() * this.canvas.width,
      y: Math.random() * this.canvas.height,
      speed: 8 + Math.random() * 18,
      size: Math.random() < 0.2 ? 2 : 1
    }));
    const seasonalCount = {
      "Winter in Denmark": 64,
      "Spring in Denmark": 48,
      "Summer in Denmark": 28,
      "Autumn in Denmark": 48
    }[this.options.theme] || 0;
    this.seasonalParticles = Array.from({ length: seasonalCount }, () => ({
      x: Math.random() * this.canvas.width,
      y: Math.random() * this.canvas.height,
      speed: 8 + Math.random() * 18,
      phase: Math.random() * Math.PI * 2,
      size: 1 + Math.floor(Math.random() * 2)
    }));
  }

  resume() {
    this.environment.cancelAnimationFrame(this.request);
    this.lastFrame = null;
    const christmas = !this.options.theme || this.options.theme === "Christmas";
    const seasonal = ["New Year", "Winter in Denmark", "Spring in Denmark", "Summer in Denmark", "Autumn in Denmark"]
      .includes(this.options.theme);
    if (!this.stopped && !this.environment.document.hidden &&
        (christmas ? this.options.snow !== "Off" || this.options.santa || this.options.candle : seasonal)) {
      this.request = this.environment.requestAnimationFrame(this.frame);
    }
  }

  render(timestamp) {
    if (this.stopped || this.environment.document.hidden) return;
    this.request = this.environment.requestAnimationFrame(this.frame);
    if (this.lastFrame !== null && timestamp - this.lastFrame < 1000 / 30) return;
    const delta = this.lastFrame === null ? 0 :
      Math.max(0, Math.min(0.1, (timestamp - this.lastFrame) / 1000));
    this.lastFrame = timestamp;
    this.elapsed += delta;
    const context = this.context;
    const { width, height } = this.canvas;
    context.clearRect(0, 0, width, height);
    if (!this.options.theme || this.options.theme === "Christmas") {
      this.drawSanta(context, width, height);
      const blizzard = this.options.snow === "Blizzard";
      context.fillStyle = "#e6f4ff";
      for (const flake of this.flakes) {
        flake.x = (flake.x + (blizzard ? 24 : 4) * delta) % width;
        flake.y += flake.speed * (blizzard ? 2 : 1) * delta;
        if (flake.y > height) {
          flake.y = -flake.size;
          flake.x = Math.random() * width;
        }
        context.fillRect(Math.floor(flake.x), Math.floor(flake.y), flake.size, flake.size);
      }
      if (this.options.candle) this.drawCandle(context, width, height, new Date());
    } else {
      this.drawSeasonalTheme(context, width, height, delta);
    }
  }

  drawSeasonalTheme(context, width, height, delta) {
    if (this.options.theme === "New Year") {
      const phase = this.elapsed % 5;
      const bursts = [
        { start: 0, x: width * 0.28, y: height * 0.24, color: "#ffdb63" },
        { start: 1.7, x: width * 0.68, y: height * 0.18, color: "#ff7185" },
        { start: 3.1, x: width * 0.48, y: height * 0.33, color: "#77dcff" }
      ];
      for (const burst of bursts) {
        const age = phase - burst.start;
        if (age < 0 || age > 1.15) continue;
        context.fillStyle = burst.color;
        const radius = 5 + age * Math.min(width, height) * 0.2;
        for (let ray = 0; ray < 20; ray++) {
          const angle = ray * Math.PI * 2 / 20;
          const x = Math.round(burst.x + Math.cos(angle) * radius);
          const y = Math.round(burst.y + Math.sin(angle) * radius);
          context.fillRect(x, y, 2, 2);
        }
      }
      return;
    }

    const winter = this.options.theme === "Winter in Denmark";
    const palette = winter
      ? ["#ffffff", "#e6f4ff", "#c7dcf5"]
      : this.options.theme === "Spring in Denmark"
        ? ["#ffd1df", "#fff0a8", "#f7b6ce"]
        : this.options.theme === "Autumn in Denmark"
          ? ["#d95c32", "#f2a638", "#a94d34"]
          : ["#fff0a8", "#ffe078", "#fff8d1"];
    for (const particle of this.seasonalParticles) {
      particle.phase += delta * 2;
      if (winter || this.options.theme === "Autumn in Denmark" || this.options.theme === "Spring in Denmark") {
        particle.x += Math.sin(particle.phase) * delta * 13;
        particle.y += particle.speed * (winter ? 0.6 : 1) * delta;
        if (particle.y > height + 4) {
          particle.y = -4;
          particle.x = Math.random() * width;
        }
      } else {
        particle.y -= particle.speed * delta;
        if (particle.y < -4) {
          particle.y = height + 4;
          particle.x = Math.random() * width;
        }
      }
      context.fillStyle = palette[winter ? particle.size : Math.floor(particle.phase) % palette.length];
      const x = Math.floor(particle.x);
      const y = Math.floor(particle.y);
      if (this.options.theme === "Summer in Denmark") {
        context.fillRect(x, y - 1, 1, 3);
        context.fillRect(x - 1, y, 3, 1);
      } else if (winter) {
        context.fillRect(x, y, particle.size, particle.size);
      } else {
        context.fillRect(x, y, particle.size + 1, particle.size);
      }
    }
  }

  static candleState(date) {
    if (!Number.isFinite(date.getTime())) throw new Error("Invalid calendar candle date.");
    if (date.getMonth() !== 11) return { progress: 0, numbered: false, lit: true };
    if (date.getDate() > 24) return { progress: 1, numbered: false, lit: false };
    const fraction = (date.getHours() * 3600 + date.getMinutes() * 60 + date.getSeconds()) / 86400;
    return { progress: (date.getDate() - 1 + fraction) / 24, numbered: true, lit: true };
  }

  drawCandle(context, width, height, date) {
    const state = DenmarkThemeEffects.candleState(date);
    const x = width - 34;
    const bottom = height - 13;
    const fullHeight = Math.min(156, Math.max(24, height - 35));
    const burnHeight = fullHeight - 12;
    const top = Math.round(bottom - fullHeight + burnHeight * state.progress);
    context.fillStyle = "#b99a64";
    context.fillRect(x - 1, top + 1, 22, bottom - top);
    context.fillStyle = "#fff1cf";
    context.fillRect(x, top, 20, bottom - top);
    context.fillStyle = "#dcc498";
    context.fillRect(x, top, 3, bottom - top);
    context.fillStyle = "#fff9e8";
    context.fillRect(x + 16, top + 1, 3, bottom - top - 1);
    context.fillStyle = "#e6d3a5";
    context.fillRect(x + 3, top, 14, 2);
    if (state.numbered) {
      const spacing = burnHeight / 24;
      for (let day = 1; day <= 24; day++) {
        const y = Math.round(bottom - fullHeight + 5 + (day - 1) * spacing);
        if (spacing < 5 && day % 2 !== 0) continue;
        this.number(context, day, x + (day < 10 ? 8 : 6), y, top, bottom);
      }
    }
    context.fillStyle = "#235c45";
    context.fillRect(x - 7, bottom + 3, 34, 4);
    context.fillStyle = "#3e8050";
    context.fillRect(x - 4, bottom + 1, 5, 3);
    context.fillRect(x + 19, bottom + 1, 5, 3);
    context.fillStyle = "#d93645";
    context.fillRect(x - 3, bottom + 3, 2, 2);
    context.fillRect(x + 22, bottom + 3, 2, 2);
    context.fillStyle = "#d3ac68";
    context.fillRect(x - 2, bottom, 24, 3);
    context.fillStyle = "#282139";
    context.fillRect(x + 9, top - 3, 2, 4);
    if (state.lit) {
      const flicker = Math.sin(this.elapsed * 17) + Math.sin(this.elapsed * 29) * 0.6;
      const flameHeight = 10 + Math.round(flicker);
      const sway = Math.round(Math.sin(this.elapsed * 9));
      context.fillStyle = "#e95b24";
      context.fillRect(x + 6, top - 7, 8, 4);
      context.fillStyle = "#ffb73d";
      context.fillRect(x + 7, top - flameHeight, 6, flameHeight - 3);
      context.fillRect(x + 9 + sway, top - flameHeight - 3, 2, 5);
      context.fillStyle = "#fff5bc";
      context.fillRect(x + 9, top - 7, 2, 4);
    } else {
      context.fillStyle = "#8b9caf";
      for (let index = 0; index < 4; index++) {
        const rise = (this.elapsed * 5 + index * 4) % 17;
        context.fillRect(x + 9 + Math.round(Math.sin(rise)), Math.round(top - 4 - rise), 1, 2);
      }
    }
  }

  number(context, value, x, y, top, bottom) {
    context.fillStyle = "#9d3040";
    String(value).split("").forEach((digit, index) => {
      CALENDAR_DIGITS[Number(digit)].forEach((row, dy) => {
        if (y + dy < top + 2 || y + dy >= bottom) return;
        for (let dx = 0; dx < row.length; dx++) {
          if (row[dx] === "1") context.fillRect(x + index * 4 + dx, y + dy, 1, 1);
        }
      });
    });
  }

  drawSanta(context, width, height) {
    if (!this.options.santa || this.elapsed < 5) return;
    const phase = (this.elapsed - 5) % this.options.santaInterval;
    if (phase >= 12) return;
    const x = Math.round(-100 + (width + 110) * phase / 12);
    const y = Math.round(height * 0.18 + Math.sin(phase * 2) * 2);
    const palette = {
      r: "#df343e", d: "#8c182d", w: "#fff4db", s: "#f6c18c",
      b: "#95623c", a: "#d3ac68", k: "#282139", g: "#ffc85c"
    };
    this.sprite(context, [
      ".............rrrw.......",
      "............rrrrrr......",
      "..bbbb......wwwwww......",
      ".bbbbbb.....ssksww......",
      ".bbbbbbb....swwwww......",
      ".bbbbbbb....wwwww.......",
      ".bbbbbbb...rrrrrrr......",
      ".bbbbbbb...rrwrrrr......",
      "ddbbbbbbdddrrrrrrr....dd",
      "ddddddddddddddddddddddd",
      ".rrrrrrrrrrrrrrrrrrrrr.",
      "..ddddddddddddddddddd..",
      "....gg............gg...",
      ".gggggggggggggggggggggg",
      "gg....................g"
    ], palette, x, y);
    context.fillStyle = palette.g;
    context.fillRect(x + 22, y + 8, 66, 1);
    for (let index = 0; index < 3; index++) {
      const deerX = x + 31 + index * 22;
      const deerY = y + Math.round(Math.sin(phase * 8 + index) * 2);
      this.sprite(context, [
        ".............a..a...",
        "............aa.aa...",
        ".............aaa....",
        ".............bba....",
        "............bbkbr...",
        "............bbbbb...",
        "..bbbbbbbbbbbbbb....",
        ".bbbbbbbbbbbbbb.....",
        "abbbbbbbbbbbbb......",
        "..bbbbbbbbbbb.......",
        "...bb.....bb........"
      ], palette, deerX, deerY);
      context.fillStyle = palette.b;
      const stride = Math.sin(phase * 10 + index) > 0 ? 2 : -2;
      context.fillRect(deerX + 3 + stride, deerY + 11, 2, 3);
      context.fillRect(deerX + 10 - stride, deerY + 11, 2, 3);
    }
  }

  sprite(context, rows, palette, x, y) {
    rows.forEach((row, dy) => {
      for (let dx = 0; dx < row.length; dx++) {
        if (row[dx] === ".") continue;
        context.fillStyle = palette[row[dx]];
        context.fillRect(x + dx, y + dy, 1, 1);
      }
    });
  }

  stop() {
    this.stopped = true;
    this.environment.cancelAnimationFrame(this.request);
    this.environment.document.removeEventListener("visibilitychange", this.visibility);
    this.environment.removeEventListener("resize", this.onResize);
    this.environment.removeEventListener("pagehide", this.onPageHide);
  }
}
