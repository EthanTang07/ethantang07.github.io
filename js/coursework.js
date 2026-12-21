/* =========================================================
   COURSEWORK DATA. Edit this list each semester; no HTML needed.

   Each block is one term. Every course in it gets that
   term's status label ("Completed", "In progress" or "Upcoming").
   Item numbers (01, 02...) are added automatically.

   To add a course, copy a line like this into a term's list:
     { code: "MECENG 40", title: "Thermodynamics", skills: "One line on what you learned" },

   To add a term, copy a whole block:
     {
       term: "Fall 2027",
       status: "Upcoming",
       courses: [
         { code: "...", title: "...", skills: "..." },
       ],
     },
   ========================================================= */

window.COURSEWORK = [
  {
    term: "Fall 2026",
    status: "Completed",
    courses: [
      { code: "MATSCI 45/45L", title: "Properties of Materials", skills: "Structure–property relationships, phase diagrams, mechanical testing; lab work in microscopy, hardness testing, tempering, and electroetching" },
      { code: "PHYSICS 7B", title: "Physics for Scientists & Engineers", skills: "Electricity & magnetism and circuits; lab instrumentation and oscilloscope work" },
    ],
  },
  {
    term: "Spring 2027",
    status: "Upcoming",
    courses: [
      { code: "ENGIN 26", title: "Three-Dimensional Modeling for Design", skills: "Parametric CAD, assemblies, engineering drawings, and a design-and-fabricate group project" },
      { code: "MECENG C85", title: "Introduction to Solid Mechanics", skills: "Stress, strain, and how parts actually fail" },
      { code: "ENGIN 7", title: "Introduction to Computer Programming & Numerical Methods", skills: "MATLAB for engineering analysis" },
      { code: "MATH 54", title: "Linear Algebra & Differential Equations", skills: "The math behind dynamics, vibrations, and control" },
    ],
  },
];

/* ---------- Renders the list into #coursework [data-coursework] ---------- */
(function () {
  const root = document.querySelector("[data-coursework]");
  if (!root || !Array.isArray(window.COURSEWORK)) return;

  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  };

  let item = 0;
  window.COURSEWORK.forEach((group) => {
    const status = group.status || "";
    const statusKey = status.toLowerCase().replace(/[^a-z]+/g, "-");

    const block = el("div", "bom__group");
    const head = el("h3", "bom__term mono");
    head.append(el("span", null, group.term));
    head.append(el("span", "bom__term-sep", " · "));
    head.append(el("span", "bom__term-status", status));
    block.append(head);

    const list = el("ol", "bom__rows");
    (group.courses || []).forEach((c) => {
      item += 1;
      const row = el("li", "bom__row");
      row.append(el("span", "bom__no mono", String(item).padStart(2, "0")));
      row.append(el("span", "bom__code mono", c.code));
      const name = el("span", "bom__title", c.title);
      row.append(name);
      row.append(el("span", "bom__skills", c.skills));
      const tag = el("span", "bom__status bom__status--" + statusKey, status);
      row.append(tag);
      list.append(row);
    });
    block.append(list);
    root.append(block);
  });
})();
