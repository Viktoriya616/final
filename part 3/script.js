$(document).ready(function() {
  $('.add-btn').click(function(e) {
    e.preventDefault();
    const alertDiv = $(`
      <div class="alert alert-success alert-dismissible fade show position-fixed bottom-0 end-0 m-4 shadow" role="alert" style="z-index: 9999;">
        The product has been added to your basket.
        <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
      </div>
    `);
    $('body').append(alertDiv);
    setTimeout(() => {
      alertDiv.alert('close');
    }, 3000);
  });
});
