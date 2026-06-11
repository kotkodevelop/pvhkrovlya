# ПВХ Кровля - wp-ready статическая верстка

Версия после premium-прохода: страницы из меню сделаны полноценными, а не заглушками. Шаблонными оставлены только сущности, которые потом логично переносить в wordpress-циклы.

## Основные страницы

- `index.html` - главная / `front-page.php`
- `uslugi.html` - архив услуг / `archive-service.php`
- `service-category.html` - шаблон категории услуги / `taxonomy-service_category.php`
- `service-single.html` - шаблон посадочной услуги / `single-service.php`
- `cases.html` - архив кейсов / `archive-case.php`
- `case-single.html` - шаблон кейса / `single-case.php`
- `articles.html` - архив статей / `home.php` или `archive.php`
- `article-single.html` - шаблон статьи / `single.php`
- `actions.html`, `payment.html`, `delivery.html`, `geography.html`, `before-after.html`, `history.html`, `guarantees.html`, `certificates.html`, `vacancies.html`, `news.html` - полноценные страницы меню
- `prices.html`, `calculator.html`, `about.html`, `reviews.html`, `faq.html`, `contacts.html`
- `privacy.html`, `consent.html`, `sitemap.html`
- `page-template.html` - технический универсальный шаблон, не используется в меню

## Правки

- FAQ переведен в одну колонку: каждый вопрос с новой строки
- добавлен отступ между upload-полем и кнопкой формы
- `trust-badge:before` получил `min-width` и `flex-basis`, теперь иконка не сжимается
- модалка открывается плавно через opacity/transform, без резкого display-switch
- выпадающее меню усилено bridge-зоной и не пропадает при переводе мыши
- добавлены premium-блоки: акции, документы оплаты, логистика доставки, карта географии, до/после, timeline, гарантии, сертификаты, вакансии, новости

## Посадка на wordpress

Смотри `docs/wordpress-template-map.md` и `docs/acf-fields.md`.
