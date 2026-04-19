function calcular(){
    let correo = document.getElementById("correo").value;
    let nombre = document.getElementById("nombre").value;
    let fechaNacimiento = document.getElementById("fechaNac").value;
    let inputInteres = document.getElementById("tasaInteres").value;
    let inputAños = document.getElementById("plazo").value;
    let inputSalario = document.getElementById("salarioNetoMensual").value;
    let inputVivienda = document.getElementById("vivienda").value;
    let inputMonto = document.getElementById("monto").value;

    let monto = parseFloat(inputMonto);
    let interes = parseFloat(inputInteres);
    let años = parseInt(inputAños);
    let salario = parseFloat(inputSalario);
    let valorVivienda = parseFloat(inputVivienda);

    //Punto A
    
    let meses = años * 12;
    let tasa = interes / 12 / 100;
    

    let pago = (monto * tasa) * Math.pow(1 + tasa, meses) 
                / (Math.pow(1 + tasa, meses) -1);


    //partes de los puntos B y C
    let salarioMin = pago / 0.40;

    let contenedor = document.getElementById("pagoSalMin");

    contenedor.innerHTML = InputPago(formato(pago))
                           InputSalarioMin(formato(salarioMin))
    

    //punto D
    let mensajeSalario = "";

    if (salario >= salarioMin) {
        mensajeSalario = "Monto de salario suficiente para el crédito";
    } else {
        mensajeSalario = "Monto de salario insuficiente";
    }

    //punto E
    let fechaActual = new Date();
    let clienteNacimiento = new Date(fechaNacimiento);
    
    let edad = fechaActual.getFullYear() - clienteNacimiento.getFullYear();

    let mensajeEdad = "";
    if (edad > 22 && edad < 55) {
        mensajeEdad = "Cliente con edad suficiente para crédito";
    } else {
        mensajeEdad = "Cliente no califica para crédito por edad";
    }

    //punto F
    let porcentaje = (monto / valorVivienda) * 100;

    //parte del punto G
    registroMemoria(correo, nombre, fechaNacimiento, salario, interes, años, 
                    valorVivienda, monto);
    //punto H

    let contenedor2 = document.getElementById("resultadoFinal");
    contenedor2.innerHTML = `
        <div style="width: 360px; border: 2px solid black; margin-top: 20px; font-family: Arial;">
            
            <div style="background-color: #2d2d9c; color: white; text-align: center; font-weight: bold; padding: 6px;">
                Crédito Happy Eart
            </div>

            <div style="padding: 10px;">

                <div style="display: flex; justify-content: space-between;">
                    <span>Correo Electrónico</span>
                    <span>${correo}</span>
                </div>

                <div style="display: flex; justify-content: space-between;">
                    <span>Nombre</span>
                    <span>${nombre}</span>
                </div>

                <div style="display: flex; justify-content: space-between;">
                    <span>Fecha de Nacimiento</span>
                    <span>${fechaNacimiento}</span>
                </div>

                <div style="display: flex; justify-content: space-between;">
                    <span>Salario Neto Mensual</span>
                    <span>${formato(salario)}</span>
                </div>

                <div style="display: flex; justify-content: space-between;">
                    <span>Valor de la Vivienda</span>
                    <span>${formato(valorVivienda)}</span>
                </div>

                <div style="display: flex; justify-content: space-between;">
                    <span>Monto a Solicitar</span>
                    <span>${formato(monto)}</span>
                </div>

                <div style="display: flex; justify-content: space-between;">
                    <span>Plazo en Años</span>
                    <span>${años}</span>
                </div>

                <div style="display: flex; justify-content: space-between;">
                    <span>Tasa Interés</span>
                    <span>${interes.toFixed(2)}%</span>
                </div>

                <div style="display: flex; justify-content: space-between; font-weight: bold;">
                    <span>Cuota</span>
                    <span>${formato(pago)}</span>
                </div>

                <div style="display: flex; justify-content: space-between; font-weight: bold;">
                    <span>Ingreso neto Requerido</span>
                    <span>${formato(salarioMin)}</span>
                </div>

                <div style="display: flex; justify-content: space-between;">
                    <span>% a Financiar</span>
                    <span>${porcentaje.toFixed(0)}%</span>
                </div>

                <p style="text-align: center; font-weight: bold; margin-top: 10px;">
                    ${mensajeSalario}
                </p>

                <p style="text-align: center; font-weight: bold;">
                    ${mensajeEdad}
                </p>

            </div>
        </div>
    `;
      
}

//punto B
function InputPago(pagoMensual) {
    return `
        <div class="col-md-6">
            <p>Pago mensual</p>
            <input type="text" class="form-control" value="${pagoMensual}" readonly>
        </div>
    `;
}

