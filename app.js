
// ==========================================
// موسوعة بَحر | النظام الأساسي للأقسام
// ==========================================

// إعداد الاتصال بقاعدة البيانات
const SUPABASE_URL = 'https://uivmfvvfkzgoqxaypyqf.supabase.co';
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_sZqQJ1eqSj35pK9cKL2S5w_3xMFmLJs';

const client = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);

// ==========================================
// أقسام موسوعة بحر
// ==========================================

const sections = [
['العلوم الطبيعية والأساسية','الفيزياء والكيمياء والعلوم التي تدرس قوانين الطبيعة.'],
['الرياضيات والمنطق والإحصاء','الأعداد والبراهين والاستدلال وتحليل البيانات.'],
['الفلك والفضاء والكون','النجوم والكواكب والمجرات وأصل الكون.'],
['علوم الأرض والجيولوجيا','بنية الأرض والصخور والمناخ والعمليات الجيولوجية.'],
['الأحياء وعلوم الحياة','الكائنات الحية والخلايا والوراثة والتطور.'],
['الطب وعلوم الإنسان الحيوية','جسم الإنسان والصحة والوقاية والعلوم الطبية.'],
['علم النفس والعلوم السلوكية','العقل والسلوك والانفعال والتعلم والشخصية.'],
['الفلسفة والفكر الإنساني','الوجود والمعرفة والأخلاق والمنطق والفكر.'],
['التاريخ والحضارات','المجتمعات القديمة والحديثة وتحولات الإنسان.'],
['الجغرافيا والعالم','الأماكن والبيئات والسكان والعلاقات المكانية.'],
['الاجتماع والإنسان والمجتمع','المؤسسات والثقافة والعلاقات والتغير الاجتماعي.'],
['الاقتصاد والمال والأعمال','الإنتاج والأسواق والموارد والإدارة.'],
['السياسة والقانون والعلاقات الدولية','الدولة والسلطة والحقوق والنظم والعالم.'],
['التكنولوجيا والهندسة','التصميم والابتكار والأنظمة الهندسية.'],
['علوم الحاسوب والمعلومات','البرمجة والخوارزميات والبيانات والذكاء الاصطناعي.'],
['اللغات والأدب واللسانيات','اللغة والنصوص والأدب والتواصل.'],
['الأديان والمعتقدات','تاريخ الأديان والأفكار والممارسات والمقارنة.'],
['الفنون والثقافة والإبداع','الفنون البصرية والموسيقى والعمارة والإبداع.'],
['التعليم والمعرفة وتنمية الإنسان','التعلم والتربية ومناهج بناء المعرفة.'],
['العلوم المستقبلية والأسئلة الكبرى','الاستشراف والتحديات والأسئلة المفتوحة.']
];

// ==========================================
// عناصر الصفحة
// ==========================================

const grid = document.getElementById('grid');
const sectionsArea = document.getElementById('sections');
const search = document.getElementById('search');

// إنشاء مساحة صفحات الأقسام
const sectionView = document.createElement('section');
sectionView.id = 'sectionView';
sectionView.hidden = true;
sectionsArea.parentNode.insertBefore(sectionView, sectionsArea);

// ==========================================
// تصميم صفحات الأقسام
// ==========================================

const pageStyle = document.createElement('style');

pageStyle.textContent = `
#sectionView {
  padding: 65px 8vw 85px;
  min-height: 520px;
  background: var(--white);
}
#sectionView[hidden] {
  display: none;
}
.section-back {
  border: 1px solid var(--gold);
  background: transparent;
  color: var(--ink);
  padding: 10px 20px;
  font: 600 14px Cairo;
  cursor: pointer;
  margin-bottom: 35px;
}
.section-number {
  color: var(--gold);
  font-size: 13px;
}
.section-title {
  font: 700 clamp(32px,5vw,48px) Amiri,serif;
  margin: 10px 0;
}
.section-description {
  color: var(--muted);
  font-size: 16px;
  max-width: 700px;
}
.section-divider {
  border: 0;
  border-top: 1px solid var(--line);
  margin: 35px 0;
}
.article-search {
  width: min(420px,100%);
  padding: 13px;
  border: 1px solid var(--line);
  background: var(--paper);
  font: 14px Cairo;
  margin: 15px 0 25px;
}
.article-placeholder {
  padding: 30px;
  background: var(--paper);
  border: 1px solid var(--line);
  color: var(--muted);
  text-align: center;
}
@media(max-width:600px) {
  #sectionView { padding: 45px 6vw; }
}
`;

document.head.appendChild(pageStyle);

// ==========================================
// عرض الأقسام
// ==========================================

