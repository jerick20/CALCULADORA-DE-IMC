function calcularIMC() {
    const peso = parseFloat(document.getElementById('valor1').value);
    const altura = parseFloat(document.getElementById('valor2').value);
    const resultado = document.getElementById('resultado');

    if (isNaN(peso) || isNaN(altura) || peso <= 0 || altura <= 0) {
        resultado.innerHTML = "Por favor, ingresa valores válidos.";
        return;
    }

    const imc = peso / (altura * altura);
    let categoria = "";
    let mensajeExtra = "";

    if (imc < 18.5) {
        categoria = "Bajo peso";
    } else if (imc < 24.9) {
        categoria = "Peso normal";
    } else if (imc < 29.9) {
        categoria = "Sobrepeso";
        mensajeExtra = `<p class="advertencia">
            El sobrepeso puede causar la elevación de la concentración de colesterol total y de la presión arterial,
            y aumentar el riesgo de sufrir la enfermedad arterial coronaria. La obesidad aumenta las probabilidades
            de que se presenten otros factores de riesgo cardiovascular, en especial, presión arterial alta,
            colesterol elevado y diabetes.
        </p>`;
    } else {
        categoria = "Obesidad";
        mensajeExtra = `<p class="advertencia">
            El sobrepeso puede causar la elevación de la concentración de colesterol total y de la presión arterial,
            y aumentar el riesgo de sufrir la enfermedad arterial coronaria. La obesidad aumenta las probabilidades
            de que se presenten otros factores de riesgo cardiovascular, en especial, presión arterial alta,
            colesterol elevado y diabetes.
        </p>`;
    }

    resultado.innerHTML = `Tu IMC es: ${imc.toFixed(2)}<br>Categoría: ${categoria}<br><br>${mensajeExtra}`;
}