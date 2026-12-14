# Языковой портал — Пробный экзамен №2 (exam-02)

Финальный проект пробного демонстрационного экзамена (МДК 04.01): веб-приложение онлайн-школы иностранных языков с расчётом стоимости, слайдером отзывов и сохранением заявок в базу данных.

## Полезные ссылки
* **Дизайн-макет в Figma:** [Открыть макет пробника](https://www.figma.com/design/8dNC912Aw27XNytNwmXORv/Untitled?t=ID9e3NjPGLhKglrC-1)
* **Основной репозиторий практики:** https://github.com

## Структура проекта
* [`site/`](./site) — клиентская часть сайта (`index.html`, `courses.html`, `signup.html`, стили `css/`, скрипты `js/`, изображения `img/`)
* [`server/`](./server) — серверный обработчик формы записи (`save.php`)
* [`db/`](./db) — SQL-скрипты развёртывания, наполнения и проверки базы данных `language_portal_2` (`schema.sql`, `seed.sql`, `queries.sql`)

## Инструкция по запуску (XAMPP)
1. Запустить **Apache** и **MySQL** в **XAMPP Control Panel**.
2. Открыть `http://localhost/phpmyadmin` и последовательно импортировать `db/schema.sql` и `db/seed.sql` (создастся БД `language_portal_2`).
3. Разместить папку `exam-02` в директории `C:\xampp\htdocs\`.
4. Открыть сайт в браузере по адресу: `http://localhost/exam-02/site/index.html`.
