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

  function professor(look, recoil) {
    const front = look === "watch";
    const ink = "#2d3135";
    pen.save();
    if (recoil) pen.translate(-recoil, 0);
    shape(ink, [183, 145, 223, 145, 227, 160, 224, 181, 226, 194, 234, 197, 234, 205, 211, 205, 209, 191, 205, 169, 200, 193, 202, 205, 177, 205, 177, 198, 184, 193, 181, 175]);
    shape("#4a515b", [186, 150, 220, 150, 223, 163, 220, 184, 222, 195, 213, 195, 209, 167, 203, 163, 197, 193, 187, 193, 186, 175]);
    box(215, 171, 5, 21, "#818998");
    box(189, 172, 4, 20, "#606978");
    shape("#624739", [184, 196, 197, 196, 198, 202, 180, 202, 180, 199]);
    shape("#624739", [214, 196, 224, 196, 231, 199, 231, 202, 214, 202]);
    shape(ink, [183, 110, 217, 108, 227, 118, 235, 134, 235, 144, 228, 151, 221, 147, 221, 158, 182, 158, 178, 149, 175, 150, 161, 147, 151, 136, 151, 122, 159, 119, 169, 128, 175, 115]);
    shape("#5a7b93", [182, 115, 214, 111, 224, 120, 230, 135, 230, 143, 225, 145, 219, 137, 219, 153, 186, 153, 183, 140, 178, 145, 165, 143, 156, 134, 159, 125, 169, 134, 177, 124]);
    shape("#7c9daf", [182, 117, 210, 115, 216, 122, 211, 135, 208, 147, 191, 148, 188, 133, 179, 132]);
    box(192, 151, 22, 2, "#466277");
    box(224, 141, 6, 6, "#efac83");
    if (front) {
      shape("#f1bf9e", [191, 115, 197, 113, 211, 114, 215, 119, 205, 131, 201, 135]);
      shape("#a95b4d", [204, 120, 209, 123, 207, 142, 203, 146, 199, 141]);
      box(154, 128, 8, 9, "#efac83");
    } else {
      box(150, 119, 9, 13, "#efac83");
      line("#f3e7be", 2, [152, 121, 148, 116]);
    }
    // Head, silver hair and glasses.
    shape(ink, [180, 78, 187, 70, 216, 70, 226, 78, 229, 100, 222, 108, 219, 117, 187, 117, 178, 107, 176, 94]);
    shape("#b7bab4", [182, 80, 190, 74, 215, 74, 222, 81, 225, 98, 220, 106, 185, 109, 180, 101]);
    shape("#e6e6da", [187, 81, 193, 76, 211, 76, 218, 79, 216, 84, 195, 84, 190, 91, 183, 94, 184, 86]);
    if (front) {
      shape("#efac83", [185, 92, 193, 88, 209, 87, 219, 91, 222, 100, 218, 109, 211, 114, 194, 114, 187, 109, 183, 101]);
      box(191, 107, 23, 4, "#f3c4a1");
      const eye = 0;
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
      box(199, 87, 21, 14, "#a0a7a5");
      box(198, 103, 18, 5, "#858d8b");
      box(202, 110, 10, 5, "#e7a484");
    }
    pen.restore();
  }

  function student(x, y, hair, clothes) {
    const dark = "#53594e";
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
    student(-12, sideRow - 43, "#484343", "#838d9a");
    student(329, sideRow - 52, "#565049", "#819388");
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
    const ink = "#30383d";
    const handLift = Math.round(extension * 4);
    const originX = 166;
    const originY = desk + 26 - handLift;
    const tipX = Math.round(originX + 51 * extension);
    const tipY = Math.round(originY + (183 - originY) * extension);

    pen.save();
    pen.translate(0, desk);

    // Trousers and the part of the chair below the desk sit behind the jacket.
    shape(ink, [135, 76, 145, 76, 143, 88, 145, 96, 153, 98, 154, 102, 149, 104, 135, 103, 132, 100, 136, 95, 133, 86]);
    shape("#555b65", [136, 79, 142, 79, 140, 88, 142, 96, 137, 98, 138, 94, 135, 85]);
    shape("#62655c", [136, 98, 143, 98, 150, 100, 150, 102, 137, 101]);
    shape(ink, [76, 63, 111, 58, 125, 62, 140, 65, 148, 73, 146, 91, 137, 94, 132, 83, 110, 84, 87, 92, 74, 86]);
    shape("#555b65", [79, 67, 111, 62, 128, 66, 143, 73, 142, 84, 135, 82, 132, 77, 108, 78, 87, 87, 78, 84]);
    box(67, 86, 4, 20, "#62675f");
    box(112, 86, 4, 18, "#62675f");

    // The student's back leans toward the desk, with a collar around the neck.
    shape(ink, [70, 68, 70, 50, 76, 38, 85, 31, 100, 23, 123, 21, 133, 26, 139, 36, 136, 56, 126, 68, 112, 77, 87, 79, 76, 75]);
    shape("#5b7f98", [74, 66, 74, 51, 80, 40, 87, 34, 102, 27, 123, 25, 131, 29, 135, 37, 132, 54, 123, 65, 111, 73, 89, 75, 78, 71]);
    shape("#82a4ba", [77, 49, 83, 39, 90, 35, 104, 29, 119, 27, 129, 32, 120, 35, 106, 34, 94, 40, 84, 43]);
    line("#4a697f", 2, [86, 51, 84, 59, 88, 67, 104, 69, 116, 65]);

    shape(ink, [101, 21, 101, 11, 107, 7, 126, 10, 128, 24, 123, 29, 111, 33, 102, 29]);
    shape("#c58e71", [104, 21, 104, 13, 109, 10, 124, 13, 125, 23, 120, 27, 111, 29, 105, 27]);
    line("#3e6075", 2, [100, 26, 110, 32, 119, 30, 127, 25]);

    // Rear three-quarter view: the eye and nose sit above the cheek, with the ear behind.
    shape(ink, [96, 13, 93, 4, 94, -5, 100, -15, 112, -21, 126, -20, 137, -13, 141, -4, 140, 3, 144, 9, 140, 13, 139, 20, 134, 25, 125, 28, 112, 25, 101, 23]);
    shape("#e5a985", [100, 12, 98, 3, 100, -6, 108, -13, 123, -16, 134, -10, 138, -3, 137, 4, 141, 9, 137, 12, 136, 19, 132, 23, 124, 25, 111, 22, 103, 20]);
    shape("#373843", [95, 7, 95, -5, 101, -15, 110, -18, 114, -23, 119, -20, 128, -22, 137, -15, 142, -8, 142, -1, 136, -2, 131, 1, 130, 8, 125, 8, 121, 14, 113, 20, 107, 21, 101, 18, 98, 12]);
    shape("#515563", [98, -4, 104, -12, 112, -15, 118, -14, 127, -17, 135, -13, 137, -10, 129, -12, 124, -9, 116, -10, 107, -6, 101, -2]);
    box(125, 9, 5, 7, "#f2b18b");
    box(126, 13, 2, 2, "#b77761");
    box(134, 6, 3, 2, "#493b3d");
    box(134, 17, 3, 1, "#9e6756");

    // Bent sleeve and wrist follow the desk edge as the toy extends.
    line(ink, 15, [123, 35, 137, 45 - handLift, 160, 28 - handLift]);
    line("#789cb5", 10, [123, 35, 137, 45 - handLift, 158, 28 - handLift]);
    line("#a2bdca", 2, [128, 35, 137, 41 - handLift, 153, 30 - handLift]);
    line("#47667c", 3, [153, 25 - handLift, 157, 31 - handLift]);
    shape("#e4a580", [156, 23 - handLift, 162, 20 - handLift, 167, 22 - handLift, 166, 28 - handLift, 160, 31 - handLift, 157, 28 - handLift]);

    // The chair back overlaps the hips and lower back, leaving the shoulder line visible.
    shape(ink, [59, 69, 65, 62, 74, 59, 105, 59, 117, 63, 121, 70, 120, 92, 115, 98, 68, 99, 61, 95]);
    shape("#6a7770", [63, 70, 68, 65, 76, 63, 104, 63, 115, 67, 118, 71, 116, 90, 112, 94, 70, 95, 65, 92]);
    line("#8e9b90", 2, [68, 72, 76, 67, 105, 67, 113, 71]);
    line("#4b5b54", 2, [75, 84, 84, 86, 102, 86, 111, 84]);
    pen.restore();

    // A spring glove on the student's hand, with its coil visible only as it extends.
    if (extension > 0.05) {
      line("#51514f", 11, [originX, originY, tipX, tipY]);
      line("#929488", 7, [originX, originY, tipX, tipY]);
      const coil = [];
      for (let i = 0; i <= 12; i++) {
        const fraction = i / 12;
        coil.push(originX + (tipX - originX) * fraction + (i % 2 ? -4 : 4),
          originY + (tipY - originY) * fraction);
      }
      line("#e4e7d7", 2, coil);
    }
    pen.save();
    pen.translate(tipX, tipY);
    shape(ink, [-11, 2, -14, -6, -9, -14, 4, -16, 12, -11, 15, -2, 10, 8, 5, 11, -9, 10]);
    shape("#d98169", [-8, 1, -10, -5, -7, -11, 4, -13, 9, -9, 11, -2, 7, 5, -4, 7]);
    shape("#f0b092", [-7, -5, -4, -9, 4, -10, 7, -7, 2, -5]);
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
