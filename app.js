const $ = (s) => document.querySelector(s),
  main = $("main"),
  byId = new Map(bank.map((q) => [q.id, q]));
const titles = [
  "Nhập môn",
  "Hệ đếm và mã",
  "Đại số Boole",
  "Cổng logic",
  "Bản đồ Karnaugh",
  "Mạch tổ hợp",
  "Mạch tuần tự",
  "Cấu trúc máy tính",
  "Hiệu năng máy tính",
  "MIPS và mạch MSI",
  "Kiến trúc tập lệnh",
  "Datapath và điều khiển",
  "Pipeline",
  "Bộ nhớ và cache",
  "Bộ nhớ ảo và I/O",
];
const icons = [
  "book",
  "code",
  "layers",
  "flow",
  "grid",
  "chip",
  "clock",
  "chip",
  "speed",
  "code",
  "layers",
  "flow",
  "pipe",
  "ram",
  "screen",
];
const priority = ["Có thể bỏ qua", "Thấp", "Trung bình", "Cao", "Đáng lưu tâm"],
  xText = "Đề thiếu dữ kiện hoặc không có phương án hoàn toàn đúng";
const key = "tcmt.502044.v1",
  db = {
    term: 1,
    days: 3,
    sprintMode: "guided",
    log: {},
    stars: [],
    results: [],
    dark: false,
    big: false,
    detailed: false,
  };
