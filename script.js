// ---- Mobil menyu ----
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', function () {
    navMenu.classList.toggle('active');
});


// ---- Qaranlıq / işıqlı rejim ----
const root = document.documentElement;
const themeBtn = document.getElementById('themeBtn');

try {
    if (localStorage.getItem('theme') === 'dark') {
        root.dataset.theme = 'dark';
    }
} catch (e) { }

themeBtn.addEventListener('click', function () {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try {
        localStorage.setItem('theme', root.dataset.theme);
    } catch (e) { }
});


// ---- Kurs məlumatları (burada dəyişiklik edə bilərsən) ----
const courses = [
    {
        cat: 'proqram', name: 'Python', short: 'Sıfırdan proqramlaşdırma kursu.',
        dur: '4 ay', price: '120 ₼ / ay', level: 'Başlanğıc', days: 'II, IV', time: '18:00–20:00',
        img: 'photo-1555066931-4365d14bab8c',
        topics: ['Python quraşdırılması və ilk proqram', 'Dəyişənlər, siyahılar, lüğətlər', 'Şərt və dövr operatorları', 'Funksiyalar', 'Fayllarla işləmək', 'Sadə oyun və ya bot layihəsi']
    },
    {
        cat: 'proqram', name: 'Veb Proqramlaşdırma', short: 'HTML, CSS və JavaScript ilə sayt hazırlamaq.',
        dur: '5 ay', price: '130 ₼ / ay', level: 'Başlanğıc', days: 'I, III, V', time: '18:00–20:00',
        img: 'photo-1461749280684-dccba630e2f6',
        topics: ['HTML ilə səhifə strukturu', 'CSS: rənglər, flexbox, grid, responsiv dizayn', 'JavaScript əsasları: dəyişənlər, şərtlər, dövrlər', 'DOM və hadisələrlə işləmək', 'Formaların yoxlanması', 'Final layihə: tam sayt hazırlamaq']
    },
    {
        cat: 'proqram', name: 'Java', short: 'Obyekt yönümlü proqramlaşdırma əsasları.',
        dur: '5 ay', price: '140 ₼ / ay', level: 'Orta', days: 'II, IV', time: '16:00–18:00',
        img: 'photo-1498050108023-c5249f4df085',
        topics: ['Java quraşdırılması', 'Tiplər, şərtlər, dövrlər', 'Siniflər və obyektlər', 'Miras və interfeyslər', 'Kolleksiyalar', 'Final layihə']
    },
    {
        cat: 'proqram', name: 'C++', short: 'Alqoritmlər və məntiqi təfəkkürün inkişafı.',
        dur: '4 ay', price: '120 ₼ / ay', level: 'Başlanğıc', days: 'I, III', time: '16:00–18:00',
        img: 'photo-1587620962725-abab7fe55159',
        topics: ['Dəyişənlər və tiplər', 'Şərt və dövrlər', 'Massivlər və funksiyalar', 'Göstəricilər', 'Sadə alqoritmlər']
    },
    {
        cat: 'ofis', name: 'Kompüter Savadlılığı', short: 'Kompüterdən istifadənin ilk addımları.',
        dur: '1 ay', price: '50 ₼ / ay', level: 'Sıfırdan', days: 'II, IV', time: '10:00–12:00',
        img: 'photo-1488190211105-8b0e65b80b4e',
        topics: ['Kompüterin hissələri', 'Windows və fayl idarəetməsi', 'Klaviatura ilə sürətli yazı', 'İnternetdən təhlükəsiz istifadə', 'E-poçt və dövlət xidmətləri']
    },
    {
        cat: 'ofis', name: 'Microsoft Excel', short: 'Cədvəllər, düsturlar və qrafiklər.',
        dur: '2 ay', price: '70 ₼ / ay', level: 'Orta', days: 'II, IV', time: '12:30–14:30',
        img: 'photo-1454165804606-c3d57bc86b40',
        topics: ['Əsas düsturlar: SUM, IF, VLOOKUP', 'Filtr və çeşidləmə', 'Pivot cədvəllər', 'Diaqramlar', 'Hesabat nümunələri']
    },
    {
        cat: 'ofis', name: 'Word və PowerPoint', short: 'Sənəd və təqdimat hazırlamaq.',
        dur: '2 ay', price: '60 ₼ / ay', level: 'Başlanğıc', days: 'I, III', time: '10:00–12:00',
        img: 'photo-1591696205602-2f950c417cb9',
        topics: ['Word: sənəd formatlaşdırma, cədvəl, məzmun', 'PowerPoint: slayd dizaynı', 'Animasiyalar', 'Sənədlərin çapı və PDF-ə çevrilməsi']
    },
    {
        cat: 'dizayn', name: 'Adobe Photoshop', short: 'Şəkil redaktəsi və qrafik dizayn.',
        dur: '3 ay', price: '100 ₼ / ay', level: 'Başlanğıc', days: 'III, V', time: '16:00–18:00',
        img: 'photo-1581291518857-4e27b48ff24e',
        topics: ['Dizaynın əsasları: rəng, şrift, kompozisiya', 'Layların işləməsi', 'Şəkil redaktəsi və retuş', 'Afişa hazırlamaq', 'Portfolio']
    },
    {
        cat: 'dizayn', name: 'UI/UX Dizayn', short: 'Sayt və tətbiq interfeysi dizaynı.',
        dur: '4 ay', price: '110 ₼ / ay', level: 'Orta', days: 'II, IV', time: '18:00–20:00',
        img: 'photo-1558655146-9f40138edfeb',
        topics: ['İstifadəçi təcrübəsinin əsasları', 'Wireframe hazırlamaq', 'Rəng və şrift seçimi', 'Mobil tətbiq ekranları', 'Prototip']
    },
    {
        cat: 'dizayn', name: 'Video Montaj', short: 'Video çəkiliş və montaj əsasları.',
        dur: '3 ay', price: '100 ₼ / ay', level: 'Başlanğıc', days: 'I, III', time: '14:00–16:00',
        img: 'photo-1561736778-92e52a7769ef',
        topics: ['Montaj proqramının tanınması', 'Kəsmə və birləşdirmə', 'Səs və musiqi', 'Keçidlər və effektlər', 'Videonun yadda saxlanması']
    },
    {
        cat: 'sebeke', name: 'Şəbəkə Əsasları', short: 'Kompüter şəbəkələrinin qurulması.',
        dur: '3 ay', price: '110 ₼ / ay', level: 'Başlanğıc', days: 'II, IV', time: '18:00–20:00',
        img: 'photo-1558494949-ef010cbdcc31',
        topics: ['Şəbəkə növləri', 'IP ünvan və maska', 'Router və switch', 'Sadə şəbəkənin qurulması']
    },
    {
        cat: 'sebeke', name: 'Kibertəhlükəsizlik', short: 'Məlumatların qorunması əsasları.',
        dur: '4 ay', price: '150 ₼ / ay', level: 'Orta', days: 'I, III', time: '18:00–20:00',
        img: 'photo-1550751827-4bd374c3f58b',
        topics: ['Təhlükə növləri', 'Parolların təhlükəsizliyi', 'Virus və fişinq', 'Məlumatların ehtiyat nüsxəsi']
    },
    {
        cat: 'sebeke', name: 'Kompüter Təmiri', short: 'Kompüterin hissələri və nasazlıqların aradan qaldırılması.',
        dur: '2 ay', price: '80 ₼ / ay', level: 'Başlanğıc', days: 'II, IV', time: '14:00–16:00',
        img: 'photo-1518770660439-4636190af475',
        topics: ['Kompüterin daxili hissələri', 'Windows quraşdırılması', 'Sürücülər', 'Tez-tez rast gəlinən nasazlıqlar']
    }
];


