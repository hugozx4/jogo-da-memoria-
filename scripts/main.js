function urlBuilder(number){}

let card = new cardManeger(urlBuilder);
let Board = new boardManager("board",50,card);



//menu
let menu = document.getElementById('menu');
let select = document.getElementById('numCards');
let start = document.getElementById('start');

//configuring the menu
 for(let i= 4; i<= 10; i+=2){//de 4 ate 10
    let n = i*i // pega i 
    let op = document.createElement('option');

    op.value=n;
    op.innerHTML= n;

    select.appendChild(op);
 };

 //event listeners
 start.addEventListener('click',()=>{
    menu.classList.add('hidden');
    Board.node.classList.remove('hidden');
    Board.fill(select.value);
 })

 start.click();
 
 
