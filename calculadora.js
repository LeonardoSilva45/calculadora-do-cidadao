
function mostrarCampos() {
    let tipo = document.getElementById("tipo").value;
    let campos = document.getElementById("campos");

    if (tipo === "depositos") {
        campos.innerHTML = `
            <input id="deposito" type="number" placeholder="Depósito mensal">
            <input id="taxa" type="number" placeholder="Taxa (%) por mês">
            <input id="meses" type="number" placeholder="Meses">
        `;
    }

    if (tipo === "financiamento") {
        campos.innerHTML = `
            <input id="valor" type="number" placeholder="Valor financiado">
            <input id="taxa" type="number" placeholder="Taxa (%) por mês">
            <input id="meses" type="number" placeholder="Meses">
        `;
    }

    if (tipo === "futuro") {
        campos.innerHTML = `
            <input id="capital" type="number" placeholder="Capital inicial">
            <input id="taxa" type="number" placeholder="Taxa (%) por mês">
            <input id="meses" type="number" placeholder="Meses">
        `;
    }
}

function potencia(base ,expoente) {
    let resultado = 1;
    for (let i = 0; i < expoente; i++) {
        resultado = resultado * base;
    }
    return resultado;
}

function calcular() {
    let tipo = document.getElementById("tipo").value;
    let resultado = document.getElementById("resultado");

    let taxa = Number(document.getElementById("taxa").value) / 100;
    let meses = Number(document.getElementById("meses").value);


    if (tipo === "depositos") {
        let dep = Number(document.getElementById("deposito").value);

        let fator = potencia(1 + taxa, meses);
        let futuro = dep * ((fator - 1) / taxa);

        resultado.innerHTML = "Valor futuro: R$ " + futuro.toFixed(2);
    }

    
    if (tipo === "financiamento") {
        let valor = Number(document.getElementById("valor").value);

        let fator = potencia(1 + taxa, meses);
        let prestacao = valor * (taxa * fator) / (fator - 1);

        resultado.innerHTML = "Prestação mensal: R$ " + prestacao.toFixed(2);
    }

    
    if (tipo === "futuro") {
        let capital = Number(document.getElementById("capital").value);

        let futuro = capital * potencia(1 + taxa, meses);

        resultado.innerHTML = "Valor futuro: R$ " + futuro.toFixed(2);
    }
}
