// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
  let allProducts = document.querySelector(".products");
  let favoritesBadge = document.querySelector(".fa-heart").nextElementSibling; // Get the badge next to heart icon
  
  let products = [
    { id: 1, title: "oppo reno 7", category: "phone", color: "Black", price: "1120", salePrice: "1000", imageURL: "images/1.jpg" },
    { id: 2, title: "Iphone 14", category: "phone", color: "gray", price: "2120", salePrice: "2000", imageURL: "images/2.jpg" },
    { id: 3, title: "relme", category: "phone", color: "white", price: "3120", salePrice: "3000", imageURL: "images/3.jpg" },
    { id: 4, title: "infinx", category: "smart watch", color: "Blue", price: "4120", salePrice: "4000", imageURL: "images/4.jpg" },
    { id: 5, title: "oppo reno 7", category: "smart watch", color: "Black", price: "1120", salePrice: "1000", imageURL: "images/1.jpg" },
    { id: 6, title: "Iphone 14", category: "smart watch", color: "gray", price: "2120", salePrice: "2000", imageURL: "images/2.jpg" },
    { id: 7, title: "relme", category: "Labtob", color: "white", price: "3120", salePrice: "3000", imageURL: "images/3.jpg" },
    { id: 8, title: "infinx", category: "Labtob", color: "Blue", price: "4120", salePrice: "4000", imageURL: "images/4.jpg" },
    { id: 9, title: "oppo reno 7", category: "Labtob", color: "Black", price: "1120", salePrice: "1000", imageURL: "images/1.jpg" },
    { id: 10, title: "Iphone 14", category: "Air pods", color: "gray", price: "2120", salePrice: "2000", imageURL: "images/2.jpg" },
    { id: 11, title: "relme", category: "Air pods", color: "white", price: "3120", salePrice: "3000", imageURL: "images/3.jpg" },
    { id: 12, title: "infinx", category: "Air pods", color: "Blue", price: "4120", salePrice: "4000", imageURL: "images/4.jpg" },
  ];

  function drawFavData() {
    let favorites = JSON.parse(localStorage.getItem('favorites')) || [];
    
    if (favorites.length === 0) {
      allProducts.innerHTML = '<div class="col-12 text-center m-auto text-danger"><h4>No favorite products yet!</h4></div>';
      updateFavoritesCount(); // Update count when no favorites
      return;
    }

    let favItems = favorites.map(favId => {
      const item = products.find(product => product.id === favId);
      if (!item) return '';
      return `
        <div class="col-4">
          <div class="card border border-info pt-3 mb-5 product-item-fav">
            <img class="product-item-img card-img-top m-auto" src="${item.imageURL}" alt="Card image" style="width:80%; height: 150px;">
            <div class="row">
              <div class="col-md-8 ">
                <div class="product-item-desc card-body">
                  <p class="card-title">Product: ${item.title}</p>
                  <p class="card-category">Category: ${item.category}</p>
                  <p class="card-color">Color: ${item.color}</p>
                  <p class="card-price">Price: <span><del>${item.price}</del> EGP ${item.salePrice}</span></p>
                </div>
                
              </div>
              <div class="product-item-action d-flex justify-content-between mt-4 pt-4 col-2">
                <i id="fav-${item.id}" class="fas fa-heart text-danger" onclick="removeFromFavorites(${item.id})"></i>
              </div>
            </div>
          </div>
        </div>
      `;
    }).join('');

    allProducts.innerHTML = favItems;
    updateFavoritesCount(); // Update count after drawing
  }

  // Function to update favorites count badge
  function updateFavoritesCount() {
    const favorites = JSON.parse(localStorage.getItem('favorites')) || [];
    if (favoritesBadge) {
      favoritesBadge.textContent = favorites.length;
    }
  }

  // Make removeFromFavorites function globally accessible
  window.removeFromFavorites = function(id) {
    const favorites = JSON.parse(localStorage.getItem('favorites')) || [];
    
    const index = favorites.indexOf(id);
    if (index !== -1) {
      favorites.splice(index, 1);
      localStorage.setItem('favorites', JSON.stringify(favorites));
      drawFavData(); 
      
      // Update badge on all pages
      if (window.updateFavoritesBadge) {
        window.updateFavoritesBadge();
      }
    }
  };

  // Initial load
  drawFavData();
});
