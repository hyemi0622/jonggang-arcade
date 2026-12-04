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
    box(0, 0, width, roomHeight, "#f7f5ed");
    box(0, 144, width, 25, "#eeeee2");
    box(0, 164, width, 5, "#b0b4a7");
    box(0, 168, width, 1, "#7c8273");
    const floorTop = 169;
    const floorBottom = canvas.height - top;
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
    const ink = "#34383a";
    const originX = 158;
    const originY = desk + 27;
    const tipX = Math.round(originX + 59 * extension);
    const tipY = Math.round(originY + (183 - originY) * extension);

    pen.save();
    pen.translate(0, desk);
    // Short blocks of shade give the hair, sleeve and chair separate silhouettes.
    shape(ink, [61, 94, 63, 65, 72, 56, 108, 55, 128, 61, 136, 72, 133, 90, 118, 99]);
    shape("#4c5669", [66, 91, 67, 69, 77, 62, 108, 60, 127, 66, 131, 74, 128, 86, 117, 94]);
    shape(ink, [62, 62, 62, 43, 66, 34, 74, 29, 89, 24, 105, 23, 115, 27, 123, 33, 127, 46, 122, 66, 95, 73, 72, 71]);
    shape("#5d7e98", [66, 60, 66, 45, 70, 36, 78, 32, 91, 29, 103, 27, 114, 30, 120, 36, 124, 46, 119, 62, 94, 69, 73, 67]);
    shape("#8caabd", [67, 46, 73, 37, 83, 33, 97, 33, 107, 36, 116, 34, 120, 39, 102, 43, 84, 41, 73, 47]);
    shape("#48657d", [73, 49, 77, 46, 82, 52, 83, 63, 96, 65, 116, 60, 116, 65, 94, 70, 72, 68]);
    shape(ink, [86, 17, 85, 6, 90, -7, 100, -12, 112, -11, 121, -6, 125, 2, 124, 15, 121, 20, 119, 29, 110, 35, 94, 32]);
    shape("#e4a17c", [91, 14, 91, 4, 95, -3, 106, -7, 115, -4, 121, 2, 121, 14, 124, 17, 121, 20, 117, 28, 109, 32, 96, 28]);
    shape("#383740", [87, 10, 86, 3, 91, -8, 99, -10, 101, -14, 114, -12, 123, -7, 126, 1, 123, 8, 118, 9, 118, 15, 113, 18, 110, 24, 102, 26, 94, 22, 92, 16]);
    shape("#58565a", [91, 1, 97, -6, 104, -7, 110, -10, 119, -6, 121, -3, 112, -5, 108, -1, 101, -2, 96, 2]);
    box(115, 13, 4, 6, "#f2ad87");
    box(116, 17, 2, 1, "#ad765c");
    box(101, 28, 12, 3, "#ba806b");
    line("#405c71", 2, [94, 32, 104, 35, 116, 30]);

    const elbowY = extension > 0 ? 34 : 39;
    line(ink, 13, [113, 43, 131, elbowY, 153, 30]);
    line("#7a9ab3", 8, [113, 43, 131, elbowY, 152, 30]);
    line("#a1b9cb", 2, [121, 40, 131, elbowY - 2, 147, 31]);
    line("#41627a", 3, [146, 28, 149, 34]);
    box(151, 26, 9, 8, "#edaf87");

    // Chair back overlaps the torso, below the shoulders.
    shape(ink, [57, 69, 62, 61, 73, 57, 109, 57, 121, 61, 125, 69, 124, 94, 119, 102, 67, 103, 60, 97]);
    shape("#68746d", [61, 70, 66, 63, 74, 61, 108, 61, 119, 65, 122, 71, 119, 93, 115, 98, 70, 99, 64, 94]);
    line("#889488", 2, [66, 71, 73, 66, 106, 66, 116, 70]);
    line("#455951", 2, [74, 84, 84, 86, 105, 86, 113, 84]);
    line("#455951", 2, [73, 90, 86, 92, 104, 92, 112, 90]);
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
    const height = canvas.height;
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
    ctx.drawImage(backdrop, 0, 0);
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
      box(0, -top, width, canvas.height, "#bb46351a");
      shape("#2d3135", [221, 46, 242, 43, 252, 52, 248, 66, 234, 68, 222, 76, 224, 65, 218, 59]);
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
    const foregroundHeight = 166;
    const aisle = Math.min(53, 34 + Math.max(0, Math.round((height - 550) * 0.11)));
    top = Math.max(0, height - foregroundHeight - 205 - aisle);
    desk = Math.max(232, height - top - foregroundHeight);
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
  if (document.fonts) {
    document.fonts.load("16px Galmuri11", "기말 강의콕!").then(() => {
      fillPortrait();
      render();
    }).catch(() => {});
  }
  window.addEventListener("resize", sizeScreen);
  if (window.visualViewport) window.visualViewport.addEventListener("resize", sizeScreen);
})();
