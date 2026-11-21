const form = document.getElementById('signup-form');
const email = document.getElementById('email');
const agree = document.getElementById('agree');
const msg = document.getElementById('signup-msg');

form.addEventListener('submit', (e) => {
  e.preventDefault();

  if (!email.checkValidity() || !email.value.trim()) {
    msg.textContent = '이메일 주소를 다시 확인해 주세요.';
    msg.className = 'signup-msg error';
    email.focus();
    return;
  }

  if (!agree.checked) {
    msg.textContent = '개인정보 수집에 동의해 주세요.';
    msg.className = 'signup-msg error';
    agree.focus();
    return;
  }

  // shortcut: 이메일을 어디에도 저장하지 않음, 신청 폼(Google Forms 등)을 만들면 여기서 전송하도록 연결
  msg.textContent = '신청해 주셔서 감사합니다! 베타테스트 안내를 보내 드릴게요.';
  msg.className = 'signup-msg success';
  form.reset();
});
