function displayCheckout() {
    const container = document.querySelector('.checkout-form');
    const summaryContainer = document.querySelector('.checkout-summary');

    if (container && summaryContainer) {
        const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

        summaryContainer.innerHTML = `
            <h3>Order Summary</h3>
            ${cart.map(item => `<p>${item.name} x ${item.quantity}: $${(item.price * item.quantity).toFixed(2)}</p>`).join('')}
            <p><strong>Total: $${total.toFixed(2)}</strong></p>
        `;

        // Checkout form would be implemented here
        // For this demo, we'll just show an alert
        document.getElementById('checkout-btn').addEventListener('click', () => {
            alert('Checkout functionality would be implemented here with payment processing.');
        });
    }
}
=======
// Display checkout form
function displayCheckout() {
    const summaryContainer = document.querySelector('.checkout-summary');

    if (summaryContainer) {
        const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

        summaryContainer.innerHTML = `
            <h3>Order Summary</h3>
            ${cart.map(item => `<p>${item.name} x ${item.quantity}: $${(item.price * item.quantity).toFixed(2)}</p>`).join('')}
            <p><strong>Total: $${total.toFixed(2)}</strong></p>
        `;

        // Handle checkout form submission
        const checkoutForm = document.getElementById('checkout-form');
        if (checkoutForm) {
            checkoutForm.addEventListener('submit', function(e) {
                e.preventDefault();
                if (cart.length === 0) {
                    alert('Your cart is empty!');
                    return;
                }
                alert('Order placed successfully! (This is a demo - no real payment processing)');
                cart = [];
                localStorage.setItem('cart', JSON.stringify(cart));
                updateCartCount();
                window.location.href = 'index.html';
            });
        }
    }
}
