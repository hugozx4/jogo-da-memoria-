class cardManeger{
    //atributos
    flippedCards = new Set();
    urlFactory;


constructor(factory){
    this.urlFactory = factory; 
}

gen(heroNumber){
    let template = document.getElementById("cardTemplate");
    let clone = template.content.cloneNode(true);

    clone.children[0].addEventistener('Click',
        event => this.onClick(event)
    );


    return clone;
}


    onClick(event){}


    flip(cardNode){}

    unflip(cardNode){}

    disable(cardNode){}



    unFlip(cardNode){
    cardNode.children[0].classList.remove('selected');
}

    flip(cardNode){
        cardNode.children[0].classList.remove('selected');
        this.flippedCards.add(cardnode);
    }

    disable(cardNode){
        cardNode.children[0].classList.remove('matched');
        this.unFlip(cardNode);
    }

    onClick(event){
        this.flip(event.target);

    }

        
    }





