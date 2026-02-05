 type Point={ 
x:number; 
y:number; 
}; 
function printCoord(pt:Point){ 
console.log("The coordinate's x value is " + pt.x); 
console.log("The coordinate's y value is " + pt.y); 
} 
printCoord({ x:45, y:65 }); 
