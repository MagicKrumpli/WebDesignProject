(function () {
    'use strict'
    // Fetch all the forms we want to apply custom Bootstrap validation styles to
    var forms = document.querySelectorAll('.needs-validation')

    // Loop over them and prevent submission
    Array.prototype.slice.call(forms)
        .forEach(function (form) {
            form.addEventListener('submit', function (event) {

                event.preventDefault()
                event.stopPropagation()

                form.classList.add('was-validated')
            }, false)
        })

})()

function calculateAmountInCart() {
    const amountInCart = document.getElementById("cart-amount");
    let totalAmountOfItems = basket.map((item) => item.quantity).reduce((acc, curr) => acc + curr, 0);
    amountInCart.innerText = totalAmountOfItems;
};

let basket = JSON.parse(localStorage.getItem("data")) || [];
calculateAmountInCart();

const checkoutForm = document.getElementById('checkout-form');
checkoutForm.addEventListener("submit", () => {

    if (checkoutForm.checkValidity()) {
        console.log("asd")
        localStorage.removeItem("data");

        calculateAmountInCart();
        alert(`Thank you for your order!`);
        window.location = '/';
    }
})




