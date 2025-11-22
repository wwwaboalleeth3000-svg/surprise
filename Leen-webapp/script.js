document.getElementById("toMain").addEventListener("click", () => {
  document.getElementById("home").classList.add("hidden");
  document.getElementById("main").classList.remove("hidden");

  // تأثير قلوب
  for (let i = 0; i < 10; i++) {
    const heart = document.createElement("div");
    heart.className = "heart";
    heart.style.left = Math.random() * 100 + "vw";
    document.body.appendChild(heart);

    setTimeout(() => heart.remove(), 2000);
  }
});