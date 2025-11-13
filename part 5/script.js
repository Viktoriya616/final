$(document).ready(function() {
  $('.accordion-content').hide(); 

  $('.accordion-header').click(function() {
    $(this).next('.accordion-content').slideToggle(250);
    $(this).toggleClass('active');
  });
});
