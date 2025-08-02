const displayRelogio = document.querySelector('#displayRelogio');
let intervalo = null


function montarHora() {
 const hora = new Date()
 const horas = hora.getHours()
 const minutos = hora.getMinutes()
 const segundos = hora.getSeconds()

 return ( 
  String(horas).padStart(2, '0') + ':' +
  String(minutos).padStart(2, '0') + ':'+
  String(segundos).padStart(2, '0')
 )

}

function atualizarDisplay(){
 displayRelogio.innerHTML = montarHora()
}

setInterval(atualizarDisplay, 1000)

