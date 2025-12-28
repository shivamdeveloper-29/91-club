let balance = 0.84;

// Balance update function
function updateBalance() {
  document.getElementById("balance").innerText = balance.toFixed(2);
}

// Deposit button
document.querySelector(".deposit").addEventListener("click", () => {
  let amount = prompt("Enter deposit amount (Demo):");

  amount = Number(amount);

  if (amount > 0) {
    balance += amount;
    updateBalance();
    alert("₹" + amount + " added successfully (Demo)");
  } else {
    alert("Invalid amount");
  }
});

// Withdraw button
document.querySelector(".withdraw").addEventListener("click", () => {
  let amount = prompt("Enter withdraw amount (Demo):");

  amount = Number(amount);

  if (amount > 0 && amount <= balance) {
    balance -= amount;
    updateBalance();
    alert("₹" + amount + " withdrawn (Demo)");
  } else {
    alert("Insufficient balance or invalid amount");
  }
});

// Game click demo
document.querySelectorAll(".game").forEach(game => {
  game.addEventListener("click", () => {
    let gameName = game.innerText;

    if (balance < 1) {
      alert("Balance low 😢 (Demo)");
      return;
    }

    let win = Math.random() > 0.5;

    if (win) {
      balance += 2;
      alert(gameName + " : You Win +₹2 🎉 (Demo)");
    } else {
      balance -= 1;
      alert(gameName + " : You Lose -₹1 😐 (Demo)");
    }

    updateBalance();
  });
});

// Menu switching (Lobby / Mini / Slots / Card)
document.querySelectorAll(".menu span").forEach(menu => {
  menu.addEventListener("click", () => {
    document.querySelectorAll(".menu span")
      .forEach(m => m.classList.remove("active"));

    menu.classList.add("active");

    alert(menu.innerText + " section clicked (Demo)");
  });
});

// Bottom navigation demo
document.querySelectorAll(".nav").forEach(nav => {
  nav.addEventListener("click", () => {
    alert(nav.innerText + " clicked (Demo)");
  });
});

// Floating button
document.querySelector(".floating").addEventListener("click", () => {
  alert("Gift / Offer Section (Demo)");
});

// Initial load
updateBalance();
console.log("Educational Gaming UI JS Loaded");