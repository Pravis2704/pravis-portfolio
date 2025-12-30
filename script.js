const text = "AI/ML Engineering Student | Developer | Innovator";
let i = 0;

function typingEffect() {
  if (i < text.length) {
    document.querySelector(".typing-text").textContent += text.charAt(i);
    i++;
    setTimeout(typingEffect, 100);
  }
}

window.onload = typingEffect;
