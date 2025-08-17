// Header Badges Management - Loads on all pages
document.addEventListener('DOMContentLoaded', function() {
  
  // Function to update favorites count badge on all pages
  function updateFavoritesBadge() {
    const favorites = JSON.parse(localStorage.getItem('favorites')) || [];
    const favoritesBadge = document.querySelector('.fa-heart').nextElementSibling;
    
    if (favoritesBadge) {
      if (favorites.length === 0) {
        // Hide badge when no favorites
        favoritesBadge.style.display = 'none';
      } else {
        // Show badge with count
        favoritesBadge.style.display = 'block';
        favoritesBadge.textContent = favorites.length;
      }
    }
  }

  // Function to update cart badge on all pages
  function updateCartBadge() {
    const cartItems = JSON.parse(localStorage.getItem('proudectInCart')) || [];
    const cartBadge = document.querySelector('.fa-shopping-cart').nextElementSibling;
    
    if (cartBadge) {
      if (cartItems.length === 0) {
        // Hide badge when no cart items
        cartBadge.style.display = 'none';
      } else {
        // Show badge with count
        cartBadge.style.display = 'block';
        cartBadge.textContent = cartItems.length;
      }
    }
  }

  // Update badges when page loads
  updateFavoritesBadge();
  updateCartBadge();

  // Listen for storage changes (when favorites/cart are modified on other pages)
  window.addEventListener('storage', function(e) {
    if (e.key === 'favorites') {
      updateFavoritesBadge();
    }
    if (e.key === 'proudectInCart') {
      updateCartBadge();
    }
  });

  // Make functions globally accessible for other scripts
  window.updateFavoritesBadge = updateFavoritesBadge;
  window.updateCartBadge = updateCartBadge;
});
