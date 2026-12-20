"use strict"

const tGameConfig = {
    "board": {
        "layers": {
            "layer1": {
                "fields": `AAA
                AAA
                AAA`
                },
            "layer2": {
                "fields": `AAA
                AAA
                AAA`
                }
            },
        "fieldtypes": {
            "A": {
                "type": "field",
                "name": "Field A",
                "player": "allowed",
                "wall": "neighbor"}
        }
    },
    "players":
    {
        "number": 2
    }
};

class cGameBoard {
    constructor(tmpGameBoardConfig = null, name = null, boardID = null) {
        this.name = ((name == null) ? "Board" : name);
        this.boardID = ((boardID == null) ? crypto.randomUUID() : boardID);
        this.gameBoard = ((tmpGameBoardConfig == null) ? tGameConfig.board : tmpGameBoardConfig);
        this.board = new Map();
        this.aFieldTypes = Object.keys(this.gameBoard.fieldtypes); // Creates an Array of FieldTypes
        this.fieldTypes = this.gameBoard.fieldtypes;
    }

    getFieldType(x=0,y=0,layer=null)
    {
        const aRows = "";
    }

    initBoardLayers(oLayer = null)
    {
        // This function maps the layer
        const oTmpLayer = ((oLayer == null) ? this.gameBoard.layers : oLayer);
        for (const [layerName, layerData] of Object.entries(oTmpLayer)) {
            const layerMap = new Map();
            const rows = layerData.fields
                .trim()
                .split(/\r?\n/)
                .map(row => row.trim());

            rows.forEach((row, y) => {
                [...row].forEach((type, x) => {
                    layerMap.set([x,y], this.fieldTypes[type]);
                });
            });
            this.board.set(layerName, layerMap);
        }

        return this.board;
        
    }

}

class cGameCard {
    constructor(name = null, cardID = null) {
        this.name = ((name == null) ? "Card" : name);
        this.cardID = ((cardID == null) ? crypto.randomUUID() : cardID);
        this.innerText = null;
    }
}

class cGamePlayer {
    constructor(name = null, playerID = null) {
        this.name = ((name == null) ? "Player 🕹️" : name);
        this.playerID = ((playerID == null) ? crypto.randomUUID() : playerID);
    }
    
}

class cGameTemplate {
    constructor(tmpGameBoardConfig = null, gameuuid = "1234-1234") {
		this.name = "Game Template";
		this.category = "Template";
        this.config = ((tmpGameBoardConfig == null) ? tGameConfig : tmpGameBoardConfig);
  	    this.board = ((typeof this.config.board == "object") ? new cGameBoard(this.config.board) : new cGameBoard()); // Map of cGameBoards elements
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

//myGame = new cGameTemplate();