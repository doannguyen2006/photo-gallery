/*Name this external file gallery.js*/
function upDate(previewPic){
	let source = previewPic.src;
	let altText = previewPic.alt;
	
	document.querySelector('#image').style.backgroundImage = "url('" + source + "')";
	document.querySelector('#image').innerHTML = altText;
}

function unDo(){
	document.querySelector('#image').style.backgroundImage = "url('')";
	document.querySelector('#image').innerHTML = "Hover over an image below to display here.";
}