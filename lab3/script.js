document.addEventListener('DOMContentLoaded', function () {
    // 1. Выделение раздела страницы при выборе пункта меню
    let currentHighlightedSection = null;
    const navLinks = document.querySelectorAll('.nav-link');

    navLinks.forEach(function (link) {
        link.addEventListener('click', function () {
            const targetId = this.getAttribute('href');
            if (targetId && targetId.startsWith('#')) {
                const targetSection = document.querySelector(targetId);
                if (targetSection) {
                    if (currentHighlightedSection && currentHighlightedSection !== targetSection) {
                        currentHighlightedSection.classList.remove('active-section');
                    }
                    targetSection.classList.add('active-section');
                    currentHighlightedSection = targetSection;
                }
            }
        });
    });

    // 2. Выделение тенью содержимого ячеек столбца при нажатии на его заголовок
    const table = document.getElementById('breeds-table');
    if (table) {
        const headers = table.querySelectorAll('thead th');
        const tbodyRows = table.querySelectorAll('tbody tr');
        let activeColumnIndex = null;

        headers.forEach(function (th, colIndex) {
            th.addEventListener('click', function () {
                // Снимаем тень со всех ячеек таблицы
                tbodyRows.forEach(function (row) {
                    Array.from(row.cells).forEach(function (cell) {
                        cell.classList.remove('column-shadow');
                    });
                });

                // Если нажали повторно на тот же заголовок — просто снимаем выделение
                if (activeColumnIndex === colIndex) {
                    activeColumnIndex = null;
                } else {
                    // Иначе выделяем новый выбранный столбец
                    tbodyRows.forEach(function (row) {
                        if (row.cells[colIndex]) {
                            row.cells[colIndex].classList.add('column-shadow');
                        }
                    });
                    activeColumnIndex = colIndex;
                }
            });
        });
    }

    // 3. Отображение содержимого элементов <aside> во всплывающем окне
    const asideBlocks = document.querySelectorAll('aside');
    asideBlocks.forEach(function (aside) {
        aside.addEventListener('click', function () {
            alert(this.innerText.trim());
        });
    });

    // 4. Обработка кнопок сброса и отправки опросной формы
    const surveyForm = document.getElementById('dog-survey-form');
    if (surveyForm) {
        const formFields = surveyForm.querySelectorAll(
            'input:not([type="submit"]):not([type="reset"]), textarea, select'
        );

        function highlightFieldsForOneSecond(color) {
            formFields.forEach(function (field) {
                field.style.setProperty('background-color', color, 'important');
            });
            setTimeout(function () {
                formFields.forEach(function (field) {
                    field.style.removeProperty('background-color');
                });
            }, 1000);
        }

        // Обработка нажатия на кнопку сброса (<input type="reset">)
        surveyForm.addEventListener('reset', function (event) {
            const isConfirmed = confirm('Вы действительно хотите сбросить все введённые данные формы?');
            if (isConfirmed) {
                // Подтверждено: сброс происходит, поля на 1 секунду становятся красными
                highlightFieldsForOneSecond('#f8d7da');
            } else {
                // Отменено: сброс блокируется, поля на 1 секунду становятся зелёными
                event.preventDefault();
                highlightFieldsForOneSecond('#d4edda');
            }
        });

        // Обработка нажатия на кнопку отправки (<input type="submit">)
        surveyForm.addEventListener('submit', function (event) {
            event.preventDefault();
            // Поля на 1 секунду становятся синими, затем появляется окно alert
            formFields.forEach(function (field) {
                field.style.setProperty('background-color', '#cce5ff', 'important');
            });

            setTimeout(function () {
                formFields.forEach(function (field) {
                    field.style.removeProperty('background-color');
                });
                alert('Данные анкеты успешно отправлены!');
            }, 1000);
        });
    }
});
