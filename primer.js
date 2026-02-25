function evaluarNumero() {
    const numero = parseInt(document.getElementById("numero").value);
    let mensaje = "";

    switch (numero) {
        case 1:
            mensaje = "Elegiste el número 1";
            break;
        case 2:
            mensaje = "Elegiste el número 2";
            break;
        case 3:
            mensaje = "Elegiste el número 3";
            break;
        default:
            mensaje = "Número fuera de rango";
    }

    document.getElementById("resultado").textContent = mensaje;
}