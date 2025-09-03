const teachers = { "teacher1": "12345", "teacher2": "67890" };
let questions = [];
const ideas = [
  "استخدم الألعاب التعليمية في بداية الحصة.",
  "اطلب من الطلاب تمثيل الدرس كمسرحية قصيرة.",
  "استخدم فيديو قصير لفتح موضوع جديد.",
  "قسم الطلاب إلى مجموعات ليتنافسوا على حل الألغاز.",
  "استخدم Kahoot أو Quizizz لعمل مسابقات تفاعلية."
];
function login() {
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;
  const message = document.getElementById("loginMessage");
  if (teachers[username] && teachers[username] === password) {
    document.getElementById("loginSection").style.display = "none";
    document.getElementById("dashboard").style.display = "block";
    document.getElementById("teacherName").innerText = username;
  } else {
    message.innerText = "❌ اسم المستخدم أو كلمة المرور غير صحيحة";
    message.style.color = "red";
  }
}
function showDetails(studentName) {
  document.getElementById('studentDetails').innerText = "هنا تظهر نتائج وواجبات " + studentName;
}
document.getElementById('lessonForm')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const title = document.getElementById('lessonTitle').value;
  const content = document.getElementById('lessonContent').value;
  const li = document.createElement('li');
  li.textContent = `${title}: ${content}`;
  document.getElementById('lessonList').appendChild(li);
  e.target.reset();
});
function addQuestion() {
  const q = document.getElementById("question").value;
  const o1 = document.getElementById("option1")?.value;
  const o2 = document.getElementById("option2")?.value;
  const o3 = document.getElementById("option3")?.value;
  const correct = parseInt(document.getElementById("correct")?.value);
  if(q && o1 && o2 && o3 && [1,2,3].includes(correct)) {
    const questionObj = { question: q, options: [o1,o2,o3], correct: correct };
    questions.push(questionObj);
    const li = document.createElement("li");
    li.textContent = q + " (الإجابة الصحيحة: " + correct + ")";
    document.getElementById("questionsList").appendChild(li);
  } else { alert("❌ أدخل جميع البيانات بشكل صحيح"); }
}
function finishExam() {
  if(questions.length === 0) { alert("لم تتم إضافة أي أسئلة!"); return; }
  document.getElementById("takeExam").style.display = "block";
  const form = document.getElementById("examForm");
  form.innerHTML = "";
  questions.forEach((q, i) => {
    const div = document.createElement("div");
    div.innerHTML = `<p>${i+1}. ${q.question}</p>`;
    q.options.forEach((opt, j) => {
      div.innerHTML += `<label><input type="radio" name="q${i}" value="${j+1}">${opt}</label><br>`;
    });
    form.appendChild(div);
  });
}
function submitExam() {
  let score = 0;
  questions.forEach((q,i)=>{
    const answer = document.querySelector(`input[name="q${i}"]:checked`);
    if(answer && parseInt(answer.value)===q.correct) score++;
  });
  document.getElementById("examResult").innerText = `النتيجة: ${score} من ${questions.length}`;
}
function showIdea() {
  const randomIdea = ideas[Math.floor(Math.random()*ideas.length)];
  document.getElementById("ideaBox").textContent = randomIdea;
}
