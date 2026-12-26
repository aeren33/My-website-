const loginForm = document.getElementById("loginForm");
const errorMsg = document.getElementById("errorMsg");

loginForm.addEventListener("submit", function (event) {
  // Page auto-reload ဖြစ်သွားတာကို တားဆီးရန်
  event.preventDefault();

  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value;

  // အခြေခံ စစ်ဆေးမှု (Demo အတွက်သာ)
  if (!username || !password) {
    errorMsg.textContent = "Username နှင့် Password နှစ်ခုလုံး ထည့်ပါ။";
    return;
  }

  // ဥပမာအားဖြင့် စစ်ဆေးခြင်း (Production မှာ Backend API သုံးရမည်)
  if (username === "admin" && password === "123456") {
    // နောက် page မှာ သုံးဖို့ login status ကို သိမ်းထားနိုင်သည်
    sessionStorage.setItem("loggedInUser", username);

    // နောက် HTML file တစ်ခုသို့ ပြောင်းခြင်း
    window.location.href = "dashboard.html";
  } else {
    errorMsg.textContent = "Username သို့မဟုတ် Password မှားယွင်းနေပါသည်။";
  }
});
