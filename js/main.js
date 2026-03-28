document.addEventListener('DOMContentLoaded', () => {
  // ===== Translations =====
  const translations = {
    sr: {
      'skip': 'Preskoči na sadržaj',
      'cta.call': 'Pozovite',
      'nav.about': 'O nama',
      'nav.services': 'Usluge',
      'nav.experience': 'Iskustvo',
      'nav.pricing': 'Cenovnik',
      'nav.faq': 'Pitanja',
      'nav.contact': 'Kontakt',
      'hero.title': 'Karic Selidbe',
      'hero.subtitle': 'Vaš pouzdan partner za svaku selidbu',
      'hero.cta': 'Pogledajte usluge',
      'about.badge': 'Ko smo mi',
      'about.title': 'O nama',
      'about.subtitle': 'Porodična firma sa tradicijom poverenja i kvaliteta',
      'about.card1.title': 'Naša priča',
      'about.card2.title': 'Sigurnost i poverenje',
      'about.stat1': 'Godina iskustva',
      'about.stat2': 'Uspešnih selidbi',
      'about.stat3': 'Zaposlenih',
      'about.stat4': 'Vozila u floti',
      'about.p1': 'Karic Selidbe je porodična firma sa dugogodišnjom tradicijom u pružanju profesionalnih usluga selidbe. Naš tim čine iskusni i obučeni radnici koji će se pobrinuti da vaše stvari stignu na odredište sigurno i na vreme.',
      'about.p2': 'Bilo da se selite u okviru grada, u drugi grad ili u inostranstvo, mi smo tu da vam olakšamo ceo proces. Od pakovanja i utovara do transporta i raspakivanja — brinemo o svakom detalju vaše selidbe.',
      'about.cta': 'Zatražite ponudu',
      'services.badge': 'Šta nudimo',
      'services.title': 'Naše usluge',
      'services.subtitle': 'Kompletna rešenja za vaš bezbrižan preseljenje',
      'services.s1.title': 'Lokalne selidbe',
      'services.s1.desc': 'Selidbe u okviru grada i okoline. Brza i efikasna usluga od vrata do vrata.',
      'services.s2.title': 'Medjugradske selidbe',
      'services.s2.desc': 'Transport vaših stvari izmedju gradova sa punom zaštitom i osiguranjem.',
      'services.s3.title': 'Medjunarodne selidbe',
      'services.s3.desc': 'Organizujemo selidbe u inostranstvo sa kompletnom carinskom dokumentacijom.',
      'services.s4.title': 'Pakovanje i zaštita',
      'services.s4.desc': 'Profesionalno pakovanje sa kvalitetnim materijalima za maksimalnu zaštitu.',
      'services.s5.title': 'Skladištenje',
      'services.s5.desc': 'Sigurno i čisto skladište za kratkoročno i dugoročno čuvanje vaših stvari.',
      'services.s6.title': 'Montaža i demontaža',
      'services.s6.desc': 'Demontaža i ponovna montaža nameštaja, kuhinja, ormara i ostale opreme.',
      'experience.badge': 'Zašto mi',
      'experience.title': 'Iskustvo u radu',
      'experience.subtitle': 'Hiljade uspešnih selidbi i zadovoljnih klijenata',
      'experience.years.title': '15+ godina iskustva',
      'experience.years.desc': 'Sa više od 15 godina u branši selidbi, izvršili smo hiljade uspešnih selidbi. Naš tim je obučen za rukovanje svim vrstama predmeta — od kućnog nameštaja do osetljive elektronike i antikviteta.',
      'experience.products.title': 'Oprema i materijali',
      'experience.p1': 'Zaštitne kutije',
      'experience.p2': 'Stretch folija',
      'experience.p3': 'Penasti omotači',
      'experience.p4': 'Kolica i rampe',
      'experience.p5': 'Kamioni raznih veličina',
      'experience.p6': 'Oprema za dizanje',
      'pricing.badge': 'Cene',
      'pricing.title': 'Cenovnik',
      'pricing.subtitle': 'Transparentne cene bez skrivenih troškova',
      'pricing.download': 'Preuzmite kompletan cenovnik (PDF)',
      'pricing.fixed.heading': 'Fiksne cene',
      'pricing.cat1.title': 'Pakovanje i materijal',
      'pricing.cat1.i1': 'Pakovanje (po sobi)',
      'pricing.cat1.i2': 'Materijal za pakovanje',
      'pricing.cat1.i3': 'Montaža / demontaža nameštaja',
      'pricing.cat1.i4': 'Zaštita podova i zidova',
      'pricing.cat2.title': 'Skladištenje',
      'pricing.cat2.i1': 'Mali boks (5m²)',
      'pricing.cat2.i2': 'Srednji boks (10m²)',
      'pricing.cat2.i3': 'Veliki boks (20m²)',
      'pricing.cat3.title': 'Transport',
      'pricing.cat3.i1': 'Kombi (do 10m³)',
      'pricing.cat3.i2': 'Kamion (do 20m³)',
      'pricing.cat3.i3': 'Radnik (po satu)',
      'pricing.custom.heading': 'Cena po dogovoru',
      'pricing.custom.desc': 'Ove usluge zahtevaju individualni pristup. Kontaktirajte nas za besplatnu procenu.',
      'pricing.cust1.title': 'Selidba stana',
      'pricing.cust1.desc': 'Garsonjera, dvosoban, trosoban — cena zavisi od sprata, lifta i udaljenosti',
      'pricing.cust2.title': 'Selidba kuće',
      'pricing.cust2.desc': 'Zavisno od veličine kuće, pristupa i količine stvari',
      'pricing.cust3.title': 'Medjunarodna selidba',
      'pricing.cust3.desc': 'Cena zavisi od destinacije, carine i zapremine',
      'pricing.cust4.title': 'Selidba kancelarije',
      'pricing.cust4.desc': 'Poslovni prostori, IT oprema, arhiva — po dogovoru',
      'pricing.custom.cta.text': 'Pozovite nas za besplatnu procenu vaše selidbe',
      'pricing.custom.cta.btn': 'Pozovite za ponudu',
      'faq.badge': 'Pitanja',
      'faq.title': 'Često postavljana pitanja',
      'faq.subtitle': 'Odgovori na najčešća pitanja o našim uslugama',
      'faq.q1': 'Koliko unapred treba da zakažem selidbu?',
      'faq.a1': 'Preporučujemo zakazivanje najmanje 7 dana unapred, posebno za vikende i početak/kraj meseca kada je potražnja najveća. Za hitne selidbe, kontaktirajte nas i potrudićemo se da vam izadjemo u susret.',
      'faq.q2': 'Da li je procena cene besplatna?',
      'faq.a2': 'Da, procena je potpuno besplatna i bez obaveza. Naš tim će doći na vašu adresu, pregledati stvari i dati vam preciznu ponudu za selidbu.',
      'faq.q3': 'Da li pružate materijal za pakovanje?',
      'faq.a3': 'Da, obezbedjujemo sve potrebne materijale — kutije, stretch foliju, penaste omotače, selotejp i zaštitne pokrivače. Materijal se može naručiti zasebno ili kao deo kompletne usluge pakovanja.',
      'faq.q4': 'Da li su moje stvari osigurane tokom selidbe?',
      'faq.a4': 'Da, sve selidbe su pokrivene osnovnim osiguranjem. Za vrednije predmete nudimo dodatno osiguranje po dogovoru. Vaša sigurnost i mir su nam prioritet.',
      'faq.q5': 'Da li radite i vikendom?',
      'faq.a5': 'Da, radimo subotom od 08:00 do 16:00. Nedeljom radimo po dogovoru za hitne situacije. Kontaktirajte nas za više informacija o raspoloživosti.',
      'faq.q6': 'Koje vrste selidbi obavljate?',
      'faq.a6': 'Obavljamo lokalne, medjugradske i medjunarodne selidbe. Takodje nudimo selidbe kancelarija, poslovnog prostora, teških i kabastih predmeta, kao i specijalizovan transport osetljive opreme.',
      'contact.badge': 'Javite nam se',
      'contact.title': 'Kontakt',
      'contact.subtitle': 'Zatražite besplatnu procenu za vašu selidbu',
      'contact.address.label': 'Adresa:',
      'contact.address.value': 'Bulevar Kralja Aleksandra 100, Beograd',
      'contact.phone.label': 'Telefon:',
      'contact.hours.title': 'Radno vreme',
      'contact.hours.weekdays': 'Ponedeljak - Petak',
      'contact.hours.saturday': 'Subota',
      'contact.hours.sunday': 'Nedelja',
      'contact.hours.closed': 'Po dogovoru',
      'contact.map.title': 'Naša lokacija na Google mapi',
      'footer.call': 'Brzi poziv',
      'footer.email': 'Pošaljite email',
      'footer.privacy': 'Politika privatnosti',
      'footer.copyright': 'Autorska prava',
      'footer.rights': 'Sva prava zadržana.'
    },
    ru: {
      'skip': 'Перейти к содержанию',
      'cta.call': 'Позвонить',
      'nav.about': 'О нас',
      'nav.services': 'Услуги',
      'nav.experience': 'Опыт',
      'nav.pricing': 'Цены',
      'nav.faq': 'Вопросы',
      'nav.contact': 'Контакт',
      'hero.title': 'Karic Переезды',
      'hero.subtitle': 'Ваш надёжный партнёр для любого переезда',
      'hero.cta': 'Наши услуги',
      'about.badge': 'Кто мы',
      'about.title': 'О нас',
      'about.subtitle': 'Семейная компания с традицией доверия и качества',
      'about.card1.title': 'Наша история',
      'about.card2.title': 'Безопасность и доверие',
      'about.stat1': 'Лет опыта',
      'about.stat2': 'Успешных переездов',
      'about.stat3': 'Сотрудников',
      'about.stat4': 'Автомобилей',
      'about.p1': 'Karic Переезды — это семейная компания с многолетней традицией в предоставлении профессиональных услуг по переезду. Наша команда состоит из опытных и обученных сотрудников, которые позаботятся о том, чтобы ваши вещи прибыли в пункт назначения безопасно и вовремя.',
      'about.p2': 'Переезжаете ли вы в пределах города, в другой город или за границу — мы здесь, чтобы облегчить весь процесс. От упаковки и погрузки до транспортировки и распаковки — мы заботимся о каждой детали вашего переезда.',
      'about.cta': 'Запросить оценку',
      'services.badge': 'Что мы предлагаем',
      'services.title': 'Наши услуги',
      'services.subtitle': 'Комплексные решения для вашего беззаботного переезда',
      'services.s1.title': 'Местные переезды',
      'services.s1.desc': 'Переезды в пределах города и окрестностей. Быстрая и эффективная услуга от двери до двери.',
      'services.s2.title': 'Междугородние переезды',
      'services.s2.desc': 'Транспортировка ваших вещей между городами с полной защитой и страхованием.',
      'services.s3.title': 'Международные переезды',
      'services.s3.desc': 'Организуем переезды за границу с полным таможенным оформлением.',
      'services.s4.title': 'Упаковка и защита',
      'services.s4.desc': 'Профессиональная упаковка качественными материалами для максимальной защиты.',
      'services.s5.title': 'Хранение',
      'services.s5.desc': 'Безопасный и чистый склад для краткосрочного и долгосрочного хранения ваших вещей.',
      'services.s6.title': 'Сборка и разборка',
      'services.s6.desc': 'Разборка и повторная сборка мебели, кухонь, шкафов и прочего оборудования.',
      'experience.badge': 'Почему мы',
      'experience.title': 'Опыт работы',
      'experience.subtitle': 'Тысячи успешных переездов и довольных клиентов',
      'experience.years.title': '15+ лет опыта',
      'experience.years.desc': 'С более чем 15-летним опытом в сфере переездов мы выполнили тысячи успешных переездов. Наша команда обучена работе со всеми видами предметов — от домашней мебели до чувствительной электроники и антиквариата.',
      'experience.products.title': 'Оборудование и материалы',
      'experience.p1': 'Защитные коробки',
      'experience.p2': 'Стрейч-плёнка',
      'experience.p3': 'Пенные обёртки',
      'experience.p4': 'Тележки и рампы',
      'experience.p5': 'Грузовики разных размеров',
      'experience.p6': 'Подъёмное оборудование',
      'pricing.badge': 'Цены',
      'pricing.title': 'Прайс-лист',
      'pricing.subtitle': 'Прозрачные цены без скрытых расходов',
      'pricing.download': 'Скачать полный прайс-лист (PDF)',
      'pricing.fixed.heading': 'Фиксированные цены',
      'pricing.cat1.title': 'Упаковка и материалы',
      'pricing.cat1.i1': 'Упаковка (за комнату)',
      'pricing.cat1.i2': 'Упаковочный материал',
      'pricing.cat1.i3': 'Сборка / разборка мебели',
      'pricing.cat1.i4': 'Защита полов и стен',
      'pricing.cat2.title': 'Хранение',
      'pricing.cat2.i1': 'Малый бокс (5м²)',
      'pricing.cat2.i2': 'Средний бокс (10м²)',
      'pricing.cat2.i3': 'Большой бокс (20м²)',
      'pricing.cat3.title': 'Транспорт',
      'pricing.cat3.i1': 'Фургон (до 10м³)',
      'pricing.cat3.i2': 'Грузовик (до 20м³)',
      'pricing.cat3.i3': 'Рабочий (в час)',
      'pricing.custom.heading': 'Цена по договорённости',
      'pricing.custom.desc': 'Эти услуги требуют индивидуального подхода. Свяжитесь с нами для бесплатной оценки.',
      'pricing.cust1.title': 'Переезд квартиры',
      'pricing.cust1.desc': 'Студия, двух-, трёхкомнатная — цена зависит от этажа, лифта и расстояния',
      'pricing.cust2.title': 'Переезд дома',
      'pricing.cust2.desc': 'Зависит от размера дома, доступа и количества вещей',
      'pricing.cust3.title': 'Международный переезд',
      'pricing.cust3.desc': 'Цена зависит от места назначения, таможни и объёма',
      'pricing.cust4.title': 'Переезд офиса',
      'pricing.cust4.desc': 'Офисные помещения, IT-оборудование, архивы — по договорённости',
      'pricing.custom.cta.text': 'Позвоните нам для бесплатной оценки вашего переезда',
      'pricing.custom.cta.btn': 'Позвонить для оценки',
      'faq.badge': 'Вопросы',
      'faq.title': 'Часто задаваемые вопросы',
      'faq.subtitle': 'Ответы на самые частые вопросы о наших услугах',
      'faq.q1': 'За сколько нужно записаться на переезд?',
      'faq.a1': 'Рекомендуем записываться минимум за 7 дней, особенно на выходные и начало/конец месяца, когда спрос наибольший. Для срочных переездов свяжитесь с нами, и мы постараемся помочь.',
      'faq.q2': 'Бесплатна ли оценка стоимости?',
      'faq.a2': 'Да, оценка полностью бесплатна и без обязательств. Наша команда приедет по вашему адресу, осмотрит вещи и предоставит точное предложение.',
      'faq.q3': 'Предоставляете ли вы упаковочные материалы?',
      'faq.a3': 'Да, мы обеспечиваем все необходимые материалы — коробки, стрейч-плёнку, пенные обёртки, скотч и защитные покрывала. Материалы можно заказать отдельно или в составе полной услуги упаковки.',
      'faq.q4': 'Застрахованы ли мои вещи во время переезда?',
      'faq.a4': 'Да, все переезды покрываются базовой страховкой. Для ценных предметов мы предлагаем дополнительное страхование по договорённости.',
      'faq.q5': 'Работаете ли вы по выходным?',
      'faq.a5': 'Да, мы работаем по субботам с 08:00 до 16:00. По воскресеньям — по договорённости для срочных случаев.',
      'faq.q6': 'Какие виды переездов вы выполняете?',
      'faq.a6': 'Мы выполняем местные, междугородние и международные переезды. Также предлагаем переезды офисов, тяжёлых предметов и специализированную транспортировку чувствительного оборудования.',
      'contact.badge': 'Свяжитесь с нами',
      'contact.title': 'Контакт',
      'contact.subtitle': 'Запросите бесплатную оценку вашего переезда',
      'contact.address.label': 'Адрес:',
      'contact.address.value': 'Бульвар Короля Александра 100, Белград',
      'contact.phone.label': 'Телефон:',
      'contact.hours.title': 'Время работы',
      'contact.hours.weekdays': 'Понедельник - Пятница',
      'contact.hours.saturday': 'Суббота',
      'contact.hours.sunday': 'Воскресенье',
      'contact.hours.closed': 'По договорённости',
      'contact.map.title': 'Наше местоположение на Google Карте',
      'footer.call': 'Быстрый звонок',
      'footer.email': 'Написать email',
      'footer.privacy': 'Политика конфиденциальности',
      'footer.copyright': 'Авторские права',
      'footer.rights': 'Все права защищены.'
    },
    en: {
      'skip': 'Skip to content',
      'cta.call': 'Call Now',
      'nav.about': 'About',
      'nav.services': 'Services',
      'nav.experience': 'Experience',
      'nav.pricing': 'Prices',
      'nav.faq': 'FAQ',
      'nav.contact': 'Contact',
      'hero.title': 'Karic Moving',
      'hero.subtitle': 'Your Reliable Partner for Every Move',
      'hero.cta': 'Explore Services',
      'about.badge': 'Who we are',
      'about.title': 'About Us',
      'about.subtitle': 'A family company built on trust and quality',
      'about.card1.title': 'Our Story',
      'about.card2.title': 'Safety & Trust',
      'about.stat1': 'Years of experience',
      'about.stat2': 'Successful moves',
      'about.stat3': 'Employees',
      'about.stat4': 'Vehicles in fleet',
      'about.p1': 'Karic Moving is a family-owned company with a long tradition of providing professional moving services. Our team consists of experienced and trained workers who will ensure your belongings arrive at their destination safely and on time.',
      'about.p2': 'Whether you are moving within the city, to another city, or abroad, we are here to make the entire process easier for you. From packing and loading to transportation and unpacking — we take care of every detail of your move.',
      'about.cta': 'Request a Quote',
      'services.badge': 'What we offer',
      'services.title': 'Our Services',
      'services.subtitle': 'Complete solutions for your worry-free move',
      'services.s1.title': 'Local Moving',
      'services.s1.desc': 'Moving within the city and surrounding areas. Fast and efficient door-to-door service.',
      'services.s2.title': 'Long Distance Moving',
      'services.s2.desc': 'Transporting your belongings between cities with full protection and insurance.',
      'services.s3.title': 'International Moving',
      'services.s3.desc': 'We organize moves abroad with complete customs documentation.',
      'services.s4.title': 'Packing & Protection',
      'services.s4.desc': 'Professional packing with quality materials for maximum protection.',
      'services.s5.title': 'Storage',
      'services.s5.desc': 'Safe and clean storage for short-term and long-term keeping of your belongings.',
      'services.s6.title': 'Assembly & Disassembly',
      'services.s6.desc': 'Disassembly and reassembly of furniture, kitchens, wardrobes, and other equipment.',
      'experience.badge': 'Why us',
      'experience.title': 'Work Experience',
      'experience.subtitle': 'Thousands of successful moves and satisfied clients',
      'experience.years.title': '15+ Years of Experience',
      'experience.years.desc': 'With over 15 years in the moving industry, we have completed thousands of successful moves. Our team is trained to handle all types of items — from household furniture to sensitive electronics and antiques.',
      'experience.products.title': 'Equipment & Materials',
      'experience.p1': 'Protective boxes',
      'experience.p2': 'Stretch film',
      'experience.p3': 'Foam wraps',
      'experience.p4': 'Dollies & ramps',
      'experience.p5': 'Trucks of various sizes',
      'experience.p6': 'Lifting equipment',
      'pricing.badge': 'Pricing',
      'pricing.title': 'Price List',
      'pricing.subtitle': 'Transparent pricing with no hidden costs',
      'pricing.download': 'Download Full Price List (PDF)',
      'pricing.fixed.heading': 'Fixed Prices',
      'pricing.cat1.title': 'Packing & Materials',
      'pricing.cat1.i1': 'Packing (per room)',
      'pricing.cat1.i2': 'Packing materials',
      'pricing.cat1.i3': 'Furniture assembly / disassembly',
      'pricing.cat1.i4': 'Floor & wall protection',
      'pricing.cat2.title': 'Storage',
      'pricing.cat2.i1': 'Small unit (5m²)',
      'pricing.cat2.i2': 'Medium unit (10m²)',
      'pricing.cat2.i3': 'Large unit (20m²)',
      'pricing.cat3.title': 'Transport',
      'pricing.cat3.i1': 'Van (up to 10m³)',
      'pricing.cat3.i2': 'Truck (up to 20m³)',
      'pricing.cat3.i3': 'Worker (per hour)',
      'pricing.custom.heading': 'Price by Arrangement',
      'pricing.custom.desc': 'These services require an individual approach. Contact us for a free estimate.',
      'pricing.cust1.title': 'Apartment Moving',
      'pricing.cust1.desc': 'Studio, two-room, three-room — price depends on floor, elevator, and distance',
      'pricing.cust2.title': 'House Moving',
      'pricing.cust2.desc': 'Depends on house size, access, and volume of belongings',
      'pricing.cust3.title': 'International Moving',
      'pricing.cust3.desc': 'Price depends on destination, customs, and volume',
      'pricing.cust4.title': 'Office Moving',
      'pricing.cust4.desc': 'Office spaces, IT equipment, archives — by arrangement',
      'pricing.custom.cta.text': 'Call us for a free estimate of your move',
      'pricing.custom.cta.btn': 'Call for a Quote',
      'faq.badge': 'FAQ',
      'faq.title': 'Frequently Asked Questions',
      'faq.subtitle': 'Answers to the most common questions about our services',
      'faq.q1': 'How far in advance should I book a move?',
      'faq.a1': 'We recommend booking at least 7 days in advance, especially for weekends and the beginning/end of the month when demand is highest. For urgent moves, contact us and we will do our best to accommodate you.',
      'faq.q2': 'Is the cost estimate free?',
      'faq.a2': 'Yes, the estimate is completely free and without obligation. Our team will come to your address, review your belongings, and provide you with an accurate quote.',
      'faq.q3': 'Do you provide packing materials?',
      'faq.a3': 'Yes, we provide all necessary materials — boxes, stretch film, foam wraps, tape, and protective covers. Materials can be ordered separately or as part of the full packing service.',
      'faq.q4': 'Are my belongings insured during the move?',
      'faq.a4': 'Yes, all moves are covered by basic insurance. For more valuable items, we offer additional insurance by arrangement. Your safety and peace of mind are our priority.',
      'faq.q5': 'Do you work on weekends?',
      'faq.a5': 'Yes, we work on Saturdays from 08:00 to 16:00. On Sundays, we work by arrangement for urgent situations. Contact us for more information about availability.',
      'faq.q6': 'What types of moves do you perform?',
      'faq.a6': 'We perform local, long-distance, and international moves. We also offer office relocations, heavy item moving, and specialized transport of sensitive equipment.',
      'contact.badge': 'Get in touch',
      'contact.title': 'Contact',
      'contact.subtitle': 'Request a free estimate for your move',
      'contact.address.label': 'Address:',
      'contact.address.value': 'Bulevar Kralja Aleksandra 100, Belgrade',
      'contact.phone.label': 'Phone:',
      'contact.hours.title': 'Working Hours',
      'contact.hours.weekdays': 'Monday - Friday',
      'contact.hours.saturday': 'Saturday',
      'contact.hours.sunday': 'Sunday',
      'contact.hours.closed': 'By arrangement',
      'contact.map.title': 'Our location on Google Maps',
      'footer.call': 'Quick Call',
      'footer.email': 'Send Email',
      'footer.privacy': 'Privacy Policy',
      'footer.copyright': 'Copyright',
      'footer.rights': 'All rights reserved.'
    }
  };

  // Language announcer for screen readers
  const langAnnouncer = document.createElement('div');
  langAnnouncer.setAttribute('aria-live', 'polite');
  langAnnouncer.setAttribute('aria-atomic', 'true');
  langAnnouncer.className = 'sr-only';
  document.body.appendChild(langAnnouncer);

  const langNames = { sr: 'Srpski', ru: 'Русский', en: 'English' };

  function setLanguage(lang) {
    const strings = translations[lang];
    if (!strings) return;

    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (strings[key]) {
        el.textContent = strings[key];
      }
    });

    // Update elements with translatable attributes (e.g. iframe title)
    document.querySelectorAll('[data-i18n-title]').forEach(el => {
      const key = el.getAttribute('data-i18n-title');
      if (strings[key]) {
        el.setAttribute('title', strings[key]);
      }
    });

    document.querySelectorAll('.lang-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.lang === lang);
    });

    localStorage.setItem('karic-lang', lang);

    // Announce language change to screen readers
    langAnnouncer.textContent = '';
    setTimeout(() => { langAnnouncer.textContent = langNames[lang] || lang; }, 100);
  }

  // Init language
  const savedLang = localStorage.getItem('karic-lang') || 'sr';
  setLanguage(savedLang);

  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => setLanguage(btn.dataset.lang));
  });

  // ===== Config =====
  const CONFIG = {
    BREAKPOINT_TABLET: 768,
    SLIDER_AUTOPLAY_MS: 5000,
    SWIPE_THRESHOLD: 50,
    ANIMATE_THRESHOLD: 0.15,
    ANIMATE_MARGIN: '0px 0px -50px 0px',
    SECTION_THRESHOLD: 0.3,
    DEFAULT_HEADER_HEIGHT: 70,
  };

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  // ===== Mobile Navigation =====
  const hamburger = document.querySelector('.hamburger');
  const navList = document.querySelector('.nav-list');
  const header = document.querySelector('.site-header');

  if (hamburger && navList && header) {
    const overlay = document.createElement('div');
    overlay.className = 'nav-overlay';
    overlay.setAttribute('aria-hidden', 'true');
    document.body.appendChild(overlay);

    function openMenu() {
      hamburger.setAttribute('aria-expanded', 'true');
      navList.setAttribute('aria-hidden', 'false');
      navList.classList.add('nav-list--open');
      overlay.classList.add('nav-overlay--visible');
      document.body.style.overflow = 'hidden';
    }

    function closeMenu() {
      hamburger.setAttribute('aria-expanded', 'false');
      navList.setAttribute('aria-hidden', 'true');
      navList.classList.remove('nav-list--open');
      overlay.classList.remove('nav-overlay--visible');
      document.body.style.overflow = '';
    }

    // Set initial aria-hidden state
    navList.setAttribute('aria-hidden', 'true');

    hamburger.addEventListener('click', () => {
      const isOpen = hamburger.getAttribute('aria-expanded') === 'true';
      isOpen ? closeMenu() : openMenu();
    });

    overlay.addEventListener('click', closeMenu);

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && hamburger.getAttribute('aria-expanded') === 'true') {
        closeMenu();
        hamburger.focus();
      }
    });

    navList.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', closeMenu);
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth >= CONFIG.BREAKPOINT_TABLET) {
        closeMenu();
        navList.removeAttribute('aria-hidden');
      } else if (hamburger.getAttribute('aria-expanded') !== 'true') {
        navList.setAttribute('aria-hidden', 'true');
      }
    });
  }

  // ===== Image Slider =====
  const track = document.querySelector('.slider__track');
  const slides = document.querySelectorAll('.slider__slide');
  const prevBtn = document.querySelector('.slider__btn--prev');
  const nextBtn = document.querySelector('.slider__btn--next');
  const dotsContainer = document.querySelector('.slider__dots');
  const slider = document.querySelector('.slider');

  if (track && slides.length > 0 && dotsContainer && slider) {
    let currentSlide = 0;
    let autoplayInterval = null;

    // Slide announcer for screen readers
    const sliderAnnouncer = document.createElement('div');
    sliderAnnouncer.setAttribute('aria-live', 'polite');
    sliderAnnouncer.setAttribute('aria-atomic', 'true');
    sliderAnnouncer.className = 'sr-only';
    slider.appendChild(sliderAnnouncer);

    slides.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.className = `slider__dot${i === 0 ? ' active' : ''}`;
      dot.setAttribute('role', 'tab');
      dot.setAttribute('aria-label', `Slide ${i + 1}`);
      dot.addEventListener('click', () => goToSlide(i));
      dotsContainer.appendChild(dot);
    });

    const dots = dotsContainer.querySelectorAll('.slider__dot');

    function goToSlide(index) {
      currentSlide = ((index % slides.length) + slides.length) % slides.length;
      track.style.transform = `translateX(-${currentSlide * 100}%)`;
      dots.forEach((dot, i) => dot.classList.toggle('active', i === currentSlide));
      sliderAnnouncer.textContent = '';
      setTimeout(() => {
        sliderAnnouncer.textContent = `Slide ${currentSlide + 1} of ${slides.length}`;
      }, 100);
    }

    function nextSlide() { goToSlide(currentSlide + 1); }
    function prevSlide() { goToSlide(currentSlide - 1); }

    if (prevBtn) prevBtn.addEventListener('click', prevSlide);
    if (nextBtn) nextBtn.addEventListener('click', nextSlide);

    function startAutoplay() {
      if (prefersReducedMotion.matches) return;
      stopAutoplay();
      autoplayInterval = setInterval(nextSlide, CONFIG.SLIDER_AUTOPLAY_MS);
    }

    function stopAutoplay() {
      if (autoplayInterval) {
        clearInterval(autoplayInterval);
        autoplayInterval = null;
      }
    }

    slider.addEventListener('mouseenter', stopAutoplay);
    slider.addEventListener('mouseleave', startAutoplay);
    slider.addEventListener('focusin', stopAutoplay);
    slider.addEventListener('focusout', startAutoplay);

    startAutoplay();

    // Touch support
    let touchStartX = 0;

    slider.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    slider.addEventListener('touchend', (e) => {
      const diff = touchStartX - e.changedTouches[0].screenX;
      if (Math.abs(diff) > CONFIG.SWIPE_THRESHOLD) {
        diff > 0 ? nextSlide() : prevSlide();
      }
    }, { passive: true });

    slider.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') prevSlide();
      if (e.key === 'ArrowRight') nextSlide();
    });
  }

  // ===== Header Scroll State =====
  const hero = document.querySelector('.hero');

  if (hero && header) {
    const headerObserver = new IntersectionObserver(
      ([entry]) => {
        header.classList.toggle('site-header--scrolled', !entry.isIntersecting);
      },
      { threshold: 0 }
    );

    headerObserver.observe(hero);
  }

  // ===== Scroll Animations =====
  if (!prefersReducedMotion.matches) {
    const animateObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animated');
            animateObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: CONFIG.ANIMATE_THRESHOLD, rootMargin: CONFIG.ANIMATE_MARGIN }
    );

    document.querySelectorAll('[data-animate]').forEach(el => {
      animateObserver.observe(el);
    });
  } else {
    document.querySelectorAll('[data-animate]').forEach(el => {
      el.classList.add('animated');
    });
  }

  // ===== FAQ Accordion =====
  document.querySelectorAll('.faq__item').forEach(item => {
    const btn = item.querySelector('.faq__question');
    const answer = item.querySelector('.faq__answer');
    if (!btn || !answer) return;

    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('faq__item--open');

      if (isOpen) {
        answer.style.height = answer.scrollHeight + 'px';
        answer.offsetHeight;
        answer.style.height = '0';
        item.classList.remove('faq__item--open');
        btn.setAttribute('aria-expanded', 'false');
        answer.setAttribute('aria-hidden', 'true');
      } else {
        item.classList.add('faq__item--open');
        btn.setAttribute('aria-expanded', 'true');
        answer.setAttribute('aria-hidden', 'false');
        answer.style.height = answer.scrollHeight + 'px';
        const onEnd = () => {
          answer.style.height = 'auto';
          answer.removeEventListener('transitionend', onEnd);
        };
        answer.addEventListener('transitionend', onEnd);
      }
    });
  });

  // ===== Active Nav Highlighting =====
  const sections = document.querySelectorAll('main .section');
  const navLinks = document.querySelectorAll('.nav-link');

  if (sections.length > 0 && navLinks.length > 0) {
    const headerHeight = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--header-height')) || CONFIG.DEFAULT_HEADER_HEIGHT;

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            navLinks.forEach(link => {
              link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
            });
          }
        });
      },
      { threshold: CONFIG.SECTION_THRESHOLD, rootMargin: `-${headerHeight}px 0px 0px 0px` }
    );

    sections.forEach(section => sectionObserver.observe(section));
  }
});
