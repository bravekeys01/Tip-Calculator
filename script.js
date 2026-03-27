function calculateTip() {
    let amount = document.getElementById("amount").value;
    let tipPercent = document.getElementById("result").value;

    let tipAmount = (amount * 5) / 100;
    

    document.getElementById("result").innerText = tipAmount
}