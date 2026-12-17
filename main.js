document.addEventListener('DOMContentLoaded', () => {
    // Hero loaded animation
    const hero = document.querySelector('.hero');
    if (hero) {
        setTimeout(() => {
            hero.classList.add('loaded');
        }, 100);
    }

    // Navbar scroll effect
    const navbar = document.getElementById('navbar');
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }

    // Dynamic Data Binding (來自 site_data.js 與後台 LocalStorage 快取)
    if (window.GHSpatialDataEngine) {
        const activeData = window.GHSpatialDataEngine.getActiveData();

        // 1. 動態渲染作品集畫廊 (portfolio.html & index.html)
        const galleryContainer = document.querySelector('.gallery');
        if (galleryContainer && activeData.projects && activeData.projects.length > 0) {
            if (window.location.pathname.endsWith('portfolio.html') || window.location.pathname.endsWith('index.html') || window.location.pathname === '/' || window.location.pathname.endsWith('spatial-portfolio/')) {
                galleryContainer.innerHTML = '';
                activeData.projects.forEach(p => {
                    const itemA = document.createElement('a');
                    itemA.href = p.link || '#';
                    itemA.className = 'gallery-item fade-up visible';
                    itemA.innerHTML = `
                        <img src="${p.coverImg}" alt="${p.title}" loading="lazy">
                        <div class="overlay">
                            <h3>${p.title}</h3>
                            <p>${p.subtitle || p.categoryName || ''}</p>
                        </div>
                    `;
                    galleryContainer.appendChild(itemA);
                });
            }
        }

        // 1.5 動態渲染「看見竹北之美」相片輪播 Slider
        const sliderTrack = document.getElementById('zhubeiSliderTrack');
        if (sliderTrack && activeData.zhubeiPhotos) {
            sliderTrack.innerHTML = '';
            const zhubeiLightboxCtrl = initZhubeiLightbox(activeData.zhubeiPhotos);
            activeData.zhubeiPhotos.forEach((photoPath, idx) => {
                const slide = document.createElement('div');
                slide.className = 'slider-slide';
                slide.dataset.zhubeiIndex = String(idx);
                slide.innerHTML = `
                    <div class="slider-slide-inner" role="button" tabindex="0" aria-label="放大檢視看見竹北之美相片 ${idx + 1}">
                        <img src="${photoPath}" alt="看見竹北之美 輪播相片 ${idx + 1}" loading="lazy">
                        <span class="slider-zoom-hint">放大看細節</span>
                    </div>
                `;
                const inner = slide.querySelector('.slider-slide-inner');
                inner.addEventListener('keydown', (e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        zhubeiLightboxCtrl.open(idx);
                    }
                });
                sliderTrack.appendChild(slide);
            });

            if (!sliderTrack.dataset.lbBound) {
                sliderTrack.dataset.lbBound = '1';
                sliderTrack.addEventListener('click', (e) => {
                    const slide = e.target.closest('.slider-slide');
                    if (!slide) return;
                    const idx = Number(slide.dataset.zhubeiIndex);
                    if (!Number.isNaN(idx)) {
                        zhubeiLightboxCtrl.open(idx);
                    }
                });
            }

            // Initialize Carousel Controls
            initZhubeiSlider(activeData.zhubeiPhotos.length);
        }

        // 1.8 動態渲染「咖啡廳社群素材包」作品輯 (cafe_package.html)
        const cafeGallery = document.getElementById('cafePackageGallery');
        if (cafeGallery && activeData.cafePackagePhotos && activeData.cafePackagePhotos.length > 0) {
            cafeGallery.innerHTML = activeData.cafePackagePhotos.map(photo => `
                <img src="${photo}" alt="咖啡廳社群素材 氛圍範例" loading="lazy">
            `).join('');
        }

        // 2. 動態渲染全站頁面文字與價目表細項 (Page Text & Fine Pricing Details)
        const pc = activeData.pageContent;
        if (pc) {
            // 首頁
            if (window.location.pathname.endsWith('index.html') || window.location.pathname === '/') {
                if (pc.index) {
                    const heroTitle = document.querySelector('.hero-content h1');
                    if (heroTitle && pc.index.heroTitle) heroTitle.textContent = pc.index.heroTitle;
                    const heroSub = document.querySelector('.hero-content p');
                    if (heroSub && pc.index.heroSubtitle) heroSub.textContent = pc.index.heroSubtitle;
                }
            }
            // 關於頁面
            if (window.location.pathname.endsWith('about.html')) {
                if (pc.about) {
                    const pageTitle = document.querySelector('.page-title');
                    if (pageTitle && pc.about.heading) pageTitle.textContent = pc.about.heading;
                    const ps = document.querySelectorAll('.about-content p');
                    if (ps.length >= 1 && pc.about.intro1) ps[0].textContent = pc.about.intro1;
                    if (ps.length >= 2 && pc.about.intro2) ps[1].textContent = pc.about.intro2;
                }
            }
            // 價目表頁面 (全細項動態綁定)
            if (window.location.pathname.endsWith('pricing.html')) {
                if (pc.pricing) {
                    const pr = pc.pricing;

                    const pageTitle = document.querySelector('.page-title');
                    if (pageTitle && pr.heading) pageTitle.textContent = pr.heading;

                    // 首次合作方案
                    const featCard = document.querySelector('.pricing-card[style*="border: 2px solid"]');
                    if (featCard && pr.featuredPlan) {
                        const h3 = featCard.querySelector('h3');
                        if (h3 && pr.featuredPlan.title) h3.textContent = pr.featuredPlan.title;
                        const price = featCard.querySelector('.price');
                        if (price && pr.featuredPlan.price) price.textContent = pr.featuredPlan.price;
                        const desc = featCard.querySelector('.plan-desc');
                        if (desc && pr.featuredPlan.desc) desc.textContent = pr.featuredPlan.desc;
                        const ul = featCard.querySelector('ul');
                        if (ul && pr.featuredPlan.items) {
                            ul.innerHTML = pr.featuredPlan.items.map((item, idx) => `
                                <li style="border-bottom: ${idx < pr.featuredPlan.items.length - 1 ? '1px solid #eee' : 'none'}; padding-bottom: 1rem;">
                                    ${item}
                                </li>
                            `).join('');
                        }
                    }

                    // 小坪數、中大坪數 & 大坪數方案 (精準 DOM ID 綁定)
                    const cardSmall = document.getElementById('cardSmall');
                    if (cardSmall && pr.planSmall) {
                        if (pr.planSmall.title) cardSmall.querySelector('h3').textContent = pr.planSmall.title;
                        if (pr.planSmall.price) cardSmall.querySelector('.price').textContent = pr.planSmall.price;
                        if (pr.planSmall.desc) cardSmall.querySelector('.plan-desc').textContent = pr.planSmall.desc;
                        if (pr.planSmall.items) {
                            cardSmall.querySelector('ul').innerHTML = pr.planSmall.items.map(item => `<li>${item}</li>`).join('');
                        }
                    }

                    const cardMedium = document.getElementById('cardMedium');
                    if (cardMedium && pr.planMedium) {
                        if (pr.planMedium.title) cardMedium.querySelector('h3').textContent = pr.planMedium.title;
                        if (pr.planMedium.price) cardMedium.querySelector('.price').textContent = pr.planMedium.price;
                        if (pr.planMedium.desc) cardMedium.querySelector('.plan-desc').textContent = pr.planMedium.desc;
                        if (pr.planMedium.items) {
                            cardMedium.querySelector('ul').innerHTML = pr.planMedium.items.map(item => `<li>${item}</li>`).join('');
                        }
                    }

                    const cardLarge = document.getElementById('cardLarge');
                    if (cardLarge && pr.planLarge) {
                        if (pr.planLarge.title) cardLarge.querySelector('h3').textContent = pr.planLarge.title;
                        if (pr.planLarge.price) cardLarge.querySelector('.price').textContent = pr.planLarge.price;
                        if (pr.planLarge.desc) cardLarge.querySelector('.plan-desc').textContent = pr.planLarge.desc;
                        if (pr.planLarge.items) {
                            cardLarge.querySelector('ul').innerHTML = pr.planLarge.items.map(item => `<li>${item}</li>`).join('');
                        }
                    }

                    // 注意事項
                    const infoSections = document.querySelectorAll('.info-section');
                    if (infoSections.length >= 1 && pr.notes) {
                        const ul = infoSections[0].querySelector('ul.info-list');
                        if (ul) {
                            ul.innerHTML = pr.notes.map(n => `<li>${n}</li>`).join('');
                        }
                    }

                    // 預約執行流程
                    if (infoSections.length >= 2 && pr.process) {
                        const ol = infoSections[1].querySelector('ol.process-list');
                        if (ol) {
                            ol.innerHTML = pr.process.map(step => `<li>${step}</li>`).join('');
                        }
                    }
                }
            }
        }
    }

    // Intersection Observer for fade-up animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const fadeElements = document.querySelectorAll('.fade-up');
    fadeElements.forEach(el => observer.observe(el));
});

