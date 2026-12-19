"use strict"

class cGameBoard {
    constructor(name = null, boardID = null) {
        this.name = ((name == null) ? "Board" : name;
        this.boardID = ((boardID == null) ? crypto.randomUUID() : boeardID);
    }
}

class cGameCard {
    constructor(name = null, cardID = null) {
        this.name = ((name == null) ? "Player " : name;
        this.cardID = ((cardID == null) ? crypto.randomUUID() : cardID);
        this.innerText = null;
    }
}

class cGamePlayer {
    constructor(name = null, playerID = null) {
        this.name = ((name == null) ? "Player " : name;
        this.playerID = ((playerID == null) ? crypto.randomUUID() : playerID);
    }
    
}

class cGameTemplate {
    constructor(gameuuid = "1234-1234") {
		this.name = "Game Template"
		this.category = "Template"
  	    this.board = new Map() // Map of cGameBoards elements
		this.cards = new Map() // Map of cGameCards elements
		this.players = new Set() // Set of cGamePlayer elements
		if (gameuuid != "1234-1234") 
    	{
            // since a uuid has been given, i assume there is a localy saved game. so i will try to load this.
        	try {
                window.localStorage.getItem("Game-"+gameuuid);
            }
            catch (error)
            {
        		throw new Error("Game with UUID not found")    
            }
            //trying to load a new game
		}
    }
}