const chapterLessons = [
  "Trước khi tính, ghi cơ số và đơn vị bên cạnh mỗi dữ kiện. Một mẫu bit có thể có nhiều cách đọc.",
  "Đọc từ phải sang trái với trọng số 1, b, b²… trong cơ số b. Với bù hai n bit, nếu bit cao là 1 thì lấy giá trị không dấu trừ 2ⁿ.",
  "Để kiểm chứng một đẳng thức, lập bảng chân trị cho cả hai vế. Chỉ cần tìm một hàng khác nhau là đủ bác bỏ. Thực hiện phủ định trước AND, rồi đến OR nếu không có ngoặc.",
  "Thử đủ bốn cặp 00, 01, 10, 11. Dấu tròn nhỏ ở đầu ra ký hiệu đảo. Nối hai đầu NAND vào cùng A sẽ tạo NOT A.",
  "Vẽ các cột theo thứ tự Gray 00, 01, 11, 10. Khi tìm tổng các tích, phủ các ô 1 bằng nhóm chữ nhật lớn hợp lệ. Nhóm 2ᵏ ô loại k biến thay đổi. Hai mép đối diện cũng có thể kề nhau.",
  "Cố định các đầu vào rồi chờ mạch ổn định. Mạch tổ hợp phải cho cùng một kết quả bất kể trước đó bạn đã nhập gì. Với bộ cộng, tính tổng số học rồi tách bit thấp và bit nhớ.",
  "Tách giá trị trước cạnh clock và sau cạnh clock. D lấy mẫu tại cạnh kích hoạt, T quyết định có đảo không. Latch nhạy mức có thể theo đầu vào suốt lúc cho phép.",
  "Khi lưu một phép tính, bàn phím gửi dữ liệu, CPU chạy lệnh trên toán hạng trong thanh ghi, RAM giữ vùng làm việc và ổ đĩa giữ tệp sau khi tắt máy.",
  "So cùng một công việc. CPU time = số lệnh × CPI / tần số. Tăng tốc = thời gian cũ / thời gian mới. Đợi I/O có thể làm thời gian trên đồng hồ dài hơn CPU time.",
  "Đọc lệnh theo ba câu hỏi. Nguồn ở đâu? Kết quả đi đâu? PC có đổi hướng không? Một word MIPS32 dài 4 byte. Thanh ghi $zero luôn đọc ra 0.",
  "ISA quy định những gì phần mềm có thể quan sát. MIPS32 cổ điển dùng lệnh 32 bit, sáu bit đầu là opcode. R có trường funct, I có hằng 16 bit, J có trường đích 26 bit.",
  "Lần theo nơi nhận kết quả trước. Ghi thanh ghi cần RegWrite. Ghi RAM cần MemWrite. Với lw, ALU chỉ tính địa chỉ và chính dữ liệu đọc từ RAM mới đi qua MUX ghi trả.",
  "Với k tầng cân bằng, n lệnh, s nhịp chờ và pipeline ban đầu rỗng, thời gian là (k+n−1+s) × chu kỳ. Chu kỳ tối thiểu do tầng chậm nhất và phụ phí thanh ghi quyết định.",
  "Số block = phần nguyên của địa chỉ byte chia kích thước block. Tập = số block mod số tập. Tag phân biệt các block chung tập. Phải kiểm tra cả bit hợp lệ.",
  "MMU dịch số trang thành số khung, giữ nguyên độ dời. TLB miss có thể giải quyết bằng tra bảng trang. Khi trang hợp lệ chưa hiện diện, hệ điều hành có thể phải nạp trang rồi thử lại.",
];
function lesson(q) {
  if (q.id.startsWith("mux"))
    return "Hãy tách đường dữ liệu khỏi dây chọn. MUX chọn nguồn, DEMUX chọn đích, encoder tạo mã vị trí, decoder bật đường ứng với mã.";
  if (q.c === 14 && /bus|xuất/i.test(q.t))
    return "Xét chiều của dữ liệu từ phía máy tính. Bus địa chỉ chỉ vị trí, bus dữ liệu mang nội dung và bus điều khiển báo thao tác cần làm.";
  if (q.id.startsWith("isaexp"))
    return "Hãy hình dung cây mã. Khi một tiền tố đã dùng cho lệnh hai địa chỉ, toàn bộ nhánh con của nó dành cho toán hạng. Khi mở rộng tiền tố, 4 bit tiếp theo mới có thể phân biệt 16 mã thao tác khác nhau.";
  return chapterLessons[q.c];
}
function practiceCircuit(el, q, show, flow, btn) {
  if (q.id.startsWith("latch")) {
    const id = Number(q.id.slice(5)),
      shift = id >= 5,
      mod = [0, 10, 10, 8, 5, 8, 16][id];
    let v = id === 6 ? 13 : 0;
    function draw() {
      show(
        shift
          ? "Dịch phải · chọn bit đưa vào bên trái"
          : "Bộ đếm modulo " + mod,
        flow([bits(v, Math.ceil(Math.log2(mod))), String(v)]) +
          (shift
            ? btn("0", "Đưa 0 vào") + btn("1", "Đưa 1 vào")
            : btn("prev", "− 1") + btn("next", "+ 1")) +
          btn("reset", "Đặt lại"),
        (k) => {
          v =
            k === "reset"
              ? id === 6
                ? 13
                : 0
              : shift
                ? (v >> 1) + (Number(k) * mod) / 2
                : (v + mod + (k === "next" ? 1 : -1)) % mod;
          draw();
        },
      );
    }
    draw();
  } else if (q.id.startsWith("combex")) {
    let v = 0;
    function draw() {
      let a = v >> 2,
        b = (v >> 1) & 1,
        c = v & 1;
      show(
        "Đổi từng bit để kiểm tra đầu ra",
        q.id === "combex3"
          ? [3, 2, 1, 0]
              .map((i) => btn(i, (v >> i) & 1, v & (1 << i)))
              .join("") + flow([v, v < 10 ? "BCD hợp lệ" : "Ngoài 0–9"])
          : [2, 1, 0]
              .map((i) =>
                btn(i, "CBA"[i] + " = " + ((v >> i) & 1), v & (1 << i)),
              )
              .join("") +
              flow([
                "Y = " + (q.id === "combex1" ? a & (1 - b) & c : a | (b ^ c)),
              ]),
        (i) => {
          v ^= 1 << i;
          draw();
        },
      );
    }
    draw();
  } else if (q.id.startsWith("base") || q.id.startsWith("digits")) {
    show(
      "Nhập một số nguyên thập phân để so sánh các cách viết",
      '<label>Số <input type="number" value="12" min="0" max="99999999"></label><output></output>',
    );
    const field = el.querySelector("input"),
      answer = el.querySelector("output");
    field.oninput = () => {
      const v = field.valueAsNumber;
      if (!Number.isInteger(v) || v < 0 || v > 99999999) {
        answer.textContent = "Chọn số từ 0 đến 99 999 999.";
        return;
      }
      answer.innerHTML =
        flow([
          v.toString(2) + "₂",
          v.toString(8) + "₈",
          v.toString(16).toUpperCase() + "₁₆",
        ]) +
        "BCD " +
        Array.from(String(v), (d) => bits(+d, 4)).join(" ");
    };
    field.oninput();
  }
}
function midExample(q) {
  return [
    "",
    "Cùng 11111111, đọc không dấu là 255, đọc bù hai 8 bit là 255 − 256 = −1.",
    "Cho A=0, B=1. Khi đó A+AB=0 còn A+B=1. Bỏ nhầm chữ A trong tích sẽ bật đèn ngoài ý muốn.",
    "Hai công tắc đều bật thì AND cho 1, XOR cho 0. Nếu dùng XOR thay AND, đèn sẽ tắt đúng lúc bạn muốn bật.",
    "Ghép 001 và 101. Chỉ A thay đổi, còn B=0 và C=1 nên nhóm biểu diễn B′C.",
    "Hai bit 1 cộng thành 10₂. Nếu bỏ dây nhớ thì chỉ còn 0, mất hẳn giá trị 2.",
    "Giữ T=1 rồi bấm hai nhịp, Q đi từ 0 qua 1 rồi về 0. Đổi T về 0 để giữ nguyên Q.",
  ][q.c];
}
const bits = (v, n) => v.toString(2).padStart(n, "0");
const gates = {
  AND: (a, b) => a & b,
  OR: (a, b) => a | b,
  XOR: (a, b) => a ^ b,
  NAND: (a, b) => 1 - (a & b),
  NOR: (a, b) => 1 - (a | b),
  XNOR: (a, b) => 1 - (a ^ b),
  NOT: (a) => 1 - a,
};
function mountLab(el, q) {
  let c = q.c,
    n = Number(q.id.split("-")[1]),
    mux = q.id.startsWith("mux") || (c === 5 && n > 10 && n < 19),
    gate = q.t.match(/\b(XNOR|NAND|XOR|NOR|AND|NOT|OR)\b/)?.[0] || "AND";
  function show(title, body, action) {
    el.innerHTML = `<small>Thử trực tiếp · ${title}</small><div class="board">${body}</div>`;
    el.querySelectorAll("[data-lab]").forEach(
      (b) => (b.onclick = () => action(b.dataset.lab)),
    );
  }
  const btn = (k, t, lit = false) =>
    `<button data-lab="${k}" class="${lit ? "lit" : ""}">${t}</button>`;
  const flow = (arr) =>
    `<div class="flow">${arr.map((x) => `<b>${x}</b>`).join(" → ")}</div>`;
  const range = (title, fields, calc) => {
    show(
      title,
      fields
        .map(
          ([l, x, max, min = 1]) =>
            `<label>${l} <input type="range" min="${min}" max="${max}" value="${x}"><b></b></label>`,
        )
        .join("") + "<output></output>",
    );
    let inputs = [...el.querySelectorAll("input")];
    function update() {
      el.querySelector("output").innerHTML = calc(
        ...inputs.map((i) => +(i.nextElementSibling.textContent = i.value)),
      );
    }
    inputs.forEach((i) => (i.oninput = update));
    update();
  };
  if (/^(latch|combex|base|digits)/.test(q.id))
    return practiceCircuit(el,q,show,flow,btn);
  if (q.id.startsWith("isaexp"))
    range(
      "Lệnh 11 bit, mỗi địa chỉ 4 bit",
      [["Số mã hai địa chỉ", 4, 7]],
      (x) =>
        flow([
          x + " mã ngắn",
          (8 - x) * 16 + " mã dài",
          x + (8 - x) * 16 + " mã tất cả",
        ]),
    );
  else if (q.id.startsWith("trace")) {
    let lines = [null, null, null, null],
      i = 0,
      hits = 0,
      log = [];
    function draw() {
      show(
        "Cache trực tiếp · mỗi khối 8 byte",
        flow(lines.map((v, j) => j + " · " + (v === null ? "—" : "B" + v))) +
          "<p>" +
          log.join(" · ") +
          "</p>" +
          btn(
            "next",
            i === 7
              ? "Làm lại"
              : "Đọc địa chỉ " + [20, 16, 0, 4, 52, 16, 20][i],
          ) +
          ` Trúng ${hits}/${i}`,
        () => {
          if (i === 7) {
            lines.fill(null);
            i = hits = 0;
            log = [];
          } else {
            let addr = [20, 16, 0, 4, 52, 16, 20][i++],
              b = addr >> 3,
              hit = lines[b % 4] === b;
            lines[b % 4] = b;
            hits += +hit;
            log.push(addr + (hit ? " hit" : " miss"));
          }
          draw();
        },
      );
    }
    draw();
  } else if (q.id === "cache18")
    range(
      "AMAT · thời gian kiểm tra cộng chi phí trượt",
      [
        ["Cache (ns)", 2, 10],
        ["Hit (%)", 90, 100, 0],
        ["Phạt (ns)", 50, 100],
      ],
      (t, h, p) => `Trung bình ${(t + ((100 - h) * p) / 100).toFixed(2)} ns`,
    );
  else if (q.id === "fmt2" || q.id === "fmt3" || q.id === "fmt5")
    range(
      "Nhánh tương đối · lấy mốc PC + 4",
      [
        ["PC (word)", 25, 100],
        ["Offset", 3, 20, -20],
      ],
      (pc, d) =>
        flow([
          "PC = " + pc * 4,
          "Đi tiếp " + (pc * 4 + 4),
          "Nếu nhảy " + ((pc * 4 + 4 + d * 4) >>> 0),
        ]),
    );
  else if (mux && /DEMUX|decoder|encoder/i.test(q.t) && q.id !== "mux20") {
    let s = 1,
      v = 1;
    function draw() {
      let split = /DEMUX/i.test(q.t),
        enc = !split && /encoder/i.test(q.t);
      show(
        split ? "DEMUX 1 → 4" : enc ? "Encoder 4 → 2" : "Decoder 2 → 4",
        [0, 1, 2, 3]
          .map((i) => btn(i, enc ? "I" + i : bits(i, 2), i === s))
          .join("") +
          (split ? btn("data", "D = " + v, v) : "") +
          flow(
            enc
              ? ["I" + s + " bật", bits(s, 2)]
              : [0, 1, 2, 3].map((i) => `Y${i} = ${i === s ? v : 0}`),
          ),
        (k) => {
          if (k === "data") v ^= 1;
          else s = +k;
          draw();
        },
      );
    }
    draw();
  } else if (mux) {
    let s = 2,
      v = [1, 0, 1, 0];
    function draw() {
      show(
        "MUX 4 → 1 · bấm đổi dữ liệu hoặc chọn kênh",
        v.map((x, i) => btn(i, `I${i} = ${x}`, x)).join("") +
          "<br>" +
          [0, 1, 2, 3].map((i) => btn("s" + i, bits(i, 2), s === i)).join("") +
          flow(["S = " + bits(s, 2), "I" + s, "Y = " + v[s]]),
        (k) => {
          if (k.startsWith("s")) s = +k[1];
          else v[k] ^= 1;
          draw();
        },
      );
    }
    draw();
  } else if (c <= 1) {
    let v = 10;
    function draw() {
      show(
        "Bật từng bit để đổi số",
        Array.from({ length: 8 }, (_, i) =>
          btn(7 - i, (v >> (7 - i)) & 1, v & (1 << (7 - i))),
        ).join("") +
          flow([
            v + "₁₀",
            v.toString(8) + "₈",
            v.toString(16).toUpperCase() + "₁₆",
          ]) +
          "Bù hai 8 bit = " +
          (v > 127 ? v - 256 : v),
        (i) => {
          v ^= 1 << i;
          draw();
        },
      );
    }
    draw();
  } else if (c === 2 || c === 3 || c === 5 || c === 6) {
    let a = 1,
      b = 0,
      cin = 0,
      state = 0,
      ff = "T";
    function draw() {
      let total = a + b + cin;
      let controls =
        c === 6
          ? ["T", "D", "JK"].map((g) => btn(g, g, ff === g)).join("")
          : c === 5
            ? ""
            : Object.keys(gates)
                .map((g) => btn(g, g, gate === g))
                .join("");
      let aName = c === 6 ? (ff === "JK" ? "J" : ff) : "A",
        bName = c === 6 ? "K" : "B";
      let wires =
        btn("a", aName + " = " + a, a) +
        ((c === 6 && ff !== "JK") || (c < 5 && gate === "NOT")
          ? ""
          : btn("b", bName + " = " + b, b));
      let rest =
        c === 6
          ? btn("tick", "↑ Clock") + flow([ff, "Q = " + state])
          : c === 5
            ? btn("carry", "Cin = " + cin, cin) +
              flow([
                "Full Adder",
                "Sum = " + (total % 2),
                "Carry = " + (total >> 1),
              ])
            : flow([gate, "Y = " + gates[gate](a, b)]);
      show(
        c === 6
          ? "Chọn flip-flop, đổi đầu vào rồi bấm Clock"
          : c === 5
            ? "Cộng hai bit và bit nhớ"
            : "Chọn cổng và bật công tắc",
        controls + "<br>" + wires + rest,
        (k) => {
          if (k === "a") a ^= 1;
          else if (k === "b") b ^= 1;
          else if (k === "carry") cin ^= 1;
          else if (k === "tick")
            state = ff === "T" ? state ^ a : ff === "D" ? a : state ? 1 - b : a;
          else if (c === 6) ff = k;
          else gate = k;
          draw();
        },
      );
    }
    draw();
  } else if (c === 4) {
    let set = new Set([1, 3, 5, 7]);
    function draw() {
      show(
        "K-map 3 biến · bấm ô để đổi minterm",
        '<div class="kmap"><b>A / BC</b><b>00</b><b>01</b><b>11</b><b>10</b>' +
          [0, 1]
            .map(
              (a) =>
                `<b>${a}</b>` +
                [0, 1, 3, 2]
                  .map((v) =>
                    btn(
                      a * 4 + v,
                      "m" + (a * 4 + v) + " · " + Number(set.has(a * 4 + v)),
                      set.has(a * 4 + v),
                    ),
                  )
                  .join(""),
            )
            .join("") +
          "</div>Σm(" +
          [...set].sort().join(", ") +
          ")",
        (k) => {
          if (set.has(+k)) set.delete(+k);
          else set.add(+k);
          draw();
        },
      );
    }
    draw();
  } else if (c === 7 || (c === 14 && /bus|xuất/i.test(q.t))) {
    let i = 0;
    const steps = [
      "Bàn phím gửi thao tác nhập",
      "RAM giữ vùng dữ liệu đang làm việc",
      "CPU xử lý giá trị trong thanh ghi",
      "Màn hình hiển thị kết quả",
      "SSD giữ bản lưu khi tắt nguồn",
    ];
    function draw() {
      show(
        "Theo dấu một phép tính được lưu",
        flow(
          ["Nhập", "RAM", "CPU", "Xuất", "Lưu"].map((v, j) =>
            i === j ? `<em>${v}</em>` : v,
          ),
        ) +
          steps[i] +
          "<br>" +
          btn("next", "Bước tiếp →"),
        () => {
          i = (i + 1) % 5;
          draw();
        },
      );
    }
    draw();
  } else if (c === 8) {
    if (q.id === "calc4")
      range(
        "Amdahl",
        [
          ["Phần cải thiện (%)", 80, 100, 0],
          ["Tăng tốc phần đó", 4, 16],
        ],
        (p, s) =>
          "Tăng tốc tổng ≈ " + (100 / (100 - p + p / s)).toFixed(2) + " lần",
      );
    else
      range(
        "Thời gian CPU",
        [
          ["Triệu lệnh", 600, 1000],
          ["CPI", 2, 6],
          ["GHz", 3, 6],
        ],
        (ic, cpi, f) =>
          `${ic} × ${cpi} / ${f} ≈ ${((ic * cpi) / f).toFixed(2)} ms · chu kỳ ${(1 / f).toFixed(3)} ns`,
      );
  } else if (c === 9 && !q.id.startsWith("fmt")) {
    let a = 5,
      b = 3,
      op = "add";
    function draw() {
      show(
        "Thử lệnh trên hai thanh ghi",
        ["add", "sub", "and", "or", "slt", "beq"]
          .map((v) => btn(v, v, v === op))
          .join("") +
          "<br>" +
          btn("a", "$t1 = " + a) +
          btn("b", "$t2 = " + b) +
          flow([
            op,
            op === "beq"
              ? a === b
                ? "Lấy nhánh"
                : "Đi tiếp"
              : "$t0 = " +
                {
                  add: a + b,
                  sub: a - b,
                  and: a & b,
                  or: a | b,
                  slt: +(a < b),
                }[op],
          ]) +
          '<button data-tool="mars">Mở MARS mini ↗</button>',
        (k) => {
          if (k === "a") a = (a + 1) % 10;
          else if (k === "b") b = (b + 1) % 10;
          else op = k;
          draw();
        },
      );
    }
    draw();
  } else if (c === 10 || c === 9) {
    let mode = "I";
    function draw() {
      show(
        "Đổi định dạng · mỗi lệnh 32 bit",
        ["R", "I", "J"].map((x) => btn(x, x, x === mode)).join("") +
          flow(
            {
              R: ["op 6", "rs 5", "rt 5", "rd 5", "shamt 5", "funct 6"],
              I: ["op 6", "rs 5", "rt 5", "imm 16"],
              J: ["op 6", "target 26"],
            }[mode],
          ),
        (k) => {
          mode = k;
          draw();
        },
      );
    }
    draw();
  } else if (c === 11) {
    let ins = "lw";
    function draw() {
      show(
        "Đường dữ liệu · chọn lệnh",
        ["add", "lw", "sw", "beq"].map((x) => btn(x, x, x === ins)).join("") +
          flow(
            {
              add: ["rs, rt", "ALU", "rd"],
              lw: ["rs + offset", "RAM", "rt"],
              sw: ["rt", "RAM[rs + offset]"],
              beq: ["rs − rt", "Zero?", "Chọn PC"],
            }[ins],
          ) +
          `RegWrite = ${+["add", "lw"].includes(ins)} · MemRead = ${+(ins === "lw")} · MemWrite = ${+(ins === "sw")}`,
        (k) => {
          ins = k;
          draw();
        },
      );
    }
    draw();
  } else if (c === 12) {
    let t = 5;
    function draw() {
      show(
        "Pipeline 5 tầng · 5 lệnh không stall",
        `<small>Nhịp ${t} / 9</small>` +
          Array.from(
            { length: 5 },
            (_, i) =>
              `<div class="stages">L${i + 1} ${["IF", "ID", "EX", "MEM", "WB"].map((s, j) => `<span class="${t === i + j + 1 ? "lit" : ""}">${s}</span>`).join("")}</div>`,
          ).join("") +
          btn("prev", "←") +
          btn("next", "Nhịp tiếp →") +
          ` Đã xong ${Math.max(0, t - 4)} lệnh`,
        (k) => {
          t = ((t + (k === "prev" ? 7 : 0)) % 9) + 1;
          draw();
        },
      );
    }
    draw();
  } else if (c === 13) {
    let lines = [null, null, null, null],
      msg = "Bấm block 1 hai lần rồi thử block 5.",
      hits = 0,
      count = 0;
    function draw() {
      show(
        "Cache trực tiếp · 4 dòng",
        Array.from({ length: 8 }, (_, i) => btn(i, "B" + i)).join("") +
          flow(lines.map((x, i) => i + " · " + (x === null ? "—" : "B" + x))) +
          msg +
          ` Trúng ${hits}/${count}.`,
        (k) => {
          let i = k % 4,
            hit = lines[i] === k;
          hits += +hit;
          count++;
          lines[i] = k;
          msg = `${hit ? "Hit" : "Miss"} · B${k} vào dòng ${i}.`;
          draw();
        },
      );
    }
    draw();
  } else {
    let frames = [],
      order = [],
      mode = "LRU",
      msg = "Thử A, B, C, A, D.";
    function draw() {
      show(
        "Ba khung trang · đổi thuật toán để làm lại",
        ["LRU", "FIFO"].map((m) => btn(m, m, m === mode)).join("") +
          "<br>" +
          ["A", "B", "C", "D"].map((v) => btn(v, v)).join("") +
          flow([0, 1, 2].map((i) => frames[i] || "—")) +
          msg,
        (k) => {
          if (k.length > 1) {
            mode = k;
            frames = [];
            order = [];
            msg = "Đã xóa các khung.";
          } else if (frames.includes(k)) {
            msg = "Đã có trang " + k;
            if (mode === "LRU") order = [...order.filter((v) => v !== k), k];
          } else {
            let victim = order.length === 3 ? order.shift() : null;
            msg =
              "Page fault. " +
              (victim ? "Thay " + victim + " bằng " : "Nạp ") +
              k;
            frames[victim ? frames.indexOf(victim) : frames.length] = k;
            order.push(k);
          }
          draw();
        },
      );
    }
    draw();
  }
}
function mars(el) {
  el.innerHTML = `<small>MIPS32 giản lược · mỗi dòng một lệnh, không delay slot</small><textarea spellcheck="false" aria-label="Chương trình MIPS">li $t0, 5
li $t1, 3
add $t2, $t0, $t1
sw $t2, 4($sp)
lw $s0, 4($sp)</textarea><div class="board"><button>Bước</button><button>Chạy</button><button>Đặt lại</button></div><pre></pre><small>Hỗ trợ li, move, add, sub, addi, and, or, xor, slt, lw, sw, beq, bne, j và nhãn. $sp khởi tạo 1024. RAM chưa ghi đọc ra 0. Tối đa 500 bước mỗi lần chạy.</small>`;
  let pc, r, mem, lines, labels;
  let input = el.querySelector("textarea"),
    out = el.querySelector("pre");
  function render(msg = "") {
    out.textContent =
      (msg || (pc >= lines.length ? "Đã hoàn tất" : "Kế tiếp · " + lines[pc])) +
      "\n" +
      [...r].map(([k, v]) => k + " = " + v).join("   ") +
      "\n" +
      [...mem].map(([k, v]) => "RAM[" + k + "] = " + v).join(" ");
  }
  function reset() {
    pc = 0;
    r = new Map([
      ["$zero", 0],
      ["$sp", 1024],
    ]);
    mem = new Map();
    lines = [];
    labels = new Map();
    for (let l of input.value.split("\n")) {
      l = l.split("#")[0].trim();
      let m = l.match(/^(\w+):/);
      if (m) {
        labels.set(m[1], lines.length);
        l = l.slice(m[0].length).trim();
      }
      if (l) lines.push(l);
    }
    render();
  }
  function reg(k) {
    if (!/^\$(zero|sp|t[0-9]|s[0-7]|a[0-3]|v[01]|ra|fp|gp)$/.test(k))
      throw "Kiểm tra tên thanh ghi.";
    return r.get(k) || 0;
  }
  function num(k) {
    if (!/^-?\d+$/.test(k) || +k < -2147483648 || +k > 2147483647)
      throw "Cần số nguyên thập phân có dấu 32 bit.";
    return +k;
  }
  function jump(k) {
    if (!labels.has(k)) throw "Không tìm thấy nhãn.";
    return labels.get(k);
  }
  function step() {
    let [op, a, b, c, ...extra] = lines[pc].split(/[\s,]+/),
      next = pc + 1,
      value;
    if (
      extra.length ||
      !a ||
      (op === "j"
        ? b !== undefined
        : ["lw", "sw", "li", "move"].includes(op)
          ? !b || c !== undefined
          : !c)
    )
      throw "Kiểm tra số toán hạng và tên lệnh.";
    if (op === "j") next = jump(a);
    else if (["beq", "bne"].includes(op)) {
      let target = jump(c);
      if ((reg(a) === reg(b)) === (op === "beq")) next = target;
    } else {
      reg(a);
      if (["lw", "sw"].includes(op)) {
        let m = b.match(/^(-?\d+)\((\$\w+)\)$/);
        if (!m) throw "Cần dạng 4($sp).";
        let off = num(m[1]);
        if (off < -32768 || off > 32767) throw "Offset phải vừa 16 bit có dấu.";
        let addr = (off + reg(m[2])) >>> 0;
        if (addr % 4) throw "Địa chỉ word phải chia hết cho 4.";
        if (op === "lw") value = mem.get(addr) || 0;
        else mem.set(addr, reg(a));
      } else if (op === "li") value = num(b);
      else if (op === "move") value = reg(b);
      else {
        let x = reg(b),
          y = op === "addi" ? num(c) : reg(c);
        if (op === "addi" && (y < -32768 || y > 32767))
          throw "Hằng phải vừa 16 bit có dấu.";
        value = new Map([
          ["add", x + y],
          ["addi", x + y],
          ["sub", x - y],
          ["and", x & y],
          ["or", x | y],
          ["xor", x ^ y],
          ["slt", +(x < y)],
        ]).get(op);
        if (value === undefined) throw "Lệnh chưa hỗ trợ.";
      }
      if (value !== undefined) {
        if ((value | 0) !== value) throw "Tràn số có dấu.";
        if (a !== "$zero") r.set(a, value);
      }
    }
    pc = next;
  }
  input.oninput = reset;
  reset();
  el.querySelectorAll("button").forEach(
    (b, i) =>
      (b.onclick = () => {
        if (i === 2) return reset();
        try {
          let n = i ? 500 : 1;
          while (n-- && pc < lines.length) step();
          render(i && pc < lines.length ? "Tạm dừng sau 500 bước." : "");
        } catch (e) {
          render(`Lệnh ${pc + 1} · ${e}`);
        }
      }),
  );
}
function openTool(which) {
  let box = $("aside"),
    el = $("#tool");
  box.hidden = false;
  box.classList.remove("small");
  $("#handle strong").textContent =
    which === "logic" ? "Logisim mini · Mạch logic" : "MARS mini · MIPS";
  if (box.dataset.current !== which) {
    box.dataset.current = which;
    if (which === "mars") mars(el);
    else {
      el.innerHTML =
        '<small>Mô phỏng học tập độc lập, giản lược từ các bài thực hành.</small><select aria-label="Mạch"><option value="3">Cổng logic</option><option value="5">Bộ cộng</option><option value="6">Flip-flop</option><option value="9">MUX 4 → 1</option></select><section></section>';
      let s = el.querySelector("select");
      s.onchange = () =>
        mountLab(el.querySelector("section"), {
          c: +s.value,
          id: s.value === "9" ? "mux" : "demo",
          t: "",
        });
      s.onchange();
    }
  }
  clampTool();
}
function clampTool() {
  let box = $("aside");
  if (box.hidden || box.classList.contains("full")) return;
  let r = box.getBoundingClientRect();
  box.style.left = Math.max(0, Math.min(r.left, innerWidth - r.width)) + "px";
  box.style.top = Math.max(0, Math.min(r.top, innerHeight - r.height)) + "px";
}
window.addEventListener("DOMContentLoaded", () => {
  let box = $("aside"),
    h = $("#handle");
  $("#mini").onclick = () => {
    box.classList.remove("full");
    box.classList.toggle("small");
    clampTool();
  };
  $("#full").onclick = () => {
    box.classList.remove("small");
    box.classList.toggle("full");
    clampTool();
  };
  $("#close").onclick = () => (box.hidden = true);
  h.onpointerdown = (e) => {
    if (e.target.closest("button") || box.classList.contains("full")) return;
    let x = e.clientX - box.offsetLeft,
      y = e.clientY - box.offsetTop;
    h.setPointerCapture(e.pointerId);
    h.onpointermove = (p) => {
      box.style.left = p.clientX - x + "px";
      box.style.top = p.clientY - y + "px";
      clampTool();
    };
  };
  h.onlostpointercapture = () => (h.onpointermove = null);
  window.addEventListener("resize", clampTool);
  new ResizeObserver(clampTool).observe(box);
});
