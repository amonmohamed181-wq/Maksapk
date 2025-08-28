document.addEventListener("DOMContentLoaded", ()=>{
  const currentUser = localStorage.getItem("currentUser");
  if(currentUser !== "01554088478"){
    alert("غير مسموح لك بالدخول");
    window.location.href = "index.html";
  }

  let users = JSON.parse(localStorage.getItem("users") || "[]");
  const requestsDiv = document.getElementById("requests");

  function renderRequests(){
    requestsDiv.innerHTML = "";
    users.filter(u=>u.paymentConfirmed && !u.approved && !u.blocked).forEach((u, idx)=>{
      const div = document.createElement("div");
      div.innerHTML = `<p>${u.name} - ${u.phone}</p>
        <button data-phone="${u.phone}" class="approve">موافقة</button>
        <button data-phone="${u.phone}" class="reject">رفض</button>`;
      requestsDiv.appendChild(div);
    });

    document.querySelectorAll(".approve").forEach(btn=>{
      btn.addEventListener("click", ()=>{
        const phone = btn.dataset.phone;
        users = users.map(u=>{
          if(u.phone===phone) u.approved = true;
          return u;
        });
        localStorage.setItem("users", JSON.stringify(users));
        renderRequests();
      });
    });

    document.querySelectorAll(".reject").forEach(btn=>{
      btn.addEventListener("click", ()=>{
        const phone = btn.dataset.phone;
        users = users.map(u=>{
          if(u.phone===phone) u.blocked = true;
          return u;
        });
        localStorage.setItem("users", JSON.stringify(users));
        renderRequests();
      });
    });
  }

  renderRequests();
});
