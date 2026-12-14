(() => {
  const sections = [
    [
      ['branch', 'Мой редизайн страницы филиала', 'My redesign for a branch page'],
      ['locations', 'Исходный сайт сети с картой филиалов', 'Original website with a map of all branches']
    ],
    [
      ['brands', 'Новое меню выбора марки автомобиля', 'Redesigned vehicle make selector'],
      ['brands-old', 'Исходное меню со списком марок', 'Original text list of car makes'],
      ['brands-concept', 'Вариант с монохромными логотипами', 'Alternative with monochrome logos']
    ],
    [
      ['principles', 'Шаблон поста о работе автотехцентра', 'Post template for a behind-the-scenes story'],
      ['tyres', 'Советы по выбору зимних шин', 'How to choose winter tyres'],
      ['offer', 'Акция на шиномонтаж', 'Tyre fitting promotion'],
      ['opening', 'Анонс открытия филиала', 'New branch announcement'],
      ['holiday', 'Пост о новогодних украшениях на авто', 'Post about holiday decorations on cars'],
      ['winter', 'Вариант оформления поста о шинах', 'Alternative layout for the winter tyre post']
    ]
  ];
  const slides = sections.flat();
  const openButton = document.querySelector('#show-zetauto');
  const dialog = document.querySelector('#zetauto');
  const groups = dialog.querySelectorAll('.za-groups button');
  const view = dialog.querySelector('.za-view');
  const zoom = dialog.querySelector('.za-zoom');
  const image = zoom.querySelector('img');
  let current = 0;

  function show(index) {
    current = (index + slides.length) % slides.length;
    const slide = slides[current];
    const [file, ru, en] = slide;
    const section = sections.findIndex(group => group.includes(slide));
    groups.forEach((button, i) => button.setAttribute('aria-pressed', i === section));
    zoom.setAttribute('aria-pressed', 'false');
    zoom.classList.toggle('za-page', section === 0);
    zoom.classList.toggle('za-post', section === 2);
    image.alt = document.documentElement.lang === 'en' ? en : ru;
    image.src = 'zetauto/' + file + '.webp';
    dialog.querySelector('#za-caption').textContent = image.alt;
    dialog.querySelector('#za-count').textContent = String(current + 1).padStart(2, '0') + ' / ' + slides.length;
    view.scrollTo(0, 0);
  }

  groups.forEach((button, i) => {
    button.onclick = () => show(slides.indexOf(sections[i][0]));
  });
  dialog.querySelector('.za-prev').onclick = () => show(current - 1);
  dialog.querySelector('.za-next').onclick = () => show(current + 1);
  dialog.querySelector('.close').onclick = () => dialog.close();
  dialog.addEventListener('keydown', event => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    if (zoom.getAttribute('aria-pressed') === 'true') return;
    event.preventDefault();
    show(current + (event.key === 'ArrowLeft' ? -1 : 1));
  });
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right ||
        event.clientY < box.top || event.clientY > box.bottom) dialog.close();
  });

  // Сохраняем выбранный фрагмент длинного макета при смене масштаба.
  zoom.onclick = event => {
    const box = image.getBoundingClientRect();
    if (!box.width || !box.height) return;
    const area = view.getBoundingClientRect();
    const x = event.detail ? event.clientX - area.left : area.width / 2;
    const y = event.detail ? event.clientY - area.top : area.height / 2;
    const u = (area.left + x - box.left) / box.width;
    const v = (area.top + y - box.top) / box.height;
    zoom.setAttribute('aria-pressed', zoom.getAttribute('aria-pressed') !== 'true');
    view.scrollTo(image.clientWidth * u - x, image.clientHeight * v - y);
  };
  dialog.querySelector('.za-scale').onclick = () => zoom.click();
  openButton.onclick = () => {
    dialog.showModal();
    show(0);
  };
  openButton.hidden = false;
})();
