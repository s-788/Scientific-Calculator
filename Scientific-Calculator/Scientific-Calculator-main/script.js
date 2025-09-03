const display = document.getElementById("display");
let ans = "";
let memory = 0;

function factorial(n) {
  if (n < 0) return NaN;
  if (n === 0 || n === 1) return 1;
  let res = 1;
  for (let i = 2; i <= n; i++) res *= i;
  return res;
}

function evaluateExpression(expr) {
  expr = expr.replace(/π/g, "Math.PI")
             .replace(/\be\b/g, "Math.E")
             .replace(/√/g, "Math.sqrt")
             .replace(/\^/g, "**")
             .replace(/sin\(/g, "Math.sin(")
             .replace(/cos\(/g, "Math.cos(")
             .replace(/tan\(/g, "Math.tan(")
             .replace(/log\(/g, "Math.log10(")
             .replace(/ln\(/g, "Math.log(")
             .replace(/ANS/g, ans);

  // Factorials
  expr = expr.replace(/(\d+)!/g, (_, n) => `factorial(${n})`);

  return Function("factorial", "return " + expr)(factorial);
}

document.querySelectorAll(".btn").forEach(btn => {
  btn.addEventListener("click", () => {
    const value = btn.textContent;

    if (value === "=") {
      try {
        const result = evaluateExpression(display.value);
        display.value = result;
        ans = result;
      } catch {
        display.value = "Error";
      }
    } else if (value === "AC") {
      display.value = "";
    } else if (value === "DEL") {
      display.value = display.value.slice(0, -1);
    } else {
      display.value += value;
    }
  });
});
