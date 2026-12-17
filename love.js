const $ = s => document.querySelector(s);
const say = t => $('#msg').textContent = t;
const open = () => $('#next').hidden = false;

// Page 1: lantern in the dark
const dark = $('#dark');
if (dark) dark.onpointermove = dark.onpointerdown = e => {
  const r = dark.getBoundingClientRect();
  dark.style.setProperty('--x', e.clientX - r.left + 'px');
  dark.style.setProperty('--y', e.clientY - r.top + 'px');
};

// Page 2: stars
const stars = document.querySelectorAll('[data-msg]');
stars.forEach(s => s.onclick = () => {
  s.classList.add('lit');
  say(s.dataset.msg);
  if (document.querySelectorAll('.lit').length === stars.length) open();
});

// Page 3: riddle
document.querySelectorAll('[data-a]').forEach(b => b.onclick = () => {
  if (b.dataset.a === 'yes') {
    say('Yes. And all of mine lives with you.');
    open();
  } else say('Close, my clever one. Try again.');
});

// Page 4: hold the heart for 3 seconds
const hold = $('#hold');
if (hold) {
  let timer;
  hold.onpointerdown = () => {
    hold.classList.add('on');
    say('Can you feel it...');
    timer = setTimeout(() => {
      hold.textContent = '♥';
      say('It was always yours.');
      open();
    }, 3000);
  };
  hold.onpointerup = hold.onpointerleave = hold.onpointercancel = () => {
    clearTimeout(timer);
    hold.classList.remove('on');
  };
  hold.oncontextmenu = e => e.preventDefault();
}

// Page 5: moon
const moon = $('#moon');
if (moon) moon.onclick = () => {
  say('You found the last secret.');
  $('#end').hidden = false;
};
