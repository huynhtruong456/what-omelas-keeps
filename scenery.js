// Paint the still layers once, then animate light, water and movement above them.
function createScenery(canvas, mood) {
  const width = 1100;
  const height = 1000;
  canvas.width = width;
  canvas.height = height;
  const base = document.createElement("canvas");
  base.width = width;
  base.height = height;
  let ctx = base.getContext("2d");
  let seed = 137;
  function random() {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  }
  function gradient(top, bottom, ...colors) {
    const paint = ctx.createLinearGradient(0, top, 0, bottom);
    colors.forEach((color, i) => paint.addColorStop(i / (colors.length - 1), color));
    return paint;
  }
  function rect(x, y, w, h, color) {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, w, h);
  }
  function oval(x, y, rx, ry, color) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
  }
  function path(d, color, stroke = 0) {
    const shape = new Path2D(d);
    if (stroke) {
      ctx.lineWidth = stroke;
      ctx.strokeStyle = color;
      ctx.stroke(shape);
    } else {
      ctx.fillStyle = color;
      ctx.fill(shape);
    }
  }
  function glow(x, y, radius, color) {
    const light = ctx.createRadialGradient(x, y, 0, x, y, radius);
    light.addColorStop(0, color);
    light.addColorStop(1, "transparent");
    rect(x - radius, y - radius, radius * 2, radius * 2, light);
  }
  function ridge(y, amplitude, color) {
    let d = "M0 1000";
    for (let x = 0; x <= width; x += 5) {
      const slope = Math.sin(x / 140 + y) + .35 * Math.cos(x / 55);
      d += " L" + x + " " + (y + amplitude * slope + random() * 7);
    }
    path(d + " L1100 1000Z", color);
  }
  function town() {
    rect(0, 0, width, height, gradient(0, 730, "#243358", "#b76069", "#ffa268", "#ffdc96"));
    glow(720, 350, 360, "#ffb660");
    oval(720, 350, 130, 130, "#ffe3a1");
    ridge(510, 52, "#a65e62");
    ridge(552, 45, "#81495a");
    for (let row = 0; row < 3; row++) {
      const wall = ["#784154", "#492e46", "#24243b"][row];
      for (let x = -30; x < width;) {
        const w = 26 + random() * 52;
        const y = 525 + row * 66 - random() * 73 + Math.sin(x / 125) * 48;
        const tower = random() < .16;
        const top = y - (tower ? 95 : 0);
        rect(x, top, w, 740 - top, wall);
        rect(x, top, w * .23, 740 - top, "#ffb47729");
        if (tower) {
          oval(x + w / 2, top, w / 2, w * .63, wall);
          rect(x + w / 2, top - w, 2, w, wall);
        } else {
          path(`M${x-3} ${top} l${w*.55} -17 L${x+w+3} ${top}Z`, "#38263e");
        }
        for (let wy = top + 15; wy < 715; wy += 24) {
          for (let wx = x + 9; wx < x + w - 5; wx += 15) {
            const color = random() < .35 ? "#ffca7b" : "#241f37";
            rect(wx, wy, 5, 8, color);
            oval(wx + 2.5, wy, 2.5, 3, color);
          }
        }
        x += w - 1;
      }
    }
    rect(0, 725, width, 275, gradient(725, 1000, "#874d58", "#23314a", "#111e33"));
  }
  function interior() {
    rect(0, 0, width, height, gradient(0, 1000, "#151424", "#68413c", "#1b1825"));
    for (let y = 0; y < 800; y += 57) {
      for (let x = -100 + (y / 57 % 2) * 85; x < width; x += 170) {
        rect(x, y, 166, 53, "rgba(20,14,26," + random() * .32 + ")");
      }
    }
    if (["secret", "landing", "room"].includes(mood)) {
      const arch = "M450 808V395A202 202 0 0 1 854 395V808Z";
      path(arch, "#89604b", 42);
      path(arch, "#120f19");
      if (mood !== "room") {
        ctx.save();
        ctx.clip(new Path2D(arch));
        for (let x = 453; x < 850; x += 50) {
          rect(x, 175, 47, 635, gradient(200, 810, "#49302c", "#2c2026", "#160f19"));
        }
        for (const y of [390, 650]) {
          rect(450, y, 405, 18, "#130f19");
          for (let x = 466; x < 850; x += 46) oval(x, y + 8, 3, 3, "#88654e");
        }
        ctx.restore();
        oval(786, 543, 17, 23, "#bc8754");
        oval(786, 543, 12, 18, "#201821");
        if (mood === "secret") {
          for (let i = 0; i < 6; i++) rect(440 - i * 32, 801 + i * 35, 428 + i * 64, 31, "#33242a");
        }
      } else {
        path("M782 295L835 325 600 805 290 915Z", gradient(300, 915, "#ffda94ba", "#ffd78b14"));
        cup(596, 766, .48);
      }
    } else {
      rect(0, 700, width, 300, gradient(700, 1000, "#a16a48", "#422734", "#20192a"));
      for (let i = 0; i < 140; i++) rect(random()*width, 703 + random()*295, random()*190, 1, "#27162849");
      if (mood === "bakery") {
        for (let i = 0; i < 3; i++) {
          const x = 410 + 205*i, y = 680 + (i%2)*62;
          oval(x, y, 137, 73, gradient(y-73, y+73, "#ffcf80", "#b05e2d", "#562d21"));
          for (let j = -1; j <= 1; j++) {
            path(`M${x+j*52-15} ${y-42} q45 20 26 61`, "#f6b662", 8);
          }
        }
      } else if (mood === "stay") cup(680, 713, 1);
      else {
        oval(670, 735, 120, 24, "#281522");
        rect(635, 502, 70, 226, gradient(490, 730, "#ffe0a0", "#b67048"));
        oval(670, 502, 35, 10, "#ffdc9a");
      }
    }
  }
  function cup(x, y, scale) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    path("M70 -70 C200 -110 151 42 67 30", "#c18c62", 18);
    path("M-94 -100L-75 34Q0 70 75 34L94 -100Z", gradient(-100, 60, "#dfaa6d", "#82503e", "#37222b"));
    oval(0, -100, 94, 24, "#efc48f");
    oval(0, -100, 85, 18, "#43505a");
    ctx.restore();
  }
  const city = ["harbor","festival","square"].includes(mood);
  const night = ["road","walk"].includes(mood);
  if (city) town();
  else if (night) {
    rect(0, 0, width, height, gradient(0, 790, "#0e1c39", "#485782", "#bf8792"));
    for (let i = 0; i < 160; i++) oval(random()*width, random()*520, 1, 1, "#fff4dd");
    glow(755, 250, 170, "#aabde777");
    oval(755, 250, 61, 61, "#fff3d9");
    ridge(495, 74, "#455075");
    ridge(594, 96, "#283757");
    ridge(718, 57, "#14253d");
    path("M715 665C920 710 403 745 675 830Q848 875 946 1000H438C710 869 331 781 690 720Q794 687 715 665", "#87798a");
    for (let i = 0; i < 55; i++) {
      const x = random() < .5 ? random()*410 : 880+random()*220;
      const y = 680 + random()*320;
      const size = (y-525)*.65;
      for (let j=0; j<4; j++) path(`M${x} ${y-size+j*size*.19} l${size*.17} ${size*.44} h${-size*.34}Z`, "#0c1b30");
    }
  } else interior();

  const details = Array.from({length: 95}, () => [random()*width, random()*height, random()*38]);
  ctx = canvas.getContext("2d");
  return function draw(time) {
    ctx.drawImage(base, 0, 0);
    if (mood === "festival") {
      for (const [x, y, size] of details) {
        oval(x + 16*Math.sin(time+y), (y+1000-time*28)%1000, 1+size/15, 2, "#ffda88cd");
      }
    }
    if (city) {
      for (const [x, y, length] of details) {
        rect(x + Math.sin(time + y)*12, 730 + y*.26, length, 2, "#efae7980");
      }
      if (mood === "harbor") {
        ctx.save();
        ctx.translate(765 + time*12, 831 + Math.sin(time*2)*4);
        path("M-90 0H90L62 24H-64Z", "#151c30");
        path("M0 -144V-8H-72Z", "#ffe1aa");
        path("M6 -115V-8H69Z", "#e98b61");
        ctx.restore();
      } else {
        const square = mood === "square";
        path("M0 85Q550 435 1100 85", "#291c2b", 4);
        for (let x = 70; x < width; x += 114) {
          const t = x / width;
          ctx.save();
          ctx.translate(x, 85 + 700*t*(1-t));
          ctx.rotate(.12*Math.sin(time*2+x));
          if (square) path("M-34 0H34V130L0 97 -34 130Z", "#ba4050");
          else {
            glow(0, 55, 88, "#ffae48a3");
            oval(0, 55, 33, 47, gradient(8, 102, "#e45332", "#ffdc76", "#de4c2f"));
            rect(-16, 3, 32, 9, "#492539");
            rect(-14, 98, 28, 8, "#492539");
            rect(-2, 106, 4, 24, "#d74327");
          }
          ctx.restore();
        }
      }
    } else if (night) {
      for (const [x, y] of details) oval(x, y*.46, 1.6, 1.6, "rgba(255,240,205," + (.5+.45*Math.sin(time*2+x)) + ")");
      if (mood === "walk") rect(0, 0, width, height, "rgba(6,15,32," + time*.08 + ")");
    } else if (mood === "bargain") {
      glow(670, 455, 210 + 17*Math.sin(time*7), "#ffac6080");
      oval(670 + 3*Math.sin(time*8), 470, 10, 25 + 3*Math.sin(time*6), "#ffdc85");
    } else if (mood === "stay") {
      oval(680 + Math.sin(time*2)*25, 613, 32, 2, "#efd5af");
    } else {
      for (const [x, y] of details) oval(x + 8*Math.sin(time+y), (y+1000-time*13)%1000, 1.8, 1.8, "#ffd58e70");
      if (mood === "landing") glow(786, 545, 65, "#efa65338");
    }
  };
}
