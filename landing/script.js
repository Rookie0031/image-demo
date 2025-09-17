// ShopHub Landing Page JavaScript

// 쇼핑 페이지로 이동하는 함수
function goToShop() {
    // 로컬 개발 환경
    const shopUrl = 'http://localhost:3000/shop';
    
    // 새 탭에서 열기 (선택사항)
    window.open(shopUrl, '_blank');
    
    // 같은 탭에서 열기를 원한다면 아래 코드 사용
    // window.location.href = shopUrl;
}

// 카운트다운 타이머
function startCountdown() {
    const hoursElement = document.getElementById('hours');
    const minutesElement = document.getElementById('minutes');
    const secondsElement = document.getElementById('seconds');
    
    // 24시간 카운트다운 (실제로는 서버에서 종료 시간을 받아와야 함)
    let totalSeconds = 24 * 60 * 60; // 24시간
    
    function updateCountdown() {
        const hours = Math.floor(totalSeconds / 3600);
        const minutes = Math.floor((totalSeconds % 3600) / 60);
        const seconds = totalSeconds % 60;
        
        hoursElement.textContent = hours.toString().padStart(2, '0');
        minutesElement.textContent = minutes.toString().padStart(2, '0');
        secondsElement.textContent = seconds.toString().padStart(2, '0');
        
        if (totalSeconds > 0) {
            totalSeconds--;
        } else {
            // 카운트다운 종료 시 처리
            clearInterval(countdownInterval);
            alert('🎉 이벤트가 종료되었습니다!');
        }
    }
    
    // 초기 실행
    updateCountdown();
    
    // 1초마다 업데이트
    const countdownInterval = setInterval(updateCountdown, 1000);
}

// 스크롤 애니메이션 (선택사항)
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // 애니메이션할 요소들 선택
    const animateElements = document.querySelectorAll('.feature-card, .stat-item');
    
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// 페이지 로드 시 실행
document.addEventListener('DOMContentLoaded', function() {
    console.log('🛍️ ShopHub Landing Page Loaded');
    
    // 카운트다운 시작
    startCountdown();
    
    // 스크롤 애니메이션 초기화
    initScrollAnimations();
    
    // 버튼 클릭 이벤트 (이미 HTML에서 onclick으로 처리됨)
    console.log('✅ All scripts initialized');
});
