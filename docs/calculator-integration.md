# Интеграция калькулятора в wordpress

## Что уже реализовано в статике

- Быстрый калькулятор на главной
- Расширенный калькулятор на `calculator.html`
- Диапазон стоимости, ориентир за м² и срок работ
- Передача результата в hidden-поля заявки
- UTM-метки и URL страницы в hidden-поля
- Обязательный чекбокс согласия
- Honeypot-поле против простых спам-ботов
- События `dataLayer`: `calculator_interaction`, `lead_form_submit`, `phone_click`, `email_click`

## Поля, которые отправляет форма

- `name`
- `phone`
- `comment`
- `project_file`
- `privacy_consent`
- `calculator_summary`
- `calculator_min`
- `calculator_max`
- `page_url`
- `page_title`
- `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`

## Что заменить при посадке

В `assets/js/main.js` сейчас используется имитация успешной отправки через `setTimeout`. Её нужно заменить на `fetch()` к `admin-ajax.php` или REST endpoint.

На сервере обязательно:

- Проверить nonce
- Повторно проверить обязательные поля и согласие
- Отбрасывать заявки с заполненным `website`
- Ограничить типы и размер файлов
- Не доверять стоимости из hidden-полей как окончательной цене
- Отправить письмо и/или создать лид в crm
- Вернуть JSON с `success` и понятным сообщением

## Настройка цен

Коэффициенты сейчас находятся в объекте `CALCULATOR` в `assets/js/main.js`. Для wordpress их лучше хранить в options page и передавать в js через `wp_localize_script()` или `wp_add_inline_script()`.

Структура рекомендуемых acf-полей описана в `acf-fields.md`.
