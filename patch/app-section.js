  var WORDS_PER_PAGE = 16;
  const h = import_react.default.createElement;
  const chapters = ["نادي فصلي", "نادي الفنانين", "نادي القرّاء", "نادي الرياضيين"];
  const arNums = ["١", "٢", "٣", "٤"];
  function plainFrench(text) {
    return String(text).replace(/\*\*/g, "").replace(/\s+/g, " ").trim();
  }
  function highlighted(example) {
    return example.split("**").map((part, i) => i % 2 ? h("mark", { key: i }, part) : part);
  }
  function withFrench(text) {
    return String(text).split(/([A-Za-zÀ-ÖØ-öø-ÿŒœÇç][A-Za-zÀ-ÖØ-öø-ÿŒœÇç0-9 .?!,()/_«»’'-]*[A-Za-zÀ-ÖØ-öø-ÿŒœÇç0-9?!)_’]|[A-Za-zÀ-ÖØ-öø-ÿŒœÇç])/u)
      .map((part, i) => i % 2 ? h("bdi", { key: i, lang: "fr", dir: "ltr" }, part) : part);
  }
  function buildPages() {
    const pages = [{ kind: "cover" }, { kind: "alphabet" }];
    const letterGroups = (window.frenchBookLetters || { groups: [] }).groups || [];
    pages.push({ kind: "letters", groupIndex: -1 });
    letterGroups.forEach((group, groupIndex) => {
      pages.push({ kind: "letters", groupIndex, group });
    });
    lektionen.forEach((lektion, lessonIndex) => {
      pages.push({ kind: "grammar", lessonIndex });
      const explain = (window.frenchBookExplain || [])[lessonIndex];
      if (explain) {
        pages.push({ kind: "explain", lessonIndex, pointIndex: -1 });
        explain.points.forEach((point, pointIndex) => {
          pages.push({ kind: "explain", lessonIndex, pointIndex, point });
        });
      }
      const flat = [];
      lektion.vocab.forEach((group) => group.items.forEach((item) => flat.push({ label: group.label, item })));
      const parts = Math.max(1, Math.ceil(flat.length / WORDS_PER_PAGE));
      const base = Math.floor(flat.length / parts);
      const extra = flat.length % parts;
      let cursor = 0;
      for (let part = 0; part < parts; part += 1) {
        const size = base + (part < extra ? 1 : 0);
        const slice = flat.slice(cursor, cursor + size);
        cursor += size;
        const groups = [];
        slice.forEach((entry) => {
          const last = groups[groups.length - 1];
          if (last && last.label === entry.label) last.items.push(entry.item);
          else groups.push({ label: entry.label, items: [entry.item] });
        });
        pages.push({ kind: "words", lessonIndex, part, parts, groups });
      }
      if ((window.frenchBookQuiz || [])[lessonIndex]) pages.push({ kind: "quiz", lessonIndex });
    });
    (window.frenchBookExams || []).forEach((exam, examIndex) => {
      pages.push({ kind: "exammodel", examIndex });
    });
    pages.push({ kind: "exam" });
    return pages;
  }
  function WordCard({ item, speakKey, speak, speaking }) {
    const [shown, setShown] = import_react.default.useState(false);
    return h("button", {
      type: "button",
      className: "de-card",
      "data-speaking": speaking === speakKey,
      "aria-label": `${item.de}\u060C ${item.ar}`,
      onClick: () => { speak(item.de, speakKey); setShown(!shown); }
    },
      h("span", { className: "de-card-de", lang: "fr", dir: "ltr" }, item.de),
      h("span", { className: "de-card-sub", "data-shown": shown }, shown ? item.ar : item.say)
    );
  }
  function SpeakButton({ text, speakKey, speak, speaking, label }) {
    const phrase = plainFrench(text);
    return h("button", {
      type: "button",
      className: "de-say",
      "data-speaking": speaking === speakKey ? "true" : undefined,
      "aria-label": `${label || "\u0627\u0633\u0645\u0639 \u0628\u0627\u0644\u0641\u0631\u0646\u0633\u0627\u0648\u064A"}: ${phrase}`,
      title: phrase,
      onClick: (event) => {
        event.preventDefault();
        event.stopPropagation();
        speak(phrase, speakKey);
      }
    },
      h("svg", { viewBox: "0 0 24 24", width: "17", height: "17", "aria-hidden": "true", focusable: "false" },
        h("path", { d: "M4 9.4h3.3L12 5.2v13.6l-4.7-4.2H4z", fill: "currentColor" }),
        h("path", { d: "M15.6 8.8a4.4 4.4 0 0 1 0 6.4M18.2 6.2a8 8 0 0 1 0 11.6", fill: "none", stroke: "currentColor", strokeWidth: "1.7", strokeLinecap: "round" })
      )
    );
  }
  function ExamplePairs({ pairs, speak, speaking, speakPrefix }) {
    return h("ul", { className: "de-pairs" }, pairs.map(([fr, ar]) => h("li", { key: fr },
      h("span", { lang: "ar", dir: "rtl" }, ar),
      h("span", { lang: "fr", dir: "ltr" },
        h("span", { className: "de-pair-text" }, highlighted(fr)),
        h(SpeakButton, { text: fr, speakKey: `${speakPrefix}:${fr}`, speak, speaking, label: "\u0627\u0633\u0645\u0639 \u0627\u0644\u0645\u062B\u0627\u0644 \u0628\u0627\u0644\u0641\u0631\u0646\u0633\u0627\u0648\u064A" })
      )
    )));
  }
  var quizStore = { answers: {}, round: {}, examAnswers: {}, examWrites: {}, examModel: {} };
  var QUIZ_PER_PAGE = 10;
  var LETTERS = ["A", "B", "C", "D"];
  function OptionButton({ label, text, state, disabled, onClick }) {
    return h("button", {
      type: "button", className: "de-opt", "data-state": state, disabled: disabled, onClick: onClick
    }, h("span", { className: "de-opt-key", dir: "ltr" }, label), h("span", { className: "de-opt-text", dir: "auto" }, text));
  }
  function McqItem({ item, number, id, store, onChange }) {
    const chosen = store[id];
    const answered = chosen !== undefined;
    return h("div", { className: "de-q", "data-answered": answered ? "true" : "false" },
      h("p", { className: "de-q-text" }, h("span", { className: "de-q-num", dir: "ltr" }, number), h("span", { className: "de-q-body", dir: "auto" }, item.q)),
      h("div", { className: "de-q-options" }, item.o.map((opt, i) => {
        let state = "idle";
        if (answered) state = i === item.c ? "correct" : (i === chosen ? "wrong" : "dim");
        return h(OptionButton, {
          key: i, label: LETTERS[i], text: opt, state: state, disabled: answered,
          onClick: () => { if (!answered) onChange(i); }
        });
      })),
      answered ? h("p", { className: "de-q-why" },
        h("span", { className: "de-q-verdict", "data-ok": chosen === item.c ? "true" : "false" }, chosen === item.c ? "\u0635\u062D" : "\u063A\u0644\u0637"),
        h("span", { className: "de-q-why-text", dir: "auto" }, item.ar)) : null
    );
  }
  function QuizPage({ page, pages, goTo }) {
    const lesson = (window.frenchBookQuiz || [])[page.lessonIndex];
    const [, setTick] = import_react.default.useState(0);
    const bump = () => setTick((t) => t + 1);
    const round = quizStore.round[page.lessonIndex] || 0;
    const totalRounds = Math.max(1, Math.ceil(lesson.items.length / QUIZ_PER_PAGE));
    const start = round * QUIZ_PER_PAGE;
    const slice = lesson.items.slice(start, start + QUIZ_PER_PAGE);
    let answered = 0;
    let correct = 0;
    lesson.items.forEach((item, i) => {
      const a = quizStore.answers[page.lessonIndex + ":" + i];
      if (a !== undefined) { answered += 1; if (a === item.c) correct += 1; }
    });
    const setRound = (r) => { quizStore.round[page.lessonIndex] = r; bump(); };
    return h("div", { className: "de-page-body de-quiz" },
      h("p", { className: "de-kicker" }, `Unit\u00E9 ${lesson.num} \u00B7 \u0627\u062E\u062A\u0628\u0631 \u0646\u0641\u0633\u0643`),
      h("h2", { className: "de-page-title" }, lesson.arTitle),
      h("p", { className: "de-page-hint" }, "٦٠ سؤال على الدرس: كلمات وقواعد. اختار إجابة واحدة، والصح بيبقى أخضر والغلط أحمر."),
      h("div", { className: "de-score" },
        h("div", { className: "de-score-row" },
          h("span", { className: "de-score-num", dir: "ltr" }, `${correct} / ${lesson.items.length}`),
          h("span", { className: "de-score-label" }, `جاوبت ${answered} · صح ${correct}`)),
        h("div", { className: "de-progress" }, h("span", { style: { width: `${Math.round((answered / lesson.items.length) * 100)}%` } }))),
      h("div", { className: "de-quiz-list" }, slice.map((item, k) => {
        const i = start + k;
        const id = page.lessonIndex + ":" + i;
        return h(McqItem, {
          key: id, item: item, number: `${i + 1}.`, id: id, store: quizStore.answers,
          onChange: (choice) => { quizStore.answers[id] = choice; bump(); }
        });
      })),
      h("div", { className: "de-quiz-nav" },
        h("button", { type: "button", className: "de-btn", disabled: round === 0, onClick: () => setRound(Math.max(0, round - 1)) }, "الـ١٠ اللي فاتوا"),
        h("span", { className: "de-quiz-count", dir: "ltr" }, `${round + 1} / ${totalRounds}`),
        h("button", { type: "button", className: "de-btn", disabled: round >= totalRounds - 1, onClick: () => setRound(Math.min(totalRounds - 1, round + 1)) }, "الـ١٠ اللي بعدهم"),
        h("button", { type: "button", className: "de-btn de-reset", onClick: () => {
          lesson.items.forEach((it, i) => { delete quizStore.answers[page.lessonIndex + ":" + i]; });
          quizStore.round[page.lessonIndex] = 0;
          bump();
        } }, "ابدأ من الأول")),
      h("div", { className: "de-quiz-nav de-lesson-jump" },
        h("span", { className: "de-quiz-count" }, "دروس تانية:"),
        arNums.map((n, i) => (window.frenchBookQuiz || [])[i] ? h("button", { type: "button", key: n, className: "de-btn", "aria-current": i === page.lessonIndex ? "page" : undefined,
          onClick: () => goTo(pages.findIndex((entry) => entry.kind === "quiz" && entry.lessonIndex === i)) }, n) : null))
    );
  }
  function WritingTask({ sec, id }) {
    const [, setTick] = import_react.default.useState(0);
    const bump = () => setTick((t) => t + 1);
    const value = quizStore.examWrites[id] || "";
    const words = value.trim() ? value.trim().split(/\s+/).length : 0;
    const shown = quizStore.examModel[id] === true;
    return h("div", { className: "de-writing" },
      sec.topic ? h("p", { className: "de-topic" }, h("strong", null, sec.topic)) : null,
      sec.points ? h("ul", { className: "de-points", dir: "auto" }, sec.points.map((p) => h("li", { key: p }, p))) : null,
      h("textarea", {
        className: "de-write", dir: "ltr", rows: 4, spellCheck: false, placeholder: "اكتب هنا…",
        value: value,
        onChange: (event) => { quizStore.examWrites[id] = event.target.value; bump(); }
      }),
      h("div", { className: "de-write-bar" },
        h("span", { className: "de-wordcount", dir: "ltr" }, `${words} كلمة`),
        h("button", { type: "button", className: "de-btn", onClick: () => { quizStore.examModel[id] = !shown; bump(); } },
          shown ? "اخفي الإجابة النموذجية" : "شوف الإجابة النموذجية")),
      shown ? h("div", { className: "de-model" },
        h("p", { className: "de-model-label" }, "إجابة نموذجية"),
        h("p", { className: "de-model-body", dir: "auto" }, sec.model),
        sec.note ? h("p", { className: "de-model-note" }, sec.note) : null) : null
    );
  }
  function ExamSection({ sec, si, examIndex, store, bump }) {
    return h("section", { className: "de-exam-section" },
      h("div", { className: "de-exam-head" }, h("h3", null, sec.title), h("span", { className: "de-marks" }, `${sec.marks} درجة`)),
      h("p", { className: "de-exam-instruction" }, sec.instruction),
      sec.text ? h("div", { className: "de-text" },
        sec.textLabel ? h("p", { className: "de-text-label" }, sec.textLabel) : null,
        h("p", { className: "de-text-body", dir: "auto" }, sec.text)) : null,
      sec.kind === "mcq" ? h("div", { className: "de-quiz-list" }, sec.items.map((item, ii) => {
        const id = examIndex + ":" + si + ":" + ii;
        return h(McqItem, { key: id, item: item, number: `${ii + 1}.`, id: id, store: store,
          onChange: (choice) => { store[id] = choice; bump(); } });
      })) : null,
      sec.kind === "writing" ? h(WritingTask, { sec: sec, id: examIndex + ":" + si }) : null
    );
  }
  function ExamPage({ page, pages, goTo }) {
    const exam = (window.frenchBookExams || [])[page.examIndex];
    const [, setTick] = import_react.default.useState(0);
    const bump = () => setTick((t) => t + 1);
    const store = quizStore.examAnswers;
    let got = 0;
    let answered = 0;
    let mcqMarks = 0;
    let mcqCount = 0;
    exam.sections.forEach((sec, si) => {
      if (sec.kind !== "mcq") return;
      const per = sec.marks / sec.items.length;
      sec.items.forEach((item, ii) => {
        mcqCount += 1;
        mcqMarks += per;
        const a = store[page.examIndex + ":" + si + ":" + ii];
        if (a !== undefined) { answered += 1; if (a === item.c) got += per; }
      });
    });
    return h("div", { className: "de-page-body de-exam-page" },
      h("p", { className: "de-kicker" }, `امتحان · ${exam.time}`),
      h("h2", { className: "de-page-title" }, exam.title),
      h("p", { className: "de-page-hint" }, exam.hint),
      exam.note ? h("p", { className: "de-exam-note" }, exam.note) : null,
      h("div", { className: "de-score" },
        h("div", { className: "de-score-row" },
          h("span", { className: "de-score-num", dir: "ltr" }, `${Math.round(got * 10) / 10} / ${Math.round(mcqMarks)}`),
          h("span", { className: "de-score-label" }, `درجات الاختيارات · جاوبت ${answered} من ${mcqCount}`)),
        h("div", { className: "de-progress" }, h("span", { style: { width: `${mcqCount ? Math.round((answered / mcqCount) * 100) : 0}%` } }))),
      h("div", { className: "de-exam-sections" }, exam.sections.map((sec, si) =>
        h(ExamSection, { key: sec.key || String(si), sec: sec, si: si, examIndex: page.examIndex, store: store, bump: bump }))),
      h("div", { className: "de-quiz-nav" },
        h("button", { type: "button", className: "de-btn de-reset", onClick: () => {
          exam.sections.forEach((sec, si) => {
            sec.items && sec.items.forEach((item, ii) => { delete store[page.examIndex + ":" + si + ":" + ii]; });
            delete quizStore.examWrites[page.examIndex + ":" + si];
            delete quizStore.examModel[page.examIndex + ":" + si];
          });
          bump();
        } }, "ابدأ النموذج من الأول")),
      h("div", { className: "de-quiz-nav de-lesson-jump" },
        h("span", { className: "de-quiz-count" }, "نماذج تانية:"),
        (window.frenchBookExams || []).map((ex, i) => h("button", { type: "button", key: ex.id || String(i), className: "de-btn", "aria-current": i === page.examIndex ? "page" : undefined,
          onClick: () => goTo(pages.findIndex((entry) => entry.kind === "exammodel" && entry.examIndex === i)) }, arNums[i])))
    );
  }
  function GrammarPage({ page, pages, goTo, speak, speaking }) {
    const lektion = lektionen[page.lessonIndex];
    const speakPrefix = `grammar:${page.lessonIndex}`;
    return h("div", { className: "de-lesson de-page-body" },
      h("div", { className: "de-lesson-top" },
        h("span", { className: "de-chip" }, `Unit\u00E9 ${lektion.num} \u00B7 ${chapters[page.lessonIndex]}`),
        h("nav", { className: "de-card-nav", "aria-label": "وحدات الكتاب" }, lektionen.map((item, i) =>
          h("button", { key: item.slug, type: "button", "aria-label": item.arTitle,
            "aria-current": i === page.lessonIndex ? "page" : undefined,
            onClick: () => goTo(pages.findIndex((entry) => entry.kind === "grammar" && entry.lessonIndex === i)) }, arNums[i]))
      ),
      h("h2", { className: "de-explain-title", lang: "fr", dir: "ltr" }, lektion.title),
      h("p", { className: "de-idea" }, `${lektion.arTitle} · ${lektion.pages}`),
      h("h3", { className: "de-section-label" }, "شرح بسيط", h("span", { lang: "fr", dir: "ltr" }, "R\u00E9sum\u00E9")),
      h("p", { className: "de-teach" }, withFrench(lektion.grammar)),
      h("h3", { className: "de-section-label" }, "مثال", h("span", { lang: "fr", dir: "ltr" }, "Exemple")),
      h(ExamplePairs, { pairs: [[lektion.example.de, lektion.example.ar]], speak, speaking, speakPrefix }),
      h("h3", { className: "de-section-label" }, "لازم تعرفه للامتحان", h("span", null, "\u0627\u0644\u0623\u0633\u0627\u0633\u064A\u0627\u062A")),
      h("ul", { className: "de-exam" }, (examEssentials[lektion.slug] || []).map((line) => h("li", { key: line }, withFrench(line)))),
      h("h3", { className: "de-section-label" }, "جرّب بنفسك", h("span", null, "الجواب مخفي")),
      h("div", { className: "de-phrase-list" }, (lektion.test || []).map((item, i) => h("details", { key: i, className: "de-practice" },
        h("summary", null, h("span", null, withFrench(item.q)), h("span", { className: "de-reveal" }, "الإجابة")),
        h("div", { className: "de-answer" },
          h("div", { className: "de-answer-row" }, h("strong", { dir: "auto" }, item.a))
        )
      )))),
      h("button", { type: "button", className: "de-btn de-explain-link",
        onClick: () => goTo(pages.findIndex((entry) => entry.kind === "explain" && entry.lessonIndex === page.lessonIndex && entry.pointIndex === -1)) }, "الشرح الكامل للدرس ده")
    );
  }
  function ExplainPage({ page, goTo, pages, speak, speaking }) {
    const lesson = (window.frenchBookExplain || [])[page.lessonIndex];
    const point = page.pointIndex >= 0 ? lesson.points[page.pointIndex] : null;
    const speakPrefix = `explain:${page.lessonIndex}:${page.pointIndex}`;
    const at = (pointIndex) => pages.findIndex((entry) => entry.kind === "explain" && entry.lessonIndex === page.lessonIndex && entry.pointIndex === pointIndex);
    const head = h("div", { className: "de-lesson-top de-explain-top" },
      h("span", { className: "de-chip" }, lesson.kicker),
      h("nav", { className: "de-card-nav de-explain-nav", "aria-label": "أجزاء الشرح" },
        h("button", { type: "button", "aria-current": page.pointIndex === -1 ? "page" : undefined, onClick: () => goTo(at(-1)) }, "البداية"),
        lesson.points.map((item, i) => h("button", { key: i, type: "button", "aria-label": item.title,
          "aria-current": i === page.pointIndex ? "page" : undefined, onClick: () => goTo(at(i)) }, arNums[i]))
      )
    );
    if (!point) {
      return h("div", { className: "de-lesson de-page-body" },
        head,
        h("h2", { className: "de-explain-title" }, `الدرس ${arNums[page.lessonIndex]}: ${lesson.title}`),
        h("p", { className: "de-teach" }, withFrench(lesson.lead)),
        h("h3", { className: "de-section-label" }, "الخطة", h("span", { lang: "fr", dir: "ltr" }, "Le plan")),
        h("ol", { className: "de-explain-plan" }, lesson.plan.map((line) => h("li", { key: line }, withFrench(line)))),
        h("p", { className: "de-note" }, withFrench(lesson.hint)),
        h("h3", { className: "de-section-label" }, "ابدأ من الجزء الأول", h("span", null, "٣ أجزاء")),
        h("div", { className: "de-point-list" }, lesson.points.map((item, i) =>
          h("button", { key: i, type: "button", className: "de-btn", onClick: () => goTo(at(i)) },
            h("span", { className: "de-point-num" }, arNums[i]), h("span", null, item.title)))),
        h("p", { className: "de-say-hint" }, "في كل جزء هتلاقي أمثلة بأزرار صوت، وجواب مخفي، وجملة غلط مشروحة عشان متكررهاش.")
      );
    }
    const mistake = point.mistake;
    return h("div", { className: "de-lesson de-page-body" },
      head,
      h("h2", { className: "de-explain-title" }, withFrench(point.title)),
      h("p", { className: "de-idea" }, withFrench(point.idea)),
      h("h3", { className: "de-section-label" }, "يعني إيه؟", h("span", { lang: "fr", dir: "ltr" }, "C\u2019est quoi ?")),
      h("p", { className: "de-teach" }, withFrench(point.what)),
      h("h3", { className: "de-section-label" }, "ليه الفرنساوي بيعمل كده؟", h("span", null, "عشان تفهم مش تحفظ")),
      h("p", { className: "de-teach de-why" }, withFrench(point.why)),
      h("h3", { className: "de-section-label" }, "القاعدة بالكلام العادي", h("span", { lang: "fr", dir: "ltr" }, "La r\u00E8gle")),
      h("ol", { className: "de-steps" }, point.rule.map((line) => h("li", { key: line }, withFrench(line)))),
      h("h3", { className: "de-section-label" }, "أمثلة", h("span", { lang: "fr", dir: "ltr" }, "Exemples")),
      h("p", { className: "de-say-hint" }, "دوس على زرار الصوت جنب أي جملة تسمعها بالفرنساوي."),
      h(ExamplePairs, { pairs: point.examples, speak, speaking, speakPrefix }),
      h("p", { className: "de-note" }, withFrench(point.note)),
      h("h3", { className: "de-section-label" }, "الغلطة اللي الناس بتقع فيها", h("span", null, "خد بالك")),
      h("div", { className: "de-mistake" },
        h("div", { className: "de-mistake-row", "data-ok": "false" },
          h("span", { className: "de-mistake-mark", "aria-hidden": "true" }, "✗"),
          h("div", null,
            h("span", { className: "de-mistake-de", lang: "fr", dir: "ltr" },
              h("span", null, mistake.wrong),
              h(SpeakButton, { text: mistake.wrong, speakKey: `${speakPrefix}:wrong`, speak, speaking, label: "اسمع الجملة الغلط" })),
            h("p", { className: "de-mistake-ar" }, mistake.wrongAr))),
        h("div", { className: "de-mistake-row", "data-ok": "true" },
          h("span", { className: "de-mistake-mark", "aria-hidden": "true" }, "✓"),
          h("div", null,
            h("span", { className: "de-mistake-de", lang: "fr", dir: "ltr" },
              h("span", null, mistake.right),
              h(SpeakButton, { text: mistake.right, speakKey: `${speakPrefix}:right`, speak, speaking, label: "اسمع الجملة الصح" })),
            h("p", { className: "de-mistake-ar" }, mistake.rightAr))),
        h("p", { className: "de-mistake-why" }, withFrench(mistake.why))),
      h("details", { className: "de-practice" },
        h("summary", null, h("span", { className: "de-practice-tag" }, "اتأكد إنك فهمت"), h("span", null, withFrench(point.check.q)), h("span", { className: "de-reveal" }, "الإجابة")),
        h("div", { className: "de-answer" },
          h("div", { className: "de-answer-row" },
            h("strong", { lang: "fr", dir: "ltr" }, point.check.answer),
            h(SpeakButton, { text: point.check.answer, speakKey: `${speakPrefix}:check`, speak, speaking, label: "اسمع الإجابة" })),
          h("p", null, withFrench(point.check.why)))),
      h("div", { className: "de-explain-foot" },
        page.pointIndex < lesson.points.length - 1
          ? h("button", { type: "button", className: "de-btn", onClick: () => goTo(at(page.pointIndex + 1)) }, `الجزء اللي بعده: ${lesson.points[page.pointIndex + 1].title}`)
          : ((window.frenchBookQuiz || [])[page.lessonIndex]
            ? h("button", { type: "button", className: "de-btn", onClick: () => goTo(pages.findIndex((entry) => entry.kind === "quiz" && entry.lessonIndex === page.lessonIndex)) }, "خلصت الشرح، جرّب أسئلة الدرس")
            : h("button", { type: "button", className: "de-btn", onClick: () => goTo(pages.findIndex((entry) => entry.kind === "grammar" && entry.lessonIndex === page.lessonIndex)) }, "ارجع لكروت الدرس")))
    );
  }
  function LetterItem({ item, tone, speak, speaking, prefix }) {
    return h("div", { className: "de-ls-card", "data-tone": String(tone % 6) },
      h("div", { className: "de-ls-head" },
        h("span", { className: "de-ls-sign", lang: "fr", dir: "ltr" }, item.sign),
        item.ipa ? h("span", { className: "de-ls-ipa", lang: "fr", dir: "ltr" }, item.ipa) : null,
        h("span", { className: "de-ls-sound" }, item.sound)),
      h("p", { className: "de-ls-body" }, withFrench(item.body)),
      h("ul", { className: "de-ls-pos" }, item.pos.map((entry, i) => h("li", {
        key: i, className: "de-ls-row", "data-none": entry.none ? "true" : undefined
      },
        h("span", { className: "de-ls-where" }, entry.label),
        entry.none
          ? h("span", { className: "de-ls-none" }, entry.none)
          : h("span", { className: "de-ls-hit" },
            h("span", { className: "de-ls-word", lang: "fr", dir: "ltr" }, entry.word),
            h(SpeakButton, { text: entry.word, speakKey: prefix + ":" + entry.word, speak, speaking, label: "اسمع الكلمة بالفرنساوي" }),
            h("span", { className: "de-ls-ar" }, entry.ar),
            entry.say ? h("span", { className: "de-ls-say" }, entry.say) : null)))),
      item.note ? h("p", { className: "de-ls-note" }, withFrench(item.note)) : null,
      item.trap ? h("p", { className: "de-ls-trap" },
        h("span", { className: "de-ls-trap-tag" }, "خد بالك"),
        h("span", null, withFrench(item.trap))) : null
    );
  }
  function LettersPage({ page, pages, goTo, speak, speaking }) {
    const data = window.frenchBookLetters || { title: "الحروف والنطق", groups: [] };
    const groups = data.groups || [];
    const group = page.groupIndex >= 0 ? groups[page.groupIndex] : null;
    const at = (groupIndex) => pages.findIndex((entry) => entry.kind === "letters" && entry.groupIndex === groupIndex);
    const head = h("div", { className: "de-lesson-top de-explain-top" },
      h("span", { className: "de-chip" }, data.kicker || "الحروف والنطق"),
      h("nav", { className: "de-ls-nav", "aria-label": "أقسام الحروف" },
        h("button", { type: "button", "aria-current": page.groupIndex === -1 ? "page" : undefined, onClick: () => goTo(at(-1)) }, "البداية"),
        groups.map((item, i) => h("button", { key: item.id, type: "button", "aria-label": item.title,
          "aria-current": i === page.groupIndex ? "page" : undefined, onClick: () => goTo(at(i)) },
          h("span", { lang: "fr", dir: "ltr" }, item.kicker))))
    );
    if (!group) {
      return h("div", { className: "de-lesson de-page-body de-letters" },
        head,
        h("h2", { className: "de-explain-title" }, data.title),
        h("p", { className: "de-idea" }, withFrench(data.lead)),
        h("h3", { className: "de-section-label" }, "إزاي تستخدم القسم"),
        h("ol", { className: "de-steps" }, data.how.map((line) => h("li", { key: line }, withFrench(line)))),
        h("p", { className: "de-note" }, withFrench(data.note)),
        h("h3", { className: "de-section-label" }, "ابدأ من هنا", h("span", null, groups.length + " قسم")),
        h("div", { className: "de-point-list" }, groups.map((item, i) =>
          h("button", { key: item.id, type: "button", className: "de-btn", onClick: () => goTo(at(i)) },
            h("span", { className: "de-ls-mini", lang: "fr", dir: "ltr" }, item.kicker),
            h("span", null, item.title))))
      );
    }
    const practice = group.practice;
    const next = groups[page.groupIndex + 1];
    return h("div", { className: "de-lesson de-page-body de-letters" },
      head,
      h("h2", { className: "de-explain-title" }, group.title),
      h("p", { className: "de-idea" }, withFrench(group.lead)),
      practice ? h("div", { className: "de-ls-practice" }, practice.map((entry) => h("details", { key: entry.word, className: "de-practice" },
        h("summary", null,
          h("span", { className: "de-ls-word", lang: "fr", dir: "ltr" }, entry.word),
          h("span", { className: "de-ls-ar" }, entry.ar),
          h("span", { className: "de-reveal" }, "الإجابة")),
        h("div", { className: "de-answer" },
          h("div", { className: "de-answer-row" },
            h("strong", { lang: "ar", dir: "rtl" }, entry.say),
            h(SpeakButton, { text: entry.word, speakKey: "letters:practice:" + entry.word, speak, speaking, label: "اسمع الكلمة" })),
          h("p", null, withFrench(entry.why)))))) : null,
      (group.items || []).map((item, i) => h(LetterItem, { key: item.sign + i, item, tone: i, speak, speaking, prefix: "letters:" + group.id })),
      group.note ? h("p", { className: "de-note" }, withFrench(group.note)) : null,
      group.pairs ? h("div", null,
        h("h3", { className: "de-section-label" }, group.pairsTitle || "أمثلة"),
        h("ul", { className: "de-pairs" }, group.pairs.map((pair) => h("li", { key: pair[0] },
          h("span", { lang: "ar", dir: "rtl" }, pair[1]),
          h("span", { lang: "fr", dir: "ltr" },
            h("span", { className: "de-pair-text" }, pair[0]),
            h(SpeakButton, { text: pair[0], speakKey: "letters:pair:" + pair[0], speak, speaking, label: "اسمع الكلمة" })))))) : null,
      h("div", { className: "de-explain-foot" },
        next
          ? h("button", { type: "button", className: "de-btn", onClick: () => goTo(at(page.groupIndex + 1)) },
            "القسم اللي بعده: " + next.title)
          : h("button", { type: "button", className: "de-btn", onClick: () => goTo(0) }, "خلصت الحروف — ارجع للغلاف"))
    );
  }
  function App() {
    const { note, speaking, speak } = useSpeech();
    const pages = import_react.default.useMemo(buildPages, []);
    const [index, setIndex] = import_react.default.useState(() => {
      const params = new URLSearchParams(window.location.search);
      if (params.get("letters") !== null) {
        const wantedGroup = Number(params.get("letters"));
        const total = (window.frenchBookLetters || { groups: [] }).groups.length;
        const groupIndex = Number.isInteger(wantedGroup) && wantedGroup >= 1 && wantedGroup <= total ? wantedGroup - 1 : -1;
        return pages.findIndex((entry) => entry.kind === "letters" && entry.groupIndex === groupIndex);
      }
      const wanted = Number(params.get("explain"));
      if (Number.isInteger(wanted) && wanted > 0 && wanted <= (window.frenchBookExplain || []).length) {
        const found = pages.findIndex((entry) => entry.kind === "explain" && entry.lessonIndex === wanted - 1 && entry.pointIndex === -1);
        if (found >= 0) return found;
      }
      const quiz = Number(params.get("quiz"));
      if (Number.isInteger(quiz) && quiz > 0 && quiz <= (window.frenchBookQuiz || []).length) {
        const found = pages.findIndex((entry) => entry.kind === "quiz" && entry.lessonIndex === quiz - 1);
        if (found >= 0) return found;
      }
      const model = Number(params.get("exam"));
      if (Number.isInteger(model) && model > 0 && model <= (window.frenchBookExams || []).length) {
        const found = pages.findIndex((entry) => entry.kind === "exammodel" && entry.examIndex === model - 1);
        if (found >= 0) return found;
      }
      return 0;
    });
    const [dir, setDir] = import_react.default.useState("next");
    const [moved, setMoved] = import_react.default.useState(false);
    const touch = import_react.default.useRef(null);
    const goTo = import_react.default.useCallback((next) => {
      if (next === index || next < 0 || next >= pages.length) return;
      setDir(next > index ? "next" : "prev");
      setMoved(true);
      setIndex(next);
      const top = document.querySelector(".de-book")?.getBoundingClientRect().top;
      if (top < 0 || top > window.innerHeight) {
        const nav = document.querySelector(".de-mast");
        nav?.scrollIntoView({ block: "start", behavior: "instant" });
      }
    }, [index, pages.length]);
    const go2 = import_react.default.useCallback((delta) => goTo(index + delta), [goTo, index]);
    const jumpLesson = (n) => goTo(pages.findIndex((entry) => entry.kind === "grammar" && entry.lessonIndex === n));
    const jumpExplain = () => goTo(pages.findIndex((entry) => entry.kind === "explain" && entry.lessonIndex === 0 && entry.pointIndex === -1));
    const jumpLetters = () => goTo(pages.findIndex((entry) => entry.kind === "letters" && entry.groupIndex === -1));
    const jumpQuiz = () => goTo(pages.findIndex((entry) => entry.kind === "quiz"));
    const jumpExam = () => goTo(pages.findIndex((entry) => entry.kind === "exammodel"));
    import_react.default.useEffect(() => {
      const onKey = (event) => {
        if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey ||
          event.target instanceof Element && event.target.closest("button, summary, a, input, textarea, select, [contenteditable]")) return;
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          go2(1);
        } else if (event.key === "ArrowRight") {
          event.preventDefault();
          go2(-1);
        }
      };
      window.addEventListener("keydown", onKey);
      return () => window.removeEventListener("keydown", onKey);
    }, [go2]);
    const page = pages[index];
    const lektion = page.kind === "grammar" || page.kind === "words" ? lektionen[page.lessonIndex] : null;
    const hasQuiz = (window.frenchBookQuiz || []).length > 0;
    const hasExams = (window.frenchBookExams || []).length > 0;
    return h(FileCard, { lang: "ar", dir: "rtl" },
      h("header", { className: "de-mast" },
        h("div", { className: "de-mast-top" },
          h("span", { className: "de-flag", "aria-hidden": true }),
          h("span", null, h("strong", null, "فرنساوي"), h("small", null, "أولى ثانوي · الترم الأول")),
          h("span", { lang: "fr", dir: "ltr", className: "de-mast-de" }, "FRAN\u00C7AIS")
        ),
        h("nav", { className: "de-nav", "aria-label": "فهرس الكتاب" },
          h("button", { type: "button", "aria-current": index === 0 ? "page" : undefined, onClick: () => goTo(0) }, "الغلاف"),
          chapters.map((chapter, i) => h("button", { type: "button", key: chapter,
            "aria-current": page.kind !== "explain" && page.lessonIndex === i ? "location" : undefined, onClick: () => jumpLesson(i) }, chapter)),
          h("button", { type: "button", "aria-current": page.kind === "letters" ? "page" : undefined, onClick: jumpLetters }, "الحروف والنطق"),
          h("button", { type: "button", "aria-current": page.kind === "explain" ? "page" : undefined, onClick: jumpExplain }, "الشرح الكامل"),
          hasQuiz ? h("button", { type: "button", "aria-current": page.kind === "quiz" ? "page" : undefined, onClick: jumpQuiz }, "أسئلة الدروس") : null,
          hasExams ? h("button", { type: "button", "aria-current": page.kind === "exammodel" ? "page" : undefined, onClick: jumpExam }, "النماذج") : null
        )
      ),
      note === "novoice" ? h("p", { className: "de-voice-note" }, "موبايلك مش لاقي صوت فرنساوي. نزّله من إعدادات الموبايل: اللغة والإدخال، وبعدين تحويل النص لكلام، وبعدين نزّل فرنساوي، وبعدها اقفل الصفحة وافتحها تاني. الكلمات والمعاني شغالة عادي من غير صوت.") : null,
      note === "failed" ? h("p", { className: "de-voice-note" }, "الصوت مش راضي يشتغل على المتصفح ده. اقفل الصفحة وافتحها تاني، أو افتحها على كروم. الكلمات والمعاني شغالة عادي من غير صوت.") : null,
      h("div", {
        className: "de-book",
        onTouchStart: (event) => {
          const point = event.touches[0];
          const field = event.target && event.target.closest ? event.target.closest("textarea, input, select") : null;
          touch.current = { x: point.clientX, y: point.clientY, field: !!field };
        },
        onTouchEnd: (event) => {
          const start = touch.current;
          if (!start || start.field) return;
          const point = event.changedTouches[0];
          const dx2 = point.clientX - start.x;
          const dy = point.clientY - start.y;
          touch.current = null;
          if (Math.abs(dx2) > 45 && Math.abs(dx2) > Math.abs(dy) * 1.4) go2(dx2 < 0 ? 1 : -1);
        }
      },
        h("div", { className: "de-page", "data-kind": page.kind, "data-dir": moved ? dir : "none" },
          page.kind === "cover" ? h("div", { className: "de-cover" },
            h("p", { className: "de-kicker" }, "أولى ثانوي · الترم الأول"),
            h("h1", { className: "de-cover-title" }, "فرنساوي"),
            h("p", { className: "de-cover-sub" }, "الأبجدية والحروف المركبة بالنطق، وشرح كامل لكل وحدة، وكلمات الوحدات الأربعة، وأسئلة ونماذج امتحانات."),
            h("button", { type: "button", className: "de-btn de-video-link", onClick: jumpLetters }, "الحروف والأصوات وكل واحد في الأول والنص والآخر"),
            h("button", { type: "button", className: "de-btn de-video-link", onClick: jumpExplain }, "ابدأ الشرح الكامل من الوحدة الأولى"),
            h("div", { className: "de-cover-stats" },
              h("span", null, "٤ وحدات"),
              h("span", null, "٢٤٠ سؤال اختيار"),
              h("span", null, "٣ نماذج امتحانات")),
            h("p", { className: "de-cover-hint" }, "دوس على أي حرف أو كلمة تسمعها بالفرنساوي، وفي الشرح كل مثال جنبه زرار صوت. اسحب بصبعك أو دوس على السهمين تقلب الصفحة."),
            h(FileButton, { variant: "primary", onClick: () => go2(1) }, "افتح الكتاب")
          ) : null,
          page.kind === "alphabet" ? h("div", { className: "de-page-body" },
            h("p", { className: "de-page-title" }, "الأبجدية"),
            h("p", { className: "de-page-hint" }, "دوس على الحرف تسمع اسمه بالفرنساوي."),
            h("div", { className: "de-alpha" }, alphabet.map((item) => h("button", {
              key: item.letter,
              type: "button",
              className: "de-cell",
              "data-speaking": speaking === `letter:${item.letter}`,
              "aria-label": `حرف ${item.letter}، اسمه بالفرنساوي ${item.name}`,
              onClick: () => speak(item.letter, `letter:${item.letter}`)
            },
              h("span", { className: "de-letter", lang: "fr", dir: "ltr" }, item.letter),
              h("span", { className: "de-name" }, item.name)
            ))),
            h("p", { className: "de-page-hint" }, "بعد الأبجدية فيه قسم كامل للحروف اللي عليها علامات، والحروف المركبة، ونطق كل واحد جوه الكلمة."),
            h("button", { type: "button", className: "de-btn de-letters-link", onClick: jumpLetters }, "افتح قسم الحروف والنطق")
          ) : null,
          page.kind === "grammar" ? h(GrammarPage, { page, pages, goTo, speak, speaking }) : null,
          page.kind === "explain" ? h(ExplainPage, { page, pages, goTo, speak, speaking }) : null,
          page.kind === "letters" ? h(LettersPage, { page, pages, goTo, speak, speaking }) : null,
          page.kind === "quiz" ? h(QuizPage, { page, pages, goTo }) : null,
          page.kind === "exammodel" ? h(ExamPage, { page, pages, goTo }) : null,
          page.kind === "words" && lektion ? h("div", { className: "de-page-body" },
            h("p", { className: "de-kicker" }, `Unit\u00E9 ${lektion.num} \u00B7 \u0643\u0644\u0645\u0627\u062A ${page.part + 1} \u0645\u0646 ${page.parts}`),
            h("p", { className: "de-page-hint" }, "دوس على الكلمة تسمعها وتشوف معناها بالعربي."),
            h("div", { className: "de-grid" }, page.groups.map((group) => h(import_react.default.Fragment, { key: group.label },
              h("p", { className: "de-grid-label" }, group.label),
              group.items.map((item) => h(WordCard, {
                key: item.de, item: item, speakKey: `${lektion.slug}:${item.de}`, speak, speaking
              }))
            )))
          ) : null,
          page.kind === "exam" ? h("div", { className: "de-page-body" },
            h("p", { className: "de-kicker" }, "آخر صفحة"),
            h("p", { className: "de-page-title" }, "لو مش فاضل غير يوم"),
            h("ul", { className: "de-exam de-exam-tight" }, examPage.map((line) => h("li", { key: line }, withFrench(line))))
          ) : null
        ),
        h("div", { className: "de-bar" },
          h("button", { type: "button", className: "de-edge", "aria-label": "الصفحة اللي بعدها", onClick: () => go2(1), disabled: index === pages.length - 1 }, "←"),
          h("p", { className: "de-count", dir: "ltr" }, `${index + 1} / ${pages.length}`),
          h("button", { type: "button", className: "de-edge", "aria-label": "الصفحة اللي فاتت", onClick: () => go2(-1), disabled: index === 0 }, "→")
        )
      ),
      h(Closing, null, "مراجعة للترم الأول. الشرح والأمثلة والتدريبات هنا للمذاكرة.")
    );
  }
