$(document).ready(function() {
  function setupCarousel(containerId) {
    const $container = $(containerId);
    const $track = $container.find(".carousel-track");
    const $items = $track.children();
    let gap = parseInt($track.css("gap")) || 20;
    let itemWidth = $items.first().outerWidth();
    let index = 0;

    function getVisibleCount() {
      const containerWidth = $container.find(".carousel-wrapper").width();
      return Math.floor((containerWidth + gap) / (itemWidth + gap));
    }

    function updateCarousel() {
      const shift = index * (itemWidth + gap);
      $track.css("transform", `translateX(-${shift}px)`);

      const $prev = $container.find(".prev");
      const $next = $container.find(".next");
      const totalItems = $items.length;
      const visibleCount = getVisibleCount();

      $prev.prop("disabled", index === 0);
      $next.prop("disabled", index >= totalItems - visibleCount);
    }

    $container.find(".next").off("click").on("click", () => {
      const totalItems = $items.length;
      const visibleCount = getVisibleCount();
      if (index < totalItems - visibleCount) {
        index++;
        updateCarousel();
      }
    });

    $container.find(".prev").off("click").on("click", () => {
      if (index > 0) {
        index--;
        updateCarousel();
      }
    });

    $(window).resize(() => {
      itemWidth = $items.first().outerWidth();
      gap = parseInt($track.css("gap")) || 20;
      updateCarousel();
    });

    updateCarousel();
  }

  setupCarousel("#newItemsCarousel");
  setupCarousel("#actualCarousel");
});
