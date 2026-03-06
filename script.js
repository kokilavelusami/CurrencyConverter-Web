function convertCurrency() {

    let amount = document.getElementById("amount").value;
    let from = document.getElementById("fromCurrency").value;
    let to = document.getElementById("toCurrency").value;

    let result = 0;

    if (to == "USD")
        result = amount * 0.020;

    else if (to == "EUR")
        result = amount * 0.017;

    else if (to == "INR")
        result = amount * 1.15;

    else if (to == "BHD")
        result = amount * 0.0074;

    else if (to == "SAR")
        result = amount * 0.073;

    else if (to == "PHP")
        result = amount * 1;

    document.getElementById("result").innerHTML =
        "Result: " + result.toFixed(2) + " " + to;

}