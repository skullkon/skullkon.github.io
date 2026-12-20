const button = document.querySelector('button');
const label = button.querySelector('span');
const field = document.querySelector('input');
const url = location.protocol === 'file:' ? 'https://skullkon.github.io/go/' : location.origin + location.pathname;
let timer;
button.hidden = false;
button.addEventListener('click', async () => {
  clearTimeout(timer);
  field.hidden = true;
  label.textContent = 'Поделиться';
  if (navigator.share) {
    try {
      await navigator.share({ title: 'Юра и Батя', url });
      return;
    } catch (error) {
      if (error.name === 'AbortError') return;
    }
  }
  try {
    await navigator.clipboard.writeText(url);
    label.textContent = 'Ссылка скопирована';
    timer = setTimeout(() => { label.textContent = 'Поделиться'; }, 2600);
  } catch {
    field.value = url;
    field.hidden = false;
    field.select();
  }
});
