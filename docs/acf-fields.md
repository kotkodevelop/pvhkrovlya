# acf поля

## Options page

- `phone`
- `email`
- `address`
- `work_hours`
- `messengers`
- `company_requisites`
- `default_cta_title`
- `default_cta_text`
- `form_email`

## service

- `hero_title`
- `hero_text`
- `hero_image`
- `price_from`
- `benefits` repeater
- `technology_text`
- `usage_cases` repeater
- `steps` repeater
- `faq` relationship
- `related_services` relationship
- `related_cases` relationship
- `cta_title`
- `cta_text`

## case

- `object_type`
- `area`
- `region`
- `system`
- `task`
- `solution`
- `materials`
- `term`
- `gallery`
- `result`
- `related_services`

## review

- `review_type` text/video
- `client_name`
- `object_name`
- `review_text`
- `video_url` - YouTube, Vimeo или внешний URL
- `video_file` - локальный mp4-файл
- `preview_image`
- `video_duration`
- `object_region`

## faq

- `question`
- `answer`
- `related_services`


## service_category / term fields

- `category_hero_title`
- `category_hero_text`
- `category_hero_image`
- `category_intro_text`
- `category_benefits` repeater
- `category_faq` relationship
- `category_related_cases` relationship
- `category_cta_title`
- `category_cta_text`

## calculator settings

Рекомендуется хранить коэффициенты на options page, чтобы менеджер мог менять ориентиры без правки js:

- `calculator_services` repeater: key, title, base_price_m2, minimum_price, productivity_per_day
- `calculator_roof_types` repeater: key, title, coefficient
- `calculator_packages` repeater: key, title, coefficient
- `calculator_complexity` repeater: key, title, coefficient
- `calculator_addons` repeater: key, title, price_m2
- `calculator_range_min_coefficient`
- `calculator_range_max_coefficient`
- `calculator_disclaimer`

При переносе на wordpress значения лучше передать в `main.js` через `wp_localize_script()` или `wp_add_inline_script()`. Результат калькулятора уже записывается в hidden-поля формы: `calculator_summary`, `calculator_min`, `calculator_max`.
