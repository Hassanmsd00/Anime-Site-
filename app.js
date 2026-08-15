$(document).ready(function() {
    $(window).scroll(function() {
        const scroll = $(window).scrollTop();
        const nav = $('nav');
        
        if (scroll > 50) {
            nav.addClass('w-[95%] top-4 shadow-2xl border-primary/20').removeClass('w-[90%] top-6');
        } else {
            nav.addClass('w-[90%] top-6').removeClass('w-[95%] top-4 shadow-2xl border-primary/20');
        }

        $('section').each(function() {
            const id = $(this).attr('id');
            const offset = $(this).offset().top - 100;
            if (scroll >= offset) {
                $('.nav-item').removeClass('text-primary font-bold').addClass('text-gray-400');
                $(`a[href="#${id}"]`).addClass('text-primary font-bold').removeClass('text-gray-400');
            }
        });
    });

    $(document).mousemove(function(e) {
        const moveX = (e.pageX * -1 / 25);
        const moveY = (e.pageY * -1 / 25);
        $('.hero-glow').css('transform', `translate(calc(-50% + ${moveX}px), ${moveY}px)`);
    });

    $('.bento-card').mousemove(function(e) {
        const $card = $(this);
        const rect = $card[0].getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const rotateX = ((y - rect.height / 2) / rect.height) * 10;
        const rotateY = ((x - rect.width / 2) / rect.width) * -10;

        $card.css({
            'transform': `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`,
            'border-color': 'rgba(99, 102, 241, 0.5)',
            'box-shadow': '0 20px 40px rgba(0,0,0,0.3)'
        });
    });

    $('.bento-card').mouseleave(function() {
        $(this).css({
            'transform': 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
            'border-color': 'rgba(255, 255, 255, 0.08)',
            'box-shadow': 'none'
        });
    });

    // --- PRICING: Smooth Toggle Logic ---
    let isYearly = false;
    $('.pricing-toggle').click(function() {
        isYearly = !isYearly;
        const price = isYearly ? '470' : '49';
        const label = isYearly ? '/year' : '/month';
        
        $('#price-value').fadeOut(200, function() {
            $(this).text(`$${price}`).fadeIn(200);
            $('#price-label').text(label);
        });
        
        // Toggle UI
        $('.toggle-ball').toggleClass('translate-x-6');
        $('.yearly-text').toggleClass('text-primary font-bold');
        $('.monthly-text').toggleClass('text-primary font-bold');
    });

    // --- FOOTER: Magnetic Links ---
    $('.footer-link').mousemove(function(e) {
        const x = e.pageX - $(this).offset().left - ($(this).width() / 2);
        const y = e.pageY - $(this).offset().top - ($(this).height() / 2);
        $(this).css('transform', `translate(${x * 0.3}px, ${y * 0.5}px)`);
    }).mouseleave(function() {
        $(this).css('transform', 'translate(0,0)');
    });
});