/**
 * Короткие заголовки для страниц из снимка прода, у которых название на проде
 * длиннее лимита H1 (услуга 44, статья — до трёх строк на телефоне, ~51).
 * Адрес страницы → заголовок. Идёт в H1, плитки, списки и крошки;
 * заголовок вкладки и SEO остаются с прода. В CMS это поле «Короткое название».
 */
export const prodTitles: Record<string, string> = {
  // услуги
  'dizajn-i-pechat-kashirovannyh-korobok-larec-s-dvojnym-dnom-i-otkidnoj-kryshkoj':
    'Ларец с\u00a0двойным дном и\u00a0откидной крышкой',
  'dizajn-i-pechat-kashirovannyh-korobok-s-dvumya-verhnimi-magnitnymi-klapanami-vnahlest':
    'Коробки с\u00a0магнитными клапанами внахлёст',
  'korobki-s-dvumya-verhnimi-magnitnymi-klapanami-vstyk': 'Коробки с\u00a0магнитными клапанами встык',
  'dizajn-i-pechat-kashirovannyh-korobok-s-dvumya-perednimi-klapanami-vnahlest':
    'Коробки с\u00a0передними клапанами внахлёст',

  // статьи блога
  'dizajn-upakovki-kak-instrument-prodazh-privlekaem-pokupatelej-s-pervogo-vzglyada':
    'Дизайн упаковки как инструмент продаж',
  'korobka-iz-mgk-sravnenie-matovoj-i-glyancevoj-laminacii': 'Ламинация МГК: матовая или глянцевая',
  'vsyo-o-tisnenii-vidy-preimushchestva-sposoby-naneseniya':
    'Всё о\u00a0тиснении: виды и\u00a0способы нанесения',
  'cvetoproba-pechati-naznachenie-osobennosti-pravilo-3-dnej':
    'Цветопроба: зачем нужна и\u00a0правило трёх дней',
  'litera-studio-uchastvuet-v-vystavke-intercharm': 'InterCHARM 2023: участвуем 25–28 октября',
  'vystavka-rosupack-2023': 'RosUpack 2023: участвуем 6–9 июня',
  'litera-studio-primet-uchastie-v-vystavke-wedding-fashion-moscow':
    'Участвуем в\u00a0выставке Wedding Fashion Moscow',
  'gde-vzyat-kartinki-dlya-sajta-obzor-7-luchshih-fotostokov-2':
    'Где взять картинки для\u00a0сайта: 7 фотостоков',
  'kak-zastavit-vashi-listovki-prodavat-pravila-sozdaniya-maketa': 'Как сделать листовку, которая продаёт',
  'zachem-brendy-delayut-redizajn-podrobno-i-s-primerami': 'Зачем бренды делают редизайн',
  'kakoj-format-fajla-podhodit-dlya-tipografii': 'Какой формат файла нужен типографии',
  'prostymi-slovami-o-brendbuke': 'Брендбук простыми словами',
};
