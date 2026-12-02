// VIBRACION ANIMACION ACTIVA Y DESACTIVA

function vibracion(){
	var estadoVibracion = true;
	setInterval(function() {
		if (estadoVibracion == true){
			setTimeout(function(){ 
				document.querySelector('#imgCelu').classList.add('animate__animated', 'animate__shakeX', 'animate__infinite', 'infinite');
				estadoVibracion = false;
			}, 2000);
		}

		if (estadoVibracion == false){
			setTimeout(function(){ 
				document.querySelector('#imgCelu').classList.remove('animate__animated', 'animate__shakeX', 'animate__infinite', 'infinite');
				estadoVibracion = true;
			}, 2000);
		}	
	}, 3000);
}



function playBodegon(){
	console.log('entra a play');

	document.querySelector('#ciudad').classList.add('ciudad');
	document.querySelector('#ciudad').style.animationPlayState = "running";
	document.querySelector('#puente').classList.add('puente');
	document.querySelector('#puente').style.animationPlayState = "running";
	document.querySelector('#torre').classList.add('torre');
	document.querySelector('#torre').style.animationPlayState = "running";	
	vibracion();
	document.querySelector('#celular').classList.add('celular');
	document.querySelector('#celular').style.animationPlayState = "running";	
	document.querySelector('#mujer_celular').classList.add('anima_chica');
	document.querySelector('#mujer_celular').style.animationPlayState = "running";	
	document.querySelector('#chico_celular').className = 'chico_celular';
	document.querySelector('#chico_celular').style.animationPlayState = "running"
	document.querySelector('#kiss').className = 'kiss';
	document.querySelector('#kiss').style.animationPlayState = "running";
	document.querySelector('#silence').className = 'silence';
	document.querySelector('#silence').style.animationPlayState = "running";
	document.querySelector('#lengua').className = 'lengua';
	document.querySelector('#lengua').style.animationPlayState = "running";
	document.querySelector('#secret').className = 'secret';
	document.querySelector('#secret').style.animationPlayState = "running";
	document.querySelector('#shame').className = 'shame';
	document.querySelector('#shame').style.animationPlayState = "running";
	document.querySelector('#buble_izq1').className = 'buble_izq1';
	document.querySelector('#buble_izq1').style.animationPlayState = "running";
	document.querySelector('#buble_izq2').className = 'buble_izq2';
	document.querySelector('#buble_izq2').style.animationPlayState = "running";
	document.querySelector('#buble_der1').className = 'buble_der1';
	document.querySelector('#buble_der1').style.animationPlayState = "running";
	document.querySelector('#buble_der2').className = 'buble_der2';
	document.querySelector('#buble_der2').style.animationPlayState = "running";
	document.querySelector('#devilCaja').className = 'devilcaja';
	document.querySelector('#devilCaja').style.animationPlayState = "running";
}

function playInitial(){
//console.log('entra a rewind');
	document.querySelector('#ciudad').className = 'ciudadNone';
	document.querySelector('#puente').className = 'puenteNone';
	document.querySelector('#torre').className = 'torreNone';
	document.querySelector('#celular').className = 'celularNone';
	document.querySelector('#mujer_celular').className = 'anima_chica_none';
	document.querySelector('#chico_celular').className = 'chico_celular_none';
	// ================= EMOTICONS
	document.querySelector('#kiss').className = 'kiss_None';
	document.querySelector('#silence').className = 'silence_none';
	document.querySelector('#lengua').className = 'lengua_none';
	document.querySelector('#secret').className = 'secret_none';
	document.querySelector('#shame').className = 'shame_none';
	document.querySelector('#devilCaja').className = 'devilcaja_none';
	// ========== BURBUJAS
	document.querySelector('#buble_izq1').className = 'buble_izq1_none';
	document.querySelector('#buble_izq2').className = 'buble_izq2_none';
	document.querySelector('#buble_der1').className = 'buble_der1_none';
	document.querySelector('#buble_der2').className = 'buble_der2_none';

}

//================== CODIGO PARA OPTIMIZAR LA SELECCION DE LA ANIMACION
var mochila = [];
var objeto = document.querySelector('#cajaBodegon');
const arr = objeto.children;

//console.log(arr);

