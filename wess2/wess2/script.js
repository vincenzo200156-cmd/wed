// ===== CẤU HÌNH NHANH =====
const CONFIG = {
  smoothing: 0.1,
  assumedFps: 24,
  fallbackSeconds: 60,
};

// ===== TỪ ĐIỂN 3 NGÔN NGỮ (VI / EN / JA) =====
const TRANSLATIONS = {
  vi: {
    nav_projects: 'DỰ ÁN',
    nav_contact: 'LIÊN HỆ',
    hero_eyebrow: '00 / MASTER SEQUENCE — OSAKA 2026',
    hero_lead: 'Sáng tạo hình ảnh & chỉnh màu chuyên nghiệp trên DaVinci Resolve. Cuộn xuống để xem các dự án đã phân loại.',
    hero_hint: 'CUỘN XUỐNG ĐỂ LƯỚT DỰ ÁN',
    cat_all: 'TẤT CẢ',
    cat_film: 'PHIM NGẮN',
    cat_color: 'CHỈNH MÀU',
    cat_anime: 'ANIME',
    cat_mv: 'MV',
    cat_cm: 'CM / TVC',
    p1_tag: '01 / PHIM NGẮN',
    p1_title: "Director's Cut — 17 Min",
    p1_desc: 'Dựng phim ngắn hoàn chỉnh, kiểm soát nhịp cảm xúc, đồng bộ thoại/SFX và mạch kể chuyện điện ảnh.',
    p1_btn: 'XEM FULL PHIM →',
    p2_tag: '02 / CHỈNH MÀU',
    p2_title: 'Cinematic Color Grading',
    p2_desc: 'Xử lý color science, cân bằng skin tones và tạo sắc thái màu điện ảnh trên DaVinci Resolve.',
    p2_btn: 'XEM REEL MÀU →',
    p3_tag: '03 / ANIME',
    p3_title: 'ANIME AI',
    p3_desc: 'Phim hoạt hình AI điện ảnh, kết hợp góc máy, chuyển động mượt và âm thanh nền kể chuyện.',
    p3_btn: 'XEM TẬP FULL →',
    p4_tag: '04 / MUSIC VIDEO (MV)',
    p4_title: 'Performance & Narrative',
    p4_desc: 'Dựng MV nhịp điệu nhanh, đồng bộ multicam, hiệu ứng chuyển cảnh theo beat và màu sắc cá tính.',
    p4_btn: 'XEM TRÊN YOUTUBE →',
    p5_tag: '05 / CM / TVC',
    p5_title: 'Spec TVC — VinFast VF 9',
    p5_desc: 'Video quảng cáo ý niệm nhịp nhanh, SFX dồn dập, chuyển cảnh đồ họa và grading tương phản cao.',
    p5_btn: 'XEM TRÊN TIKTOK →',
    contact_tag: '06 / FINAL MASTER',
    contact_title: 'Sẵn sàng cho dự án tiếp theo?',
    contact_desc: 'Liên hệ trực tiếp để hợp tác dựng phim ngắn, chỉnh màu, anime, MV hoặc CM/TVC.',
    btn_top: 'XEM LẠI TỪ ĐẦU',
    btn_mail: 'GỬI EMAIL NGAY',
  },
  en: {
    nav_projects: 'PROJECTS',
    nav_contact: 'CONTACT',
    hero_eyebrow: '00 / MASTER SEQUENCE — OSAKA 2026',
    hero_lead: 'Visual storytelling & cinematic color grading in DaVinci Resolve. Scroll down to explore categorized works.',
    hero_hint: 'SCROLL DOWN TO EXPLORE',
    cat_all: 'ALL',
    cat_film: 'SHORT FILM',
    cat_color: 'COLOR',
    cat_anime: 'ANIME',
    cat_mv: 'MV',
    cat_cm: 'CM / TVC',
    p1_tag: '01 / SHORT FILM',
    p1_title: "Director's Cut — 17 Min",
    p1_desc: 'Full short-film offline/online editing with tight emotional pacing, dialogue/SFX sync, and narrative flow.',
    p1_btn: 'WATCH FULL FILM →',
    p2_tag: '02 / COLOR GRADING',
    p2_title: 'Cinematic Color Grading',
    p2_desc: 'Color science pipeline, balanced skin tones, and cinematic film looks crafted in DaVinci Resolve.',
    p2_btn: 'WATCH COLOR REEL →',
    p3_tag: '03 / ANIME',
    p3_title: 'ANIME AI',
    p3_desc: 'Cinematic AI anime blending camera framing, fluid motion, and atmospheric sound design.',
    p3_btn: 'WATCH FULL EPISODE →',
    p4_tag: '04 / MUSIC VIDEO (MV)',
    p4_title: 'Performance & Narrative',
    p4_desc: 'High-energy MV editing, multicam sync, beat-matched transitions, and bold stylized grading.',
    p4_btn: 'WATCH ON YOUTUBE →',
    p5_tag: '05 / CM / TVC',
    p5_title: 'Spec TVC — VinFast VF 9',
    p5_desc: 'Fast-paced commercial concept with punchy SFX, dynamic transitions, and high-contrast grading.',
    p5_btn: 'WATCH ON TIKTOK →',
    contact_tag: '06 / FINAL MASTER',
    contact_title: 'Ready for the next project?',
    contact_desc: 'Get in touch for short films, color grading, anime, music videos, or commercial editing.',
    btn_top: 'BACK TO TOP',
    btn_mail: 'SEND EMAIL',
  },
  ja: {
    nav_projects: '作品一覧',
    nav_contact: '連絡先',
    hero_eyebrow: '00 / MASTER SEQUENCE — OSAKA 2026',
    hero_lead: 'DaVinci Resolveによる映像編集・カラーグレーディング。下にスクロールして作品をご覧ください。',
    hero_hint: 'スクロールして作品を見る',
    cat_all: 'すべて',
    cat_film: '短編映画',
    cat_color: 'カラグレ',
    cat_anime: 'ANIME',
    cat_mv: 'MV',
    cat_cm: 'CM / TVC',
    p1_tag: '01 / 短編映画',
    p1_title: "Director's Cut — 17 Min",
    p1_desc: '感情のテンポを意識した短編映画の編集、セリフ・効果音の同期、ストーリー構成。',
    p1_btn: '本編を見る →',
    p2_tag: '02 / カラーグレーディング',
    p2_title: 'Cinematic Color Grading',
    p2_desc: 'DaVinci Resolveでのカラー設計、自然なスキントーン調整、シネマティックなルック制作。',
    p2_btn: 'リールを見る →',
    p3_tag: '03 / ANIME',
    p3_title: 'ANIME AI',
    p3_desc: 'カメラワーク・滑らかな動き・環境音で表現するシネマティックAIアニメ。',
    p3_btn: 'フルエピソード →',
    p4_tag: '04 / ミュージックビデオ (MV)',
    p4_title: 'Performance & Narrative',
    p4_desc: 'テンポの良いMV編集、マルチカム同期、ビートに合わせたトランジションと鮮やかな色調。',
    p4_btn: 'YOUTUBEで見る →',
    p5_tag: '05 / CM / TVC',
    p5_title: 'Spec TVC — VinFast VF 9',
    p5_desc: 'スピード感のあるCMコンセプト映像。迫力あるSFXと高コントラストなグレーディング。',
    p5_btn: 'TIKTOKで見る →',
    contact_tag: '06 / FINAL MASTER',
    contact_title: '次のプロジェクトをご一緒しませんか？',
    contact_desc: '短編映画、カラーグレーディング、アニメ、MV、CM編集のご相談はお気軽にご連絡ください。',
    btn_top: '最初から見る',
    btn_mail: 'メールを送る',
  },
};

