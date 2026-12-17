const $ = s => document.querySelector(s);

function heart() {
  const h = document.createElement('span');
  h.className = 'fall';
  h.textContent = ['❤️','💕','💖','🌹'][Math.floor(Math.random() * 4)];
  h.style.left = Math.random() * 95 + 'vw';
  h.style.fontSize = 14 + Math.random() * 24 + 'px';
  h.style.animationDuration = 3 + Math.random() * 4 + 's';
  document.body.append(h);
  setTimeout(() => h.remove(), 7000);
}
const burst = () => { for (let i = 0; i < 80; i++) setTimeout(heart, i * 20); };
setInterval(heart, 600);

// Page 2: reasons
document.querySelectorAll('[data-msg]').forEach(b => b.onclick = () => {
  b.classList.add('open');
  $('#msg').textContent = b.dataset.msg;
});

// Page 3: typing letter
const letter = $('#type');
if (letter) {
  const text = letter.textContent;
  let i = 0;
  letter.textContent = '';
  const timer = setInterval(() => {
    letter.textContent = text.slice(0, ++i);
    if (i >= text.length) clearInterval(timer);
  }, 40);
}

// Page 4: game
let score = 0;
const target = $('#target');
if (target) target.onclick = () => {
  $('#score').textContent = ++score + ' / 10';
  target.style.left = Math.random() * 75 + '%';
  target.style.top = Math.random() * 70 + '%';
  if (score === 10) {
    target.hidden = true;
    $('#next').hidden = false;
    burst();
  }
};

// Page 5: the question
const no = $('#no');
if (no) {
  const run = () => {
    no.style.position = 'fixed';
    no.style.left = Math.random() * 70 + 'vw';
    no.style.top = Math.random() * 85 + 'vh';
  };
  no.onpointerenter = run;
  no.onclick = run;
  $('#yes').onclick = () => {
    $('#q').textContent = 'I love you, Sham ❤';
    $('#answer').textContent = 'You just made me the happiest person. Now come and collect your hug and kiss, babiye!';
    no.hidden = true;
    burst();
    setInterval(burst, 3000);
  };
}
