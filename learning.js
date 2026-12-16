// Shared by practice, the searchable library, and the printed question book.
const lessonById = new Map(lessons.map(l => [l.id, l]));
const escapeStudy = value => String(value).replace(/[&<>"']/g, c => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
}[c]));
const studyList = values => `<ul>${values.map(v => `<li>${escapeStudy(v)}</li>`).join('')}</ul>`;
function formulaList(l) {
  return l.formulas.length ? `<div class="formula-list">${l.formulas.map(f =>
    `<p><strong>${escapeStudy(f.expression)}</strong><br><span>${escapeStudy(f.meaning)}</span></p>`).join('')}</div>`
    : '<p>Dạng này dùng quy tắc nhận biết và suy luận; không cần công thức tính số.</p>';
}
function learningBlock(q, { hint = false } = {}) {
  const l = lessonById.get(q.lesson), s = q.study;
  if (!l || !s) return '';
  return `<section class="learning-block" aria-label="Học và giải từng bước">
    <details class="question-basics" ${hint ? '' : 'open'}><summary>Kiến thức cần biết · ${escapeStudy(l.title)}</summary>
      ${studyList(s.prerequisites)}<h3>Quy tắc và công thức</h3>${formulaList(l)}
      <button class="link" data-lesson="${l.id}">Học căn bản qua ví dụ mẫu ${icon('arrow')}</button>
    </details>${hint ? '' : `<h3>Cách giải từng bước</h3><ol class="solution-steps">${s.steps.map(step => `<li>${escapeStudy(step)}</li>`).join('')}</ol>
      <p><b>Tự kiểm tra.</b> ${escapeStudy(s.check)}</p><p><b>Lỗi dễ mắc.</b> ${escapeStudy(s.pitfall)}</p>`}
  </section>`;
}
function lessonCard(l) {
  const related = bank.filter(q => q.lesson === l.id);
  return `<article class="box foundation-lesson" id="lesson-${l.id}">
    <div class="over">Học căn bản · ${related.length} câu áp dụng</div><h2>${escapeStudy(l.title)}</h2>
    <h3>Hiểu từ đầu</h3>${studyList(l.basics)}<h3>Quy tắc và công thức</h3>${formulaList(l)}
    <h3>Ví dụ có lời giải</h3><p>${escapeStudy(l.example.problem)}</p>
    <ol class="solution-steps">${l.example.steps.map(s => `<li>${escapeStudy(s)}</li>`).join('')}</ol>
    <p class="example-answer"><b>Kết quả.</b> ${escapeStudy(l.example.answer)}</p>
    <h3>Khi gặp bài tương tự</h3>${studyList(l.method)}<h3>Tránh nhầm</h3>${studyList(l.traps)}
    ${related.length ? `<button class="primary" data-lesson-practice="${l.id}">Luyện ${related.length} câu áp dụng ${icon('arrow')}</button>` : ''}
  </article>`;
}
function foundations(selected = '') {
  if (selected && lessonById.has(selected)) {
    const requested = lessonById.get(selected);
    if (!requested.chapters.some(c => +(c >= 7) === db.term)) {
      db.term = +(requested.chapters[0] >= 7);
      save();
    }
  }
  setup('foundations');
  const list = lessons.filter(l => l.chapters.some(c => +(c >= 7) === db.term));
  main.innerHTML = `<div class="row intro"><div><h1>Kiến thức căn bản</h1><small>Đọc ký hiệu, hiểu công thức, xem ví dụ rồi tự làm. Không cần biết trước môn học.</small></div>${segment()}</div>
    ${sprintTabs('foundations')}<div class="actions">${db.run ? '<button class="link" data-act="resume">Tiếp tục buổi đang học ›</button>' : ''}</div>
    <label class="foundation-search">Tìm bài học<input id="foundation-search" type="search" placeholder="Ví dụ: bù 2, CPI, cache, MIPS…"></label>
    <p class="muted" id="foundation-count"></p><div class="foundation-index"></div><div id="foundation-list"></div>`;
  const render = () => {
    const search = $('#foundation-search').value.trim().toLocaleLowerCase('vi');
    const found = list.filter(l => JSON.stringify(l).toLocaleLowerCase('vi').includes(search));
    $('#foundation-count').textContent = `${found.length} / ${list.length} bài học ${period().toLowerCase()}`;
    $('.foundation-index').innerHTML = found.map(l => `<button class="link" data-lesson="${l.id}">${escapeStudy(l.title)}</button>`).join('');
    $('#foundation-list').innerHTML = found.map(lessonCard).join('') || '<p>Chưa tìm thấy. Thử một từ khóa ngắn hơn.</p>';
  };
  $('#foundation-search').oninput = render;
  render();
  if (selected) document.getElementById('lesson-' + selected)?.scrollIntoView({ block: 'start' });
}
