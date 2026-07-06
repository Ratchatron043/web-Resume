document.addEventListener('DOMContentLoaded', () => {
    // ฟังก์ชันสำหรับ Scroll Fade-in (ถ้ามีคนเลื่อนลงมาดู)
    const observerOptions = {
        threshold: 0.2
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // ใช้กับ Card ทั้งหมด
    document.querySelectorAll('.member-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'all 0.5s ease-out';
        observer.observe(card);
    });
});