//variables a utilizar
let contadorTurnos = 0;

let nombres = [];
let apellidos = [];
let dias = [];
let horarios = [];
let servicios = [];

//FUNCIONES DEL SIMULADOR

//Funcion para guardar datos del Cliente

function datosCliente(nombre, apellido) {
    nombres.push(nombre)
    apellidos.push(apellido)
    alert("datos del cliente: " + nombre + " " + apellido);

}

//Funcion  para Pedir turno

function pedirTurno(horario, dia) {
    for (let i = 0; i < dias.length; i++) {
        if (dias[i] === dia && horarios[i] === horario) { 
            alert ("Este horario ya esta ocupado, Elija otro"); 
            return;
        }
        
    }

    dias.push(dia);
    horarios.push(horario);
    contadorTurnos++;
    alert ("Tu turno es el numero " + contadorTurnos + " para el " + dia + " a las " + horario);

}

//Funcion para elegir el servicio

function servicio(tipo) {
    servicios.push(tipo);
    console.log ("El servicio a realizar es: " + tipo)

}

//funcion para elegir el proximo Turno del cliente
function proximoTurno() {
    if (nombres.length > 0) { 
        alert ("Su próximo turno es el N° " + contadorTurnos + " → " + nombres [0] + " " + apellidos[0] + " el dia " + dias[0] + " a las " + horarios[0] + " para realizar " + servicios[0]);
    } else {
        alert ("no hay turnos en espera agendados");
    }

}

//funcion para atender turno y eliminar el primer turno.

function atenderTurno() {
    if (nombres.length > 0) {
       
        console.log ("Turno atendido: N° " + contadorTurnos +  " → " + nombres[0] + " " + apellidos[0] + " el dia " + dias[0] + " a las " + horarios[0] + "para realizar " + servicios[0]);
    
    //eliminar el primer lugar de todos los array
    nombres.shift();
    apellidos.shift();
    horarios.shift();
    dias.shift();
    servicios.shift();
    contadorTurnos--;
    
    } else {
        console.log ("No hay turnos por atender.")
    }
}

//funcion para listar todos los turnos dados.

function listadoTurnos() {
    if (nombres.length === 0) {
        console.log("No hay mas turnos en espera");
        return;
    }

    let texto = "";
    for (let i = 0; i < nombres.length; i++) {
        texto += "Turno N° " + (i + 1) +  " → " + nombres[i] + " " + apellidos[i] + " el dia " + dias[i] + " a las " + horarios[i] +
                 " servicio a realizar " + servicios[i] + "\n";

    }

    console.log("Turno en espera: \n" + texto)
}

//menu interactivo con el cliente
let continuar = true;
while (continuar) {
    let menu = parseInt (prompt ("Bienvenidos a  Femina Studio. Ingrese la opcion deseada: \n1 - Ingresar datos cliente\n2 - Pedir turno\n3 - Elegir servicio\n4 - Próximo turno\n5 - Atender turno\n6 - Listar turnos\n7 - Salir"));
    
    
    if (isNaN(menu)) {
        alert("Por favor ingrese un número válido.");
        continue;
    }

    switch (menu) {
        case 1:
            const nombre = prompt ("ingrese su Nombre");
            const apellido = prompt ("ingrese su Apellido");
            datosCliente(nombre, apellido);
            break;

        case 2:
            const horario = prompt ("ingrese su Horario (ej: 14:00)");
            const dia = prompt ("ingrese el dia elegido (ej: Lunes)");
            pedirTurno(horario, dia);
            break;

        case 3:
            const tipo = prompt ("¿Qué servicio se quiere realizar? (uñas, cejas, pestañas)");
            servicio(tipo);
            break;
        
        case 4:
            proximoTurno();
            break;

        case 5:
            atenderTurno();
            break;

        case 6:
            listadoTurnos();
            break;
        
        case 7: 
            continuar = false;
            console.log("Gracias por utilizar este sistema!");
            break;

    
        default:
            console.log("opción incorrecta");
    }
    if (continuar) {
        const confirmacion = prompt("Desea ingresar otra opción?(si/no)") .toLowerCase ();
        if (confirmacion === "no") {
            continuar = false;
            console.log("Gracias por utilizar este sistema");
            
        }
        
    }
}