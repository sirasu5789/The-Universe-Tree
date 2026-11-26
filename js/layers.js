addLayer("a", {
    name: "Atomic", // This is optional, only used in a few places, If absent it just uses the layer id.
    symbol: "A", // This appears on the layer's node. Default is the id with the first letter capitalized
    position: 0, // Horizontal position within a row. By default it uses the layer id and sorts in alphabetical order
    startData() { return {
        unlocked: true,
		points: new Decimal(0),
    }},
    color: "#FF0000",
    requires: new Decimal(0.001), // Can be a function that takes requirement increases into account
    resource: "atomic", // Name of prestige currency
    baseResource: "points", // Name of resource prestige is based on
    baseAmount() {return player.points}, // Get the current amount of baseResource
    type: "normal", // normal: cost to gain currency depends on amount gained. static: cost depends on how much you already have
    exponent: 0.1, // Prestige currency exponent
    gainMult() { // Calculate the multiplier for main currency from bonuses
        mult = new Decimal(1)
        return mult
    },
    gainExp() { // Calculate the exponent on main currency from bonuses
        return new Decimal(1)
    },
    row: 0, // Row the layer is in on the tree (0 is the first row)
    hotkeys: [
        {key: "a", description: "A: Reset for atomic", onPress(){if (canReset(this.layer)) doReset(this.layer)}},
    ],
    layerShown(){return true}
})
addLayer("c", {
    name: "Code", // This is optional, only used in a few places, If absent it just uses the layer id.
    symbol: "[>_]", // This appears on the layer's node. Default is the id with the first letter capitalized
    position: 0, // Horizontal position within a row. By default it uses the layer id and sorts in alphabetical order
    startData() { return {
        unlocked: false,
		points: new Decimal(0),
    }},
    color: "#009966",
    requires: Decimal.fromComponents(1, 1e15, 1), // Can be a function that takes requirement increases into account
    resource: "code", // Name of prestige currency
    baseResource: "points", // Name of resource prestige is based on
    baseAmount() {return player.points}, // Get the current amount of baseResource
    type: "normal", // normal: cost to gain currency depends on amount gained. static: cost depends on how much you already have
    exponent: 666, // Prestige currency exponent
    gainMult() { // Calculate the multiplier for main currency from bonuses
        mult = new Decimal(1)
        return mult
    },
    gainExp() { // Calculate the exponent on main currency from bonuses
        return new Decimal(1)
    },
    row: 15, // Row the layer is in on the tree (0 is the first row)
    hotkeys: [
        {key: "c", description: "C: Reset for code", onPress(){if (canReset(this.layer)) doReset(this.layer)}},
    ],
    layerShown() {
        return hasUpgrade("o", 11) || player.u.unlocked
    },
    layerShown(){return false},
        nodeStyle() {
        return {
            "background": "repeating-linear-gradient(0deg, rgba(0, 255, 65, 0.15) 0px, rgba(0, 255, 65, 0.15) 2px, #050805 2px, #050805 4px)",
            "color": "#ffffff",
            "text-shadow": "-2px 0 #ff0055, 2px 0 #00ffff",
            "box-shadow": "-3px 0 #ff0055, 3px 0 #00ffff, inset 0 0 10px rgba(0, 255, 65, 0.4)",
            "border": "2px solid #00ff41",
            "border-radius": "12px", 
            "font-family": "'Courier New', Courier, monospace",
            "transform": "skewX(-6deg)" 
        }
    },
    upgrades: {
        11: {
            title: "glitched",
            description: "Its over.",
            cost: new Decimal(1),
        },
        66: {
            title: "the end",
            description: "The END is near.",
            cost: new Decimal("6.66e666"),
        },
    },

})
addLayer("e", {
    name: "???????", // This is optional, only used in a few places, If absent it just uses the layer id.
    symbol: "✖", // This appears on the layer's node. Default is the id with the first letter capitalized
    position: 0, // Horizontal position within a row. By default it uses the layer id and sorts in alphabetical order
    startData() { return {
        unlocked: false,
		points: new Decimal(0),
    }},
    color: "#666666",
    requires: Decimal.fromComponents(1, 1e100, 1), // Can be a function that takes requirement increases into account
    resource: "Unknown", // Name of prestige currency
    baseResource: "Points", // Name of resource prestige is based on
    baseAmount() {return player.points}, // Get the current amount of baseResource
    type: "normal", // normal: cost to gain currency depends on amount gained. static: cost depends on how much you already have
    exponent: 1, // Prestige currency exponent
    
    gainMult() { // Calculate the multiplier for main currency from bonuses
        mult = new Decimal(1)
        return mult
    },
    gainExp() { // Calculate the exponent on main currency from bonuses
        return new Decimal(1)
    },
    row: 16, // Row the layer is in on the tree (0 is the first row)
    hotkeys: [
        {key: "e", description: "E: Reset for ...", onPress(){if (canReset(this.layer)) doReset(this.layer)}},
    ],
    layerShown() {
        return hasUpgrade("c", 66) || player.u.unlocked
    },
    layerShown(){return false},
    nodeStyle: {
        "background-color": "#111111",
        "background-image": "radial-gradient(#ffffff 1px, transparent 0), radial-gradient(#888888 1px, transparent 0)",
        "background-size": "6px 6px",
        "background-position": "0 0, 3px 3px",
        "animation": "staticNoise 0.15s steps(1) infinite",
        "color": "#ffffff",
        "text-shadow": "0 0 4px #000000, 0 0 4px #000000",
        "border-color": "#ffffff"
    }
})
