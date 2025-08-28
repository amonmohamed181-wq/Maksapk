const currentUser = localStorage.getItem("currentUser");
let users = JSON.parse(localStorage.getItem("users") || "[]");
let user = users.find(u => u.phone === currentUser);

if(!user){
  alert("الرجاء تسجيل الدخول أولاً");
  window.location.href = "index.html";
}

const confirmBtn = document.getElementById("confirmPayment");
confirmBtn.addEventListener("click", ()=>{
  const paidNumber = document.getElementById("paidNumber").value.trim();
  if(!paidNumber) return alert("ادخل رقم الهاتف المحول منه");

  user.paymentConfirmed = true;
  user.paidNumber = paidNumber;
  users = users.map(u => u.phone === user.phone ? user : u);
  localStorage.setItem("users", JSON.stringify(users));

  alert("تم إرسال طلب الدفع للإدارة، انتظر الموافقة");
  window.location.href = "competition.html";
});