let text = "";
etiqueta = "";
prueba = "";
for (let i = 0; i < arr.length; i++) {

  text += arr[i].nodeName + "<br>";
  etiqueta = arr[i].nodeName; // RESACATA EL NOMBRE DE LA ETIQUETA
  prueba = arr[i].getAttribute("id");
  //prueba = arr[i].getAttributeNames();
  	mochila.push(prueba);  
}
console.log(mochila);

//document.getElementById("demo").innerHTML = text;
//console.log(mochila);

// ==== SCRIPT BTN FLECHA y ACTIVADOR DE LA ANIMACION
//var inter = false;

var anchito1 = 3300;
var anchito2 = 3000;
var medida = "";


var getBody = document.querySelector('#starter');

window.addEventListener('scroll', alto);

function alto(){
	medida = window.pageYOffset;
	/*
	if (medida > 333){
		document.querySelector('#arriba').style.display = 'block';
	}else{
		document.querySelector('#arriba').style.display = 'none';
	}
	*/
	console.log(medida);

	if (medida > anchito1){
			//console.log('medida mas de: '+anchito1);
			playBodegon();
			inter = true;
	}
 if (medida < anchito2){
			//console.log('medida menos que: '+anchito2);
			playInitial();
	}
}

/*-
function refresh(){
	console.log('refresh');
	location.reload();
}
*/

// ======================== QUERYS JS ANIMACION

function ajustar1500(parametro1500) {
  if (parametro1500.matches) { // If media query matches

  		var anchito1 = 4400;
		var anchito2 = 4000;
  		//console.log('anchito1: '+anchito1);
  		document.querySelector('#ciudad').src ='assets/rsc/img/bodegon/landscape1.png';
  }
}

var parametro1500 = window.matchMedia("(min-width: 1500px)")
ajustar1500(parametro1500) // Call listener function at run time
parametro1500.addListener(ajustar1500) // Attach listener function on state changes


// =========================================================== QUERYS max-width 1150px;

function ajustar1150(parametro1150) {

  if (parametro1150.matches) { // If media query matches

  		//alert('entra');
  		anchito1 = 4300;
  		anchito2 = 4000;
  		//console.log('anchito1: '+anchito1);
  		document.querySelector('#ciudad').src ='assets/rsc/img/bodegon/landscape1050.png';
  }
}

var parametro1150 = window.matchMedia("(max-width: 1150px)")
ajustar1150(parametro1150) // Call listener function at run time
parametro1150.addListener(ajustar1150) // Attach listener function on state changes


// =========================================================== QUERYS max-width 900px;

function ajustar900(parametro) {
  if (parametro.matches) { // If media query matches
  		//alert('entra');
  		anchito1 = 4200;
  		anchito2 = 3900;
  		//console.log('anchito1: '+anchito1); 
  		document.querySelector('#ciudad').src ='assets/rsc/img/bodegon/landscapeMovil.png';  
  }
}

var parametro = window.matchMedia("(max-width: 900px)")
ajustar900(parametro) // Call listener function at run time
parametro.addListener(ajustar900) // Attach listener function on state changes


// =========================================================== QUERYS max-width 530px;
//counta530 = 1;
function ajustar530(parametro530) {
  if (parametro530.matches) { // If media query matches
 	
  		//alert('entra');

  		anchito1 = 3200;
  		anchito2 = 2900;
  		//console.log('anchito1: '+anchito1);	
  		document.querySelector('#ciudad').src ='assets/rsc/img/bodegon/landscapeMovil.png';
  }

}

var parametro370 = window.matchMedia("(max-width: 530px)")

ajustar370(parametro370) // Call listener function at run time
parametro370.addListener(ajustar370) // Attach listener function on state changes

function ajustar370(parametro370) {
  if (parametro370.matches) { // If media query matches
 	
  		//alert('entra');

  		anchito1 = 3150;
  		anchito2 = 2800;
  		//console.log('anchito1: '+anchito1);	
  		document.querySelector('#ciudad').src ='assets/rsc/img/bodegon/landscapeMovil.png';
  }

}

var parametro370 = window.matchMedia("(max-width: 370px)")

ajustar370(parametro370) // Call listener function at run time
parametro370.addListener(ajustar370) // Attach listener function on state changes

