var squareCount = 0;
var display;

window.onload=function(){
    
    var add = document.getElementById("add");
    add.onclick = addSquare;
    squareCount = parseInt(Math.random()* 1000)+30;

    for (let i = 0; i < squareCount; i++){
        addSquare();
    }


    display = document.getElementById("squareDisplay");
    display.innerHTML = squareCount;

    var change = document.getElementById("colors");
    change.onclick = changeColors;
}

function getRandomColor(){
    var possibilities = "0123456789ABCDEF";
    var result="#";
    for(var i = 0; i < 6; i++){
        result+=possibilities.charAt(parseInt(Math.random()*possibilities.length));
    }
    return result;
}

function addSquare(){
    var squarearea = document.getElementById("squarearea");
    var newSquare = document.createElement('div');
    newSquare.className="square";
    newSquare.style.left = parseInt(Math.random()*651)+"px";
    newSquare.style.top = parseInt(Math.random()*251)+"px";
    newSquare.style.backgroundColor=getRandomColor();
   

     newSquare.onclick = function () {

        if (!this.clicked) {
            this.style.zIndex = 9999;
            this.clicked = true;
        }
        
        else {
            this.remove();
            squareCount--;
            display.innerHTML = squareCount;
            
        }




    };

    squarearea.appendChild(newSquare);
    
}

function changeColors() {

    var allSquares = document.getElementsByClassName("square");

    for (var i = 0; i < allSquares.length; i++) {

    allSquares[i].style.backgroundColor = getRandomColor();


    }
}

