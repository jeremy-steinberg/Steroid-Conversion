const intermediate = "18–36 h (intermediate-acting)";
const long = "36–54 h (long-acting)";
const steroids = {
    Betamethasone: { dose: 0.75, mineral: 0, duration: long },
    Dexamethasone: { dose: 0.75, mineral: 0, duration: long },
    Hydrocortisone: { dose: 20, mineral: 1, duration: "8–12 h (short-acting)" },
    Methylprednisolone: { dose: 4, mineral: 0, duration: intermediate },
    Prednisolone: { dose: 5, mineral: 0.3, duration: intermediate },
    Prednisone: { dose: 5, mineral: 0.3, duration: intermediate },
    Triamcinolone: { dose: 4, mineral: 0, duration: intermediate }
};

const form = document.getElementById("converter");
const from = document.getElementById("fromSteroid");
const to = document.getElementById("toSteroid");
const amount = document.getElementById("amount");
const result = document.getElementById("result");
const reference = document.getElementById("reference");

for (const [name, steroid] of Object.entries(steroids)) {
    from.add(new Option(name, name));
    to.add(new Option(name, name));
    const row = reference.insertRow();
    const heading = document.createElement("th");
    heading.scope = "row";
    heading.textContent = name;
    row.append(heading);
    row.insertCell().textContent = steroid.dose + " mg";
    row.insertCell().textContent = steroid.mineral;
    row.insertCell().textContent = steroid.duration;
}

from.value = "Prednisone";
to.value = "Hydrocortisone";

form.addEventListener("input", () => {
    result.textContent = "";
    amount.setCustomValidity("");
});

form.addEventListener("submit", event => {
    event.preventDefault();
    const dose = amount.valueAsNumber;
    if (!(dose > 0)) {
        amount.setCustomValidity("Enter a dose greater than zero.");
        amount.reportValidity();
        return;
    }
    const equivalent = dose * (steroids[to.value].dose / steroids[from.value].dose);
    const rounded = Number(equivalent.toPrecision(4));
    if (!Number.isFinite(rounded) || rounded === 0) {
        result.textContent = "This dose is outside the supported numeric range.";
        return;
    }
    result.textContent = `${dose} mg ${from.value.toLowerCase()} ≈ ${rounded} mg ${to.value.toLowerCase()} for anti-inflammatory effect.`;
});
