"use strict";

(() => {
  const canvas = document.getElementById("scene");
  const ctx = canvas.getContext("2d");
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

  function box(x, y, w, h, color) {
    pen.fillStyle = color;
    pen.fillRect(x, y, w, h);
  }

  function shape(color, points) {
    pen.fillStyle = color;
    pen.beginPath();
    pen.moveTo(points[0], points[1]);
    for (let i = 2; i < points.length; i += 2) pen.lineTo(points[i], points[i + 1]);
    pen.closePath();
    pen.fill();
  }

  function line(color, size, points) {
    pen.strokeStyle = color;
    pen.lineWidth = size;
    pen.beginPath();
    pen.moveTo(points[0], points[1]);
    for (let i = 2; i < points.length; i += 2) pen.lineTo(points[i], points[i + 1]);
    pen.stroke();
  }

  function classroom() {
    box(0, 0, width, roomHeight, "#f7f5ed");
    box(0, 144, width, 25, "#eeeee2");
    box(0, 164, width, 5, "#b0b4a7");
    box(0, 168, width, 1, "#7c8273");
    const floorTop = 169;
    const floorBottom = height - top;
    box(0, floorTop, width, floorBottom - floorTop, "#d4cbbb");
    for (const x of [26, 85, 144, 203, 263, 322]) {
      const slope = (x - 184) / 106;
      line("#bfb5a3", 1, [x, floorTop, x + (floorBottom - floorTop) * slope, floorBottom]);
    }
    let spacing = 6;
    for (let y = floorTop + spacing; y < floorBottom; y += spacing) {
      box(0, y, width, 1, "#bfb5a3");
      spacing = Math.round(spacing * 1.28);
    }
    // Tall lecture-room windows with the campus across the courtyard.
    box(267, 40, 82, 103, "#7e897c");
    box(271, 44, 74, 94, "#e8ecdf");
    box(275, 48, 66, 85, "#d6e8e5");
    box(275, 48, 66, 29, "#a6d2df");
    box(275, 77, 66, 17, "#badfeb");
    box(275, 94, 66, 21, "#d1e8e6");
    shape("#fff1b9", [312, 73, 324, 73, 330, 79, 330, 91, 324, 97, 312, 97, 306, 91, 306, 79]);
    box(279, 63, 17, 2, "#e0eff0");
    box(316, 58, 19, 2, "#e0eff0");
    shape("#92a89b", [275, 116, 284, 116, 284, 106, 295, 106, 295, 113, 305, 113, 305, 120, 317, 120, 317, 108, 332, 108, 332, 115, 341, 115, 341, 133, 275, 133]);
    box(290, 112, 2, 4, "#e6edda");
    box(322, 113, 2, 4, "#e6edda");
    box(307, 46, 4, 89, "#adb7aa");
    box(274, 91, 68, 4, "#adb7aa");
    box(265, 136, 86, 5, "#788573");
    // Blackboard and chalk.
    box(20, 47, 228, 96, "#8f8d7c");
    box(22, 44, 223, 95, "#d2cdc0");
    box(25, 48, 217, 87, "#2f4d41");
    box(28, 51, 210, 78, "#476859");
    box(28, 51, 210, 4, "#355749");
    for (const [x, y, w] of [[105, 66, 26], [39, 111, 25], [92, 117, 63], [128, 85, 25], [152, 62, 17]]) {
      box(x, y, w, 2, "#567567");
    }
    pen.fillStyle = "#eee9ca";
    pen.font = '16px Galmuri11, "Apple SD Gothic Neo", "Malgun Gothic", sans-serif';
    pen.fillText("기말 강의", 39, 76);
    line("#e9dcb6", 1, [39, 84, 56, 82, 73, 83, 98, 81]);
    line("#d6d9b9", 1, [116, 73, 119, 67, 123, 80, 128, 66, 132, 77, 139, 75]);
    line("#c8d6bc", 1, [146, 98, 151, 93, 158, 93, 152, 109, 146, 112, 142, 110]);
    line("#c8d6bc", 1, [142, 103, 162, 102]);
    line("#e9dcb6", 1, [130, 116, 140, 114, 151, 117, 163, 115]);
    line("#c4d5b9", 2, [41, 119, 41, 93, 76, 93]);
    line("#f0e4a7", 2, [44, 114, 52, 108, 60, 109, 68, 100, 75, 101]);
    for (const [x, y, w] of [[93, 96, 38], [93, 102, 24], [93, 108, 31]]) box(x, y, w, 2, "#91b09a");
    box(23, 133, 224, 5, "#a5a69a");
    box(100, 130, 11, 3, "#e3d8a6");
    box(120, 130, 15, 3, "#e5b7aa");
    // Lectern and piles of books.
    shape("#6e6858", [12, 145, 89, 145, 86, 157, 80, 161, 80, 206, 21, 206, 21, 160, 12, 157]);
    box(24, 156, 51, 45, "#996e50");
    box(28, 161, 42, 32, "#be9265");
    box(31, 166, 2, 21, "#d5ae7d");
    box(16, 147, 69, 8, "#e4bd8c");
    box(16, 153, 69, 3, "#a48460");
    box(31, 141, 26, 6, "#696e60");
    box(33, 142, 22, 2, "#dbd1b6");
    box(35, 137, 23, 4, "#829786");
    line("#4e564c", 3, [68, 145, 68, 137, 77, 131, 80, 131]);
    box(77, 129, 8, 4, "#697667");
    // Sunlight across the aisle.
    shape("#fff7d878", [328, 166, 348, 166, 332, 243, 246, 243]);
    shape("#fff6db54", [303, 170, 316, 170, 261, 244, 229, 244]);
    box(171, 202, 66, 4, "#8e887969");
    box(178, 200, 54, 8, "#8e887969");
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
    pen.drawImage(tile, x, y, tile.width * size, tile.height * size);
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
    const sideRow = desk - 47;
    student(-12, sideRow - 43);
    student(329, sideRow - 52);
    shape("#716658", [0, sideRow, 37, sideRow, 56, sideRow + 14, 50, sideRow + 26, 0, sideRow + 26]);
    shape("#d5ab7d", [0, sideRow + 3, 35, sideRow + 3, 49, sideRow + 14, 0, sideRow + 14]);
    shape("#77715c", [328, sideRow - 6, 368, sideRow - 6, 368, sideRow + 19, 311, sideRow + 19, 311, sideRow + 7]);
    shape("#d9b080", [329, sideRow - 3, 368, sideRow - 3, 368, sideRow + 6, 318, sideRow + 6]);

    // The player's desk sits behind an open aisle.
    pen.save();
    pen.translate(0, desk);
    shape("#6c6b5e", [73, 0, 256, 0, 288, 31, 288, 40, 246, 40, 246, 102, 236, 104, 236, 41, 79, 41, 79, 102, 69, 104, 69, 40, 31, 40, 31, 31]);
    shape("#c7996b", [76, 3, 253, 3, 282, 31, 36, 31]);
    shape("#e0be92", [81, 5, 250, 5, 274, 27, 46, 27]);
    box(36, 31, 246, 7, "#a38465");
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
    const ceiling = Math.min(top - 3, Math.round(height * 0.31));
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
      const clockY = Math.max(ceiling + 22, Math.round((top + ceiling) / 2));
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
    ctx.drawImage(backdrop, 0, 0, width, height);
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
  }

  function sizeScene() {
    const cssWidth = Math.max(1, stage.clientWidth);
    const cssHeight = Math.max(1, stage.clientHeight);
    const density = Math.min(3, window.devicePixelRatio || 1);
    const pixelWidth = Math.round(cssWidth * density);
    const pixelHeight = Math.round(cssHeight * density);
    if (height && canvas.width === pixelWidth && canvas.height === pixelHeight) return;
    height = Math.max(roomHeight, Math.min(950, Math.round(cssHeight * width / cssWidth)));
    canvas.width = backdrop.width = pixelWidth;
    canvas.height = backdrop.height = pixelHeight;
    ctx.setTransform(pixelWidth / width, 0, 0, pixelHeight / height, 0, 0);
    bg.setTransform(pixelWidth / width, 0, 0, pixelHeight / height, 0, 0);
    const foregroundHeight = 166;
    const aisle = Math.min(53, 34 + Math.max(0, Math.round((height - 550) * 0.11)));
    top = Math.max(0, height - foregroundHeight - 205 - aisle);
    desk = Math.max(232, height - top - foregroundHeight);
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
