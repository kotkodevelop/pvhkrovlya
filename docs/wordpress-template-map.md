# Карта шаблонов WordPress

## Основные php-шаблоны

- `front-page.php` из `index.html`
- `archive-service.php` из `uslugi.html`
- `taxonomy-service_category.php` из `service-category.html`
- `single-service.php` из `service-single.html`
- `archive-case.php` из `cases.html`
- `single-case.php` из `case-single.html`
- `home.php` или `archive.php` из `articles.html`
- `single.php` из `article-single.html`
- `page.php` из `page-template.html`
- `page-prices.php` из `prices.html`
- `page-calculator.php` из `calculator.html`
- `page-contacts.php` из `contacts.html`

## Статические прототипы разделов услуг

Эти файлы не нужно превращать в отдельные шаблоны каждый по-своему. Их логично использовать как заполненные прототипы для `taxonomy-service_category.php` или как страницы верхнего уровня, где дочерние услуги выводятся циклом.

- `montazh-krovli.html` - Монтаж кровли
- `remont-krovli.html` - Ремонт кровли
- `rekonstrukciya-demontazh.html` - Реконструкция и демонтаж
- `izolyaciya.html` - Изоляция
- `proektirovanie.html` - Проектирование
- `obsledovanie.html` - Обследование
- `bezopasnost-i-sistemy.html` - Безопасность и системы
- `dopolnitelnye-uslugi.html` - Дополнительные услуги

## Полноценные page-шаблоны из меню

- `page-actions.php` из `actions.html`
- `page-payment.php` из `payment.html`
- `page-delivery.php` из `delivery.html`
- `page-geography.php` из `geography.html`
- `page-before-after.php` из `before-after.html`
- `page-history.php` из `history.html`
- `page-guarantees.php` из `guarantees.html`
- `page-certificates.php` из `certificates.html`
- `page-vacancies.php` из `vacancies.html`
- `page-news.php` из `news.html`, если новости не выводить стандартным архивом

## CPT

- `service` - услуги, hierarchical true
- `case` - кейсы
- `review` - отзывы
- `faq` - вопросы и ответы
- `price_list` - прайс-листы
- опционально `certificate` и `vacancy`, если нужно редактировать эти разделы через отдельные записи

## Таксономии

- `service_category` - монтаж, ремонт, реконструкция, изоляция, проектирование, обследование, безопасность, дополнительные услуги
- `case_type` - частный дом, склад, жк, промздание
- `case_region` - город или район объекта

## Логика услуг

Не создавай отдельный статический файл под каждую услугу. В wordpress это должны быть записи `service`, а текущий `service-single.html` - один общий шаблон для `single-service.php`.
