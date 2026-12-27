import type { Locale } from './site';

const tr = {
  meta: {
    home: { title: 'Satuk | Akıllı ev kontrolü, evin ışığı parmaklarının ucunda', description: 'Satuk ile evindeki ışıkları, prizleri ve cihazları tek ekrandan yönet. Mutfağın ışığını açmak için bir dokunuş yeter.' },
    panel: { title: 'Kontrol Paneli | Satuk', description: 'Odaların ışıklarını, prizleri ve sahneleri tek ekrandan yönet. Satuk kontrol paneli demosu.' },
    contact: { title: 'İletişim | Satuk', description: 'Kurulum, cihaz seçimi ya da panel hakkında Satuk ekibine yaz. Genelde bir iş günü içinde dönüş yaparız.' },
    faq: { title: 'Sık Sorulanlar | Satuk', description: 'Satuk akıllı ev sistemi hakkında en çok sorulan soruların kısa cevapları.' },
    privacy: { title: 'Gizlilik | Satuk', description: 'Satuk bu sitede hangi verileri neden işler? Kısa ve anlaşılır gizlilik metni.' },
    notFound: { title: 'Sayfa bulunamadı | Satuk', description: 'Aradığın sayfa bulunamadı.' },
  },
  a11y: {
    skip: 'Ana içeriğe geç', mainNav: 'Ana menü', footerNav: 'Alt menü', menuOpen: 'Menüyü aç', menuClose: 'Menüyü kapat',
    langMenu: 'Dil seç', theme: 'Tema', themeToDark: 'Koyu temaya geç', themeToLight: 'Açık temaya geç', home: 'Satuk ana sayfa',
    rotateLeft: 'Evi sola döndür', rotateRight: 'Evi sağa döndür', house3d: 'Üç odalı evin etkileşimli 3 boyutlu kesit modeli. Oda etiketlerine basarak ışığı aç ya da kapat.',
    houseImg: 'Mutfak, salon ve yatak odasından oluşan evin kesit çizimi', toggle: 'aç/kapat', current: 'Şu an', scene: 'Sahne',
  },
  nav: { features: 'Özellikler', how: 'Nasıl Çalışır', panel: 'Kontrol Paneli', contact: 'İletişim', home: 'Ana Sayfa', goPanel: 'Panele Git', language: 'Dil', themeLabel: 'Tema', night: 'Gece teması', day: 'Gündüz teması' },
  hero: {
    badge: 'Akıllı ev, senin kontrolünde',
    title: 'Evin ışığı, parmaklarının ucunda.',
    text: 'Satuk ile evindeki ışıkları, prizleri ve cihazları tek ekrandan yönet. Mutfağın ışığını açmak için bir dokunuş yeter.',
    textShort: 'Işıkları, prizleri ve cihazları tek ekrandan yönet.',
    cta: 'Panele Git', ctaSecondary: 'Nasıl çalışır?',
    stats: [['3', 'oda'], ['8', 'cihaz'], ['1', 'dokunuş']],
    hint: 'Odaya dokun, ışığı yak. Evi sürükleyerek döndür.',
  },
  features: {
    eyebrow: 'Özellikler', title: 'Evin için ihtiyacın olan her şey', text: 'Sade bir panel, güvenli bir bağlantı ve tek dokunuşla çalışan cihazlar.',
    items: [
      ['Işık kontrolü', 'Her odanın ışığını aç, kapat ve parlaklığını ayarla.'],
      ['Akıllı prizler', 'TV, şarj aleti ve vantilatörü uzaktan aç ya da kapat.'],
      ['Zamanlayıcı', 'Akşam ışıklarını otomatik yak, uyurken hepsini kapat.'],
      ['Güvenli erişim', 'Panele sadece giriş yapan sen ulaşırsın.'],
    ],
  },
  steps: {
    eyebrow: 'Nasıl çalışır', title: 'Üç adımda hazır', text: 'Kurulum karmaşık değil: cihazı bağla, ağa ekle, panelden yönet.',
    items: [
      ['Cihazı bağla', 'Röle modülünü lambaya veya prize bağlıyoruz.'],
      ['Wi-Fi’ye ekle', 'Cihaz evdeki ağa bağlanır ve Satuk onu tanır.'],
      ['Telefondan yönet', 'Panelde odanı seç, tek dokunuşla aç ya da kapat.'],
    ],
  },
  previewSection: { eyebrow: 'Kontrol paneli', title: 'Tüm ev, tek ekranda', text: 'Odaları ve prizleri tek bir yerden gör. Açık olanlar parlar, kapalı olanlar sönük kalır.', cta: 'Paneli aç', window: 'Evim · Kontrol Paneli', brightness: 'Parlaklık' },
  cta: { title: 'Evini tanımaya hazır mısın?', text: 'Panele gir ve ilk ışığını bir dokunuşla yak.', button: 'Panele Git' },
  rooms: { mutfak: 'Mutfak', salon: 'Salon', yatak: 'Yatak odası' },
  plugs: { tv: 'TV prizi', sarj: 'Şarj prizi', fan: 'Vantilatör' },
  state: { lightOn: 'Işık açık', lightOff: 'Işık kapalı', plugOn: 'Priz açık', plugOff: 'Priz kapalı' },
  panel: {
    title: 'Kontrol Paneli', welcome: 'Merhaba, evine hoş geldin', summary: (rooms: number, devices: number) => `Antalya · ${rooms} oda · ${devices} cihaz bağlı`,
    wifi: 'Wi-Fi bağlı', lightsOn: (n: number) => `${n} ışık açık`, houseNote: 'Evi sürükleyerek döndür, odaya dokunarak seç.',
    rooms: 'Odalar', plugs: 'Prizler', scenes: 'Sahneler', scenesText: 'Tek dokunuşla birden fazla cihazı yönet.', activity: 'Son hareketler',
    brightness: 'Parlaklık', run: 'Çalıştır', demo: 'Demo modu: cihazlar henüz gerçek donanıma bağlı değil, durumlar bu tarayıcıda saklanır.',
    sceneDone: (n: string) => `${n} çalıştırıldı`, reset: 'Demoyu sıfırla',
    scenesList: [
      ['Sinema modu', 'Salon ışığı kısık, TV prizi açık'],
      ['Uyku modu', 'Tüm ışıklar kapalı, vantilatör açık'],
      ['Evden çık', 'Tüm ışıklar ve prizler kapalı'],
    ],
    logLight: (room: string, on: boolean) => `${room} ışığı ${on ? 'açıldı' : 'kapatıldı'}`,
    logPlug: (n: string, on: boolean) => `${n} ${on ? 'açıldı' : 'kapatıldı'}`,
    logScene: (n: string) => `${n} çalıştırıldı`, empty: 'Henüz hareket yok.',
  },
  contact: {
    eyebrow: 'İletişim', title: 'Bize yaz, yardımcı olalım', text: 'Kurulum, cihaz seçimi ya da panel hakkında aklına takılan her şeyi sorabilirsin. Genelde bir iş günü içinde dönüş yaparız.',
    mobileTitle: 'Bize yaz, yardımcı olalım', mobileText: 'Aklına takılanı sor, bir iş günü içinde dönelim.',
    info: [['E-posta', 'atmacabugra501@gmail.com'], ['Konum', 'Antalya, Türkiye'], ['Yanıt süresi', 'Hafta içi 09:00 - 18:00']],
    formTitle: 'Mesaj gönder', name: 'Ad soyad', namePh: 'Adın ve soyadın', email: 'E-posta', emailPh: 'ornek@satuk.com', topic: 'Konu',
    topics: ['Kurulum', 'Cihaz seçimi', 'Panel', 'Diğer'], topicPh: 'Kurulum, cihaz, panel…', message: 'Mesajın', messagePh: 'Bize ne söylemek istersin?',
    consent: 'Gizlilik metnini okudum ve kabul ediyorum.', consentLink: 'Gizlilik metnini', submit: 'Mesajı gönder', sending: 'Gönderiliyor…', allRequired: 'Tüm alanlar zorunludur. Genelde bir iş günü içinde döneriz.',
    errors: { name: 'Adını ve soyadını yaz.', emailEmpty: 'E-posta adresini yaz.', emailBad: 'Geçerli bir e-posta adresi yaz.', topic: 'Bir konu seç.', messageEmpty: 'Mesajını yaz.', messageShort: 'Mesaj en az 10 karakter olmalı.', consent: 'Devam etmek için gizlilik metnini kabul etmelisin.', send: 'Mesaj gönderilemedi. Biraz sonra tekrar dene.' },
    fixErrors: 'Lütfen işaretli alanları düzelt.',
    success: 'Teşekkürler! Mesajın bize ulaştı. Bir iş günü içinde dönüş yapacağız.', newMessage: 'Yeni mesaj yaz',
  },
  faq: {
    eyebrow: 'Sık sorulanlar', title: 'Aklındaki sorular', text: 'Satuk hakkında en çok sorulanlar.',
    items: [
      ['Satuk nedir?', 'Satuk, evdeki ışıkları ve prizleri telefon ya da bilgisayardan yönetmeni sağlayan bir akıllı ev kontrol sitesidir.'],
      ['Çalışması için hangi cihazlar gerekir?', 'Işıklar ve prizler için Wi-Fi’ye bağlanan röle modülleri yeterlidir. Bu sitedeki panel şu an demo modunda çalışır.'],
      ['Verilerim nerede tutulur?', 'Demo sürümünde panel durumları sadece senin tarayıcında saklanır. Sunucuya hiçbir şey gönderilmez.'],
      ['Türkçe ve İngilizce destekleniyor mu?', 'Evet. Sağ üstteki dil menüsünden Türkçe ve İngilizce arasında geçebilirsin.'],
      ['Koyu ve açık tema var mı?', 'Var. Gece için koyu, gündüz için açık tema kullanabilirsin. Seçimin hatırlanır.'],
    ],
  },
  privacy: {
    eyebrow: 'Gizlilik', title: 'Gizlilik metni', updated: 'Son güncelleme: 26 Aralık 2026',
    sections: [
      ['Hangi verileri işleriz?', 'İletişim formuna yazdığın ad, e-posta ve mesaj bilgilerini sadece sana cevap vermek için kullanırız. Panelin durumu (hangi ışığın açık olduğu gibi) ve tema ile dil tercihin yalnızca kendi tarayıcında saklanır.'],
      ['Çerez ve takip', 'Bu sitede reklam ya da takip çerezi kullanmıyoruz. Tarayıcı depolaması sadece tercihlerini hatırlamak içindir.'],
      ['Verilerini silmek', 'Tarayıcı verilerini temizleyerek panel ve tercih bilgilerini silebilirsin. Form mesajının silinmesini istersen bize yaz.'],
      ['Not', 'Bu site Akdeniz Üniversitesi Web Tasarımının Temelleri dersi için hazırlanmış bir öğrenci projesidir.'],
    ],
  },
  notFound: { code: '404', label: 'Sayfa bulunamadı', title: 'Bu oda karanlık.', text: 'Aradığın sayfa taşınmış ya da hiç var olmamış olabilir. Işığı yakıp ana sayfaya dönebilirsin.', home: 'Ana sayfaya dön', panel: 'Kontrol paneli' },
  footer: {
    text: 'Evini kendi ellerinle yönet. Akıllı ev kontrolü, sade ve güvenli.', site: 'Site', support: 'Destek', language: 'Dil', faq: 'Sık Sorulanlar', privacy: 'Gizlilik',
    copy: '© 2026 Satuk. Tüm hakları saklıdır.', school: 'Akdeniz Üniversitesi, Web Tasarımının Temelleri dersi projesi',
  },
};

