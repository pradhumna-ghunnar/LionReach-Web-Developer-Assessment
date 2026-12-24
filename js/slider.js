// Services slider: the arrows scroll the list by one card
const slider = document.getElementById('slider');

document.querySelectorAll('.arrow').forEach(button => {
  button.addEventListener('click', () => {
    const step = slider.querySelector('.slide').offsetWidth + 20; // card + gap
    const atEnd = slider.scrollLeft + slider.clientWidth >= slider.scrollWidth - 5;
    const atStart = slider.scrollLeft <= 5;
    const dir = Number(button.dataset.dir);

    if (dir === 1 && atEnd) slider.scrollTo({ left: 0 });
    else if (dir === -1 && atStart) slider.scrollTo({ left: slider.scrollWidth });
    else slider.scrollBy({ left: dir * step });
  });
});
