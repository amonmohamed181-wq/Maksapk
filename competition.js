document.addEventListener("DOMContentLoaded", ()=>{
  const startBtn = document.getElementById("startBtn");
  const quizDiv = document.getElementById("quiz");
  const questionEl = document.getElementById("question");
  const answersEl = document.getElementById("answers");
  const timerEl = document.getElementById("timer");
  const mistakesEl = document.getElementById("mistakes");

  const currentUser = localStorage.getItem("currentUser");
  let users = JSON.parse(localStorage.getItem("users") || "[]");
  let user = users.find(u => u.phone === currentUser);

  if(!user){
    alert("الرجاء تسجيل الدخول أولاً");
    window.location.href = "index.html";
  } else if(!user.paymentConfirmed){
    alert("يجب تأكيد الدفع أولاً");
    window.location.href = "payment.html";
  } else if(!user.approved){
    startBtn.disabled = true;
    startBtn.innerText = "انتظر موافقة الإدارة";
  } else {
    startBtn.disabled = false;
  }

  // مثال أسئلة (40 سؤال يمكن تعديلها)
  const questions = [
    {q:"السؤال 1: ما عاصمة مصر؟", a:["القاهرة","الإسكندرية","الجيزة","المنصورة"], correct:0},
    {q:"السؤال 2: 2+2=?", a:["3","4","5","6"], correct:1},
    {q:"السؤال 3: أكبر كوكب؟", a:["الأرض","المريخ","المشتري","الزُهرة"], correct:2},
    {q:"السؤال 4: أطول نهر؟", a:["النيل","الأمازون","الدانوب","الراين"], correct:0},
    {q:"السؤال 5: أصغر قارة؟", a:["آسيا","أفريقيا","أستراليا","أوروبا"], correct:2},
    {q:"السؤال 6: وحدة قياس التيار الكهربائي؟", a:["فولت","أوم","أمبير","واط"], correct:2},
    {q:"السؤال 7: عدد أيام الأسبوع؟", a:["5","6","7","8"], correct:2},
    {q:"السؤال 8: أسرع حيوان بري؟", a:["الأسد","الفهد","الحصان","الغزال"], correct:1},
    {q:"السؤال 9: أكبر محيط؟", a:["الأطلسي","الهادي","الهندي","المتجمد"], correct:1},
    {q:"السؤال 10: لغة البرازيل الرسمية؟", a:["إسبانية","برتغالية","إنجليزية","فرنسية"], correct:1},
    {q:"السؤال 11: أعلى جبل في العالم؟", a:["إيفرست","كينيا","الزهرة","أكونكاجوا"], correct:0},
    {q:"السؤال 12: عدد الكواكب في المجموعة الشمسية؟", a:["7","8","9","10"], correct:1},
    {q:"السؤال 13: أول رئيس للولايات المتحدة؟", a:["لينكولن","واشنطن","أدمز","جيفرسون"], correct:1},
    {q:"السؤال 14: أسرع طائرة؟", a:["سبيريت","كونكورد","SR-71","بوينغ747"], correct:2},
    {q:"السؤال 15: رمز الذهب الكيميائي؟", a:["Au","Ag","Fe","Hg"], correct:0},
    {q:"السؤال 16: أكبر قارة من حيث المساحة؟", a:["آسيا","أفريقيا","أوروبا","أمريكا"], correct:0},
    {q:"السؤال 17: أسرع حيوان بحري؟", a:["الدلفين","السمك الشراع","الحوت","القرش"], correct:1},
    {q:"السؤال 18: عدد أسنان الإنسان الدائم؟", a:["28","30","32","34"], correct:2},
    {q:"السؤال 19: أول دولة أرسلت إنسان للفضاء؟", a:["أمريكا","روسيا","الصين","اليابان"], correct:1},
    {q:"السؤال 20: أصغر دولة في العالم؟", a:["موناكو","سان مارينو","الفاتيكان","ليختنشتاين"], correct:2},
    {q:"السؤال 21: أطول حيوان بري؟", a:["الزرافة","الفيل","الخيول","الأيل"], correct:0},
    {q:"السؤال 22: أكبر صحراء في العالم؟", a:["الصحراء الكبرى","القطبية","أتاكاما","غوبي"], correct:0},
    {q:"السؤال 23: عدد اللاعبين في كرة القدم؟", a:["9","10","11","12"], correct:2},
    {q:"السؤال 24: أكبر بحيرة في العالم؟", a:["سوبيريور","فكتوريا","كاسبيان","ميشيغان"], correct:2},
    {q:"السؤال 25: أسرع سباحة في العالم؟", a:["فرس النهر","السمك","الدلفين","القرش"], correct:3},
    {q:"السؤال 26: أطول نهر في أفريقيا؟", a:["الكونغو","النيل","الزامبيزي","نينغو"], correct:1},
    {q:"السؤال 27: رمز الحديد الكيميائي؟", a:["Fe","Ir","Hg","Au"], correct:0},
    {q:"السؤال 28: أول من اكتشف أمريكا؟", a:["كولومبوس","فاسكو","ماجلان","كابوت"], correct:0},
    {q:"السؤال 29: أكبر حيوان على وجه الأرض؟", a:["الفيل","الحوت الأزرق","القرش","التمساح"], correct:1},
    {q:"السؤال 30: عاصمة فرنسا؟", a:["باريس","ليون","مارسيليا","ستراسبورغ"], correct:0},
    {q:"السؤال 31: رمز الأكسجين الكيميائي؟", a:["O","H","C","N"], correct:0},
    {q:"السؤال 32: عدد الحروف في الأبجدية العربية؟", a:["28","29","30","31"], correct:0},
    {q:"السؤال 33: أسرع حيوان في السماء؟", a:["الصقر","الحمامة","العقاب","الخفاش"], correct:0},
    {q:"السؤال 34: أكبر دولة في العالم مساحة؟", a:["كندا","روسيا","الصين","أمريكا"], correct:1},
    {q:"السؤال 35: من اخترع المصباح الكهربائي؟", a:["أينشتاين","تيسلا","إديسون","بيكون"], correct:2},
    {q:"السؤال 36: أول رئيس لمصر بعد الثورة؟", a:["نجيب","السادات","مبارك","السيسي"], correct:0},
    {q:"السؤال 37: أكبر محيط؟", a:["المتجمد","الهندي","الأطلسي","الهادي"], correct:3},
    {q:"السؤال 38: عدد القارات؟", a:["5","6","7","8"], correct:2},
    {q:"السؤال 39: أقرب كوكب للشمس؟", a:["الزهرة","الأرض","عطارد","المريخ"], correct:2},
    {q:"السؤال 40: أطول جسر في العالم؟", a:["دانيانغ–كونشان","غولدن غيت","بوسطن","نيويورك"], correct:0}
  ];

  let currentIndex = 0;
  let mistakes = 0;
  let timer;
  let timeLeft = 10;

  function startQuiz(){
    quizDiv.style.display = "block";
    startBtn.style.display = "none";
    showQuestion();
  }

  function showQuestion(){
    if(currentIndex >= questions.length){
      alert("انتهت المسابقة!");
      return;
    }

    const q = questions[currentIndex];
    questionEl.innerText = q.q;
    answersEl.innerHTML = "";

    q.a.forEach((ans, idx)=>{
      const btn = document.createElement("button");
      btn.innerText = ans;
      btn.addEventListener("click", ()=>{
        if(idx === q.correct){
          currentIndex++;
          timeLeft = 10;
          clearInterval(timer);
          showQuestion();
        } else {
          mistakes++;
          if(mistakes >= 3){
            alert("خسرت المسابقة بسبب 3 أخطاء!");
            user.blocked = true;
            users = users.map(u=>u.phone===user.phone?user:u);
            localStorage.setItem("users", JSON.stringify(users));
            window.location.href = "index.html";
          } else {
            alert("إجابة خاطئة! عدد الأخطاء: " + mistakes);
            timeLeft = 10;
            clearInterval(timer);
            showQuestion();
          }
        }
      });
      answersEl.appendChild(btn);
    });

    mistakesEl.innerText = "عدد الأخطاء: " + mistakes;
    timerEl.innerText = timeLeft;

    timer = setInterval(()=>{
      timeLeft--;
      timerEl.innerText = timeLeft;
      if(timeLeft <= 0){
        clearInterval(timer);
        mistakes++;
        if(mistakes >= 3){
          alert("خسرت المسابقة بسبب 3 أخطاء!");
          user.blocked = true;
          users = users.map(u => u.phone === user.phone ? user : u);
          localStorage.setItem("users", JSON.stringify(users));
          window.location.href = "index.html";
        } else {
          alert("انتهى الوقت! إجابة خاطئة.");
          timeLeft = 10;
          showQuestion();
        }
      }
    }, 1000);
  }

  startBtn.addEventListener("click", ()=>{
    if(user.approved && !user.blocked){
      startQuiz();
    } else if(user.blocked){
      alert("لقد تم حظرك من المسابقة بسبب الأخطاء السابقة.");
      window.location.href = "index.html";
    } else {
      alert("انتظر موافقة الإدارة أولاً");
    }
  });
});