function initZhubeiSlider(totalItems) {
    const track = document.getElementById('zhubeiSliderTrack');
    const prevBtn = document.getElementById('sliderPrevBtn');
    const nextBtn = document.getElementById('sliderNextBtn');
    const dotsContainer = document.getElementById('sliderDots');
    if (!track || totalItems === 0) return;

    let currentIndex = 0;
    function getVisibleCount() {
        if (window.innerWidth <= 600) return 1;
        if (window.innerWidth <= 900) return 2;
        if (window.innerWidth <= 1200) return 3;
        return 4;
    }

    const maxIndex = () => Math.max(0, totalItems - getVisibleCount());

    function createDots() {
        if (!dotsContainer) return;
        dotsContainer.innerHTML = '';
        const totalDots = maxIndex() + 1;
        for (let i = 0; i < totalDots; i++) {
            const dot = document.createElement('div');
            dot.className = `slider-dot ${i === currentIndex ? 'active' : ''}`;
            dot.addEventListener('click', () => goToSlide(i));
            dotsContainer.appendChild(dot);
        }
    }

    function updateSlider() {
        const visibleCount = getVisibleCount();
        const slideWidthPercent = 100 / visibleCount;
        track.style.transform = `translateX(-${currentIndex * slideWidthPercent}%)`;

        if (dotsContainer) {
            createDots();
        }
    }

    function goToSlide(idx) {
        currentIndex = Math.min(Math.max(0, idx), maxIndex());
        updateSlider();
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            currentIndex = (currentIndex <= 0) ? maxIndex() : currentIndex - 1;
            updateSlider();
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            currentIndex = (currentIndex >= maxIndex()) ? 0 : currentIndex + 1;
            updateSlider();
        });
    }

    let autoPlayInterval = setInterval(() => {
        currentIndex = (currentIndex >= maxIndex()) ? 0 : currentIndex + 1;
        updateSlider();
    }, 3500);

    const container = track.closest('.zhubei-slider-container');
    if (container) {
        container.addEventListener('mouseenter', () => clearInterval(autoPlayInterval));
        container.addEventListener('mouseleave', () => {
            clearInterval(autoPlayInterval);
            autoPlayInterval = setInterval(() => {
                currentIndex = (currentIndex >= maxIndex()) ? 0 : currentIndex + 1;
                updateSlider();
            }, 3500);
        });
    }

    window.addEventListener('resize', () => {
        if (currentIndex > maxIndex()) currentIndex = maxIndex();
        updateSlider();
    });

    updateSlider();
}

