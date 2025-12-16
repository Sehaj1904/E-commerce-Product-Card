(function() {
    'use strict';
    
    const addToCartButton = document.getElementById('addToCartButton');
    const cartStatus = document.getElementById('cartStatus');
    const wishlistButton = document.getElementById('wishlistButton');
    const shareButton = document.getElementById('shareButton');
    const decreaseBtn = document.getElementById('decreaseBtn');
    const increaseBtn = document.getElementById('increaseBtn');
    const quantityDisplay = document.getElementById('quantityDisplay');
    
    let isAddedToCart = false;
    let isWishlisted = false;
    let quantity = 1;
    
    function updateQuantityDisplay() {
        if (quantityDisplay) {
            quantityDisplay.textContent = quantity;
        }
    }
    
    function hideStatusMessage() {
        if (cartStatus) {
            cartStatus.classList.remove('active');
            setTimeout(() => {
                cartStatus.textContent = '';
            }, 300);
        }
    }
    
    function handleAddToCart() {
        if (!addToCartButton) {
            console.error('Add to cart button not found');
            return;
        }
        
        isAddedToCart = !isAddedToCart;
        
        if (isAddedToCart) {
            addToCartButton.querySelector('.button-text').textContent = 'Added!';
            addToCartButton.classList.add('added');
            
            if (cartStatus) {
                cartStatus.textContent = `✓ Added ${quantity} item${quantity > 1 ? 's' : ''} to cart`;
                cartStatus.classList.remove('removed');
                cartStatus.classList.add('active');
            }
            
            console.log('✅ Product added to cart: Premium Wireless Headphones - $199.99');
            
            setTimeout(() => {
                hideStatusMessage();
            }, 3000);
        } else {
            addToCartButton.querySelector('.button-text').textContent = 'Add to Cart';
            addToCartButton.classList.remove('added');
            
            if (cartStatus) {
                cartStatus.textContent = `✗ Removed ${quantity} item${quantity > 1 ? 's' : ''} from cart`;
                cartStatus.classList.add('removed');
                cartStatus.classList.add('active');
            }
            
            console.log('❌ Product removed from cart: Premium Wireless Headphones');
            
            setTimeout(() => {
                hideStatusMessage();
            }, 3000);
        }
    }
    
    function handleWishlist() {
        if (!wishlistButton) return;
        
        isWishlisted = !isWishlisted;
        
        if (isWishlisted) {
            wishlistButton.classList.add('active');
            wishlistButton.querySelector('.wishlist-icon').textContent = '♥';
            wishlistButton.setAttribute('title', 'Remove from wishlist');
        } else {
            wishlistButton.classList.remove('active');
            wishlistButton.querySelector('.wishlist-icon').textContent = '♡';
            wishlistButton.setAttribute('title', 'Add to wishlist');
        }
    }
    
    function handleShare() {
        const productTitle = 'Premium Wireless Headphones';
        const productPrice = '$199.99';
        const shareText = `Check out ${productTitle} for just ${productPrice}!`;
        
        if (navigator.share) {
            navigator.share({
                title: productTitle,
                text: shareText,
                url: window.location.href
            }).catch(err => {
                console.log('Error sharing:', err);
                fallbackShare(shareText);
            });
        } else {
            fallbackShare(shareText);
        }
    }
    
    function fallbackShare(text) {
        if (navigator.clipboard) {
            navigator.clipboard.writeText(text + ' ' + window.location.href).then(() => {
                if (cartStatus) {
                    cartStatus.textContent = '✓ Link copied to clipboard!';
                    cartStatus.classList.remove('removed');
                    cartStatus.classList.add('active');
                    setTimeout(() => {
                        cartStatus.classList.remove('active');
                        setTimeout(() => {
                            cartStatus.textContent = '';
                        }, 300);
                    }, 2000);
                }
            });
        }
    }
    
    function handleQuantityChange(delta) {
        const newQuantity = quantity + delta;
        if (newQuantity >= 1 && newQuantity <= 10) {
            quantity = newQuantity;
            updateQuantityDisplay();
            
            if (decreaseBtn) {
                decreaseBtn.style.opacity = quantity === 1 ? '0.5' : '1';
                decreaseBtn.style.cursor = quantity === 1 ? 'not-allowed' : 'pointer';
            }
            
            if (increaseBtn) {
                increaseBtn.style.opacity = quantity === 10 ? '0.5' : '1';
                increaseBtn.style.cursor = quantity === 10 ? 'not-allowed' : 'pointer';
            }
        }
    }
    
    function initialize() {
        if (addToCartButton) {
            addToCartButton.addEventListener('click', handleAddToCart);
        }
        
        if (wishlistButton) {
            wishlistButton.addEventListener('click', handleWishlist);
        }
        
        if (shareButton) {
            shareButton.addEventListener('click', handleShare);
        }
        
        if (decreaseBtn) {
            decreaseBtn.addEventListener('click', () => handleQuantityChange(-1));
        }
        
        if (increaseBtn) {
            increaseBtn.addEventListener('click', () => handleQuantityChange(1));
        }
        
        updateQuantityDisplay();
        handleQuantityChange(0);
    }
    
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initialize);
    } else {
        initialize();
    }
})();
