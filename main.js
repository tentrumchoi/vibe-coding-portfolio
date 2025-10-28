// DOM이 로드된 후 실행
document.addEventListener('DOMContentLoaded', function() {
    
    // 공지사항 스크롤 기능
    initAnnouncementScroll();
    
    // 배너 슬라이더 기능
    initBannerSlider();
    
    // 서비스 아이콘 호버 효과
    initServiceHover();
    
    // 반응형 네비게이션
    initResponsiveNav();
    
    // 스크롤 애니메이션
    initScrollAnimations();
});

// 공지사항 스크롤 기능
function initAnnouncementScroll() {
    const scrollUpBtn = document.querySelector('.scroll-btn:first-child');
    const scrollDownBtn = document.querySelector('.scroll-btn:last-child');
    const textContainer = document.querySelector('.text-container');
    
    if (scrollUpBtn && scrollDownBtn && textContainer) {
        let currentIndex = 0;
        const textItems = document.querySelectorAll('.text-item');
        const totalItems = textItems.length;
        
        // 자동 스크롤 중지
        textContainer.style.animation = 'none';
        
        scrollUpBtn.addEventListener('click', function() {
            currentIndex = (currentIndex - 1 + totalItems) % totalItems;
            updateScrollPosition();
        });
        
        scrollDownBtn.addEventListener('click', function() {
            currentIndex = (currentIndex + 1) % totalItems;
            updateScrollPosition();
        });
        
        function updateScrollPosition() {
            const translateY = -currentIndex * 20;
            textContainer.style.transform = `translateY(${translateY}px)`;
        }
        
        // 자동 스크롤 (5초마다)
        setInterval(function() {
            currentIndex = (currentIndex + 1) % totalItems;
            updateScrollPosition();
        }, 5000);
    }
}

// 배너 슬라이더 기능
function initBannerSlider() {
    const prevBtn = document.querySelector('.pagination-btn:first-child');
    const nextBtn = document.querySelector('.pagination-btn:last-child');
    const paginationText = document.querySelector('.pagination-text');
    
    if (prevBtn && nextBtn && paginationText) {
        let currentSlide = 10;
        const totalSlides = 10;
        
        prevBtn.addEventListener('click', function() {
            currentSlide = currentSlide > 1 ? currentSlide - 1 : totalSlides;
            updatePagination();
        });
        
        nextBtn.addEventListener('click', function() {
            currentSlide = currentSlide < totalSlides ? currentSlide + 1 : 1;
            updatePagination();
        });
        
        function updatePagination() {
            paginationText.textContent = `${currentSlide}/${totalSlides}`;
        }
        
        // 자동 슬라이드 (10초마다)
        setInterval(function() {
            currentSlide = currentSlide < totalSlides ? currentSlide + 1 : 1;
            updatePagination();
        }, 10000);
    }
}

// 서비스 아이콘 호버 효과
function initServiceHover() {
    const serviceItems = document.querySelectorAll('.service-item');
    
    serviceItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px)';
            this.style.transition = 'transform 0.3s ease';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
        
        // 클릭 이벤트
        item.addEventListener('click', function() {
            const serviceName = this.querySelector('span').textContent;
            showServiceModal(serviceName);
        });
    });
}

// 서비스 모달 표시
function showServiceModal(serviceName) {
    // 간단한 알림으로 대체 (실제로는 모달 창을 만들 수 있음)
    alert(`${serviceName} 서비스를 이용하시겠습니까?`);
}

// 반응형 네비게이션
function initResponsiveNav() {
    const hamburgerBtn = document.querySelector('.header-actions a:last-child');
    const mainNav = document.querySelector('.main-nav');
    
    if (hamburgerBtn && mainNav) {
        hamburgerBtn.addEventListener('click', function(e) {
            e.preventDefault();
            mainNav.classList.toggle('mobile-nav-open');
            
            // 햄버거 아이콘 애니메이션
            const icon = this.querySelector('i');
            if (mainNav.classList.contains('mobile-nav-open')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }
}

// 스크롤 애니메이션
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // 애니메이션할 요소들
    const animatedElements = document.querySelectorAll('.column, .service-item');
    
    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(element);
    });
}

// 추가 기능들

// 검색 기능
function initSearch() {
    const searchBtn = document.querySelector('.header-actions a:first-child');
    
    if (searchBtn) {
        searchBtn.addEventListener('click', function(e) {
            e.preventDefault();
            const searchTerm = prompt('검색어를 입력하세요:');
            if (searchTerm) {
                performSearch(searchTerm);
            }
        });
    }
}

function performSearch(term) {
    // 실제 검색 기능 구현
    console.log(`검색어: ${term}`);
    alert(`"${term}"에 대한 검색 결과를 표시합니다.`);
}

// 공지사항 추가 기능
function initAddButtons() {
    const addButtons = document.querySelectorAll('.add-btn');
    
    addButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const sectionTitle = this.parentElement.querySelector('h2').textContent;
            showAddModal(sectionTitle);
        });
    });
}

function showAddModal(sectionTitle) {
    const newItem = prompt(`${sectionTitle}에 추가할 항목을 입력하세요:`);
    if (newItem) {
        addNewItem(sectionTitle, newItem);
    }
}

function addNewItem(sectionTitle, newItem) {
    const sections = document.querySelectorAll('.column');
    sections.forEach(section => {
        const title = section.querySelector('h2').textContent;
        if (title === sectionTitle) {
            const list = section.querySelector('.announcement-list');
            const li = document.createElement('li');
            li.textContent = newItem;
            list.appendChild(li);
            
            // 애니메이션 효과
            li.style.opacity = '0';
            li.style.transform = 'translateX(-20px)';
            setTimeout(() => {
                li.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
                li.style.opacity = '1';
                li.style.transform = 'translateX(0)';
            }, 100);
        }
    });
}

// 페이지 로드 시 모든 기능 초기화
document.addEventListener('DOMContentLoaded', function() {
    initSearch();
    initAddButtons();
});

// 스크롤 시 헤더 효과
window.addEventListener('scroll', function() {
    const header = document.querySelector('.main-header');
    if (window.scrollY > 100) {
        header.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
        header.style.backdropFilter = 'blur(10px)';
    } else {
        header.style.backgroundColor = 'white';
        header.style.backdropFilter = 'none';
    }
});

// 키보드 접근성
document.addEventListener('keydown', function(e) {
    // ESC 키로 모달 닫기
    if (e.key === 'Escape') {
        const mobileNav = document.querySelector('.main-nav');
        if (mobileNav && mobileNav.classList.contains('mobile-nav-open')) {
            mobileNav.classList.remove('mobile-nav-open');
            const hamburgerIcon = document.querySelector('.header-actions a:last-child i');
            hamburgerIcon.classList.remove('fa-times');
            hamburgerIcon.classList.add('fa-bars');
        }
    }
});

// 터치 디바이스 지원
if ('ontouchstart' in window) {
    document.body.classList.add('touch-device');
    
    // 터치 이벤트 최적화
    const serviceItems = document.querySelectorAll('.service-item');
    serviceItems.forEach(item => {
        item.addEventListener('touchstart', function() {
            this.style.transform = 'translateY(-5px)';
        });
        
        item.addEventListener('touchend', function() {
            setTimeout(() => {
                this.style.transform = 'translateY(0)';
            }, 150);
        });
    });
}
