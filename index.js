document.addEventListener("DOMContentLoaded", ()=>{

  const loginBtn = document.getElementById("loginBtn");
  const phoneInput = document.getElementById("phone");

  loginBtn.addEventListener("click", ()=>{
    const phone = phoneInput.value.trim();
    if(!phone) return alert("ادخل رقم الهاتف");

    localStorage.setItem("currentUser", phone);

    // التحقق من رقم الإدارة
    if(phone === "01554088478"){
      window.location.href = "admin.html"; // توجيه مباشر للإدارة
      return;
    }

    // التحقق من اللاعبين
    let users = JSON.parse(localStorage.getItem("users") || "[]");
    let user = users.find(u => u.phone === phone);

    if(!user){
      // إنشاء حساب جديد
      const name = prompt("ادخل اسمك");
      const newUser = {
        name,
        phone,
        paymentConfirmed: false,
        approved: false,
        blocked: false,
        score: 0
      };
      users.push(newUser);
      localStorage.setItem("users", JSON.stringify(users));
    }

    window.location.href = "payment.html"; // توجيه للاشتراك والدفع
  });

});
