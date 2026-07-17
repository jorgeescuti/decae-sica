const listaExt = document.getElementById("extremophile");
const listaPlan = document.getElementById("planet");
let planetaActual = null;

//---------------------------------------------
// CARGAR LISTAS
//---------------------------------------------

extremophiles.forEach((e,i)=>{
    listaExt.innerHTML += `<option value="${i}">${e.nombre}</option>`;
});

planets.forEach((p,i)=>{
    listaPlan.innerHTML += `<option value="${i}">${p.nombre}</option>`;
});

//---------------------------------------------
// ACTUALIZAR FICHA DEL EXTREMÓFILO
//---------------------------------------------

function actualizarFicha(){

    const org = extremophiles[listaExt.value];

    document.getElementById("nombre").innerHTML =
        "<b>"+org.nombre+"</b>";

    document.getElementById("tipo").innerHTML =
        "Tipo: "+org.tipo+" ("+org.grupo+")";

    document.getElementById("habitat").innerHTML =
        "Hábitat: "+org.habitat;

    document.getElementById("uso").innerHTML =
        "Uso científico: "+org.uso;

    //-----------------------------------------
    // BOTONES
    //-----------------------------------------

    document.getElementById("btnDSMZ").onclick=function(){

        if(org.referencias.dsmz!="")
            window.open(org.referencias.dsmz,"_blank");

    }

    document.getElementById("btnNCBI").onclick=function(){

        if(org.referencias.ncbi!="")
            window.open(org.referencias.ncbi,"_blank");

    }

    document.getElementById("btnBacDive").onclick=function(){

        if(org.referencias.bacdive!="")
            window.open(org.referencias.bacdive,"_blank");
    
    }

    document.getElementById("btnBacDive").onclick=function(){

        if(org.referencias.bacdive!="")
            window.open(org.referencias.bacdive,"_blank");
        
    }

    document.getElementById("btnNASA").onclick=function(){

        if(planetaActual && planetaActual.referencias.nasa){

            window.open(
                planetaActual.referencias.nasa,
                "_blank"
            );

        }else{

            alert("Primero analiza un planeta.");

        }

    };
}

//---------------------------------------------
// MOTOR DE CÁLCULO
//---------------------------------------------

function calcularTemperatura(org,pla){

    const centro=(pla.temperatura.min+pla.temperatura.max)/2;

    const distancia=Math.min(

        Math.abs(centro-org.temperatura.min),

        Math.abs(centro-org.temperatura.max)

    );


    if(centro>=org.temperatura.min &&
       centro<=org.temperatura.max){

        return 100;

    }


    return Math.max(0,100-distancia*5);

}

function calcularRadiacion(org,pla){

    let diferencia = pla.radiacion-org.radiacion;

    if(diferencia<=0)
        return 100;


    return Math.max(0,100-diferencia);

}

function calcularPresion(org,pla){

    let diferencia = pla.presion-org.presion;


    if(diferencia<=0)
        return 100;


    return Math.max(0,100-diferencia);

}

function calcularAgua(org,pla){

    let diferencia=Math.abs(org.agua-pla.agua);

    return Math.max(0,100-diferencia);

}

//---------------------------------------------
// INFORME
//---------------------------------------------

function analizar(){

    const org = extremophiles[listaExt.value];
    const pla = planets[listaPlan.value];
    planetaActual = pla;

    const t = calcularTemperatura(org,pla);
    const r = calcularRadiacion(org,pla);
    const p = calcularPresion(org,pla);
    const a = calcularAgua(org,pla);
document.getElementById("barraTemp").style.width=t+"%";
document.getElementById("barraRad").style.width=r+"%";
document.getElementById("barraPres").style.width=p+"%";
document.getElementById("barraAgua").style.width=a+"%";


document.getElementById("valorTemp").innerHTML=t+"%";
document.getElementById("valorRad").innerHTML=r+"%";
document.getElementById("valorPres").innerHTML=p+"%";
document.getElementById("valorAgua").innerHTML=a+"%";
    const icb = Math.round(

        t*0.30 +

        a*0.25 +

        p*0.20 +

        r*0.25

    );
    const interpretacion = interpretarResultado(icb);

    let compatibles = 0;

    if(t==100) compatibles++;
    if(a==100) compatibles++;
    if(p==100) compatibles++;
    if(r==100) compatibles++;

    let ipa="Muy Bajo";

    if(compatibles==2) ipa="Moderado";
    if(compatibles==3) ipa="Alto";
    if(compatibles==4) ipa="Muy Alto";

    let menor=Math.min(t,r,p,a);

    let limitante="Temperatura";

    if(menor==r) limitante="Radiación";
    if(menor==p) limitante="Presión";
    if(menor==a) limitante="Disponibilidad de agua";

    document.getElementById("icb").innerHTML =
    `
    <b>ICB</b>: ${icb}%<br><br>
    ${interpretacion}
    `;

    document.getElementById("ipa").innerHTML =
        "<b>IPA</b>: "+ipa;

    document.getElementById("limitante").innerHTML =
        "<b>Variable limitante</b>: "+limitante;

    document.getElementById("informe").innerHTML =

`<b>Conclusión automática</b><br><br>

<b>${org.nombre}</b> presenta un ICB de <b>${icb}%</b> para <b>${pla.nombre}</b>.

<br><br>

Se identificaron <b>${compatibles}</b> variables compatibles.

<br><br>

El potencial adaptativo fue clasificado como <b>${ipa}</b>.

<br><br>

La principal limitación corresponde a <b>${limitante}</b>.`;

}

function interpretarResultado(valor){

if(valor>=70){

return "🟢 Compatible: condiciones favorables para supervivencia.";

}

else if(valor>=40){

return "🟡 Condicional: podría sobrevivir con adaptaciones extremas.";

}

else{

return "🔴 No compatible: existe una barrera ambiental importante.";

}

}

//---------------------------------------------
// EVENTOS
//---------------------------------------------

listaExt.addEventListener("change",actualizarFicha);

actualizarFicha();