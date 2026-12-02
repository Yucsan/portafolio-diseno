

// MENU FLOTANTE

window.addEventListener('scroll', alto);

//window.addEventListener('scroll', alto2);


function alto(){
  medida = window.pageYOffset;

//console.log(medida);

  if (medida > 333){
    document.querySelector('#menuFlotante').style.display = 'flex';
  }else{
    document.querySelector('#menuFlotante').style.display = 'none';
  }

}

/*
function alto2(){
	medida2 = window.pageYOffset;

	if (medida2 > pruebita){
		document.querySelector('#num1').style.color = 'red';
	}

}
*/

var marcador = document.querySelector('#marcador1');
//var marcador = document.querySelector('#cajaBodegon');

var pruebita = marcador ? getOffset(marcador).top : 0; // activador de la funcion
//console.log(getOffset(marcador).top);


function getOffset(el) {
  const rect = el.getBoundingClientRect();
  return {
    left: rect.left + window.scrollX,
    top: rect.top + window.scrollY
  };


}





 // FOOTER COPYRIGHT
 const year = document.querySelector('#fechaDinamica');
 year.innerHTML = new Date().getFullYear();