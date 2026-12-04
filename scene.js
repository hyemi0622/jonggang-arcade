"use strict";

(() => {
  const canvas = document.getElementById("scene");
  const screen = canvas.getContext("2d");
  const frameArt = document.createElement("canvas");
  const ctx = frameArt.getContext("2d");
  const grid = 2;
  const width = 368;
  const stage = document.getElementById("stage");
  const roomHeight = 263;
  const viewport = window.visualViewport;
  const initialZoom = viewport ? viewport.scale : 1;
  const inKakaoTalk = /KAKAOTALK/i.test(navigator.userAgent);
  let height = 0;
  let top = 0;
  let desk = 270;
  const backdrop = document.createElement("canvas");
  const bg = backdrop.getContext("2d");
  let pen = bg;

  function snap(value) {
    return Math.round(value / grid) * grid;
  }

  function box(x, y, w, h, color) {
    pen.fillStyle = color;
    const left = snap(x);
    const top = snap(y);
    pen.fillRect(left, top, Math.max(grid, snap(x + w) - left), Math.max(grid, snap(y + h) - top));
  }

  function shape(color, points) {
    pen.fillStyle = color;
    const ys = points.filter((_, index) => index % 2);
    const from = snap(Math.min(...ys));
    const to = snap(Math.max(...ys));
    for (let y = from; y < to; y += grid) {
      const cuts = [];
      const row = y + grid / 2;
      for (let a = points.length - 2, b = 0; b < points.length; a = b, b += 2) {
        const y1 = points[a + 1];
        const y2 = points[b + 1];
        if ((row < y1) !== (row < y2)) {
          cuts.push(points[a] + (row - y1) * (points[b] - points[a]) / (y2 - y1));
        }
      }
      cuts.sort((a, b) => a - b);
      for (let i = 0; i < cuts.length; i += 2) {
        const left = snap(cuts[i]);
        pen.fillRect(left, y, Math.max(grid, snap(cuts[i + 1]) - left), grid);
      }
    }
  }

  function line(color, size, points) {
    const dot = Math.max(grid, snap(size));
    pen.fillStyle = color;
    for (let i = 2; i < points.length; i += 2) {
      const x = snap(points[i - 2]);
      const y = snap(points[i - 1]);
      const dx = snap(points[i]) - x;
      const dy = snap(points[i + 1]) - y;
      const steps = Math.max(1, Math.abs(dx) / grid, Math.abs(dy) / grid);
      for (let step = 0; step <= steps; step++) {
        const left = snap(x + dx * step / steps);
        const top = snap(y + dy * step / steps);
        pen.fillRect(left, top, dot, dot);
      }
    }
  }

  function classroom() {
    const floorTop = 170;
    const floorBottom = height - top;
    box(0, 0, width, floorTop, "#f5f2e2");
    box(0, 146, width, 18, "#ebe8d6");
    box(0, 162, width, 4, "#b8baa6");
    box(0, 166, width, 4, "#878e7e");
    box(0, floorTop, width, floorBottom - floorTop, "#d1cbb7");

    let spacing = 8;
    for (let y = floorTop + spacing; y < floorBottom; y += spacing) {
      box(0, y, width, 2, "#c0b9a3");
      spacing = Math.round(spacing * 1.33);
    }
    for (const x of [25, 80, 134, 189, 244, 300, 355]) {
      const slope = (x - 184) / 117;
      line("#bfb8a3", 2, [x, floorTop, x + (floorBottom - floorTop) * slope, floorBottom]);
    }
    for (let y = 187; y < floorBottom - 8; y += 18) {
      for (let x = ((y * 7) % 37) + 10; x < width - 10; x += 51) {
        box(x, y, 4, 2, "#c9c2ab");
        box(x + 5, y + 2, 2, 2, "#d9d1bb");
      }
    }

    // Afternoon light and broad silhouettes on the same floor tiles.
    shape("#fff5cf50", [331, 166, 351, 166, 303, 238, 253, 238]);
    shape("#fff7d347", [303, 167, 323, 167, 251, 238, 222, 238]);
    box(174, 204, 66, 4, "#777e6857");
    box(180, 202, 53, 6, "#646b5767");
    box(185, 204, 44, 3, "#50594845");

    // The board, aluminium tray, and chalk marks are laid out in two-dot steps.
    box(18, 46, 230, 98, "#bbbaa6");
    box(20, 44, 226, 96, "#626d5e");
    box(23, 47, 220, 90, "#b7bba6");
    box(26, 50, 214, 83, "#415d4e");
    box(28, 52, 211, 6, "#385647");
    box(28, 128, 211, 4, "#365444");
    for (const [x, y, w] of [[38, 107, 26], [91, 93, 35], [91, 99, 25], [91, 105, 40], [125, 112, 17], [150, 58, 25], [190, 74, 21]]) {
      box(x, y, w, 2, "#73907c");
    }
    pen.fillStyle = "#eef0cf";
    pen.font = '16px Galmuri11, "Apple SD Gothic Neo", "Malgun Gothic", sans-serif';
    pen.fillText("기말 강의", 38, 77);
    line("#d6dfba", 2, [39, 85, 57, 83, 81, 84, 102, 82]);
    line("#dce8c4", 2, [113, 73, 118, 66, 124, 81, 130, 68, 137, 77, 143, 74]);
    line("#abc2a9", 2, [39, 119, 39, 93, 76, 93]);
    line("#e5dfa4", 2, [43, 112, 52, 109, 60, 109, 68, 100, 74, 99]);
    line("#d6dfba", 2, [145, 98, 150, 93, 158, 93, 153, 109, 148, 113, 143, 111]);
    line("#d6dfba", 2, [143, 104, 161, 101]);
    box(21, 133, 225, 6, "#afb7a1");
    box(21, 137, 225, 2, "#687564");
    box(90, 130, 12, 3, "#ece6bd");
    box(114, 130, 10, 3, "#dfb1a1");

    // A tiled city skyline seen through simple white metal frames.
    box(268, 40, 82, 104, "#b8bca9");
    box(270, 38, 79, 102, "#647666");
    box(273, 42, 73, 94, "#eef0dc");
    box(276, 46, 67, 86, "#c3dde2");
    box(276, 46, 67, 24, "#a4cbd6");
    box(285, 58, 13, 3, "#e2ece9");
    box(317, 54, 18, 3, "#e2ece9");
    shape("#f7e6ab", [312, 79, 319, 79, 319, 82, 326, 82, 326, 92, 322, 92, 322, 97, 311, 97, 311, 93, 307, 93, 307, 85, 312, 85]);
    for (const [x, y, w] of [[276, 111, 13], [288, 105, 12], [299, 112, 11], [311, 108, 11], [321, 117, 9], [330, 104, 13]]) {
      box(x, y, w, 132 - y, "#8eaa9f");
      box(x + 3, y + 4, 3, 3, "#cdd6bd");
    }
    box(306, 44, 5, 90, "#eff0dc");
    box(276, 91, 67, 5, "#eff0dc");
    box(265, 136, 88, 5, "#8b9b86");
    box(267, 136, 84, 2, "#d5dac5");

    // The lectern uses the same warm wood and dark outline as the desks.
    box(15, 201, 72, 6, "#8c907158");
    box(20, 151, 62, 54, "#685b45");
    box(24, 156, 54, 46, "#bb9061");
    box(28, 160, 44, 36, "#d4a778");
    for (const x of [33, 50, 65]) box(x, 164, 2, 27, "#c49867");
    box(13, 145, 76, 12, "#75634a");
    box(17, 147, 68, 6, "#e0b786");
    box(31, 140, 25, 5, "#566451");
    box(34, 138, 23, 3, "#d9d0ae");
    line("#535d4e", 3, [66, 145, 66, 137, 73, 132, 81, 132]);
    box(78, 130, 7, 3, "#535d4e");
  }

  const spriteColors = {
    X: "#24231f", H: "#383a3e", G: "#54565c",
    S: "#ffdabd", P: "#f5a78f", C: "#fff6d8",
    B: "#82aeca", D: "#5c809c", N: "#344559", L: "#506680",
    T: "#d8a763", Q: "#7b9180", R: "#63796a",
    O: "#f38b6f", M: "#c35f50", A: "#a5afb3", E: "#d8ddd8"
  };

  function pixelArt(pattern) {
    const rows = pattern.trim().split(/\s+/);
    const tile = document.createElement("canvas");
    tile.width = Math.max(...rows.map((row) => row.length));
    tile.height = rows.length;
    const pixels = tile.getContext("2d");
    rows.forEach((row, y) => {
      Array.from(row).forEach((key, x) => {
        const color = spriteColors[key];
        if (color) {
          pixels.fillStyle = color;
          pixels.fillRect(x, y, 1, 1);
        }
      });
    });
    return tile;
  }

  function drawPixel(tile, x, y, size) {
    pen.save();
    pen.imageSmoothingEnabled = false;
    pen.drawImage(tile, snap(x), snap(y), tile.width * size, tile.height * size);
    pen.restore();
  }

  const professorFront = pixelArt(`
      ......XXXXXXX
      ....XXAEEAAAAAXX
      ...XAAEAAAEEAAAAX
      ..XAAAAGGAAAAAAAAAX
      .XAAGGGGGAAAAAAAAAX
      .XAGGGSSGSSAAAAAAGX
      .XAGSSSSSSSSSGAAGGX
      .XASSSSSSSSSSSSGGGX
      .XSSSXXSSSSSXXSGGGX
      XSSSXXXXSSSXXXXSSSX
      XSSSXCXSXXSXCXSSSSX
      .XSSXXXXSSSXXXXSSX
      .XPSPSSSSSSSSSPSX
      ..XSSSSSXXSSSSSX
      ...XSSSSSSSSSSX
      ....XXXSSSSXXX
      .......XXXX
  `);

  const professorBack = pixelArt(`
      ......XXXXXXX
      ....XXAEEAAAAAXX
      ...XAAEAAAEEAAAAX
      ..XAAAAGGAAAAAAAAAX
      .XAAGGGGGAAAAAAAAAX
      .XAGGGGGAAAAAAAAAAX
      .XGGGGAAAAAAAAAAAGX
      .XSGAAAAAAAAAAAGGGX
      .XSGAAAAAAAAAAGGGGX
      XSGGAAEGAAAAAGGGGGX
      XSXGAAEGAAAAGGGGGGX
      XSSGGAAGAAAAGGGGGX
      .XPSGGGAAAGGGGGGX
      ..XSSGGGGGGGGSGX
      ...XSSSGGGGSSSX
      ....XXXSSSSXXX
      .......XXXX
  `);

  const professorCoat = pixelArt(`
      .....XXXXXXXX
      ....XBCCCCCCBX
      ...XBBBCCCCBBBX
      ..XBBBBBCCBBBBBX
      .XBBBBBBDDBBBBBBX
      .XBBBBBBDDBBBBBBX
      .XBBBBBBDDBBDBBBX
      .XDBBBBBDDBBDBBDX
      .XDBBDDBDDDBDBBDX
      ..XSDDDBDDDBDXSX
      ..XSDDDDDDDDDXSX
      ...XXDDDDDDXX
      ....XXXXXXXX
      ....XNNNNNNX
      ....XNNNNNNX
      ....XNLXNNLX
      ....XNLXXNLX
      ....XNLXXNLX
      ....XNLXXNLX
      ...XTTXXXTTTX
      ...XXXXX.XXXXX
  `);

  const chalkSleeve = pixelArt(`
      C
      .CXX
      ..XSSX
      ..XSSX
      ..XBBX
      ..XBBXX
      ...XBBBX
      ...XDBBBX
      ....XBBBX
      .....XXXX
  `);

  const seatedHead = pixelArt(`
      .......XXXX
      ...XXXXHHHHXXX
      ..XHHHGHHHHHHHXX
      .XHHGGGHHHGHHHHHX
      XHHGGHHHGGHHHHHHX
      XHGHGHHHHHHHHHHHHX
      XHHHHHHHHHHHHHHHHX
      XHHHHHHHHHHHHSHHXX
      XHHHHHHHHHHHSSSSSX
      .XHHHHHHHHHSSSSXSX
      .XHHHHHHHSHSSSSSSX
      .XHHHHHHHSSSSSSSSSX
      ..XHHHHHHSSSSSPSX
      ..XHHHHHHSPSSSSSX
      ...XHHHHSSSSSSSX
      ....XXHHSSSSSSXX
      ......XXXSSSXX
      ........XXXX
  `);

  const seatedJacket = pixelArt(`
      .......XXXX
      .....XXSSSSXX
      ....XBBCSSCCBX
      ...XBBBBCCBBBBX
      ..XBBBBBBBBBBBXX
      .XBBBBBBBBBBBBBBX
      .XBBBBBBBBBBBBDDX
      XBBBBBBBBBBBBBDDX
      XBBDBBBBBBBBBBDX
      XBBDBBBBBBBBBBDX
      XBDDBBBBBBBBBBDX
      XBDDDDBBBBBBDDXX
      .XDDDDDBBBDDDDX
      .XDDDDDDDDDDDX
      ..XXDDDDDDDXX
      ....XXXXXXX
  `);

  const seatedSleeve = pixelArt(`
      ...........XX
      .........XXSSX
      XX......XBBSSX
      XBX...XXBBXXX
      XBBX.XXBBBBX
      .XBBXBBBBX
      ..XBBBBBX
      ...XXXXX
  `);

  const seatedLeg = pixelArt(`
      XXXXXXXXX
      XNNNNNLLX
      .XXXNNLLLX
      ...XNNNLLX
      ....XNNLLX
      ....XNNLX
      ....XNTTX
      ....XTTTTX
      ....XXXXXX
  `);

  const chairBack = pixelArt(`
      ...XXXXXXXXXXXXX
      .XXQQQQQQQQQQQQQXX
      XQQQQQQQQQQQQQQQQQX
      XQQRRRRRRRRRRRRRQQX
      XQQQQQQQQQQQQQQQQQX
      XQQQQQQQQQQQQQQQQQX
      .XQQQQQQQQQQQQQQQX
      .XRRRRRRRRRRRRRRRX
      ..XXXXXXXXXXXXXXX
      ..XX..........XX
      ..XX..........XX
  `);

  const classmate = pixelArt(`
      ...XXXXXX
      ..XHHHHHHX
      .XHHGHHHHHX
      .XHHHHHHHHX
      .XHHHHHHHHX
      .XSHHHHHHSX
      ..XSSSSSSX
      .XXBBSSBBXX
      XBBBBBBBBBBX
      XBBBBBBBBBBX
      XDDDDDDDDDDX
      XXXXXXXXXXXX
  `);

  const glove = pixelArt(`
      ..XXXX
      .XOOOXX
      XOOOOOOX
      XOOOOMMX
      XOOOOMX
      .XMMMX
      .XCCXX
      ..XX
  `);

  function professor(look, recoil) {
    const x = -recoil;
    drawPixel(professorCoat, 170 + x, 122, 4);
    if (look === "watch") {
      drawPixel(professorFront, 174 + x, 77, 3);
    } else {
      drawPixel(chalkSleeve, 148 + x, 108, 4);
      drawPixel(professorBack, 174 + x, 77, 3);
    }
  }

  function student(x, y) {
    drawPixel(classmate, x, y, 4);
  }

  function foreground() {
    const sideRow = desk - 46;
    student(-12, sideRow - 43);
    student(329, sideRow - 52);
    shape("#716658", [0, sideRow, 37, sideRow, 56, sideRow + 14, 50, sideRow + 26, 0, sideRow + 26]);
    shape("#d5ab7d", [0, sideRow + 3, 35, sideRow + 3, 49, sideRow + 14, 0, sideRow + 14]);
    shape("#77715c", [328, sideRow - 6, 368, sideRow - 6, 368, sideRow + 19, 311, sideRow + 19, 311, sideRow + 7]);
    shape("#d9b080", [329, sideRow - 3, 368, sideRow - 3, 368, sideRow + 6, 318, sideRow + 6]);

    // The dark lines under the desk and chair tie the foreground into the tile plane.
    pen.save();
    pen.translate(0, desk);
    shape("#767b6051", [48, 94, 137, 94, 151, 102, 136, 108, 58, 108, 43, 103]);
    shape("#767b6051", [228, 98, 262, 98, 269, 103, 260, 107, 229, 107]);
    shape("#625b46", [73, 0, 256, 0, 288, 31, 288, 40, 246, 40, 246, 102, 236, 104, 236, 41, 79, 41, 79, 102, 69, 104, 69, 40, 31, 40, 31, 31]);
    shape("#b5895e", [76, 3, 253, 3, 282, 31, 36, 31]);
    shape("#e1bd8d", [81, 5, 250, 5, 274, 27, 46, 27]);
    box(36, 31, 246, 6, "#a47e54");
    box(36, 30, 246, 2, "#f1d2a0");
    box(72, 39, 4, 61, "#9b936f");
    box(239, 39, 4, 61, "#9b936f");
    box(144, 22, 37, 4, "#bc9264a6");
    line("#f2d3a5", 1, [142, 14, 255, 14, 266, 24]);
    shape("#978267", [203, 8, 233, 9, 248, 22, 210, 23, 194, 13]);
    shape("#f7e2ac", [202, 6, 229, 7, 242, 19, 211, 20, 198, 12]);
    line("#ab897e", 1, [206, 10, 227, 11, 233, 16, 211, 16]);
    line("#4c7682", 2, [251, 11, 265, 20]);
    pen.restore();
  }

  function player(extension) {
    const originX = 166;
    const originY = desk + 25;
    const tipX = Math.round(originX + (217 - originX) * extension);
    const tipY = Math.round(originY + (183 - originY) * extension);

    drawPixel(seatedLeg, 98, desk + 63, 4);
    drawPixel(seatedJacket, 66, desk + 17, 4);
    drawPixel(seatedHead, 89, desk - 26, 3);
    drawPixel(seatedSleeve, 116, desk + 23, 4);
    drawPixel(chairBack, 53, desk + 58, 4);

    if (extension > 0.05) {
      line("#51514f", 10, [originX, originY, tipX, tipY]);
      const coil = [];
      for (let i = 0; i <= 12; i++) {
        const fraction = i / 12;
        coil.push(originX + (tipX - originX) * fraction + (i % 2 ? -4 : 4),
          originY + (tipY - originY) * fraction);
      }
      line("#e4e7d7", 3, coil);
    }
    drawPixel(glove, tipX - 12, tipY - 12, 3);
  }

  function spark(size) {
    pen.save();
    pen.translate(216, 184);
    pen.scale(size, size);
    shape("#2d2034", [0, -24, 6, -11, 19, -17, 14, -4, 28, 0, 12, 7, 17, 19, 4, 13, -4, 24, -9, 11, -22, 14, -15, 2, -27, -5, -12, -9]);
    shape("#ffd269", [0, -19, 5, -8, 15, -13, 10, -3, 22, 0, 9, 5, 13, 14, 3, 10, -4, 19, -7, 8, -17, 11, -11, 1, -21, -4, -9, -6]);
    box(-4, -4, 8, 8, "#fff0ac");
    pen.restore();
  }

  function fillPortrait() {
    pen = bg;
    box(0, 0, width, height, "#f7f5ed");
    const ceiling = snap(Math.min(top - 4, height * 0.31));
    if (ceiling > 6) {
      shape("#e9eae1", [0, 0, 368, 0, 368, ceiling - 5, 325, ceiling + 2, 45, ceiling + 2, 0, ceiling - 5]);
      for (const x of [42, 276]) {
        const y = Math.max(5, Math.round(ceiling * 0.54));
        shape("#c5c9be", [x - 5, y - 4, x + 52, y - 4, x + 58, y + 7, x - 10, y + 7]);
        box(x, y, 48, 3, "#eff0e8");
        box(x + 4, y, 39, 2, "#fffdf0");
      }
      box(0, ceiling - 5, width, 5, "#dadcd0");
      // Ceiling seams follow the angle of the room.
      for (const x of [13, 119, 248, 348]) {
        line("#d2d7cb", 1, [x, 0, Math.round(x * .91 + 17), ceiling - 5]);
      }
    }

    pen.save();
    pen.translate(0, top);
    classroom();
    pen.restore();
    if (top >= 20) {
      const clockY = snap(Math.max(ceiling + 22, (top + ceiling) / 2));
      pen.save();
      pen.translate(182, clockY);
      shape("#727d6f", [-10, -17, 10, -17, 17, -10, 17, 10, 10, 17, -10, 17, -17, 10, -17, -10]);
      shape("#fffdf0", [-9, -14, 9, -14, 14, -9, 14, 9, 9, 14, -9, 14, -14, 9, -14, -9]);
      box(-1, -12, 2, 3, "#a8ae9c");
      box(9, -1, 3, 2, "#a8ae9c");
      box(-1, 9, 2, 3, "#a8ae9c");
      box(-12, -1, 3, 2, "#a8ae9c");
      line("#525e55", 2, [0, -8, 0, 0, 7, 4]);
      pen.restore();
    }
    pen = ctx;
  }

  let pose = { look: "safe", age: Infinity, impact: false, caught: false };
  function render() {
    const { look, age, impact, caught } = pose;
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.drawImage(backdrop, 0, 0);
    ctx.restore();
    pen.save();
    pen.translate(0, top);
    const extension = age < 187 ? Math.max(0, Math.min(1, age / 79, (187 - age) / 97)) : 0;
    professor(look, impact && age >= 88 && age < 158 ? 3 : 0);
    foreground();
    player(extension);
    if (impact && age >= 88 && age < 175) {
      spark(age < 124 ? 1 : 0.67);
      pen.font = '17px Galmuri11, "Apple SD Gothic Neo", "Malgun Gothic", sans-serif';
      pen.fillStyle = "#281d34";
      pen.fillText("콕!", 232, 174);
      pen.fillStyle = "#ffe58b";
      pen.fillText("콕!", 231, 172);
    }
    if (caught) {
      box(0, -top, width, height, "#bb46351a");
      shape("#2d3135", [221, 46, 242, 43, 252, 52, 248, 66, 234, 68, 222, 76, 224, 65, 218, 59]);
      shape("#ffdb83", [224, 49, 241, 46, 248, 53, 245, 63, 233, 64, 226, 70, 228, 63, 221, 58]);
      box(233, 49, 4, 8, "#512d4c");
      box(233, 59, 4, 3, "#512d4c");
    }
    pen.restore();
    screen.drawImage(frameArt, 0, 0, canvas.width, canvas.height);
  }

  function sizeScene() {
    const cssWidth = Math.max(1, stage.clientWidth);
    const cssHeight = Math.max(1, stage.clientHeight);
    const density = Math.min(3, window.devicePixelRatio || 1);
    const pixelWidth = Math.round(cssWidth * density);
    const pixelHeight = Math.round(cssHeight * density);
    if (height && canvas.width === pixelWidth && canvas.height === pixelHeight) return;
    height = snap(Math.max(roomHeight, Math.min(950, cssHeight * width / cssWidth)));
    canvas.width = pixelWidth;
    canvas.height = pixelHeight;
    screen.imageSmoothingEnabled = false;
    frameArt.width = backdrop.width = width / grid;
    frameArt.height = backdrop.height = height / grid;
    ctx.setTransform(1 / grid, 0, 0, 1 / grid, 0, 0);
    bg.setTransform(1 / grid, 0, 0, 1 / grid, 0, 0);
    const foregroundHeight = 166;
    const aisle = Math.min(53, 34 + Math.max(0, Math.round((height - 550) * 0.11)));
    top = snap(Math.max(0, height - foregroundHeight - 205 - aisle));
    desk = snap(Math.max(232, height - top - foregroundHeight));
    stage.style.setProperty("--aim-y", (100 * (top + 184) / height) + "%");
    fillPortrait();
    render();
  }

  function sizeScreen() {
    // Leave the composition alone during pinch zoom, but recalculate when browser bars resize.
    if (viewport && viewport.scale > initialZoom + .025) return;
    const root = document.documentElement;
    const screenWidth = viewport ? Math.min(root.clientWidth || innerWidth, viewport.width) : innerWidth;
    const screenHeight = viewport ? viewport.height : innerHeight;
    if (!screenWidth || !screenHeight) return;
    root.style.setProperty("--screen-width", Math.floor(screenWidth) + "px");
    root.style.setProperty("--screen-height", Math.floor(screenHeight) + "px");
    stage.toggleAttribute("data-compact", inKakaoTalk || screenWidth <= 390 || screenHeight <= 575);
    sizeScene();
  }

  window.drawClassroom = (look, age = Infinity, impact = false, caught = false) => {
    pose = { look, age, impact, caught };
    render();
  };
  sizeScreen();
  if (document.fonts) {
    document.fonts.load("16px Galmuri11", "기말 강의콕!").then(() => {
      fillPortrait();
      render();
    }).catch(() => {});
  }
  window.addEventListener("resize", sizeScreen);
  if (viewport) viewport.addEventListener("resize", sizeScreen);
})();
