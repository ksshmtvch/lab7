// Мобильное меню: кнопка «Меню» показывает и прячет пункты меню
document.querySelector(".nav__toggle").addEventListener("click", function () { // находим кнопку «Меню» и вешаем обработчик клика
  var nav = document.querySelector(".nav"); // находим полосу меню
  var open = nav.classList.toggle("is-open"); // добавляем/убираем класс is-open; open = true, если меню теперь открыто
  this.setAttribute("aria-expanded", open); // сообщаем экранному диктору, открыто меню или нет
}); // конец обработчика клика по кнопке

// После выбора пункта меню закрываем его
document.querySelectorAll(".nav__list a").forEach(function (link) { // перебираем все ссылки меню
  link.addEventListener("click", function () { // на каждую ссылку вешаем обработчик клика
    document.querySelector(".nav").classList.remove("is-open"); // убираем класс is-open: меню закрывается
    document.querySelector(".nav__toggle").setAttribute("aria-expanded", "false"); // помечаем, что меню закрыто
  }); // конец обработчика клика по ссылке
}); // конец перебора ссылок
