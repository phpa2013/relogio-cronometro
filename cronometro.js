const displayCronometro = document.querySelector('.displayCronometro');
const cronometroInicio = document.querySelector('#cronometroInicio');
const cronometroPause = document.querySelector('#cronometroPause');
const cronometroContinuar = document.querySelector('#cronometroContinuar');
const cronometroZerar = document.querySelector('#cronometroZerar')
const h1 = document.querySelector('.container>h1')

let intervaloRelogio = null
let tempo = 0
let paradoEm = 0


function montarCronometro(ms){
 const hora = String(Math.floor(ms / (1000 * 60 * 60))).padStart(2, '0');
const minutos = String(Math.floor((ms % (1000 * 60 * 60)) / (1000 * 60))).padStart(2, '0');
const segundos = String(Math.floor((ms % 60000) / 1000)).padStart(2, '0');
const milisegundos = String(ms % 1000).padStart(3, '0');

 
 return `${hora} : ${minutos} : ${segundos} : ${milisegundos}` 
}

// atualizar display
function atualizarDisplay(mili){
 displayCronometro.innerHTML = montarCronometro(mili)
}

cronometroInicio.addEventListener('click', ()=> {


 
if(intervaloRelogio) return

const horaEstatica = Date.now()

console.log(horaEstatica)

intervaloRelogio = setInterval(()=> {

const horaAtual = Date.now()
console.log(horaAtual)
tempo = horaAtual - horaEstatica

atualizarDisplay(tempo)
paradoEm = tempo

}, 100)

})
// botão de parar
cronometroPause.addEventListener('click', ()=> {
clearInterval(intervaloRelogio)
intervaloRelogio = null
})

// botão continuar
cronometroContinuar.addEventListener('click', ()=> {

if(intervaloRelogio) return

const agoraEstatico = Date.now() - paradoEm

intervaloRelogio = setInterval(()=> {

const tempoAgora = Date.now()

tempo = tempoAgora - agoraEstatico

atualizarDisplay(tempo)
paradoEm = tempo
})
}, 100)


// zerar cronômetro
cronometroZerar.addEventListener('click', ()=> {
 atualizarDisplay(0)
 clearInterval(intervaloRelogio)
 tempoAgora = 0 
 paradoEm = 0
})