function initZhubeiLightbox(photos) {
    let modal = document.getElementById('zhubeiLightbox');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'zhubeiLightbox';
        modal.className = 'zhubei-lightbox';
        modal.setAttribute('role', 'dialog');
        modal.setAttribute('aria-modal', 'true');
        modal.setAttribute('aria-label', '看見竹北之美 相片放大檢視');
        modal.innerHTML = `
            <div class="zhubei-lb-topbar">
                <div class="zhubei-lb-meta">
                    <span class="zhubei-lb-title" id="zhubeiLbTitle"></span>
                    <span class="zhubei-lb-counter" id="zhubeiLbCounter"></span>
                </div>
                <div class="zhubei-lb-actions">
                    <button type="button" class="zhubei-lb-zoom-btn" id="zhubeiLbZoomBtn">放大細節</button>
                    <button type="button" class="zhubei-lb-close" id="zhubeiLbClose" aria-label="關閉">&times;</button>
                </div>
            </div>
            <div class="zhubei-lb-stage" id="zhubeiLbStage">
                <button type="button" class="zhubei-lb-arrow prev" id="zhubeiLbPrev" aria-label="上一張">&#10094;</button>
                <div class="zhubei-lb-img-wrap" id="zhubeiLbImgWrap">
                    <img class="zhubei-lb-img" id="zhubeiLbImg" src="" alt="">
                </div>
                <button type="button" class="zhubei-lb-arrow next" id="zhubeiLbNext" aria-label="下一張">&#10095;</button>
            </div>
            <div class="zhubei-lb-hint">點擊圖片可放大看細節（移動滑鼠瀏覽局部），左右鍵切換作品、ESC 關閉</div>
        `;
        document.body.appendChild(modal);
    }

    const imgEl = document.getElementById('zhubeiLbImg');
    const imgWrap = document.getElementById('zhubeiLbImgWrap');
    const stageEl = document.getElementById('zhubeiLbStage');
    const titleEl = document.getElementById('zhubeiLbTitle');
    const counterEl = document.getElementById('zhubeiLbCounter');
    const zoomBtn = document.getElementById('zhubeiLbZoomBtn');
    const closeBtn = document.getElementById('zhubeiLbClose');
    const prevBtn = document.getElementById('zhubeiLbPrev');
    const nextBtn = document.getElementById('zhubeiLbNext');

    let currentIdx = 0;
    let isZoomed = false;

    function formatTitle(photoPath, idx) {
        if (!photoPath || photoPath.startsWith('data:')) {
            return `看見竹北之美 #${idx + 1}`;
        }
        const filename = photoPath.split('/').pop() || '';
        return filename.replace(/\.[^.]+$/, '') || `看見竹北之美 #${idx + 1}`;
    }

    function setZoom(zoomed, originX = 50, originY = 50) {
        isZoomed = zoomed;
        imgEl.style.transformOrigin = `${originX}% ${originY}%`;
        imgEl.classList.toggle('zoomed', isZoomed);
        imgWrap.classList.toggle('is-zoomed', isZoomed);
        zoomBtn.textContent = isZoomed ? '還原大小' : '放大細節';
    }

    function render() {
        const src = photos[currentIdx];
        setZoom(false);
        imgEl.src = src;
        const label = formatTitle(src, currentIdx);
        imgEl.alt = `看見竹北之美 - ${label}`;
        titleEl.textContent = label;
        counterEl.textContent = `${currentIdx + 1} / ${photos.length}`;
    }

    function open(idx) {
        if (!photos || photos.length === 0) return;
        currentIdx = Math.max(0, Math.min(idx, photos.length - 1));
        render();
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function close() {
        modal.classList.remove('active');
        setZoom(false);
        document.body.style.overflow = '';
    }

    function step(delta) {
        currentIdx = (currentIdx + delta + photos.length) % photos.length;
        render();
    }

    imgEl.addEventListener('click', (e) => {
        e.stopPropagation();
        if (!isZoomed) {
            const rect = imgEl.getBoundingClientRect();
            const ox = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
            const oy = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
            setZoom(true, ox, oy);
        } else {
            setZoom(false);
        }
    });

    imgWrap.addEventListener('mousemove', (e) => {
        if (!isZoomed) return;
        const rect = imgWrap.getBoundingClientRect();
        const ox = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
        const oy = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
        imgEl.style.transformOrigin = `${ox}% ${oy}%`;
    });

    zoomBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        setZoom(!isZoomed);
    });

    closeBtn.addEventListener('click', close);
    prevBtn.addEventListener('click', (e) => { e.stopPropagation(); step(-1); });
    nextBtn.addEventListener('click', (e) => { e.stopPropagation(); step(1); });

    modal.addEventListener('click', (e) => {
        if (e.target === modal || e.target === stageEl) {
            close();
        }
    });

    let touchStartX = null;
    stageEl.addEventListener('touchstart', (e) => {
        if (e.touches.length === 1) touchStartX = e.touches[0].clientX;
    }, { passive: true });
    stageEl.addEventListener('touchend', (e) => {
        if (touchStartX === null || isZoomed) {
            touchStartX = null;
            return;
        }
        const dx = e.changedTouches[0].clientX - touchStartX;
        touchStartX = null;
        if (Math.abs(dx) > 45) {
            step(dx > 0 ? -1 : 1);
        }
    }, { passive: true });

    document.addEventListener('keydown', (e) => {
        if (!modal.classList.contains('active')) return;
        if (e.key === 'Escape') close();
        else if (e.key === 'ArrowLeft') step(-1);
        else if (e.key === 'ArrowRight') step(1);
    });

    return { open, close };
}
