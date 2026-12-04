"use strict";

(() => {
  const canvas = document.getElementById("scene");
  const ctx = canvas.getContext("2d");
  const width = canvas.width;
  const stage = document.getElementById("stage");
  const roomHeight = 263;
  let top = 0;
  let desk = 270;
  const backdrop = document.createElement("canvas");
  backdrop.width = width;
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
    box(0, 0, width, roomHeight, "#51436a");
    box(0, 35, width, 7, "#655376");
    box(0, 144, width, 28, "#3d3256");
    box(0, 147, width, 3, "#6a5476");
    shape("#725570", [0, 169, 368, 169, 368, 263, 0, 263]);
    shape("#806179", [19, 172, 343, 172, 368, 262, 0, 262]);
    for (const x of [26, 85, 144, 203, 263, 322]) {
      line("#614861", 1, [x, 172, 184 + (x - 184) * 1.9, 263]);
    }
    for (const y of [178, 189, 205, 230]) box(0, y, 368, 1, "#644963");
    // Window with an evening sky and the campus across the street.
    box(267, 40, 82, 103, "#231d3b");
    box(271, 44, 74, 94, "#a385b4");
    box(275, 48, 66, 85, "#e294a9");
    box(275, 48, 66, 29, "#7a6fa3");
    box(275, 77, 66, 17, "#ad80ab");
    box(275, 94, 66, 21, "#e390a9");
    shape("#ffcc97", [312, 73, 324, 73, 330, 79, 330, 91, 324, 97, 312, 97, 306, 91, 306, 79]);
    box(279, 63, 17, 2, "#aa8bb5");
    box(316, 58, 19, 2, "#aa8bb5");
    shape("#75608c", [275, 116, 284, 116, 284, 106, 295, 106, 295, 113, 305, 113, 305, 120, 317, 120, 317, 108, 332, 108, 332, 115, 341, 115, 341, 133, 275, 133]);
    box(290, 112, 2, 4, "#e3a3ac");
    box(322, 113, 2, 4, "#e3a3ac");
    box(307, 46, 4, 89, "#68567e");
    box(274, 91, 68, 4, "#68567e");
    box(265, 136, 86, 5, "#bc8eaa");
    // Blackboard and chalk.
    box(20, 47, 228, 96, "#2e223c");
    box(22, 44, 223, 95, "#bf997d");
    box(25, 48, 217, 87, "#273e43");
    box(28, 51, 210, 78, "#305258");
    box(28, 51, 210, 4, "#28444c");
    for (const [x, y, w] of [[105, 66, 26], [39, 111, 25], [92, 117, 63], [128, 85, 25], [152, 62, 17]]) {
      box(x, y, w, 2, "#4a676b");
    }
    pen.fillStyle = "#d0dbba";
    pen.font = 'bold 16px "Apple SD Gothic Neo", "Malgun Gothic", sans-serif';
    pen.fillText("기말 강의", 39, 76);
    box(39, 82, 58, 2, "#afbd98");
    line("#97ab9a", 2, [41, 119, 41, 93, 76, 93]);
    line("#bed0a4", 2, [44, 114, 52, 108, 60, 109, 68, 100, 75, 101]);
    for (const [x, y, w] of [[93, 96, 38], [93, 102, 24], [93, 108, 31]]) box(x, y, w, 2, "#78928a");
    box(23, 133, 224, 5, "#8c695d");
    box(100, 130, 11, 3, "#e3d8a6");
    box(120, 130, 15, 3, "#e4a7ad");
    // Lectern and piles of books.
    shape("#2d243b", [12, 145, 89, 145, 86, 157, 80, 161, 80, 206, 21, 206, 21, 160, 12, 157]);
    box(24, 156, 51, 45, "#8d5a55");
    box(28, 161, 42, 32, "#a56d60");
    box(31, 166, 2, 21, "#c18468");
    box(16, 147, 69, 8, "#cd966e");
    box(16, 153, 69, 3, "#8b5757");
    box(31, 141, 26, 6, "#504764");
    box(33, 142, 22, 2, "#e2b5aa");
    box(35, 137, 23, 4, "#718a81");
    line("#201f35", 3, [68, 145, 68, 137, 77, 131, 80, 131]);
    box(77, 129, 8, 4, "#756680");
    // Sunlight across the aisle.
    shape("#c2959145", [328, 166, 348, 166, 332, 243, 246, 243]);
    shape("#e0ad9c29", [303, 170, 316, 170, 261, 244, 229, 244]);
    box(171, 202, 66, 4, "#4e3a54");
    box(178, 200, 54, 8, "#4e3a54");
  }

  function professor(look, recoil) {
    const front = look === "watch";
    const turning = look === "warn";
    const ink = "#281c33";
    pen.save();
    if (recoil) pen.translate(-recoil, 0);
    shape(ink, [183, 145, 223, 145, 227, 160, 224, 181, 226, 194, 234, 197, 234, 205, 211, 205, 209, 191, 205, 169, 200, 193, 202, 205, 177, 205, 177, 198, 184, 193, 181, 175]);
    shape("#514357", [186, 150, 220, 150, 223, 163, 220, 184, 222, 195, 213, 195, 209, 167, 203, 163, 197, 193, 187, 193, 186, 175]);
    box(215, 171, 5, 21, "#82708a");
    box(189, 172, 4, 20, "#6a586f");
    shape("#511f39", [184, 196, 197, 196, 198, 202, 180, 202, 180, 199]);
    shape("#511f39", [214, 196, 224, 196, 231, 199, 231, 202, 214, 202]);
    shape(ink, [183, 110, 217, 108, 227, 118, 235, 134, 235, 144, 228, 151, 221, 147, 221, 158, 182, 158, 178, 149, 175, 150, 161, 147, 151, 136, 151, 122, 159, 119, 169, 128, 175, 115]);
    shape("#ab694f", [182, 115, 214, 111, 224, 120, 230, 135, 230, 143, 225, 145, 219, 137, 219, 153, 186, 153, 183, 140, 178, 145, 165, 143, 156, 134, 159, 125, 169, 134, 177, 124]);
    shape("#d98d63", [182, 117, 210, 115, 216, 122, 211, 135, 208, 147, 191, 148, 188, 133, 179, 132]);
    box(192, 151, 22, 2, "#754656");
    box(224, 141, 6, 6, "#efac83");
    if (front || turning) {
      shape("#f1bf9e", [191, 115, 197, 113, 211, 114, 215, 119, 205, 131, 201, 135]);
      shape("#734466", [204, 120, 209, 123, 207, 142, 203, 146, 199, 141]);
      box(154, 128, 8, 9, "#efac83");
    } else {
      box(150, 119, 9, 13, "#efac83");
      line("#f3e7be", 2, [152, 121, 148, 116]);
    }
    // Head, silver hair and glasses.
    shape(ink, [180, 78, 187, 70, 216, 70, 226, 78, 229, 100, 222, 108, 219, 117, 187, 117, 178, 107, 176, 94]);
    shape("#c3b0c5", [182, 80, 190, 74, 215, 74, 222, 81, 225, 98, 220, 106, 185, 109, 180, 101]);
    shape("#eee1d5", [187, 81, 193, 76, 211, 76, 218, 79, 216, 84, 195, 84, 190, 91, 183, 94, 184, 86]);
    if (front || turning) {
      shape("#efac83", [185, 92, 193, 88, 209, 87, 219, 91, 222, 100, 218, 109, 211, 114, 194, 114, 187, 109, 183, 101]);
      box(191, 107, 23, 4, "#f3c4a1");
      const eye = front ? 0 : -3;
      box(188 + eye, 94, 13, 9, "#493047");
      box(204 + eye, 94, 13, 9, "#493047");
      box(199 + eye, 96, 6, 2, "#493047");
      box(190 + eye, 96, 9, 5, "#f6dfc7");
      box(206 + eye, 96, 9, 5, "#f6dfc7");
      box(194 + eye, 96, 3, 4, ink);
      box(210 + eye, 96, 3, 4, ink);
      box(198, 107, 8, 2, "#873f55");
      if (front) {
        line("#563148", 2, [188, 89, 199, 93]);
        line("#563148", 2, [206, 93, 217, 89]);
      }
    } else {
      box(185, 100, 15, 11, "#edac85");
      box(180, 94, 8, 10, "#e8a27f");
      box(180, 91, 5, 3, "#493047");
      box(199, 87, 21, 14, "#ac96af");
      box(198, 103, 18, 5, "#907f9e");
      box(202, 110, 10, 5, "#e7a484");
    }
    pen.restore();
  }

  function student(x, y, hair, clothes) {
    const dark = "#231a36";
    pen.save();
    pen.translate(x, y);
    shape(dark, [2, 29, 6, 22, 12, 20, 10, 6, 16, 0, 33, 0, 41, 7, 40, 21, 48, 24, 53, 31, 53, 48, 2, 48]);
    shape(clothes, [7, 31, 14, 25, 38, 24, 46, 28, 48, 44, 7, 44]);
    box(18, 20, 17, 8, "#bf8578");
    shape(hair, [13, 7, 18, 3, 32, 3, 38, 8, 37, 19, 31, 23, 19, 22, 14, 17]);
    box(18, 6, 13, 3, "#ffffff20");
    pen.restore();
  }

  function foreground() {
    const sideRow = desk - 47;
    student(-12, sideRow - 43, "#4a3549", "#8281a2");
    student(329, sideRow - 52, "#583e50", "#76698c");
    shape("#362740", [0, sideRow, 37, sideRow, 56, sideRow + 14, 50, sideRow + 26, 0, sideRow + 26]);
    shape("#a07566", [0, sideRow + 3, 35, sideRow + 3, 49, sideRow + 14, 0, sideRow + 14]);
    shape("#372c41", [328, sideRow - 6, 368, sideRow - 6, 368, sideRow + 19, 311, sideRow + 19, 311, sideRow + 7]);
    shape("#aa7a6e", [329, sideRow - 3, 368, sideRow - 3, 368, sideRow + 6, 318, sideRow + 6]);

    // The player's desk sits behind an open aisle.
    pen.save();
    pen.translate(0, desk);
    shape("#30233a", [73, 0, 256, 0, 288, 31, 288, 40, 246, 40, 246, 102, 236, 104, 236, 41, 79, 41, 79, 102, 69, 104, 69, 40, 31, 40, 31, 31]);
    shape("#b88363", [76, 3, 253, 3, 282, 31, 36, 31]);
    shape("#cb966e", [81, 5, 250, 5, 274, 27, 46, 27]);
    box(36, 31, 246, 7, "#79505a");
    line("#dfab7f", 1, [142, 14, 255, 14, 266, 24]);
    shape("#6c4b54", [203, 8, 233, 9, 248, 22, 210, 23, 194, 13]);
    shape("#f7e2ac", [202, 6, 229, 7, 242, 19, 211, 20, 198, 12]);
    line("#ab897e", 1, [206, 10, 227, 11, 233, 16, 211, 16]);
    line("#4c7682", 2, [251, 11, 265, 20]);
    pen.restore();
  }

  function player(extension) {
    const ink = "#262036";
    const originX = 151;
    const originY = desk + 29;
    const tipX = Math.round(originX + 66 * extension);
    const tipY = Math.round(originY + (183 - originY) * extension);

    pen.save();
    pen.translate(0, desk);
    // Chair, striped sweater and a student seen from the back.
    shape(ink, [63, 65, 77, 56, 127, 57, 143, 65, 146, 110, 141, 128, 62, 128]);
    shape("#5c496b", [67, 68, 78, 61, 128, 62, 139, 69, 140, 114, 65, 115]);
    shape(ink, [55, 71, 54, 55, 58, 39, 69, 29, 89, 26, 113, 26, 127, 33, 133, 47, 130, 79, 63, 83]);
    shape("#467b74", [59, 70, 58, 55, 63, 43, 72, 35, 91, 30, 111, 30, 124, 36, 130, 52, 124, 76, 65, 79]);
    shape("#79a89a", [62, 51, 66, 44, 78, 38, 93, 43, 112, 39, 120, 42, 126, 53, 111, 52, 93, 57, 74, 52]);
    shape("#bcd1a6", [64, 54, 78, 58, 93, 62, 111, 57, 126, 54, 126, 58, 112, 61, 93, 67, 78, 63, 63, 59]);
    box(65, 77, 60, 4, "#345664");
    shape(ink, [76, 25, 74, 8, 77, -5, 86, -13, 107, -16, 122, -10, 129, 1, 128, 22, 122, 34, 102, 42, 84, 37]);
    shape("#d59175", [81, 22, 80, 1, 90, -7, 108, -11, 121, -5, 125, 7, 124, 22, 119, 31, 102, 38, 87, 34]);
    shape("#382743", [77, 11, 78, -2, 84, -12, 103, -16, 119, -13, 128, -6, 132, 5, 130, 13, 123, 17, 119, 24, 107, 28, 91, 26, 81, 21]);
    shape("#67465d", [82, -1, 89, -9, 109, -12, 122, -8, 126, -2, 116, -4, 112, 0, 97, 0, 93, 4, 83, 7]);
    box(123, 15, 5, 8, "#efa57f");
    box(121, 22, 4, 4, "#d28273");

    const elbowY = extension > 0 ? 31 : 41;
    line(ink, 13, [114, 47, 132, elbowY, 149, 32]);
    line("#76aa96", 8, [114, 47, 132, elbowY, 147, 32]);
    line("#42364f", 8, [65, 49, 53, 59, 49, 46]);
    box(45, 43, 10, 8, "#d9987c");
    pen.restore();

    // A spring glove on the student's hand, with its coil visible only as it extends.
    if (extension > 0.05) {
      line("#2b213c", 11, [originX, originY, tipX, tipY]);
      line("#796394", 7, [originX, originY, tipX, tipY]);
      const coil = [];
      for (let i = 0; i <= 12; i++) {
        const fraction = i / 12;
        coil.push(originX + (tipX - originX) * fraction + (i % 2 ? -4 : 4),
          originY + (tipY - originY) * fraction);
      }
      line("#e7c8dd", 2, coil);
    }
    pen.save();
    pen.translate(tipX, tipY);
    shape(ink, [-11, 2, -14, -6, -9, -14, 4, -16, 12, -11, 15, -2, 10, 8, 5, 11, -9, 10]);
    shape("#61b6c0", [-8, 1, -10, -5, -7, -11, 4, -13, 9, -9, 11, -2, 7, 5, -4, 7]);
    shape("#ace9d7", [-7, -5, -4, -9, 4, -10, 7, -7, 2, -5]);
    box(-8, 6, 13, 4, "#e4ad79");
    pen.restore();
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
    const height = canvas.height;
    pen = bg;
    box(0, 0, width, height, "#51436a");
    if (top > 6) {
      shape("#392e53", [0, 0, 368, 0, 368, top - 5, 325, top + 2, 45, top + 2, 0, top - 5]);
      for (const x of [42, 276]) {
        const y = Math.max(5, Math.round(top * 0.54));
        shape("#2c243f", [x - 5, y - 4, x + 52, y - 4, x + 58, y + 7, x - 10, y + 7]);
        box(x, y, 48, 3, "#bba3bd");
        box(x + 4, y, 39, 2, "#eed0b9");
      }
      box(0, top - 5, width, 5, "#68527a");
      // Tinted overhead light breaks up the portrait ceiling.
      for (const x of [13, 119, 248, 348]) {
        line("#4c3c60", 1, [x, 0, Math.round(x * .91 + 17), top - 5]);
      }
    }

    pen.save();
    pen.translate(0, top);
    classroom();
    const depth = height - top - roomHeight;
    if (depth > 0) {
      shape("#644964", [0, 262, 368, 262, 368, roomHeight + depth, 0, roomHeight + depth]);
      shape("#775770", [128, 262, 277, 262, 251, roomHeight + depth, 158, roomHeight + depth]);
      for (const x of [138, 181, 223, 267]) {
        line("#60455e", 1, [x, 262, 203 + (x - 203) * 1.25, roomHeight + depth]);
      }
      for (let y = 279; y < roomHeight + depth; y += 25) box(0, y, width, 1, "#583e59");

    }
    pen.restore();
    pen = ctx;
  }

  let pose = { look: "safe", age: Infinity, impact: false, caught: false };
  function render() {
    const { look, age, impact, caught } = pose;
    ctx.drawImage(backdrop, 0, 0);
    pen.save();
    pen.translate(0, top);
    const extension = age < 187 ? Math.max(0, Math.min(1, age / 79, (187 - age) / 97)) : 0;
    professor(look, impact && age >= 88 && age < 158 ? 3 : 0);
    foreground();
    player(extension);
    if (impact && age >= 88 && age < 175) {
      spark(age < 124 ? 1 : 0.67);
      pen.font = '900 17px "Apple SD Gothic Neo", "Malgun Gothic", sans-serif';
      pen.fillStyle = "#281d34";
      pen.fillText("콕!", 232, 174);
      pen.fillStyle = "#ffe58b";
      pen.fillText("콕!", 231, 172);
    }
    if (caught) {
      box(0, -top, width, canvas.height, "#ff41602a");
      shape("#281c33", [221, 46, 242, 43, 252, 52, 248, 66, 234, 68, 222, 76, 224, 65, 218, 59]);
      shape("#ffdb83", [224, 49, 241, 46, 248, 53, 245, 63, 233, 64, 226, 70, 228, 63, 221, 58]);
      box(233, 49, 4, 8, "#512d4c");
      box(233, 59, 4, 3, "#512d4c");
    }
    pen.restore();
  }

  function sizeScene() {
    const height = Math.max(roomHeight, Math.min(950, Math.round(stage.clientHeight * width / Math.max(1, stage.clientWidth))));
    if (height === backdrop.height && backdrop.dataset.ready) return;
    canvas.height = height;
    backdrop.height = height;
    backdrop.dataset.ready = "yes";
    top = Math.min(182, Math.round((height - roomHeight) * 0.48));
    desk = Math.max(232, height - top - 134);
    stage.style.setProperty("--aim-y", (100 * (top + 184) / height) + "%");
    fillPortrait();
    render();
  }

  function sizeScreen() {
    const height = window.visualViewport ? window.visualViewport.height : window.innerHeight;
    document.documentElement.style.setProperty("--screen-height", Math.floor(height) + "px");
    sizeScene();
  }

  window.drawClassroom = (look, age = Infinity, impact = false, caught = false) => {
    pose = { look, age, impact, caught };
    render();
  };
  sizeScreen();
  window.addEventListener("resize", sizeScreen);
  if (window.visualViewport) window.visualViewport.addEventListener("resize", sizeScreen);
})();
