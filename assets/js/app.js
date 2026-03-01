$(function(){
    //* Search Bar Start
    let MobileSearchIcon = document.querySelector('.mobile_search');
    let MobileSearchBody = document.querySelector('#search');
    let cross = document.querySelector('.cross_btn')

    if (MobileSearchIcon && MobileSearchBody && cross) {
        MobileSearchIcon.addEventListener("click", function (){
            MobileSearchBody.classList.toggle("search_active")
        })
        cross.addEventListener("click", function(){
            MobileSearchBody.classList.remove("search_active")
        })
    };
    // Search Bar End

    // AOS
    
    AOS.init();
    

    // * Banner Start
    $('.sliders').slick({
        dots: true,
        arrows: true,
        prevArrow: `<span class="prev"><iconify-icon icon="ri:arrow-left-line" width="24" height="24"></iconify-icon></span>`,
        nextArrow: `<span class="next"><iconify-icon icon="ri:arrow-right-line" width="24" height="24"></iconify-icon></span>`,
        autoplay: true,
        autoplaySpeed: 2500,
    });
    // * Banner End

    // Multiple Slider Start 
    $('.product_parent_sliders').slick({
      infinite: true,
      slidesToShow: 5,
      slidesToScroll: 3,
      arrows: true,
      prevArrow: `<span class="prev"><iconify-icon icon="ri:arrow-left-line" width="24" height="24"></iconify-icon></span>`,
      nextArrow: `<span class="next"><iconify-icon icon="ri:arrow-right-line" width="24" height="24"></iconify-icon></span>`,
      autoplay: false,
      autoplaySpeed: 2500,

    responsive: [
    {
      breakpoint: 992,
      settings: {
        slidesToShow: 3,
        slidesToScroll: 3,
        infinite: true,
        dots: true
      }
    },
    {
      breakpoint: 768,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 2
      }
    },
    {
      breakpoint: 576,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1
      }
    }
    // You can unslick at a given breakpoint now by adding:
    // settings: "unslick"
    // instead of a settings object
  ]
    });

    // Tooltip
    const tooltipTriggerList = document.querySelectorAll('[data-bs-toggle="tooltip"]')
    const tooltipList = [...tooltipTriggerList].map(tooltipTriggerEl => new bootstrap.Tooltip(tooltipTriggerEl))
    // Multiple Slider End

    // * Product Start
    $('.category-button').categoryFilter();

    // * Count Down Start
    const countDate = $(".countdown").attr('data-time')
    $('.countdown').countdown({
date: countDate
}, function () {
  alert('You Miss The Offer');
});

    //* Video Start
    
    // jQuery Version
$('.venobox').venobox({
  // settings here
});

// Vanilla JS Version
new VenoBox(); 

    // Video End
});

      //      Product Details //
      
$(function(){
  // Chinese Cabbage Start
 $('.slider-for').slick({
  slidesToShow: 1,
  slidesToScroll: 1,
  arrows: false,
  fade: true,
  asNavFor: '.slider-nav'
});
$('.slider-nav').slick({
  slidesToShow: 4,
  slidesToScroll: 1,
  asNavFor: '.slider-for',
  dots: false,
  centerMode: true,
  focusOnSelect: true,
  vertical: true,
  centerMode: false,
  centerPadding: '0',
  arrows: true,
  prevArrow: `<span class="up_arrow"><iconify-icon icon="iconamoon:arrow-up-2" width="24" height="24"></iconify-icon></span>`,
  nextArrow: `<span class="down_arrow"><iconify-icon icon="iconamoon:arrow-down-2" width="24" height="24"></iconify-icon></span>`,

   responsive: [
    {
      breakpoint: 1024,
      settings: {
        vertical: false,
        arrows: false,
      }
    },
  ]
});
//*Zoom 
$(function(){
  $(".example").imagezoomsl();
});

//* Inccrement Decrement
// $('.inc').on('click', function(){
//   let rslt = parseInt($('.number').val());
//   let a = rslt++;
// });

// Chinese Cabbage End
});


