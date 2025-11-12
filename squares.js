window.onload=function(){
    var squarearea = this.document.getElementbyId("squarearea");

    var squareCount = parseInt(Math.random()*21)+30

    for (let i = 0; i < squareCount; i++){
    var newSquare = this.document.createElement('div');
    newSquare.className="square";
    newSquare.style.left = parseInt(Math.random)*651+"px";
    newSquare.style.top = parseInt(Math.random)*251+"px";
    squarearea.appendChild(newSquare);
    }
}

