"use strict";

(() => {
  const canvas = document.getElementById("scene");
  const stage = document.getElementById("stage");
  const ctx = canvas.getContext("2d");
  // Coordinates describe the floor contact and hand position in the room illustration.
  const layout = {
    teacherX: .52, teacherY: .615, teacherHeight: .335,
    handX: .532, handY: .768, aimX: .08, aimY: .135
  };
  let width = 1;
  let height = 1;
  let density = 1;
  let frames = [];
  let geometry;
  let pose = { look: "safe", age: Infinity, impact: false, caught: false };

  const room = new Image();
  const lecturer = new Image();
  room.src = "./assets/lecture-room.webp?v=7";
  lecturer.src = "./assets/lecturer.webp?v=7";

  function findFrames() {
    // Trim each transparent pose independently so both pairs of shoes meet the same floor.
    const sheet = document.createElement("canvas");
    sheet.width = lecturer.naturalWidth;
    sheet.height = lecturer.naturalHeight;
    const pixels = sheet.getContext("2d", { willReadFrequently: true });
    pixels.drawImage(lecturer, 0, 0);
    const data = pixels.getImageData(0, 0, sheet.width, sheet.height).data;
    const split = Math.floor(sheet.width / 2);
    return [[0, split], [split, sheet.width]].map(([start, end]) => {
      let xMin = end, xMax = start, yMin = sheet.height, yMax = 0;
      for (let y = 0; y < sheet.height; y++) {
        for (let x = start; x < end; x++) {
          if (data[(y * sheet.width + x) * 4 + 3] < 80) continue;
          xMin = Math.min(xMin, x);
          xMax = Math.max(xMax, x);
          yMin = Math.min(yMin, y);
          yMax = Math.max(yMax, y);
        }
      }
      return [xMin, yMin, xMax - xMin + 1, yMax - yMin + 1];
    });
  }

  function path(points, color, thickness) {
    ctx.strokeStyle = color;
    ctx.lineWidth = thickness;
    ctx.lineJoin = "round";
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(points[0], points[1]);
    for (let i = 2; i < points.length; i += 2) ctx.lineTo(points[i], points[i + 1]);
    ctx.stroke();
  }

  function toy(handX, handY, targetX, targetY, size, age) {
    const reach = age < 188 ? Math.max(0, Math.min(1, age / 77, (188 - age) / 97)) : 0;
    const x = handX + (targetX - handX) * reach;
    const y = handY + (targetY - handY) * reach;
    if (reach > .03) {
      path([handX, handY, x, y], "#352b2740", size * .36);
      const coil = [];
      for (let i = 0; i <= 32; i++) {
        const progress = i / 32;
        coil.push(handX + (x - handX) * progress + Math.sin(i * Math.PI / 2) * size * .13,
          handY + (y - handY) * progress);
      }
      path(coil, "#807a6b", size * .087);
    }
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(size, size);
    ctx.rotate(.22);
    ctx.beginPath();
    ctx.moveTo(-.28, .25);
    ctx.bezierCurveTo(-.60, .20, -.60, -.15, -.35, -.20);
    ctx.bezierCurveTo(-.35, -.47, -.16, -.55, .08, -.54);
    ctx.bezierCurveTo(.42, -.54, .54, -.35, .51, -.12);
    ctx.bezierCurveTo(.49, .07, .39, .21, .20, .28);
    ctx.lineTo(.21, .43);
    ctx.lineTo(-.24, .43);
    ctx.closePath();
    const enamel = ctx.createLinearGradient(-.40, -.48, .31, .31);
    enamel.addColorStop(0, "#f2c4a1");
    enamel.addColorStop(.48, "#d68b6c");
    enamel.addColorStop(1, "#a25c4f");
    ctx.fillStyle = enamel;
    ctx.fill();
    ctx.strokeStyle = "#774d43";
    ctx.lineWidth = .045;
    ctx.stroke();
    path([-.24, .27, .20, .27], "#704c46", .055);
    path([-.34, -.16, -.24, -.06, -.22, .08], "#96584c", .045);
    path([-.17, -.33, -.05, -.39, .12, -.39], "#f2ccae", .065);
    ctx.restore();
  }

  function comic(text, x, y, size, fill) {
    ctx.font = '900 ' + size + 'px "Apple SD Gothic Neo", "Malgun Gothic", sans-serif';
    ctx.lineJoin = "round";
    ctx.strokeStyle = "#fff9df";
    ctx.lineWidth = Math.max(2, size * .13);
    ctx.fillStyle = fill;
    ctx.strokeText(text, x, y);
    ctx.fillText(text, x, y);
  }

  function placeRoom() {
    if (!room.naturalWidth) return;
    const scale = Math.max(width / room.naturalWidth, height / room.naturalHeight);
    const drawWidth = room.naturalWidth * scale;
    const drawHeight = room.naturalHeight * scale;
    const x = (width - drawWidth) * .22;
    const y = (height - drawHeight) * .57;
    const teacherHeight = drawHeight * layout.teacherHeight;
    const teacherX = x + drawWidth * layout.teacherX;
    const teacherY = y + drawHeight * layout.teacherY;
    const aimX = teacherX + teacherHeight * layout.aimX;
    const aimY = teacherY - teacherHeight * layout.aimY;
    geometry = {
      teacherX, teacherY, teacherHeight, aimX, aimY,
      handX: x + drawWidth * layout.handX, handY: y + drawHeight * layout.handY
    };
    stage.style.backgroundImage = 'url("./assets/lecture-room.webp?v=7")';
    stage.style.backgroundSize = drawWidth + "px " + drawHeight + "px";
    stage.style.backgroundPosition = x + "px " + y + "px";
    stage.style.setProperty("--aim-x", (100 * aimX / width) + "%");
    stage.style.setProperty("--aim-y", (100 * aimY / height) + "%");
    render();
  }

  function render() {
    ctx.setTransform(density, 0, 0, density, 0, 0);
    ctx.clearRect(0, 0, width, height);
    if (!geometry) return;
    const { teacherX, teacherY, teacherHeight, aimX, aimY, handX, handY } = geometry;

    if (frames.length) {
      const front = pose.look === "watch";
      const [sx, sy, sw, sh] = frames[front ? 1 : 0];
      const spriteWidth = teacherHeight * sw / sh;
      const origin = front ? .5 : .61;
      const recoil = pose.impact && pose.age >= 88 && pose.age < 164 ? teacherHeight * .014 : 0;
      ctx.save();
      ctx.translate(teacherX, teacherY - 1);
      ctx.scale(teacherHeight * .19, teacherHeight * .053);
      const shadow = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
      shadow.addColorStop(0, "#302d273a");
      shadow.addColorStop(1, "#302d2700");
      ctx.fillStyle = shadow;
      ctx.fillRect(-1, -1, 2, 2);
      ctx.restore();
      ctx.drawImage(lecturer, sx, sy, sw, sh, teacherX - spriteWidth * origin - recoil, teacherY - teacherHeight, spriteWidth, teacherHeight);
    }

    toy(handX, handY, aimX, aimY, teacherHeight * .13, pose.age);
    if (pose.impact && pose.age >= 88 && pose.age < 175) {
      comic("콕!", aimX + 8, aimY - 9, Math.round(teacherHeight * .114), "#993c35");
    }
    if (pose.caught) {
      ctx.fillStyle = "#ad4c352a";
      ctx.fillRect(0, 0, width, height);
      comic("!", teacherX + teacherHeight * .20, teacherY - teacherHeight * .94, Math.round(teacherHeight * .20), "#963c35");
    }
  }

  function resize() {
    const viewport = window.visualViewport ? window.visualViewport.height : window.innerHeight;
    document.documentElement.style.setProperty("--screen-height", Math.floor(viewport) + "px");
    const nextWidth = Math.max(1, stage.clientWidth);
    const nextHeight = Math.max(1, stage.clientHeight);
    const nextDensity = Math.min(2, window.devicePixelRatio || 1);
    if (width === nextWidth && height === nextHeight && density === nextDensity) return;
    width = nextWidth;
    height = nextHeight;
    density = nextDensity;
    canvas.width = Math.round(width * density);
    canvas.height = Math.round(height * density);
    placeRoom();
  }

  window.drawClassroom = (look, age = Infinity, impact = false, caught = false) => {
    pose = { look, age, impact, caught };
    render();
  };
  room.addEventListener("load", placeRoom);
  lecturer.addEventListener("load", () => {
    frames = findFrames();
    render();
  });
  resize();
  window.addEventListener("resize", resize);
  if (window.visualViewport) window.visualViewport.addEventListener("resize", resize);
})();
