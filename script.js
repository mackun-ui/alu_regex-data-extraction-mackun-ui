document.getElementById('checkoutForm').addEventListener('submit', function(event) {
    event.preventDefault();

    const emailRegex= /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-z]{2,}$/;
    const phoneRegex = /^(\(\d{3}\)\s?|\d{3}[-.])?\d{3}[-.]\d{4}$/;
    const creditCardRegex = /^(\d{4}[- ]?){3}\d{4}$/;
    const currencyRegex = /^\$\d{1,3}(,\d{3})*(\.\d{2})?$/;
    const timeRegex = /^([01]\d|2[0-3]):[0-5]\d$/;

    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const creditCard = document.getElementById('creditCard').value;
    const currency = document.getElementById('currency').value;
    const time = document.getElementById('time').value;

    if (emailRegex.test(email)) {
        document.getElementById('emailError').innerHTML = 'Valid Email';
        document.getElementById('emailError').className = 'message success';
    }
    else {
        document.getElementById('emailError').innerHTML = 'Invalid Email';
        document.getElementById('emailError').className = 'message error';
    }

    if (phoneRegex.test(phone)) {
        document.getElementById('phoneError').innerHTML = 'Valid Phone Number';
        document.getElementById('phoneError').className = 'message success';
    }
    else {
        document.getElementById('phoneError').innerHTML = 'Invalid Phone Number';
        document.getElementById('phoneError').className = 'message error';
    }

    if (creditCardRegex.test(creditCard)) {
        document.getElementById('creditCardError').innerHTML = 'Valid Credit Card Number';
        document.getElementById('creditCardError').className = 'message success';
    }
    else {
        document.getElementById('creditCardError').innerHTML = 'Invalid Credit Card Number';
        document.getElementById('creditCardError').className = 'message error';
    }

    if (currencyRegex.test(currency)) {
        document.getElementById('currencyError').innerHTML = 'Valid Currency Amount';
        document.getElementById('currencyError').className = 'message success';
    }
    else {
        document.getElementById('currencyError').innerHTML = 'Invalid Currency Amount';
        document.getElementById('currencyError').className = 'message error';
    }

    if (timeRegex.test(time)) {
        document.getElementById('timeError').innerHTML = 'Valid Time Format';
        document.getElementById('timeError').className = 'message success';
    }
    else {
        document.getElementById('timeError').innerHTML = 'Invalid Time Format';
        document.getElementById('timeError').className = 'message error';
    }

});