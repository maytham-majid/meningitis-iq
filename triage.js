
function showPage(page) {
  document.querySelectorAll("main section").forEach(s => {
    s.hidden = s.id !== page;
  });

  document.querySelectorAll("nav button").forEach((b, i) => {
    b.classList.toggle("active",
      ["check", "learn", "vaccines"][i] === page);
  });

  location.hash = page;
}

const ages = [
  ["👶", "أقل من 3 أشهر"],
  ["🍼", "3 – 11 شهر"],
  ["🧒", "1 – 4 سنوات"],
  ["🎒", "5 – 14 سنة"],
  ["👨", "15 – 59 سنة"],
  ["👴", "60 سنة وأكثر"]
];

let age = "";

function startCheck() {
  document.getElementById("question").innerHTML = `
    <div class="notice">
      إذا تشك بالتهاب السحايا، اطلب الرعاية الطبية
      فوراً ولا تنتظر نتيجة الاستبيان.
    </div>
    <progress value="1" max="3"></progress>
    <h2>كم عمر المريض؟</h2>
    <div class="grid">
      ${ages.map((a,i) => `
        <button class="option" onclick="selectAge(${i})">
          <span class="emoji">${a[0]}</span>
          ${a[1]}
        </button>
      `).join("")}
    </div>
  `;
}

function selectAge(i) {
  age = ages[i][1];

  document.getElementById("question").innerHTML = `
    <progress value="2" max="3"></progress>
    <h2>هل توجد أعراض حالياً؟</h2>
    <div class="grid">
      <button class="option" onclick="result('yes')">نعم</button>
      <button class="option" onclick="result('no')">لا</button>
      <button class="option" onclick="result('unknown')">ما أعرف</button>
    </div>
    <button class="next" onclick="startCheck()">رجوع</button>
  `;
}

function result(answer) {
  const message = answer === "no"
    ? "غياب الأعراض لا يستبعد المرض. إذا خالطت شخصاً مصاباً، تواصل مع الطبيب سريعاً."
    : "اطلب تقييماً طبياً عاجلاً عند الاشتباه بالتهاب السحايا.";

  document.getElementById("question").innerHTML = `
    <progress value="3" max="3"></progress>
    <h2>التوجيه الصحي</h2>
    <div class="notice">${message}</div>
    <p>عند وجود تشنج أو اضطراب الوعي أو صعوبة التنفس
    أو طفح لا يختفي بالضغط، توجه للطوارئ فوراً.</p>
    <p>نتمنى لكم الصحة والعافية.</p>
    <button class="next" onclick="startCheck()">ابدأ من جديد</button>
  `;
}

document.getElementById("education").innerHTML = `
  <details open>
    <summary>شنو هو التهاب السحايا؟</summary>
    <p>التهاب يصيب الأغشية المحيطة بالدماغ والنخاع الشوكي.</p>
  </details>
  <details>
    <summary>الأعراض</summary>
    <p>الحمى، الصداع، تيبس الرقبة، القيء،
    الحساسية للضوء واضطراب الوعي.</p>
  </details>
  <details>
    <summary>علامات الخطر</summary>
    <p>الاشتباه بالتهاب السحايا يستدعي تقييماً طبياً عاجلاً.</p>
  </details>
  <details>
    <summary>الوقاية</summary>
    <p>اللقاحات المناسبة والنظافة وتجنب مشاركة الأدوات الشخصية.</p>
  </details>
`;

document.getElementById("vaccine-content").innerHTML = `
  <details open>
    <summary>لقاحات الوقاية</summary>
    <p>توجد لقاحات ضد بعض مسببات التهاب السحايا،
    منها المكورات السحائية والمكورات الرئوية والمستدمية النزلية Hib.</p>
    <p>استشر الطبيب لتحديد اللقاح المناسب حسب العمر والحالة الصحية.</p>
  </details>
`;

startCheck();

const page = location.hash.slice(1);
showPage(["check","learn","vaccines"].includes(page) ? page : "check");
