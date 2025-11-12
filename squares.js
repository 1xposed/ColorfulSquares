window.onload=function(){
    var squarearea = this.document.getElementbyId("squarearea");

    var squareCount = parseInt(Math.random()*21)+30

    var newSquare = this.document.createElement('div');
    newSquare.className="square";
    squarearea.appendChild(newSquare);
}
