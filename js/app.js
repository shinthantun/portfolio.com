/* global $, Waypoint, Typed, PortfolioUtils */

$(document).ready(function(){

$(window).on('load',function(){
  $('.preloader').addClass('complete');
});

$(window).on('scroll',function(){
  var scroll = $(window).scrollTop();
  if(PortfolioUtils.shouldAddStickyClass(scroll)){
    $(".sticky").addClass("stickyadd");
  }else{
    $(".sticky").removeClass("stickyadd");
  }
});

// progress bars
var waypoint = new Waypoint({
  element: document.getElementById('experience'),
  handler: function() {
    var p = document.querySelectorAll('.progress-bar');
    var styles = PortfolioUtils.getProgressBarStyles();
    for (var i = 0; i < styles.length; i++) {
      p[i].setAttribute("style", PortfolioUtils.buildProgressBarStyle(i));
    }
  },
  offset: '90%'
});

// adding animations to children of waypoint containers
var directions = ['up', 'left', 'right'];
directions.forEach(function(dir) {
  var selector = '.way-fade-' + dir;
  var $child = $(selector).children();
  $child.each(function(){
    var self = $(this);
    $(this).waypoint(function(){
      self.addClass(PortfolioUtils.getAnimationClass(dir));
    },{offset: '90%'});
  });
});

$('.owl-carousel').owlCarousel(PortfolioUtils.getCarouselConfig());

var filterizd = $('.filter-container').filterizr(PortfolioUtils.getFilterizrConfig());

var typed = new Typed(".element", PortfolioUtils.getTypedConfig());

$('a').smoothScroll(PortfolioUtils.getSmoothScrollConfig());

});
