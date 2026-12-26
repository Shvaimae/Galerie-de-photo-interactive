/*Name this external file gallery.js*/

function upDate(previewPic){
 console.log("Evénement déclenché ");
 console.log("Alt :",previewPic.alt);
 console.log("Src :",previewPic.src);
 document.getElementById("image").style.backgroundImage = "url('" + previewPic.src +"')";
 document.getElementById("image").innerHTML = previewPic.alt;
  
	}

	function unDo(){
document.getElementById("image").style.backgroundImage = "url('')";
document.getElementById("image").innerHTML = " Hover over an image below to display here.";
		
	}