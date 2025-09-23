document.getElementById("checkoutform").addEventListener("submit", function(event){ 
    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const creditcard = document.getElementById("creditcard").value;
    const currency = document.getElementById("currency").value.trim();
    const time = document.getElementById("time").value.trim();

    const emaillabel = document.getElementById("emaillabel");
    const phonelabel = document.getElementById("phonelabel");
    const creditcardlabel = document.getElementById("creditcardlabel");
    const currencylabel = document.getElementById("currencylabel");
    const timelabel = document.getElementById("timelabel");

    const successmessage = document.getElementById("successmessage");

    emaillabel.classList.remove("error-label");
    phonelabel.classList.remove("error-label");
    creditcardlabel.classList.remove("error-label");
    currencylabel.classList.remove("error-label");
    timelabel.classList.remove("error-label");
    successmessage.style.display = "none";

    let valid =true;

    const emailRegex= /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-z]{2,}$/;
    if (!emailRegex.test(email)) {
        emaillabel.classList.add("error-label");
        valid = false;
    }

    const phoneRegex = /^(\(\d{3}\)\s?|\d{3}[-.])?\d{3}[-.]\d{4}$/;
    if (!phoneRegex.test(phone)){
        phonelabel.classList.add("error-label");
        valid = false;
    }

    const creditcardRegex = /^(\d{4}[- ]?){3}\d{4}$/;
    if (!creditcardRegex.test(creditcard)) {
        creditcardlabel.classList.add("error-label");
        valid = false;
    }

    const currencyRegex = /^\$\d{1,3}(,\d{3})*(\.\d{2})?$/;
    if (!currencyRegex.test(currency)) {
        currencylabel.classList.add("error-label");
        valid = false;
    }

    const timeRegex = /^([01]\d|2[0-3]):[0-5]\d$/;
    if (!timeRegex.test(time)) {
        timelabel.classList.add("error-label");
        valid = false;
    }

    if (valid) {
        successmessage.style.display = "block";
    }

}); 
