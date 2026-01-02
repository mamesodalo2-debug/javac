function getValues() {
    const a = document.getElementById("n1").value;
    const b = document.getElementById("n2").value;
    const msg = document.getElementById("message");

    msg.style.color = "red";

    if (a === "" || b === "") {
        msg.textContent = "Veuillez remplir tous les champs.";
        return null;
    }

    return {
        x: Number(a),
        y: Number(b),
        message: msg
    };
}

function addition() {
    const data = getValues();
    if (!data) return;

    data.message.style.color = "green";
    data.message.textContent = "Résultat : " + (data.x + data.y);
}

function soustraction() {
    const data = getValues();
    if (!data) return;

    data.message.style.color = "green";
    data.message.textContent = "Résultat : " + (data.x - data.y);
}

function multiplication() {
    const data = getValues();
    if (!data) return;

    data.message.style.color = "green";
    data.message.textContent = "Résultat : " + (data.x * data.y);
}

function division() {
    const data = getValues();
    if (!data) return;

    if (data.y === 0) {
        data.message.textContent = "Erreur : division par zéro impossible.";
        return;
    }

    data.message.style.color = "green";
    data.message.textContent = "Résultat : " + (data.x / data.y);
}