try {
  Object.assign(db, JSON.parse(localStorage.getItem(key)));
} catch {}
db.remaining ??= db.days;
function save() {
  try {
    localStorage.setItem(key, JSON.stringify(db));
  } catch {
    $("footer span").textContent =
      "Không lưu được tiến độ trên trình duyệt này";
  }
}
function theme() {
  document.documentElement.className =
    (db.dark ? "dark " : "") + (db.big ? "big" : "");
}
theme();
const mix = (list) => {
  let a = list.slice();
  for (let i = a.length - 1; i; i--) {
    let j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
let page = "home",
  filter = -1,
  timer,
  review = false,
  run;
const period = () => (db.term ? "Cuối kỳ" : "Giữa kỳ"),
  pool = () => bank.filter((q) => +(q.c >= 7) === db.term),
  wrong = (q) => db.log[q.id]?.last !== undefined && db.log[q.id].last !== q.a;
const chapterList = () =>
  [...new Set(pool().map((q) => q.c))].sort((a, b) => a - b);
function segment() {
  return `<div class="seg">${["Cuối kỳ", "Giữa kỳ"].map((l, i) => `<button data-term="${1 - i}" aria-pressed="${db.term === 1 - i}">${l}</button>`).join("")}</div>`;
}
function setup(view) {
  const reportingPage = ["sprint", "pareto", "foundations"].includes(view) ? "home" : view;
  const changedView = window.tcmtPage !== reportingPage;
  page = view;
  // The reporting service groups study plans with the practice home.
  window.tcmtPage = reportingPage;
  if (changedView) TCMTReporting.view(window.tcmtPage);
  clearInterval(timer);
  document
    .querySelectorAll("nav [data-go]")
    .forEach((b) => b.classList.toggle("active", b.dataset.go === (["pareto", "foundations"].includes(page) ? "sprint" : page)));
  window.scrollTo(0, 0);
}
function available() {
  return pool().filter((q) => filter < 0 || q.p === filter);
}
function resume() {
  let s = db.run;
  return s
    ? `<button class="resume row" data-act="resume"><span>${s.end ? "Đề thi thử" : "Buổi luyện đang dở"} · ${s.label} · Câu ${s.i + 1}/${s.ids.length}</span><b>Tiếp tục ${icon("arrow")}</b></button>`
    : "";
}
function home() {
  setup("home");
  let list = pool(),
    done = list.filter((q) => db.log[q.id]).length;
  main.innerHTML = `<section class="hero">${chipArt()}<div class="copy"><div class="over">502044 &nbsp; / &nbsp; Ôn thi ${period().toLowerCase()}</div><h1>Tổ chức máy tính</h1><p>${db.term ? "Từ lệnh MIPS đến bộ nhớ cache" : "Từ hệ nhị phân đến mạch tuần tự"},<br>hiểu từng bước qua mỗi câu hỏi.</p><div class="actions"><button class="primary" data-act="quick">Luyện 10 câu ${icon("arrow")}</button><button class="link" data-go="exam">Thi thử ${db.term ? "45" : "30"} câu ›</button></div></div></section>
 ${resume()}<button class="resume row sprint-link" data-go="sprint"><i>${icon("clock")}</i><span><strong>Ôn cấp tốc từ mất gốc</strong><small>Còn 1–5 ngày? Chọn lịch học, luyện từng dạng rồi làm đề 15 câu.</small></span><b>${icon("arrow")}</b></button>
 <section class="row intro"><div><h2>Luyện theo chương</h2><small>Đã làm ${done} / ${list.length} câu · ${db.term ? "Chương 7–14" : "Chương 0–6"}</small></div>${segment()}</section>
 <div class="row filter"><select aria-label="Mức ưu tiên" id="filter"><option value="-1">Tất cả mức ưu tiên</option>${[4, 3, 2, 1, 0].map((i) => `<option value="${i}" ${i === filter ? "selected" : ""}>${priority[i]}</option>`).join("")}</select><button class="link" data-ch="all" ${available().length ? "" : "disabled"}>Luyện cả ${available().length} câu ${icon("arrow")}</button></div>
 <div class="grid">${
   chapterList()
     .map((c) => {
       let set = available().filter((q) => q.c === c);
       if (!set.length) return "";
       let n = set.filter((q) => db.log[q.id]).length;
       return `<button class="card c${(c + 1) % 8}" data-ch="${c}"><div class="row"><i>${icon(icons[c])}</i><small>${set.length} câu</small></div><small>Chương ${c}</small><h3>${titles[c]}</h3><progress value="${n}" max="${set.length}"></progress><div class="row"><small>${n ? `${n}/${set.length} đã làm` : "Chưa bắt đầu"}</small>${icon("arrow")}</div></button>`;
     })
     .join("") || "<p>Chưa có câu ở mức này. Thử chọn mức khác nhé.</p>"
 }</div>
 <p class="muted">Ưu tiên biên tập theo đề cương, từ Đáng lưu tâm đến Có thể bỏ qua. Đây là gợi ý học, không phải xác suất ra thi.</p>`;
  $("#filter").onchange = (e) => {
    filter = +e.target.value;
    let y = scrollY;
    home();
    scrollTo(0, y);
  };
}
function exams() {
  setup("exam");
  main.innerHTML = `<div class="row intro"><h1>Bộ đề</h1>${segment()}</div>${resume()}<div class="split">${[
    [db.term ? 45 : 30, db.term ? 60 : 40],
    [15, 20],
  ]
    .map(
      ([n, m], i) =>
        `<section class="box"><div class="over">${period()} · ${i ? "Đề ngắn" : "Đề đủ thời gian"}</div><h2>${n} câu · ${m} phút</h2><p>Đề mô phỏng trộn theo chương. Bạn có thể đổi đáp án đến khi nộp bài. Hết giờ, hệ thống tự chấm.</p><button class="primary" data-exam="${n}">Bắt đầu thi ${icon("clock")}</button></section>`,
    )
    .join(
      "",
    )}</div><h2>Lịch sử thi</h2>${db.results.map((r, i) => `<button class="resume row" data-result="${i}">${r.label} · ${new Date(r.date).toLocaleString("vi-VN")}<b>${r.score}/${r.ids.length} đúng ›</b></button>`).join("") || "<p>Đề đã nộp sẽ hiện ở đây để bạn xem lại từng câu.</p>"}`;
}
function examList(n) {
  let used = new Set();
  let sets = chapterList().map((c) =>
    mix(pool().filter((q) => q.c === c))
      .filter((q) => {
        if (used.has(q.t)) return false;
        used.add(q.t);
        return true;
      })
      .sort((a, b) => Math.min(3, b.p) - Math.min(3, a.p)),
  );
  let list = [];
  while (list.length < n && sets.some((s) => s.length))
    for (let s of mix(sets))
      if (s.length && list.length < n) list.push(s.shift());
  return mix(list);
}
function begin(list, label, minutes = 0, sprint = null) {
  if (
    !list.length ||
    (db.run &&
      !confirm(
        "Thay buổi đang dở bằng buổi mới? Các câu luyện đã chấm vẫn được lưu.",
      ))
  )
    return;
  review = false;
  run = db.run = {
    ids: list.map((q) => q.id),
    orders: list.map(() => [...mix([0, 1, 2, 3]), 4]),
    answers: {},
    sprint,
    label: period() + " · " + label,
    i: 0,
    end: minutes ? Date.now() + minutes * 60000 : 0,
  };
  save();
  window.TCMTReporting?.track("session_started", {
    page: minutes ? "exam" : "practice",
    total: list.length,
  });
  quiz();
}
function record(q, a) {
  let r = (db.log[q.id] ??= { n: 0, ok: 0 });
  r.n++;
  r.ok += +(q.a === a);
  r.last = a;
}
function finish(timeout = false) {
  if (
    !timeout &&
    run.end &&
    !confirm(
      `Bạn đã chọn ${Object.keys(run.answers).length}/${run.ids.length} câu. Nộp bài ngay?`,
    )
  )
    return;
  run.date = Date.now();
  run.score = 0;
  run.timeout = timeout;
  run.ids.forEach((id, i) => {
    let q = byId.get(id),
      a = run.answers[i];
    if (a === q.a) run.score++;
    if (run.end && a != null) record(q, a);
  });
  window.TCMTReporting.track("finished", {
    page: run.end ? "exam" : "practice",
    answered: Object.keys(run.answers).length,
    total: run.ids.length,
    correct: run.score,
  });
  if (run.end) {
    db.results.unshift(run);
    db.results = db.results.slice(0, 30);
  }
  db.run = null;
  save();
  summary();
}
function summary() {
  setup("summary");
  review = true;
  let skipped = run.ids.length - Object.keys(run.answers).length;
  main.innerHTML = `<div class="narrow box"><div class="over">${run.timeout ? "Đã hết giờ · " : ""}${run.label}</div><h1>${run.score}/${run.ids.length} câu đúng</h1><p>${run.ids.length - skipped - run.score} câu sai · ${skipped} câu chưa làm · ${(+((run.score * 10) / run.ids.length).toFixed(2)).toLocaleString("vi-VN")}/10 điểm</p><div class="dots">${dots()}</div><p>Chọn số câu để đọc lời giải. Màu xanh là câu đúng, màu đỏ là câu cần xem lại.</p><div class="actions"><button class="primary" data-act="retry" ${run.score === run.ids.length ? "disabled" : ""}>Luyện câu sai và bỏ trống</button><button class="link" data-go="report">Xem báo cáo ›</button></div></div>`;
  if (run.sprint) {
    if (run.score === run.ids.length) $('[data-act="retry"]').remove();
    $(".narrow").insertAdjacentHTML("beforeend", sprintSummary());
  }
}
function dots() {
  return run.ids
    .map(
      (id, i) =>
        `<button data-index="${i}" class="${run.answers[i] == null ? "" : review ? (run.answers[i] === byId.get(id).a ? "good" : "bad") : "marked"} ${i === run.i ? "here" : ""}">${i + 1}</button>`,
    )
    .join("");
}
function feedback(q, a, order) {
  let right = a === q.a,
    letter = (i) => "ABCDX"[order.indexOf(i)],
    opt = (i) => (i === 4 ? xText : q.o[i]);
  return `<section id="feedback" tabindex="-1" class="${right ? "good" : "bad"}"><h3>${right ? "✓ Chính xác!" : a == null ? "Câu chưa làm" : "Cùng xem lại nhé"}</h3>${!right && a != null ? `<p><b>Bạn chọn ${letter(a)}.</b> ${a === 4 ? "Có thể xác định đáp án từ dữ kiện đã cho." : q.d[a]}</p>` : ""}<p><b>${letter(q.a)} · ${opt(q.a)}</b></p><p>${q.e}</p><p><b>Ví dụ.</b> ${q.ex || midExample(q)}</p></section>
  ${learningBlock(q)}<details ${db.detailed ? "open" : ""}><summary>Hiểu sâu hơn và đối chiếu từng lựa chọn</summary>${order
   .filter((i) => i !== q.a)
   .map((i) => `<p><b>${letter(i)} · ${opt(i)}</b><br>${q.d[i]}</p>`)
   .join("")}<p>${lesson(q)}</p></details>`;
}
// The PDF has a contents page followed by one question per page.
const libraryPdf = "docs/thu-vien-cau-hoi-va-loi-giai.pdf";
const libraryChapters = [7, 8, 9, 10, 11, 12, 13, 14, 0, 1, 2, 3, 4, 5, 6];
const pdfPages = new Map(
  libraryChapters.flatMap((c) => bank.filter((q) => q.c === c))
    .map((q, i) => [q.id, typeof pdfPageIndex === "undefined" ? i + 2 : pdfPageIndex[q.id] || i + 2]),
);
function sourceLine(q, answersAvailable = true) {
  const n = pdfPages.get(q.id);
  if (!answersAvailable) return `<div class="source-line"><b>Nguồn · ${q.id}</b> — ${q.ref}<small>Liên kết PDF lời giải xuất hiện sau khi nộp bài.</small><button class="link question-report" data-feedback="${q.id}">Báo lỗi câu này</button></div>`;
  return `<div class="source-line"><a href="${libraryPdf}#page=${n}" target="_blank" rel="noopener" title="Mở câu ${q.id} và lời giải trong tab mới"><b>Nguồn · ${q.id}</b> — ${q.ref} <span>PDF · trang ${n} ↗</span></a><button class="link question-report" data-feedback="${q.id}">Báo lỗi câu này</button></div>`;
}
function tick() {
  const left = Math.ceil((run.end - Date.now()) / 1000);
  if (left <= 0) return finish(true);
  $("#time").textContent =
    Math.floor(left / 60) + ":" + String(left % 60).padStart(2, "0");
}
function quiz(reveal = false) {
  setup("quiz");
  let i = run.i,
    q = byId.get(run.ids[i]),
    a = run.answers[i],
    order = run.orders[i],
    exam = run.end && !review,
    show = review || (!exam && a != null);
  main.innerHTML = `<section class="narrow"><div class="row"><button class="link" data-go="${review ? "summary" : run.sprint ? run.sprint.kind === "pareto" ? "pareto" : "sprint" : exam ? "exam" : "home"}">‹ ${review ? "Kết quả" : run.sprint ? "Lộ trình" : "Quay lại"}</button><b>${i + 1} / ${run.ids.length}</b>${exam ? '<strong id="time"></strong>' : `<button class="link" data-act="star">${db.stars.includes(q.id) ? "★ Đã lưu" : "☆ Lưu câu"}</button>`}</div><progress value="${i + 1}" max="${run.ids.length}"></progress>
 ${run.sprint && !exam ? sprintHint(q, i, show) : ""}
  <article class="box"><div class="over">Chương ${q.c} · ${titles[q.c]} &nbsp; / &nbsp; ${priority[q.p]}</div><h2>${q.t}</h2>${!exam && !show && run.sprint?.mode !== "solo" ? learningBlock(q, {hint:true}) : ""}${order.map((v, j) => `<button data-a="${v}" class="opt ${show ? (v === q.a ? "good" : v === a ? "bad" : "") : v === a ? "marked" : ""}" ${show ? "disabled" : ""}><b>${"ABCDX"[j]}</b><span>${v === 4 ? xText : q.o[v]}</span>${show && v === q.a ? "✓" : v === a ? "●" : ""}</button>`).join("")}
 ${show ? feedback(q, a, order) : ""}<div class="row move"><button data-index="${i - 1}" ${i === 0 ? "disabled" : ""}>‹ Câu trước</button>${i < run.ids.length - 1 ? `<button class="primary" data-index="${i + 1}">Câu tiếp ${icon("arrow")}</button>` : `<button class="primary" data-act="${review ? "summary" : "finish"}">${review ? "Kết quả" : exam ? "Nộp bài" : "Tổng kết"}</button>`}</div>
  ${!exam ? '<section class="lab"></section>' : ""}${sourceLine(q, !exam)}</article><details><summary>Danh sách câu hỏi</summary><div class="dots">${dots()}</div></details>${!review ? `<button class="link" data-act="finish">${exam ? "Nộp bài" : "Kết thúc lượt luyện"}</button>` : ""}</section>`;
  if (exam) {
    timer = setInterval(tick, 500);
    tick();
  } else mountLab($(".lab"), q);
  if (reveal && show) {
    $("#feedback").focus({ preventScroll: true });
    $("#feedback").scrollIntoView({ block: "center" });
  }
}
function answer(a) {
  if (page !== "quiz" || review) return;
  if (run.end && Date.now() >= run.end) return finish(true);
  let i = run.i;
  if (!run.end && run.answers[i] != null) return;
  run.answers[i] = a;
  if (!run.end) record(byId.get(run.ids[i]), a);
  save();
  let y = scrollY;
  quiz(true);
  if (run.end) scrollTo(0, y);
}
function report() {
  setup("report");
  let list = pool(),
    seen = list.filter((q) => db.log[q.id]),
    miss = list.filter(wrong),
    stars = list.filter((q) => db.stars.includes(q.id));
  let stats = chapterList().map((c) => {
    let n = 0,
      ok = 0;
    seen
      .filter((q) => q.c === c)
      .forEach((q) => {
        n += db.log[q.id].n;
        ok += db.log[q.id].ok;
      });
    return { c, n, ok, p: n ? Math.round((100 * ok) / n) : 0 };
  });
  let weak = stats
    .filter((s) => s.n >= 5 && s.p < 85)
    .sort((a, b) => a.p - b.p)[0];
  main.innerHTML = `<div class="row intro"><h1>Báo cáo</h1>${segment()}</div><section class="box"><h2>${seen.length} / ${list.length} câu đã học</h2><progress value="${seen.length}" max="${list.length}"></progress><p>Lần trả lời gần nhất · ${seen.length - miss.length} đúng · ${miss.length} sai</p><p>${weak ? `Bạn trả lời đúng ${weak.ok}/${weak.n} lượt ở chương ${weak.c}. Hãy thử lại phần ${titles[weak.c]} và tự giải thích từng bước trước khi xem lời giải.` : seen.length ? "Hãy quay lại các câu đã lưu và thử giải mà không nhìn ghi chú." : "Bắt đầu với 10 câu. Sau 5 lượt trong một chương, bạn sẽ có gợi ý nếu tỷ lệ đúng dưới 85%."}</p><div class="actions"><button class="primary" data-act="wrong" ${miss.length ? "" : "disabled"}>Ôn ${miss.length} câu sai</button><button class="link" data-act="saved" ${stars.length ? "" : "disabled"}>★ ${stars.length} câu đã lưu</button></div></section><h2>Độ chính xác theo chương</h2><div class="box">${stats.map((s) => `<button class="stat" data-study="${s.c}"><span>${s.c}. ${titles[s.c]}</span><progress value="${s.p}" max="100"></progress><small>${s.n ? s.ok + "/" + s.n + " lượt · " + s.p + "%" : "Chưa học"} ›</small></button>`).join("")}</div><details><summary>Xem lại ${seen.length} câu đã làm</summary>${seen.map((q) => `<button class="history" data-id="${q.id}">${wrong(q) ? "✗" : "✓"} ${q.t}</button>`).join("")}</details>`;
}
function libraryCard(q) {
  const options = [...q.o, xText];
  const letter = (i) => "ABCDX"[i];
  return `<article class="box library-question" id="q-${q.id}">
    <div class="over">Chương ${q.c} · ${titles[q.c]} · ${q.id}</div><div class="pdf-question-marker">Mã tra cứu: ${q.id}</div>
    <h2>${q.t}</h2>
    <ol>${options.map((o, i) => `<li class="${i === q.a ? "answer-key" : ""}"><b>${letter(i)}.</b> ${o}</li>`).join("")}</ol>
    <p class="key"><b>Đáp án ${letter(q.a)}</b> · ${options[q.a]}</p>
    <p><b>Cách giải.</b> ${q.e}</p>
    <p><b>Ví dụ.</b> ${q.ex || midExample(q)}</p>
    ${learningBlock(q)}
    <details><summary>Vì sao loại các phương án còn lại?</summary>${q.d.map((d, i) => (i === q.a ? "" : `<p><b>${letter(i)}.</b> ${d}</p>`)).join("")}<p><b>Ghi nhớ.</b> ${lesson(q)}</p></details>
    ${sourceLine(q)}</article>`;
}
function library() {
  setup("library");
  let qlist = bank.filter((q) => (db.term ? q.c >= 7 : q.c < 7));
  main.innerHTML = `<div class="row intro"><div><h1>Thư viện câu hỏi</h1><small>${qlist.length} câu ${period().toLowerCase()} · Nhấn dòng nguồn để mở đúng trang PDF.</small></div>${segment()}</div><div class="actions"><a class="link" href="${libraryPdf}" target="_blank" rel="noopener">Mở PDF · ${bank.length} câu và hướng dẫn giải ↗</a><a class="link" href="${libraryPdf}" download="Thư viện câu hỏi.pdf">Tải PDF ↓</a></div><div class="row library-controls"><input id="library-search" type="search" placeholder="Tìm theo mã, câu hỏi hoặc nguồn…" aria-label="Tìm trong thư viện"><select id="library-chapter" aria-label="Lọc chương"><option value="-1">Tất cả chương</option>${[
    ...new Set(qlist.map((q) => q.c)),
  ]
    .sort((a, b) => a - b)
    .map((c) => `<option value="${c}">Chương ${c} · ${titles[c]}</option>`)
    .join(
      "",
    )}</select></div><p id="library-count" class="muted"></p><div id="library-list" class="library-list"></div>`;
  const list = $("#library-list");
  const render = () => {
    let term = $("#library-search").value.trim().toLocaleLowerCase("vi"),
      chapter = +$("#library-chapter").value;
    let matches = qlist.filter(
      (q) =>
        (chapter < 0 || q.c === chapter) &&
        (!term ||
          `${q.id} ${q.t} ${q.o.join(" ")} ${q.e} ${q.ref} ${titles[q.c]}`
            .toLocaleLowerCase("vi")
            .includes(term)),
    );
    $("#library-count").textContent =
      `Hiển thị ${matches.length} / ${qlist.length} câu`;
    list.innerHTML =
      matches
        .sort((a, b) => a.c - b.c)
        .map(libraryCard)
        .join("") ||
      `<div class="box"><p>Không tìm thấy câu phù hợp. Thử từ khóa khác.</p></div>`;
  };
  $("#library-search").oninput = render;
  $("#library-chapter").onchange = render;
  render();
}
function settings() {
  let d = $("dialog");
  $("#preferences").innerHTML =
    [
      ["dark", "Xám đậm", "Tắt để dùng giao diện sáng mặc định."],
      ["big", "Chữ lớn", "Tăng kích thước chữ khi đọc lời giải."],
      [
        "detailed",
        "Mở sẵn giải thích chi tiết",
        "Xem luôn giải thích từng phương án sau khi chọn.",
      ],
      [
        "analytics",
        "Chia sẻ thống kê truy cập",
        "Tùy chọn; chỉ gửi số liệu tổng hợp về máy quản lý.",
      ],
    ]
      .filter(([k]) => k !== "analytics" || TCMTReporting.enabled)
      .map(
        ([k, l, h]) =>
          `<label class="row"><span><b>${l}</b><small>${h}</small></span><input type="checkbox" data-pref="${k}" ${(k === "analytics" ? TCMTReporting.allowed() : db[k]) ? "checked" : ""}></label>`,
      )
      .join("") +
    `<details open><summary>Hướng dẫn nhanh</summary><p>Chọn kỳ thi và chương. Lúc luyện, dùng phím A–D hoặc X khi đề thiếu dữ kiện. Chọn ngôi sao để lưu câu vào Báo cáo.</p><p>Bộ đề có đồng hồ chạy cả khi rời trang. Chỉ xem đáp án sau khi nộp. Lịch sử giữ 30 lần thi gần nhất.</p><p>Hai công cụ mini mô phỏng một phần Logisim và MARS. Kéo thanh tiêu đề để di chuyển, kéo góc dưới để đổi cỡ.</p></details><p>Tiến độ chỉ lưu trong trình duyệt này. Bản offline có vùng lưu riêng.</p><p><button class="link" data-act="privacy">Đổi lựa chọn thống kê chia sẻ</button></p><button class="link" data-act="reset">Xóa tiến độ trên máy này</button>`;
  if (!TCMTReporting.enabled) $("[data-act=privacy]").remove();
  d.showModal();
}
$("#dismiss").onclick = () => $("dialog").close();
document.onchange = (e) => {
  let k = e.target.dataset.pref;
  if (k === "analytics") {
    window.setAnalyticsConsent(e.target.checked);
    return;
  }
  if (k) {
    db[k] = e.target.checked;
    theme();
    save();
  }
};
const views = { home, sprint, pareto, foundations, library, exam: exams, report, summary, settings };
document.addEventListener("click", (e) => {
  let b = e.target.closest("button");
  if (!b || b.disabled) return;
  let d = b.dataset;
  if (d.feedback !== undefined) {
    openFeedback(d.feedback);
    return;
  }
  if (d.analyticsConsent) {
    setAnalyticsConsent(d.analyticsConsent === "yes");
    return;
  }
  if (d.closeDialog) {
    $("#" + d.closeDialog).close();
    return;
  }
  if ((["sprint", "pareto", "foundations"].includes(d.go) || d.sprint || d.pareto || d.lesson || d.act === "retry") && run?.sprint && ["quiz", "summary"].includes(page)) {
    db.term = run.sprint.term;
    save();
  }
  if (d.go) return views[d.go]();
  if (d.lesson) return foundations(d.lesson);
  if (d.lessonPractice) return begin(pool().filter(q => q.lesson === d.lessonPractice), "Áp dụng kiến thức căn bản");
  if (d.pareto) return startPareto(d.pareto);
  if (d.sprint) return startSprint(d.sprint, d.full);
  if (d.term) {
    db.term = +d.term;
    filter = -1;
    save();
    return views[page]();
  }
  if (d.tool) return openTool(d.tool);
  if (d.ch)
    return begin(
      mix(available().filter((q) => d.ch === "all" || q.c === +d.ch)),
      d.ch === "all" ? "Tổng hợp" : "Chương " + d.ch,
    );
  if (d.study)
    return begin(
      mix(pool().filter((q) => q.c === +d.study)),
      "Chương " + d.study,
    );
  if (d.exam)
    return begin(examList(+d.exam), d.exam + " câu", (+d.exam * 4) / 3);
  if (d.a) return answer(+d.a);
  if (d.index) {
    run.i = +d.index;
    save();
    return quiz();
  }
  if (d.result) {
    run = db.results[+d.result];
    return summary();
  }
  if (d.id) {
    run = {
      ids: [d.id],
      orders: [[0, 1, 2, 3, 4]],
      answers: { 0: db.log[d.id].last },
      i: 0,
      label: "Xem lại",
      score: +!wrong(byId.get(d.id)),
    };
    review = true;
    return quiz();
  }
  switch (d.act) {
    case "quick":
      return begin(
        mix(pool())
          .sort(
            (a, b) =>
              Number(!!db.log[a.id]) - Number(!!db.log[b.id]) || b.p - a.p,
          )
          .slice(0, 10),
        "10 câu",
      );
    case "wrong":
      return begin(pool().filter(wrong), "Ôn câu sai");
    case "saved":
      return begin(
        pool().filter((q) => db.stars.includes(q.id)),
        "Câu đã lưu",
      );
    case "resume":
      run = db.run;
      review = false;
      return quiz();
    case "finish":
      return finish();
    case "summary":
      return summary();
    case "retry":
      return begin(
        run.ids
          .map((id) => byId.get(id))
          .filter((q, i) => q.a !== run.answers[i]),
        "Ôn lại",
        0,
        run.sprint,
      );
    case "star": {
      let id = run.ids[run.i];
      if (db.stars.includes(id)) db.stars = db.stars.filter((x) => x !== id);
      else db.stars.push(id);
      save();
      b.textContent = db.stars.includes(id) ? "★ Đã lưu" : "☆ Lưu câu";
      break;
    }
    case "reset":
      if (confirm("Xóa toàn bộ tiến độ, câu lưu và lịch sử thi?")) {
        localStorage.removeItem(key);
        location.reload();
      }
      break;
    case "privacy":
      $("dialog").close();
      window.setAnalyticsConsent(null);
      break;
  }
});
document.onkeydown = (e) => {
  if (
    e.ctrlKey ||
    e.altKey ||
    e.metaKey ||
    $("dialog[open]") ||
    e.target.closest("aside,input,select,textarea")
  )
    return;
  let i = "abcdx".indexOf(e.key.toLowerCase());
  if (page === "quiz" && i >= 0) answer(run.orders[run.i][i]);
};
$("#feedback-open").onclick = () =>
  openFeedback(page === "quiz" ? run.ids[run.i] : "");
$("#feedback-form").onsubmit = async (e) => {
  e.preventDefault();
  const form = e.currentTarget,
    status = $("#feedback-status"),
    data = Object.fromEntries(new FormData(form));
  data.questionId = form.dataset.questionId || "";
  data.page = form.dataset.page;
  data.message = data.message.trim();
  if (!data.message) {
    status.textContent = "Hãy nhập nội dung trước khi gửi.";
    return;
  }
  status.textContent = "Gửi phản hồi…";
  const button = form.querySelector('[type="submit"]');
  button.disabled = true;
  try {
    await reportFeedback(data);
    form.reset();
    status.textContent = "Đã gửi góp ý về máy người quản lý. Cảm ơn bạn!";
  } catch (error) {
    status.textContent =
      error.message === "429"
        ? "Đã nhận nhiều phản hồi. Vui lòng gửi lại sau."
        : "Chưa gửi được. Hãy sao chép nội dung hoặc thử lại khi máy quản lý trực tuyến.";
  } finally {
    button.disabled = false;
  }
};
function openFeedback(id) {
  const form = $("#feedback-form"),
    q = byId.get(id);
  if (form.dataset.questionId !== id) form.reset();
  form.dataset.questionId = id || "";
  form.dataset.page = window.tcmtPage;
  if (id) form.elements.category.value = "error";
  if (!TCMTReporting.enabled) {
    form.querySelector("[type=submit]").hidden = true;
    $("#feedback-status").innerHTML =
      '<a href="https://nguyenminhhieu19nht.github.io/tcmt/" target="_blank" rel="noopener">Mở bản web để gửi góp ý</a>';
  } else $("#feedback-status").textContent = "";
  $("#feedback-context").textContent = q
    ? `Câu liên quan: ${q.id} · ${q.t} · Nguồn: ${q.ref}`
    : "";
  $("#feedback-dialog").showModal();
}
function expired() {
  if (db.run?.end && db.run.end <= Date.now()) {
    run = db.run;
    finish(true);
    return true;
  }
  return false;
}
setInterval(expired, 1000);
if (!expired()) {
  if (location.hash === "#library") library();
  else if (location.hash === "#sprint") sprint();
  else if (location.hash === "#pareto") pareto();
  else if (location.hash === "#foundations") foundations();
  else home();
}
