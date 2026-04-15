$(document).ready(function(){
/*==============fixed navbar======*/
    $(window).scroll(function() {    
        var scroll = $(window).scrollTop();
    
        if (scroll >= 100) {
            $(".header-section").addClass("header-fix");
        } else {
            $(".header-section").removeClass("header-fix");
        }
    });
    

/*==============client-area======*/
function scrollSommth() {
    $('.main_menu a[href^="#"],.go_top a[href^="#"]').on('click', function (event) {
        var target = $(this.getAttribute('href'));
        if (target.length) {
            event.preventDefault();
            $('html, body').stop().animate({
                scrollTop: target.offset().top - 74
            }, 2000);
        }
    });
}
scrollSommth();
/*==============client-area======*/
/*==============client-area======*/
/*==============client-area======*/
/*==============client-area======*/
/*==============client-area======*/

    $('.owl-client').owlCarousel({
        loop:true,
        nav:false,
        autoplay:true,
        responsive:{
            0:{
                items:1
            },
            600:{
                items:1
            },
            1000:{
                items:1
            }
        }
    })




  });