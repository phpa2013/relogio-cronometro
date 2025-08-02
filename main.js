import './relogio.js'
import './cronometro.js'



const buttons = document.querySelectorAll('[data-action]');
console.log(buttons)
const sections = document.querySelectorAll('.content')

buttons.forEach( btn => {

 btn.addEventListener('click', ()=> {
  const btnClicado = btn.getAttribute('data-action')

  if(!btnClicado) return
  
  

  sections.forEach( ele => ele.classList.remove('ativo'))

  

  document.getElementById(btnClicado).classList.add('ativo')
  
 })

})

