(() => {
  "use strict";
  const topics = window.MATERI_MATEMATIKA || [];
  const grid = document.getElementById("topicGrid");
  const select = document.getElementById("quizTopic");
  const quizArea = document.getElementById("quizArea");
  const filterButtons = document.querySelectorAll(".filter-btn");
  let currentFilter = "Semua";
  let quiz = null;

  document.getElementById("year").textContent = new Date().getFullYear();
  document.getElementById("materiCount").textContent = `${topics.length} Materi`;

  function renderTopics() {
    const visible = topics.filter(t => currentFilter === "Semua" || t.kelas === currentFilter);
    grid.innerHTML = visible.map(t => `
      <article class="topic-card">
        <div class="topic-icon" style="background:${t.warna}">${t.ikon}</div>
        <h3>${t.judul}</h3>
        <p>${t.ringkasan}</p>
        <div class="topic-meta"><span>${t.kelas}</span><button type="button" data-open="${t.id}">Pelajari materi →</button></div>
      </article>`).join("");
    grid.querySelectorAll("[data-open]").forEach(btn => btn.addEventListener("click", () => showLesson(btn.dataset.open)));
  }

  function renderSelect() {
    select.innerHTML = topics.map(t => `<option value="${t.id}">${t.judul} (${t.kelas})</option>`).join("");
  }

  function showLesson(id) {
    const t = topics.find(x => x.id === id);
    if (!t) return;
    quizArea.innerHTML = `
      <div class="lesson-view">
        <button class="filter-btn" id="backToQuiz">← Kembali ke latihan</button>
        <div class="lesson-content">
          <div class="topic-icon" style="background:${t.warna}">${t.ikon}</div>
          <span class="eyebrow">${t.kelas}</span>
          <h2>${t.judul}</h2>
          <p>${t.pengantar}</p>
          <h3>📖 Apa yang perlu dipahami?</h3>
          <ul>${t.poin.map(p => `<li>${p}</li>`).join("")}</ul>
          <div class="example-box"><strong>💡 Contoh:</strong><p>${t.contoh}</p></div>
          <button class="btn btn-primary" id="practiceThis">Kerjakan latihan materi ini →</button>
        </div>
      </div>`;
    document.getElementById("backToQuiz").addEventListener("click", () => {
      quizArea.innerHTML = `<div class="quiz-empty"><div>🧠</div><h3>Siap mengasah kemampuan?</h3><p>Pilih materi di atas, kemudian tekan “Mulai Latihan”.</p></div>`;
    });
    document.getElementById("practiceThis").addEventListener("click", () => {
      select.value = id;
      startQuiz();
      document.getElementById("latihan").scrollIntoView({behavior:"smooth"});
    });
    document.getElementById("latihan").scrollIntoView({behavior:"smooth"});
  }

  function startQuiz() {
    const topic = topics.find(t => t.id === select.value);
    if (!topic || !topic.soal.length) return;
    quiz = { topic, index: 0, answers: Array(topic.soal.length).fill(null) };
    renderQuestion();
  }

  function renderQuestion() {
    const {topic,index,answers} = quiz;
    const q = topic.soal[index];
    const selected = answers[index];
    const pct = (index / topic.soal.length) * 100;
    quizArea.innerHTML = `
      <div class="question-head"><span>Soal ${index+1} dari ${topic.soal.length}</span><span>${topic.judul}</span></div>
      <div class="progress"><span style="width:${pct}%"></span></div>
      <h3 class="question-text">${q.tanya}</h3>
      <div class="answers">${q.pilihan.map((p,i)=>`
        <button type="button" class="answer-option ${selected===i?'selected':''}" data-answer="${i}">
          <span class="answer-letter">${String.fromCharCode(65+i)}</span><span>${p}</span>
        </button>`).join("")}</div>
      <div class="quiz-controls">
        <button class="btn btn-light" id="prevQuestion" ${index===0?"disabled":""}>← Sebelumnya</button>
        <span class="muted-small">${selected===null?"Pilih salah satu jawaban":"Jawaban tersimpan"}</span>
        <button class="btn btn-primary" id="nextQuestion" ${selected===null?"disabled":""}>${index===topic.soal.length-1?"Lihat Nilai":"Berikutnya →"}</button>
      </div>`;
    quizArea.querySelectorAll("[data-answer]").forEach(btn => btn.addEventListener("click", () => {
      answers[index] = Number(btn.dataset.answer);
      renderQuestion();
    }));
    document.getElementById("prevQuestion").addEventListener("click", () => { if(index>0){quiz.index--;renderQuestion();} });
    document.getElementById("nextQuestion").addEventListener("click", () => {
      if(answers[index]===null) return;
      if(index===topic.soal.length-1) showResult(); else {quiz.index++;renderQuestion();}
    });
  }

  function showResult() {
    const {topic,answers}=quiz;
    let benar=0;
    topic.soal.forEach((q,i)=>{if(answers[i]===q.kunci) benar++;});
    const nilai=Math.round((benar/topic.soal.length)*100);
    const pesan=nilai===100?"Hebat sekali! Semua jawaban benar!":nilai>=70?"Bagus! Terus berlatih, ya!":"Jangan menyerah! Baca kembali materinya dan coba lagi.";
    quizArea.innerHTML=`
      <div class="result-box">
        <div class="result-emoji">${nilai>=70?"🏆":"🌱"}</div>
        <span class="eyebrow">Hasil latihan ${topic.judul}</span>
        <h3>${pesan}</h3>
        <div class="score-circle">${nilai}</div>
        <strong>${benar} benar dari ${topic.soal.length} soal</strong>
        <p>Nilai dihitung otomatis. Kamu bisa melihat pembahasan jawaban di bawah ini.</p>
        <div class="review-list">${topic.soal.map((q,i)=>`
          <div class="review-item">
            <strong>${i+1}. ${q.tanya}</strong><br>
            Jawabanmu: ${answers[i]===null?"Belum dijawab":q.pilihan[answers[i]]}<br>
            Kunci: ${q.pilihan[q.kunci]} —
            <span class="${answers[i]===q.kunci?"correct":"incorrect"}">${answers[i]===q.kunci?"Benar":"Belum tepat"}</span>
            <br><span>${q.bahas}</span>
          </div>`).join("")}</div>
        <button class="btn btn-primary" id="retryQuiz">Ulangi latihan</button>
        <button class="btn btn-light" id="chooseOther">Pilih materi lain</button>
      </div>`;
    document.getElementById("retryQuiz").addEventListener("click",startQuiz);
    document.getElementById("chooseOther").addEventListener("click",()=>{quizArea.innerHTML=`<div class="quiz-empty"><div>🧠</div><h3>Mau belajar materi lain?</h3><p>Pilih materi di atas, kemudian tekan “Mulai Latihan”.</p></div>`;});
  }

  filterButtons.forEach(btn=>btn.addEventListener("click",()=>{
    currentFilter=btn.dataset.filter;
    filterButtons.forEach(b=>b.classList.toggle("active",b===btn));
    renderTopics();
  }));
  document.getElementById("startQuiz").addEventListener("click",startQuiz);
  const menuToggle=document.getElementById("menuToggle"), nav=document.getElementById("mainNav");
  menuToggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");menuToggle.setAttribute("aria-expanded",String(open));});
  nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");menuToggle.setAttribute("aria-expanded","false");}));
  renderTopics();
  renderSelect();
})();