//punto C
function InputSalarioMin(salarioMinimo) {
    return `
        <div class="col-md-6">
            <p>Salario mínimo requerido</p>
            <input type="text" class="form-control" value="${salarioMinimo}" readonly>
        </div>
    `;
}

//punto G
function registroMemoria(correo, nombre, fechaNac, salario, interes, años, valorVivienda, monto){
    if(typeof Storage !== "undefined"){
        localStorage.setItem("correo", correo);
        localStorage.setItem("nombre", nombre);
        localStorage.setItem("fechaNac", fechaNac);
        localStorage.setItem("salarioNetoMensual", salario);
        localStorage.setItem("tasaInteres", interes);
        localStorage.setItem("plazo", años);
        localStorage.setItem("vivienda", valorVivienda);
        localStorage.setItem("monto", monto);
    }
}

function recuperarMemoria(){
    if(typeof Storage !== "undefined"){
        document.getElementById("correo").value = localStorage.getItem("correo");
        document.getElementById("nombre").value = localStorage.getItem("nombre");
        document.getElementById("fechaNac").value = localStorage.getItem("fechaNac");
        document.getElementById("salarioNetoMensual").value = localStorage.getItem("salarioNetoMensual");
        document.getElementById("tasaInteres").value = localStorage.getItem("tasaInteres");
        document.getElementById("plazo").value = localStorage.getItem("plazo");
        document.getElementById("vivienda").value = localStorage.getItem("vivienda");
        document.getElementById("monto").value = localStorage.getItem("monto");
        document.getElementById("valorPlazo").innerText = document.getElementById("plazo").value;
    }
}

function formato(numero){ 
    return numero.toLocaleString("es-CR", { 
        minimumFractionDigits: 2, 
        maximumFractionDigits: 2 
    }); 
}

function mostrarProyeccion() {
    let inputMonto = document.getElementById("monto").value;
    let inputInteres = document.getElementById("tasaInteres").value;
    let inputAños = document.getElementById("plazo").value;

    let monto = parseFloat(inputMonto);
    let interesAnual = parseFloat(inputInteres);
    let años = parseInt(inputAños);

    let meses = años * 12;
    let tasaMensual = interesAnual / 12;

    let pagoMensual = (monto * (tasaMensual / 100)) * Math.pow(1 + (tasaMensual / 100), meses)
                    / (Math.pow(1 + (tasaMensual / 100), meses) - 1);

    let saldo = monto;
    let filas = "";

    for (let i = 1; i <= meses; i++) {
        let montoInteres = interes(tasaMensual, i, pagoMensual, monto);
        let amortizacion = pagoMensual - montoInteres;
        saldo = saldo - amortizacion;

       filas += `
            <tr>
                <td style="border: 1px solid black; padding: 2px;">${i}</td>
                <td style="border: 1px solid black; padding: 2px; text-align: right;">${formato(pagoMensual)}</td>
                <td style="border: 1px solid black; padding: 2px; text-align: right;">${formato(montoInteres)}</td>
                <td style="border: 1px solid black; padding: 2px; text-align: right;">${formato(amortizacion)}</td>
                <td style="border: 1px solid black; padding: 2px; text-align: right;">${formato(saldo)}</td>
            </tr>
        `;
    }


    let contenedor = document.getElementById("tablaProyeccion");
    contenedor.innerHTML = `
        <table style="border-collapse: collapse; width: 560px; text-align: center; font-family: Arial; font-size: 14px;">
            <thead>
                <tr>
                    <th colspan="5" style="background-color: #2d2d9c; color: white; border: 1px solid black; padding: 2px;">
                        Crédito Happy Eart
                        <br>
                        Proyección de Crédito
                    </th>
                </tr>
                <tr style="background-color: #3f73c9; color: white;">
                    <th style="border: 1px solid black; padding: 2px;">Mes</th>
                    <th style="border: 1px solid black; padding: 2px;">Pago Mensual</th>
                    <th style="border: 1px solid black; padding: 2px;">Interés</th>
                    <th style="border: 1px solid black; padding: 2px;">Amortización</th>
                    <th style="border: 1px solid black; padding: 2px;">Saldo</th>
                </tr>
            </thead>
            <tbody>
                ${filas}
            </tbody>
        </table>
    `;
}

function interes(tasaMensual, mes, pagoMensual, montoSolicitado) {

    let vInteres = 0;
    let amortiza = montoSolicitado;

    for (let i = 1; i <= mes; i++) 
    {
        vInteres = amortiza * (tasaMensual / 100);
        amortiza = amortiza - (pagoMensual - vInteres);
    }
    return vInteres;
}

window.onload = function() {
    let plazo = document.getElementById("plazo");
    let valor = document.getElementById("valorPlazo");

    valor.innerText = plazo.value;

    plazo.addEventListener("input", function() {
        valor.innerText = plazo.value;
    });

    recuperarMemoria();
};