function render(q = '') {
  grid.innerHTML = '';

  sections.forEach((section, index) => {
    if (!(section[0] + ' ' + section[1]).includes(q.trim())) {
      return;
    }

    const card = document.createElement('article');
    card.className = 'item';
    card.tabIndex = 0;
    card.setAttribute('role', 'button');
    card.setAttribute('aria-label', 'افتح قسم ' + section[0]);

    card.innerHTML = `
      <span class="num">${String(index + 1).padStart(2, '0')}</span>
      <h3></h3>
      <p></p>
    `;

    card.querySelector('h3').textContent = section[0];
    card.querySelector('p').textContent = section[1];

    card.style.cursor = 'pointer';

    card.addEventListener('click', () => openSection(index));

    card.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openSection(index);
      }
    });

    grid.appendChild(card);
  });
}

// ==========================================
// فتح صفحة القسم
// ==========================================

function openSection(index) {
  const section = sections[index];

  if (!section) return;

  // إخفاء واجهة البداية
  document.querySelector('.hero').hidden = true;
  document.querySelector('.intro').hidden = true;
  sectionsArea.hidden = true;
  document.querySelector('.note').hidden = true;

  // إنشاء محتوى الصفحة
  sectionView.innerHTML = '';

  const backButton = document.createElement('button');
  backButton.className = 'section-back';
  backButton.textContent = '← العودة إلى جميع الأقسام';
  backButton.addEventListener('click', closeSection);

  const number = document.createElement('div');
  number.className = 'section-number';
  number.textContent = 'القسم رقم ' + String(index + 1).padStart(2, '0');

  const title = document.createElement('h1');
  title.className = 'section-title';
  title.textContent = section[0];

  const description = document.createElement('p');
  description.className = 'section-description';
  description.textContent = section[1];

  const divider = document.createElement('hr');
  divider.className = 'section-divider';

  const heading = document.createElement('h2');
  heading.textContent = 'مقالات هذا القسم';

  const paragraph = document.createElement('p');
  paragraph.className = 'section-description';
  paragraph.textContent =
    'ستجد هنا مقالات معرفية تشرح المفاهيم والنظريات والتطبيقات، مع توثيق المصادر والمراجع.';

  const articleSearch = document.createElement('input');
  articleSearch.className = 'article-search';
  articleSearch.type = 'search';
  articleSearch.placeholder = 'ابحث في مقالات هذا القسم…';
  articleSearch.setAttribute('aria-label', 'البحث في مقالات القسم');

  const placeholder = document.createElement('div');
  placeholder.className = 'article-placeholder';
  placeholder.textContent =
    'يجري إعداد المقالات العلمية والمراجع لهذا القسم. ستظهر هنا عند إضافتها.';

  sectionView.append(
    backButton,
    number,
    title,
    description,
    divider,
    heading,
    paragraph,
    articleSearch,
    placeholder
  );

  sectionView.hidden = false;

  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
}

// ==========================================
// العودة إلى الصفحة الرئيسية
// ==========================================

function closeSection() {
  sectionView.hidden = true;

  document.querySelector('.hero').hidden = false;
  document.querySelector('.intro').hidden = false;
  sectionsArea.hidden = false;
  document.querySelector('.note').hidden = false;

  window.scrollTo({
    top: sectionsArea.offsetTop - 20,
    behavior: 'smooth'
  });
}

// تشغيل البحث الرئيسي
search.addEventListener('input', event => {
  render(event.target.value);
});

render();

// ==========================================
// نظام حسابات القراء
// ==========================================

const dialog = document.getElementById('authDialog');
let isSignup = true;

document.getElementById('authOpen').onclick = () => {
  dialog.showModal();
  document.getElementById('authMessage').textContent = '';
};

document.querySelector('.dialog-close button').onclick = () => {
  dialog.close();
};

function updateMode() {
  document.getElementById('authTitle').textContent =
    isSignup ? 'إنشاء حساب قارئ' : 'تسجيل الدخول';

  document.getElementById('authSubmit').textContent =
    isSignup ? 'إنشاء حساب' : 'دخول';

  document.getElementById('switchAuth').textContent =
    isSignup ? 'لديك حساب؟ سجّل الدخول' : 'ليس لديك حساب؟ أنشئ حساباً';
}

document.getElementById('switchAuth').onclick = () => {
  isSignup = !isSignup;
  updateMode();
};

document.getElementById('authForm').addEventListener('submit', async event => {
  event.preventDefault();

  const msg = document.getElementById('authMessage');
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;
  const btn = document.getElementById('authSubmit');

  btn.disabled = true;
  msg.textContent = 'جارٍ الاتصال…';

  try {
    const result = isSignup
      ? await client.auth.signUp({ email, password })
      : await client.auth.signInWithPassword({ email, password });

    if (result.error) throw result.error;

    msg.textContent = isSignup
      ? 'تم إرسال طلب إنشاء الحساب. تحقق من بريدك الإلكتروني إذا طُلب منك ذلك.'
      : 'تم تسجيل الدخول بنجاح.';

  } catch (error) {
    msg.textContent =
      'تعذر إكمال العملية: ' + (error.message || 'خطأ غير معروف');

  } finally {
    btn.disabled = false;
  }
});

updateMode();
