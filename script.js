$(document).ready(function() {
    $('.nav-btn').click(function() {
        $('.nav-btn').removeClass('active');
        $(this).addClass('active');

        const target = $(this).data('target');

        $('.page-section').hide();
        $(target).fadeIn(400);
    });

    let currentSlideIndex = 0;
    const $slides = $('.slide');
    const totalSlides = $slides.length;

    setInterval(function() {
        $slides.eq(currentSlideIndex).removeClass('active-slide').css('opacity', 0);
        currentSlideIndex = (currentSlideIndex + 1) % totalSlides;
        $slides.eq(currentSlideIndex).addClass('active-slide').css('opacity', 1);
    }, 4000);

    $('#contact-form').submit(function(e) {
        e.preventDefault();

        const email = $('#email').val();
        const message = $('#message').val();
        const $messageBox = $('#form-message');
        const $btn = $('#submit-btn');

        $messageBox.slideUp(200).removeClass('msg-success msg-error');

        if (email.indexOf('@') === -1 || message.length < 5) {
            $messageBox.text('Помилка: введіть коректний email та повідомлення (від 5 символів).')
                       .addClass('msg-error')
                       .slideDown(300);
            return;
        }

        $btn.prop('disabled', true).text('Відправка даних...');

        setTimeout(function() {
            $messageBox.text("З'єднання з сервером встановлено. Повідомлення успішно відправлено!")
                       .addClass('msg-success')
                       .slideDown(300);
            
            $('#contact-form')[0].reset();
            $btn.prop('disabled', false).text('Відправити запит');
            
            setTimeout(function() {
                $messageBox.slideUp(300);
            }, 5000);

        }, 1500);
    });
});