const body = document.body;

const amountInput = document.getElementById("amount");
const rateInput = document.getElementById("rate");
const timeInput = document.getElementById("time");

const emiSpan = document.getElementById("emi");
const interestSpan = document.getElementById("interest");
const totalSpan = document.getElementById("total");

const historyList = document.getElementById("history");
const chart = document.getElementById("chart");
const ctx = chart.getContext("2d");

const calcBtn = document.getElementById("calcBtn");
const exportBtn = document.getElementById("exportBtn");
const themeToggle = document.getElementById("themeToggle");

let historyData = [];

/* 🌙 Dark Mode Toggle */
themeToggle.onclick = () => {
  body.classList.toggle("dark");
};

/* 🧮 Calculate EMI */
calcBtn.onclick = () => {
  const P = Number(amountInput.value);
  const annualRate = Number(rateInput.value);
  const years = Number(timeInput.value);

  if (P <= 0 || annualRate <= 0 || years <= 0) {
    alert("Please enter valid values");
    return;
  }

  const r = annualRate / 12 / 100;
  const n = years * 12;

  const emi = (P * r * Math.pow(1 + r, n)) /
              (Math.pow(1 + r, n) - 1);

  const totalPayment = emi * n;
  const interest = totalPayment - P;

  emiSpan.textContent = "₹" + emi.toFixed(2);
  interestSpan.textContent = "₹" + interest.toFixed(2);
  totalSpan.textContent = "₹" + totalPayment.toFixed(2);

  drawChart(P, interest);
  saveHistory(P, annualRate, years, emi);
};

/* 📊 Draw Chart */
function drawChart(principal, interest) {
  ctx.clearRect(0, 0, chart.width, chart.height);

  const total = principal + interest;
  const pHeight = (principal / total) * 150;
  const iHeight = (interest / total) * 150;

  ctx.fillStyle = "#667eea";
  ctx.fillRect(60, 180 - pHeight, 60, pHeight);

  ctx.fillStyle = "#e53e3e";
  ctx.fillRect(160, 180 - iHeight, 60, iHeight);

  ctx.fillStyle = body.classList.contains("dark") ? "#fff" : "#000";
  ctx.fillText("Principal", 55, 195);
  ctx.fillText("Interest", 165, 195);
}

/* 💾 Save History */
function saveHistory(P, rate, years, emi) {
  const record = { P, rate, years, emi };
  historyData.push(record);

  const li = document.createElement("li");
  li.textContent = `₹${P} | ${rate}% | ${years} yrs → EMI ₹${emi.toFixed(2)}`;
  historyList.prepend(li);
}

/* 📥 Export CSV */
exportBtn.onclick = () => {
  if (historyData.length === 0) {
    alert("No history to export");
    return;
  }

  let csv = "Amount,Rate,Years,EMI\n";
  historyData.forEach(h => {
    csv += `${h.P},${h.rate},${h.years},${h.emi.toFixed(2)}\n`;
  });

  const blob = new Blob([csv], { type: "text/csv" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "loan_history.csv";
  link.click();
};
