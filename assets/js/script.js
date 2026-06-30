/*==========================================================
    TIME RETURN
------------------------------------------------------------
    Arquivo....: script.js
    Autor......: Kirigaia + ChatGPT
    Versão.....: 1.0
    Descrição..: Responsável pelos cálculos da aplicação.
==========================================================*/


/*==========================================================
    ELEMENTOS DA PÁGINA
==========================================================*/

const campoHora = document.getElementById("horaInicio");

const campoHoras = document.getElementById("horas");

const campoMinutos = document.getElementById("minutos");

const btnAgora = document.getElementById("btnAgora");

const btnCalcular = document.getElementById("btnCalcular");

const retorno = document.getElementById("retorno");


/*==========================================================
    EVENTOS
==========================================================*/

btnAgora.addEventListener("click", registrarHorarioAtual);

btnCalcular.addEventListener("click", calcularRetorno);


/*==========================================================
    REGISTRA O HORÁRIO ATUAL
==========================================================*/

function registrarHorarioAtual(){

    const agora = new Date();

    const hora = String(agora.getHours()).padStart(2,"0");

    const minuto = String(agora.getMinutes()).padStart(2,"0");

    campoHora.value = `${hora}:${minuto}`;

}


/*==========================================================
    CALCULA O HORÁRIO DE RETORNO
==========================================================*/

function calcularRetorno(){

    if(campoHora.value === ""){

        alert("Informe o horário de saída.");

        return;

    }

    const partes = campoHora.value.split(":");

    let hora = Number(partes[0]);

    let minuto = Number(partes[1]);

    let data = new Date();

    data.setHours(hora);

    data.setMinutes(minuto);

    data.setSeconds(0);

    data.setMilliseconds(0);


    data.setHours(

        data.getHours() + Number(campoHoras.value)

    );


    data.setMinutes(

        data.getMinutes() + Number(campoMinutos.value)

    );


    atualizarDisplay(data);

}


/*==========================================================
    ATUALIZA O DISPLAY
==========================================================*/

function atualizarDisplay(data){

    const hora = String(

        data.getHours()

    ).padStart(2,"0");

    const minuto = String(

        data.getMinutes()

    ).padStart(2,"0");

    retorno.textContent = `${hora}:${minuto}`;

}


/*==========================================================
    INICIALIZAÇÃO
==========================================================*/

window.onload = () => {

    registrarHorarioAtual();

}