    const words = ["Mohammed Aadhil K"];
let i = 0;
let j = 0;
let currentWord = '';
let isDeleting = false;
const typewriter = document.getElementById("typewriter");

function type() {
  currentWord = words[i];
  if (isDeleting) {
    typewriter.textContent = currentWord.substring(0, j--);
    if (j < 0) {
      isDeleting = false;
      i = (i + 1) % words.length;
    }
  } else {
    typewriter.textContent = currentWord.substring(0, j++);
    if (j === currentWord.length + 1) {
      isDeleting = true;
      setTimeout(type, 800); return;
    }
  }
  setTimeout(type, isDeleting ? 50 : 100);
}

document.addEventListener("DOMContentLoaded", type);
