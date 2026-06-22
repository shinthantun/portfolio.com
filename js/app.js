
window.onerror = function(message, source, lineno, colno, error) {
  console.error('Error:', message, 'at', source, lineno + ':' + colno);
};

$(document).ready(function(){


$(window).on('load',function(){
  $('.preloader').addClass('complete')
});

$(window).on('scroll',function(){
  var scroll = $(window).scrollTop();
  if(scroll >=50){
    $(".sticky").addClass("stickyadd");
  }else{
    $(".sticky").removeClass("stickyadd");
  }
});

// progress bars

var experienceEl = document.getElementById('experience');
if (experienceEl) {
  var waypoint = new Waypoint({
    element: experienceEl,
    handler: function() {
      var p = document.querySelectorAll('.progress-bar');
      var widths = ['100%', '95%', '85%', '99%', '85%', '95%'];
      var delays = [1, 1.5, 1.7, 2, 2.3, 2.5];
      for (var i = 0; i < widths.length && i < p.length; i++) {
        p[i].setAttribute("style", "width:" + widths[i] + ";transition:" + delays[i] + "s all;");
      }
    },
    offset: '90%'
  });
}

// adding fadeInUp animation to child of div with class .way-col
var $fadeUpChildren = $('.way-fade-up').children();
$fadeUpChildren.each(function(){
  var self= $(this);
  $(this).waypoint(function(){
    self.addClass('animated fadeInUp');
  },{offset: '90%'});
});

var $fadeLeftChildren = $('.way-fade-left').children();
$fadeLeftChildren.each(function(){
  var self= $(this);
  $(this).waypoint(function(){
    self.addClass('animated fadeInLeft');
  },{offset: '90%'});
});

var $fadeRightChildren = $('.way-fade-right').children();
$fadeRightChildren.each(function(){
  var self= $(this);
  $(this).waypoint(function(){
    self.addClass('animated fadeInRight');
  },{offset: '90%'});
});

try {
  $('.owl-carousel').owlCarousel({
      loop:true,
      nav:false,
      autoplay:true,
      autoplayTimeout:4000,
      items:1,
      animateIn : "fadeInRight"
  });
} catch (e) {
  console.error('Failed to initialize owl carousel:', e);
}

try {
  var filterizd = $('.filter-container').filterizr({
     animationDuration: .5,
  });
} catch (e) {
  console.error('Failed to initialize filterizr:', e);
}

try {
  var typed = new Typed(".element", {
    strings: ["Shin Thant Tun", "a UIUX Designer","a Developer"],
    smartBackspace: true,
    typeSpeed: 100,
    backSpeed: 100,
    loop: true,
    loopCount: Infinity,
    startDelay: 1000
  });
} catch (e) {
  console.error('Failed to initialize Typed.js:', e);
}

try {
  $('a').smoothScroll({
    speed:2000,
  });
} catch (e) {
  console.error('Failed to initialize smooth scroll:', e);
}

});