function setLanguage(lang) {
  const dict = TRANSLATIONS[lang] || TRANSLATIONS.vi;
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) el.textContent = dict[key];
  });
  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
  });
}

document.querySelectorAll('.lang-btn').forEach((btn) => {
  btn.addEventListener('click', () => setLanguage(btn.getAttribute('data-lang')));
});

// ===== VIDEO NỀN & TIMELINE SCRUBBER =====
const bgVideo = document.getElementById('bg-video');
const timecodeEl = document.getElementById('timecode');
const playheadEl = document.getElementById('playhead');
const trackFillEl = document.getElementById('track-fill');
const scrollTopBtn = document.getElementById('scroll-top-btn');
const filterTabs = document.querySelectorAll('.filter-tab');
const projectSections = document.querySelectorAll('.project-section[data-cat]');

let bgDuration = 0;
let targetProgress = 0;
let currentProgress = 0;
let rafId = null;

function formatTimecode(seconds) {
  const safeSec = Math.max(0, seconds || 0);
  const fps = CONFIG.assumedFps;
  const totalFrames = Math.floor(safeSec * fps);
  const ff = String(totalFrames % fps).padStart(2, '0');
  const s = Math.floor(safeSec) % 60;
  const m = Math.floor(safeSec / 60) % 60;
  const h = Math.floor(safeSec / 3600);
  return [h, m, s].map((v) => String(v).padStart(2, '0')).join(':') + ':' + ff;
}