// ---- Kartları, cədvəli və select-i doldurmaq ----
const tbody = document.getElementById('tbody');
const kursSelect = document.getElementById('kurs');

courses.forEach(function (c, i) {
    const grid = document.querySelector('.kurs-grid[data-content="' + c.cat + '"]');

    if (grid) {
        grid.insertAdjacentHTML('beforeend',
            '<div class="kurs-item" data-i="' + i + '">' +
            '<img src="https://images.unsplash.com/' + c.img + '?w=400" alt="' + c.name + '">' +
            '<h3>' + c.name + '</h3>' +
            '<p>' + c.short + '</p>' +
            '<span class="price">' + c.price + '</span>' +
            '<span class="more">' + c.dur + ' · Mövzulara bax</span>' +
            '</div>');
    }

    if (tbody) {
        tbody.insertAdjacentHTML('beforeend',
            '<tr><td>' + c.name + '</td><td>' + c.days + '</td><td>' + c.time + '</td></tr>');
    }

    if (kursSelect) {
        kursSelect.insertAdjacentHTML('beforeend',
            '<option value="' + i + '">' + c.name + '</option>');
    }
});


// ---- Kurs bölmələri (tablar) ----
const tabButtons = document.querySelectorAll('.tab-btn');
const kursGrids = document.querySelectorAll('.kurs-grid');

tabButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
        const target = btn.dataset.tab;

        tabButtons.forEach(function (b) {
            b.classList.remove('active');
        });
        btn.classList.add('active');

        kursGrids.forEach(function (grid) {
            grid.classList.remove('active');
        });

        kursGrids.forEach(function (grid) {
            if (grid.dataset.content === target) {
                grid.classList.add('active');
            }
        });
    });
});


// ---- Kurs pəncərəsi (modal) ----
const modal = document.getElementById('modal');

if (modal) {
    document.addEventListener('click', function (event) {
        const card = event.target.closest('.kurs-item');
        if (!card) return;

        const i = card.dataset.i;
        const c = courses[i];

        document.getElementById('mTitle').textContent = c.name;
        document.getElementById('mMeta').textContent = c.dur + ' · ' + c.level + ' səviyyə · ' + c.price;
        document.getElementById('mList').innerHTML = c.topics.map(function (t) {
            return '<li>' + t + '</li>';
        }).join('');
        document.getElementById('mBtn').href = 'qeydiyyat.html?kurs=' + i;

        modal.hidden = false;
    });

    document.getElementById('close').addEventListener('click', function () {
        modal.hidden = true;
    });

    modal.addEventListener('click', function (event) {
        if (event.target === modal) {
            modal.hidden = true;
        }
    });

    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') {
            modal.hidden = true;
        }
    });
}


// ---- Rəqəmlərin artması ----
const counters = document.querySelectorAll('.count');

if (counters.length > 0) {
    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;

            const el = entry.target;
            const to = Number(el.dataset.to);
            const plus = el.dataset.plus || '';
            const step = Math.max(1, Math.ceil(to / 60));
            let n = 0;

            const timer = setInterval(function () {
                n = Math.min(n + step, to);
                el.textContent = n + plus;
                if (n === to) clearInterval(timer);
            }, 25);

            observer.unobserve(el);
        });
    });

    counters.forEach(function (c) {
        observer.observe(c);
    });
}


// ---- Qeydiyyat formu ----
const qeydiyyatForm = document.getElementById('qeydiyyatForm');
const formMessage = document.getElementById('formMessage');

if (qeydiyyatForm) {
    // modaldan gəlirsə, kursu avtomatik seç
    const params = new URLSearchParams(window.location.search);
    if (params.get('kurs') !== null) {
        kursSelect.value = params.get('kurs');
    }

    qeydiyyatForm.addEventListener('submit', function (event) {
        event.preventDefault();

        const adInput = document.getElementById('ad');
        const telefonInput = document.getElementById('telefon');
        const tarix = document.getElementById('tarix').value;
        const saat = document.getElementById('saat').value;
        const kurs = kursSelect.value;
        const format = document.getElementById('format').value;
        const ad = adInput.value.trim();

        adInput.classList.remove('error');
        telefonInput.classList.remove('error');
        formMessage.style.color = '#e74c3c';

        if (ad.length < 3) {
            adInput.classList.add('error');
            formMessage.textContent = '❌ Ad və soyadı tam yazın (ən azı 3 hərf).';
            return;
        }

        if (telefonInput.value.replace(/\D/g, '').length < 9) {
            telefonInput.classList.add('error');
            formMessage.textContent = '❌ Telefon nömrəsi düzgün deyil.';
            return;
        }

        if (tarix === '' || saat === '' || kurs === '' || format === '') {
            formMessage.textContent = '❌ Zəhmət olmasa bütün sahələri doldurun!';
            return;
        }

        formMessage.textContent = '✅ Təşəkkür edirik, ' + ad + '! ' + courses[kurs].name + ' kursuna qeydiyyatınız qəbul edildi.';
        formMessage.style.color = '#27ae60';

        qeydiyyatForm.reset();
    });
}


// ---- Yuxarı qalx düyməsi ----
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', function () {
    if (window.scrollY > 300) {
        backToTop.classList.add('show');
    } else {
        backToTop.classList.remove('show');
    }
});

backToTop.addEventListener('click', function () {
    window.scrollTo(0, 0);
});


// ---- Footer-də il ----
const yearEl = document.getElementById('year');
if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
}
