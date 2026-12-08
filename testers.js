// Help visitors with an older cached page reach the public app.
const form = document.getElementById('tester-form');
if (form) {
  form.addEventListener('submit', event => event.preventDefault());
  const message = document.createElement('p');
  message.textContent = 'ERGPath is now available free on Google Play.';
  const link = document.createElement('a');
  link.className = 'btn';
  link.href = 'https://play.google.com/store/apps/details?id=com.ergpath.app';
  link.textContent = 'GET IT ON GOOGLE PLAY';
  form.replaceChildren(message, link);
}