function updateScrollTarget() {
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  targetProgress = maxScroll > 0 ? Math.min(Math.max(window.scrollY / maxScroll, 0), 1) : 0;
}

if (bgVideo) {
  bgVideo.addEventListener('loadedmetadata', () => {
    bgDuration = bgVideo.duration || 0;
    bgVideo.classList.add('is-ready');
    bgVideo.pause();
  });
}

// Tự động hiện khung & chạy preview video khi lướt tới
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      const card = entry.target;
      const vid = card.querySelector('video.preview-video');

      if (entry.isIntersecting) {
        card.classList.add('is-visible');
        if (vid && vid.readyState >= 1) {
          vid.play().catch(() => {});
        }
      } else if (vid) {
        vid.pause();
      }
    });
  },
  { threshold: 0.2 }
);
document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

// Bộ lọc danh mục
filterTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    filterTabs.forEach((t) => t.classList.remove('active'));
    tab.classList.add('active');

    const selectedCat = tab.getAttribute('data-category');
    projectSections.forEach((section) => {
      const sectionCat = section.getAttribute('data-cat');
      if (selectedCat === 'all' || sectionCat === selectedCat) {
        section.classList.remove('hidden');
        const card = section.querySelector('.project-card');
        if (card) card.classList.add('is-visible');
      } else {
        section.classList.add('hidden');
      }
    });

    setTimeout(updateScrollTarget, 150);
  });
});

if (scrollTopBtn) {
  scrollTopBtn.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

function renderLoop() {
  rafId = requestAnimationFrame(renderLoop);
  currentProgress += (targetProgress - currentProgress) * CONFIG.smoothing;

  const pct = (currentProgress * 100).toFixed(2) + '%';
  playheadEl.style.left = pct;
  trackFillEl.style.width = pct;

  if (bgDuration > 0 && bgVideo && bgVideo.readyState >= 2) {
    const targetTime = currentProgress * bgDuration;
    if (Math.abs(bgVideo.currentTime - targetTime) > 0.015) {
      bgVideo.currentTime = targetTime;
    }
    timecodeEl.textContent = formatTimecode(targetTime);
  } else {
    timecodeEl.textContent = formatTimecode(currentProgress * CONFIG.fallbackSeconds);
  }
}

window.addEventListener('scroll', updateScrollTarget, { passive: true });
window.addEventListener('resize', updateScrollTarget, { passive: true });
updateScrollTarget();
renderLoop();

window.addEventListener('beforeunload', () => {
  cancelAnimationFrame(rafId);
  revealObserver.disconnect();
  window.removeEventListener('scroll', updateScrollTarget);
  window.removeEventListener('resize', updateScrollTarget);
});
