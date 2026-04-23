const menuItems = document.querySelectorAll('.menu-item');
const pages = document.querySelectorAll('.page');
const title = document.getElementById('page-title');

const titleMap = {
  category: '分类管理',
  tag: '标签管理',
  user: '用户管理',
};

menuItems.forEach((item) => {
  item.addEventListener('click', () => {
    const current = item.dataset.page;

    menuItems.forEach((menu) => menu.classList.remove('active'));
    item.classList.add('active');

    pages.forEach((page) => {
      page.classList.toggle('active', page.id === `page-${current}`);
    });

    title.textContent = titleMap[current];
  });
});
