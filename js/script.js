const results = document.querySelector("#results");
const button = document.querySelector("#calculate");

function money(cents) {
  return "$" + (cents / 100).toFixed(2);
}

function addText(parent, tag, text) {
  const element = document.createElement(tag);
  element.textContent = text;
  parent.append(element);
  return element;
}

function calculate() {
  const days = Number(document.querySelector("#days").value);
  const daily = Math.round(Number(document.querySelector("#daily").value) * 100);
  const budget = Math.round(Number(document.querySelector("#budget").value) * 100);
  const extra = Number(document.querySelector("#extra").value) * 100;
  results.textContent = "";
  results.classList.remove("error");

  let hasError = false;
  for (const field of document.querySelectorAll("input")) {
    if (field.value === "" || !Number.isFinite(Number(field.value)) || !field.validity.valid) {
      field.classList.add("invalid");
      field.setAttribute("aria-invalid", "true");
      hasError = true;
    } else {
      field.classList.remove("invalid");
      field.removeAttribute("aria-invalid");
    }
  }

  if (hasError) {
    results.classList.add("error");
    addText(results, "p", "Check the highlighted fields. Enter 1–31 whole days and amounts from $0 to $9,999,999 with up to two decimal places.");
    return;
  }

  const total = days * daily + extra;
  const difference = budget - total;
  addText(results, "strong", money(total));
  if (difference < 0) {
    addText(results, "p", money(-difference) + " over budget").classList.add("error");
  } else if (difference > 0) {
    addText(results, "p", money(difference) + " under budget");
  } else {
    addText(results, "p", "Exactly on budget");
  }

  const list = document.createElement("ul");
  for (let day = 1; day <= days; day++) {
    let cost = daily;
    if (day === 1) {
      cost += extra;
    }
    const row = addText(list, "li", "Day " + day);
    addText(row, "span", money(cost));
  }
  results.append(list);
}

button.addEventListener("click", calculate);
