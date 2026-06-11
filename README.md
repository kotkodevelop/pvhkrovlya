# ПВХ Кровля - wp-ready статическая верстка

Версия адаптирована под файл структуры: отдельными HTML сделаны крупные разделы услуг, но не созданы десятки страниц под каждую услугу. Конкретные услуги оставлены как дочерние записи/элементы, которые потом нормально выводить через wordpress.

## Основные страницы

- `index.html` - главная / `front-page.php`
- `uslugi.html` - архив услуг / `archive-service.php`
- `montazh-krovli.html` - раздел «Монтаж кровли»
- `remont-krovli.html` - раздел «Ремонт кровли»
- `rekonstrukciya-demontazh.html` - раздел «Реконструкция и демонтаж»
- `izolyaciya.html` - раздел «Изоляция»
- `proektirovanie.html` - раздел «Проектирование»
- `obsledovanie.html` - раздел «Обследование»
- `bezopasnost-i-sistemy.html` - раздел «Безопасность и системы»
- `dopolnitelnye-uslugi.html` - раздел «Дополнительные услуги»
- `service-category.html` - технический шаблон категории услуги / `taxonomy-service_category.php`
- `service-single.html` - шаблон посадочной услуги / `single-service.php`
- `cases.html` - архив кейсов / `archive-case.php`
- `case-single.html` - шаблон кейса / `single-case.php`
- `articles.html` - архив статей / `home.php` или `archive.php`
- `article-single.html` - шаблон статьи / `single.php`
- `actions.html`, `payment.html`, `delivery.html`, `geography.html`, `before-after.html`, `history.html`, `guarantees.html`, `certificates.html`, `vacancies.html`, `news.html` - полноценные страницы меню
- `prices.html`, `calculator.html`, `about.html`, `reviews.html`, `faq.html`, `contacts.html`
- `privacy.html`, `consent.html`, `sitemap.html`
- `page-template.html` - технический универсальный шаблон, не используется в меню

## Что изменено под структуру

- Верхнее меню приведено к структуре из ТЗ: Услуги, Акции, Цены, Клиенту, Наши работы, О компании, Отзывы, Полезная информация, Контакты
- В разделе «Услуги» сделаны страницы только для крупных направлений
- Отдельные посадочные услуги не размножены статическими файлами
- `service-single.html` оставлен как один универсальный шаблон будущей услуги wordpress
- В `uslugi.html` добавлен блок будущих SEO-кластеров из Excel без создания отдельных HTML-страниц
- Обновлены sitemap, футер и документация по посадке

## Посадка на wordpress

Смотри `docs/wordpress-template-map.md` и `docs/acf-fields.md`.

## Обновление меню

Верхняя расширенная навигация убрана из шапки. Вся структура сайта перенесена в премиальное burger-меню: крупные разделы, подпункты услуг, страницы цен, клиентские разделы, работы, компания, отзывы, полезная информация, контакты и будущие SEO-кластеры для WordPress.
