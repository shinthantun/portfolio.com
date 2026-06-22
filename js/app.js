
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

// --- Shared social media links data ---
var socialLinks = [
  { url: 'https://www.facebook.com/shin.t.tun.750', icon: 'fab fa-facebook' },
  { url: 'https://twitter.com/shinthant_tun', icon: 'fab fa-twitter' },
  { url: 'https://www.instagram.com/peridotx_x002', icon: 'fab fa-instagram' },
  { url: 'https://dribbble.com/shinthanttun', icon: 'fab fa-dribbble' }
];

function renderSocialLinks(container) {
  var ul = $('<ul class="list-inline"></ul>');
  socialLinks.forEach(function(link) {
    ul.append(
      '<li class="list-inline-item animated slideInUp">' +
        '<a href="' + link.url + '"><i class="' + link.icon + '"></i></a>' +
      '</li>'
    );
  });
  $(container).append(ul);
}

$('.social-links').each(function() {
  renderSocialLinks(this);
});

// --- Shared waypoint animation utility ---
function initWaypointAnimation(parentSelector, animationClass) {
  $(parentSelector).children().each(function() {
    var self = $(this);
    self.waypoint(function() {
      self.addClass('animated ' + animationClass);
    }, { offset: '90%' });
  });
}

initWaypointAnimation('.way-fade-up', 'fadeInUp');
initWaypointAnimation('.way-fade-left', 'fadeInLeft');
initWaypointAnimation('.way-fade-right', 'fadeInRight');

// --- Data-driven progress bars ---
var skills = [
  { width: '100%', duration: '1s' },
  { width: '95%',  duration: '1.5s' },
  { width: '85%',  duration: '1.7s' },
  { width: '99%',  duration: '2s' },
  { width: '85%',  duration: '2.3s' },
  { width: '95%',  duration: '2.5s' }
];

var waypoint = new Waypoint({
  element: document.getElementById('experience'),
  handler: function() {
    var bars = document.querySelectorAll('.progress-bar');
    skills.forEach(function(skill, i) {
      if (bars[i]) {
        bars[i].setAttribute('style', 'width:' + skill.width + ';transition:' + skill.duration + ' all;');
      }
    });
  },
  offset: '90%'
});

// --- Owl Carousel ---
$('.owl-carousel').owlCarousel({
    loop:true,
    nav:false,
    autoplay:true,
    autoplayTimeout:4000,
    items:1,
    animateIn : "fadeInRight"
});

// --- Filterizr ---
var filterizd = $('.filter-container').filterizr({
   animationDuration: .5,
});

// --- Typed.js ---
var typed = new Typed(".element", {
  strings: ["Shin Thant Tun", "a UIUX Designer","a Developer"],
  smartBackspace: true,
  typeSpeed: 100,
  backSpeed: 100,
  loop: true,
  loopCount: Infinity,
  startDelay: 1000
});

// --- Smooth Scroll ---
$('a').smoothScroll({
  speed:2000,
});

});
