document.addEventListener("DOMContentLoaded", ()=>{
  const tbody = document.querySelector("#leaderboard tbody");

  let users = JSON.parse(localStorage.getItem("users") || "[]");

  // فلترة اللاعبين الذين أنهوا المسابقة بدون حظر
  let topUsers = users.filter(u => u.score === 40 && !u.blocked);

  // ترتيب اللاعبين حسب الترتيب (يمكنك ترتيب حسب الوقت أو الدرجة)
  topUsers = topUsers.slice(0,50); // أفضل 50 لاعب

  topUsers.forEach((u, idx)=>{
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${idx+1}</td>
      <td>${u.name}</td>
      <td>${u.phone}</td>
      <td>${u.score}</td>
      <td>
        <input type="text" placeholder="أدخل رقم كاش" id="cash-${u.phone}">
        <button data-phone="${u.phone}" class="saveCash">حفظ</button>
      </td>
    `;
    tbody.appendChild(tr);
  });

  // حفظ رقم الكاش وإرساله للإدارة
  document.querySelectorAll(".saveCash").forEach(btn=>{
    btn.addEventListener("click", ()=>{
      const phone = btn.dataset.phone;
      const input = document.getElementById(`cash-${phone}`);
      const cashNumber = input.value.trim();
      if(!cashNumber) return alert("أدخل رقم كاش");

      users = users.map(u=>{
        if(u.phone === phone){
          u.cashNumber = cashNumber;
        }
        return u;
      });

      localStorage.setItem("users", JSON.stringify(users));
      alert("تم حفظ رقم الكاش بنجاح، سيتم إرساله للإدارة");
    });
  });
});