type Widen<T> = T extends string ? string : T extends number ? number : T extends boolean ? boolean : T extends (...a: infer A) => infer R ? (...a: A) => R : T extends readonly (infer U)[] ? Widen<U>[] : { [K in keyof T]: Widen<T[K]> };
export type Dict = Widen<typeof tr>;

const en: Dict = {
  meta: {
    home: { title: 'Satuk | Smart home control, your home lights at your fingertips', description: 'Control the lights, plugs and devices in your home from one screen with Satuk. One tap is enough to turn on the kitchen light.' },
    panel: { title: 'Control Panel | Satuk', description: 'Manage room lights, plugs and scenes from one screen. Satuk control panel demo.' },
    contact: { title: 'Contact | Satuk', description: 'Write to the Satuk team about setup, device choice or the panel. We usually reply within one business day.' },
    faq: { title: 'FAQ | Satuk', description: 'Short answers to the most common questions about the Satuk smart home system.' },
    privacy: { title: 'Privacy | Satuk', description: 'Which data does Satuk process on this site and why? A short, plain privacy notice.' },
    notFound: { title: 'Page not found | Satuk', description: 'The page you are looking for was not found.' },
  },
  a11y: {
    skip: 'Skip to main content', mainNav: 'Main menu', footerNav: 'Footer menu', menuOpen: 'Open menu', menuClose: 'Close menu',
    langMenu: 'Choose language', theme: 'Theme', themeToDark: 'Switch to dark theme', themeToLight: 'Switch to light theme', home: 'Satuk home page',
    rotateLeft: 'Rotate house left', rotateRight: 'Rotate house right', house3d: 'Interactive 3D cutaway model of a three-room house. Use the room labels to turn lights on or off.',
    houseImg: 'Cutaway drawing of a house with a kitchen, a living room and a bedroom', toggle: 'on/off', current: 'Current', scene: 'Scene',
  },
  nav: { features: 'Features', how: 'How it works', panel: 'Control Panel', contact: 'Contact', home: 'Home', goPanel: 'Open Panel', language: 'Language', themeLabel: 'Theme', night: 'Night theme', day: 'Day theme' },
  hero: {
    badge: 'Smart home, in your control',
    title: 'Your home’s light, at your fingertips.',
    text: 'Control the lights, plugs and devices in your home from one screen with Satuk. One tap is enough to turn on the kitchen light.',
    textShort: 'Control lights, plugs and devices from one screen.',
    cta: 'Open Panel', ctaSecondary: 'How it works',
    stats: [['3', 'rooms'], ['8', 'devices'], ['1', 'tap']],
    hint: 'Tap a room to turn its light on. Drag to rotate the house.',
  },
  features: {
    eyebrow: 'Features', title: 'Everything your home needs', text: 'A simple panel, a secure connection and devices that work with one tap.',
    items: [
      ['Light control', 'Turn each room’s light on or off and set its brightness.'],
      ['Smart plugs', 'Switch the TV, the charger and the fan on or off remotely.'],
      ['Timers', 'Turn evening lights on automatically and everything off at night.'],
      ['Secure access', 'Only you can reach the panel, after signing in.'],
    ],
  },
  steps: {
    eyebrow: 'How it works', title: 'Ready in three steps', text: 'Setup is not complicated: connect the device, add it to the network, manage it from the panel.',
    items: [
      ['Connect the device', 'We wire a relay module to the lamp or the plug.'],
      ['Add it to Wi-Fi', 'The device joins your home network and Satuk recognizes it.'],
      ['Manage from your phone', 'Pick a room in the panel and turn it on or off with one tap.'],
    ],
  },
  previewSection: { eyebrow: 'Control panel', title: 'The whole home, one screen', text: 'See rooms and plugs in one place. Active ones glow, inactive ones stay dim.', cta: 'Open the panel', window: 'My Home · Control Panel', brightness: 'Brightness' },
  cta: { title: 'Ready to get to know your home?', text: 'Open the panel and turn on your first light with one tap.', button: 'Open Panel' },
  rooms: { mutfak: 'Kitchen', salon: 'Living room', yatak: 'Bedroom' },
  plugs: { tv: 'TV plug', sarj: 'Charger plug', fan: 'Fan' },
  state: { lightOn: 'Light on', lightOff: 'Light off', plugOn: 'Plug on', plugOff: 'Plug off' },
  panel: {
    title: 'Control Panel', welcome: 'Hello, welcome home', summary: (rooms: number, devices: number) => `Antalya · ${rooms} rooms · ${devices} devices connected`,
    wifi: 'Wi-Fi connected', lightsOn: (n: number) => `${n} light${n === 1 ? '' : 's'} on`, houseNote: 'Drag to rotate the house, tap a room to select it.',
    rooms: 'Rooms', plugs: 'Plugs', scenes: 'Scenes', scenesText: 'Control several devices with one tap.', activity: 'Recent activity',
    brightness: 'Brightness', run: 'Run', demo: 'Demo mode: devices are not connected to real hardware yet, states are saved in this browser.',
    sceneDone: (n: string) => `${n} started`, reset: 'Reset demo',
    scenesList: [
      ['Movie mode', 'Living room light dimmed, TV plug on'],
      ['Sleep mode', 'All lights off, fan on'],
      ['Leaving home', 'All lights and plugs off'],
    ],
    logLight: (room: string, on: boolean) => `${room} light turned ${on ? 'on' : 'off'}`,
    logPlug: (n: string, on: boolean) => `${n} turned ${on ? 'on' : 'off'}`,
    logScene: (n: string) => `${n} started`, empty: 'No activity yet.',
  },
  contact: {
    eyebrow: 'Contact', title: 'Write to us, we will help', text: 'Ask anything about setup, device choice or the panel. We usually reply within one business day.',
    mobileTitle: 'Write to us, we will help', mobileText: 'Ask what is on your mind, we reply within a business day.',
    info: [['Email', 'atmacabugra501@gmail.com'], ['Location', 'Antalya, Türkiye'], ['Response time', 'Weekdays 09:00 - 18:00']],
    formTitle: 'Send a message', name: 'Full name', namePh: 'Your full name', email: 'Email', emailPh: 'name@satuk.com', topic: 'Topic',
    topics: ['Setup', 'Device choice', 'Panel', 'Other'], topicPh: 'Setup, device, panel…', message: 'Your message', messagePh: 'What would you like to tell us?',
    consent: 'I have read and accept the privacy notice.', consentLink: 'privacy notice', submit: 'Send message', sending: 'Sending…', allRequired: 'All fields are required. We usually reply within one business day.',
    errors: { name: 'Enter your full name.', emailEmpty: 'Enter your email address.', emailBad: 'Enter a valid email address.', topic: 'Choose a topic.', messageEmpty: 'Write your message.', messageShort: 'The message must be at least 10 characters.', consent: 'You must accept the privacy notice to continue.', send: 'The message could not be sent. Please try again shortly.' },
    fixErrors: 'Please fix the highlighted fields.',
    success: 'Thank you! Your message reached us. We will reply within one business day.', newMessage: 'Write another message',
  },
  faq: {
    eyebrow: 'FAQ', title: 'Your questions', text: 'The most common questions about Satuk.',
    items: [
      ['What is Satuk?', 'Satuk is a smart home control site that lets you manage your home lights and plugs from a phone or computer.'],
      ['Which devices do I need?', 'Wi-Fi relay modules for lights and plugs are enough. The panel on this site currently runs in demo mode.'],
      ['Where is my data kept?', 'In the demo version, panel states are saved only in your own browser. Nothing is sent to a server.'],
      ['Are Turkish and English supported?', 'Yes. Use the language menu at the top right to switch between Turkish and English.'],
      ['Is there a dark and a light theme?', 'Yes. Use the dark theme at night and the light theme during the day. Your choice is remembered.'],
    ],
  },
  privacy: {
    eyebrow: 'Privacy', title: 'Privacy notice', updated: 'Last updated: 26 December 2026',
    sections: [
      ['Which data do we process?', 'We use the name, email and message you type in the contact form only to reply to you. The panel state (for example which light is on) and your theme and language choice are stored only in your own browser.'],
      ['Cookies and tracking', 'This site uses no advertising or tracking cookies. Browser storage is used only to remember your preferences.'],
      ['Deleting your data', 'Clear your browser data to delete the panel and preference information. If you want a form message deleted, write to us.'],
      ['Note', 'This site is a student project prepared for the Akdeniz University Web Design Fundamentals course.'],
    ],
  },
  notFound: { code: '404', label: 'Page not found', title: 'This room is dark.', text: 'The page you are looking for may have moved or never existed. Turn on the light and head back home.', home: 'Back to home', panel: 'Control panel' },
  footer: {
    text: 'Manage your home yourself. Smart home control, simple and secure.', site: 'Site', support: 'Support', language: 'Language', faq: 'FAQ', privacy: 'Privacy',
    copy: '© 2026 Satuk. All rights reserved.', school: 'Akdeniz University, Web Design Fundamentals course project',
  },
};

export const dictionaries: Record<Locale, Dict> = { tr: tr as unknown as Dict, en };
export const getDict = (l: Locale): Dict => dictionaries[l];
