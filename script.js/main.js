//variables a utilizar
let contadorTurnos = 0;
const listaTurnos = [];

//FUNCIONES DEL SIMULADOR

//Funcion para guardar datos del Cliente

function datosCliente(nombre, apellido) {
console.log ("cliente; " + nombre + " " + apellido);

}

//Funcion  para Pedir turno

function pedirTurno(horario, dia) {
contadorTurnos++;
listaTurnos.push ({numero: contadorTurnos, horario: horario, dia: dia});
alert ("Tu turno es el numero " + contadorTurnos + " para el " + dia + " a las " + horario);

}

//Funcion para elegir el servicio

function servicio(tipo) {
    console.log ("elegir el servicio a realizar: " + tipo)

}

//funcion para elegir el proximo Turno del cliente
function proximoTurno(clienteTurno) {
    if (clienteTurno[0] !== undefined){
        console.log("Su próximo Turno es el N°: " + clienteTurno[0].numero + " → " + clienteTurno[0].dia + " a las " + clienteTurno[0].horario);
    } else {
        console.log ("No hay turnos en espera.")

    }
}

//funcion para atender turno

function atenderTurno(clienteTurno) {
    if (clienteTurno[0] !== undefined) {
        const turnoAtendido = clienteTurno.shift();
        console.log ("Turno atendido: N° " + turnoAtendido.numero +  " → " + turnoAtendido.dia + "a las" + turnoAtendido.horario)
    } else {
        console.log ("No hay turnos por atender.")
    }
}

//funcion para listar todos los turnos dados.

function listadoTurnos(clienteTurno) {
    if (clienteTurno.length === 0) {
        console.log("No hay mas turnos en espera")
    }

    let texto = "";
    for (const t of clienteTurno){
    texto += "Turno N° " + t.numero + " → " + t.dia + " a las " + t.horario + "\n";
    }

    console.log("Turno en espera: \n" + texto)
}

//menu interactivo con el cliente
let continuar = true;
while (continuar) {
    const menu = parseInt (prompt ("Bienvenidos a  Femina Studio. Ingrese la opcion deseada: \n1 - Ingresar datos cliente\n2 - Pedir turno\n3 - Elegir servicio\n4 - Próximo turno\n5 - Atender turno\n6 - Listar turnos\n7 - Salir"));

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
            proximoTurno(listaTurnos);
            break;

        case 5:
            atenderTurno(listaTurnos);
            break;

        case 6:
            listarTurnos(listaTurnos);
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