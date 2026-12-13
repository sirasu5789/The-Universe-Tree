addLayer("a", {
    name: "Atomic", // This is optional, only used in a few places, If absent it just uses the layer id.
    symbol: "A", // This appears on the layer's node. Default is the id with the first letter capitalized
    position: 0, // Horizontal position within a row. By default it uses the layer id and sorts in alphabetical order
    startData() { return {
        unlocked: true,
		points: new Decimal(0),
    }},
    color: "#FF0000",
    nodeStyle() {
        return {
            "background": "radial-gradient(circle, #2A0812 0%, #0D0408 100%)",
            "box-shadow": "0 0 18px #FF0000, inset 0 0 15px rgba(255, 42, 85, 0.5)",
            "border": "3px solid #FF0000",
            "color": "#FF0000",
            "text-shadow": "0 0 10px #FF0000"
        }
    },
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
    layerShown(){return true},

    milestones: {
        0: {
            requirementDescription: "10 atomic",
            effectDescription: "Keep your particle gain doubled permanently, and unlock the second row of Atomic upgrades.",
            done() { return player.a.points.gte(10) }
        },
        1: {
            requirementDescription: "250 atomic",
            effectDescription: "Gain 10% of your pending atomic gain every second.",
            done() { return player.a.points.gte(250) },
            unlocked() { return hasMilestone('a', 0) }
        },
    },
        gainMult() {
        let mult = new Decimal(1)
        if (hasUpgrade('a', 14)) mult = mult.times(upgradeEffect('a', 14))
        if (hasUpgrade('a', 21)) mult = mult.times(2)
        if (hasUpgrade('a', 23)) mult = mult.times(upgradeEffect('a', 23))
        return mult
    },


    passiveGeneration() {
        if (hasMilestone('a', 1)) return 0.1
        return 0
    },

    upgrades: {
        11: {
            title: "Quantum Fluctuation",
            description: "Double your particle generation.",
            cost: new Decimal(1),
        },
        12: {
            title: "Subatomic Cohesion",
            description: "Atomic boosts particle generation.",
            cost: new Decimal(2),
            effect() {
                return player[this.layer].points.add(1).pow(0.45)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id)) + "x" },
            unlocked() { return hasUpgrade('a', 11) },
        },
        13: {
            title: "Nucleon Binding",
            description: "Triple your particle generation.",
            cost: new Decimal(4),
            unlocked() { return hasUpgrade('a', 12) },
        },
        14: {
            title: "Electron Capture",
            description: "Particles boost atomic gain.",
            cost: new Decimal(7),
            effect() {
                return player.points.times(1000).add(1).pow(0.25)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id)) + "x" },
            unlocked() { return hasUpgrade('a', 13) },
        },
        21: {
            title: "Isotope Stability",
            description: "Double your atomic gain.",
            cost: new Decimal(15),
            unlocked() { return hasMilestone('a', 0) },
        },
        22: {
            title: "Valence Shell",
            description: "Boost particle generation based on bought Atomic upgrades.",
            cost: new Decimal(35),
            effect() {
                return Decimal.pow(1.4, player.a.upgrades.length)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id)) + "x" },
            unlocked() { return hasUpgrade('a', 21) },
        },
        23: {
            title: "Covalent Potential",
            description: "Atomic boosts its own gain.",
            cost: new Decimal(80),
            effect() {
                return player[this.layer].points.add(1).pow(0.2)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id)) + "x" },
            unlocked() { return hasUpgrade('a', 22) },
        },
        24: {
            title: "Molecular Threshold",
            description: "Raise particle generation to the ^1.08 power.",
            cost: new Decimal(200),
            unlocked() { return hasUpgrade('a', 23) },
        },
    },
    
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
            description: "...",
            cost: new Decimal(1),
        },
        66: {
            title: "the end",
            description: "The END is near.",
            cost: new Decimal("6.66e66"),
        },
    },

})
addLayer("e", {
    name: "endgame", // This is optional, only used in a few places, If absent it just uses the layer id.
    symbol: "✖", // This appears on the layer's node. Default is the id with the first letter capitalized
    position: 0, // Horizontal position within a row. By default it uses the layer id and sorts in alphabetical order
    startData() { return {
        unlocked: false,
		points: new Decimal(0),
    }},
    color: "#666666",
    requires: Decimal.fromComponents(1, 1e100, 1), // Can be a function that takes requirement increases into account
    resource: "Endgame", // Name of prestige currency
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
    },
    upgrades: {
        11: {
            title: "the END OF THE UNIVERSE",
            description: "Lets destroy the universe.",
            cost: new Decimal(1),
        },
    },
})
addLayer("jukebox", {
    name: "Jukebox",
    symbol: "♪",
    row: "side",
    position: 2,
    color: "#FFD700",
    tooltip: "Jukebox (BGM Player)",
    layerShown() { return true },
    
    tabFormat: [
        ["display-text", () => `playing: <b style="color:#FFD700">♪ ${getCurrentBGMTitle()}</b>`],
        "blank",
        ["clickable", 10],
        "blank",
        ["clickables", [1, 2, 3]]
    ],

    clickables: {
        10: {
            title: "auto mode",
            display() { return manualTrackId === null ? "current: auto" : "click to return auto" },
            canClick() { return manualTrackId !== null },
            onClick() { manualTrackId = null },
            style: { "height": "50px", "width": "250px" }
        },
        11: {
            title: () => bgmDatabase.title.title,
            display: "Layer 0: Particle",
            unlocked() { return bgmDatabase.title.unlocked() },
            canClick: true,
            onClick() { manualTrackId = "title" },
        },
        12: {
            title: () => bgmDatabase.a.unlocked() ? bgmDatabase.a.title : "???",
            display: "Layer 1: Atomic",
            unlocked() { return true },
            canClick() { return bgmDatabase.a.unlocked() },
            onClick() { manualTrackId = "a" },
        },
        13: {
            title: () => bgmDatabase.b.unlocked() ? bgmDatabase.b.title : "???",
            display: "Layer 2: Molecule",
            unlocked() { return true },
            canClick() { return bgmDatabase.b.unlocked() },
            onClick() { manualTrackId = "b" },
        },
    },
    tabFormat: [
        ["display-text", () => `playing: <b style="color:#FFD700">♪ ${getCurrentBGMTitle()}</b>`],
        "blank",
        ["display-text", () => `
            <div style="display: flex; align-items: center; justify-content: center; gap: 10px;">
                <span>Volume:</span>
                <input type="range" min="0" max="1" step="0.01" value="${bgmVolume}" 
                    oninput="setBGMVolume(this.value)" 
                    style="width: 180px; cursor: pointer;">
                <span id="bgm-vol-label" style="width: 45px; text-align: left;">${Math.round(bgmVolume * 100)}%</span>
            </div>
        `],
        "blank",
        ["clickable", 10],
        "blank",
        ["clickables", [1, 2, 3]]
    ],

})

addLayer("ach", {
    name: "Achievements",
    symbol: "★",
    row: "side",
    position: 1,
    color: "#FFCC00",
    tooltip: "Achievements",
    startData() { return {
        unlocked: true,
        points: new Decimal(0),
        secretPoints: new Decimal(0),
    }},
    achievementPopups: true,
    
    effect() {
        let normalCount = player.ach.achievements.filter(id => Number(id) < 100).length
        return Decimal.pow(1.1, normalCount)
    },
    effectDescription() {
        let normalCount = player.ach.achievements.filter(id => Number(id) < 100).length
        let secretCount = player.ach.achievements.filter(id => Number(id) >= 100).length
        return `(${normalCount} Normal / ${secretCount} Secret)<br>Normal achievements are boosting particle generation by ${format(tmp.ach.effect)}x.`
    },

    achievements: {
        11: {
            name: "From Nothing",
            tooltip: "Perform your first Atomic reset.",
            done() { return player.a.points.gte(1) },
            onComplete() { player.ach.points = player.ach.points.add(1) },
        },
        12: {
            name: "Subatomic Spark",
            tooltip: "Purchase 4 Atomic upgrades.",
            done() { return player.a.upgrades.length >= 4 },
            onComplete() { player.ach.points = player.ach.points.add(1) },
        },
        13: {
            name: "Breaking the Decimal",
            tooltip: "Reach 1.00 particle.<br>Reward: Atomic gain is multiplied by 1.5x.",
            done() { return player.points.gte(1) },
            onComplete() { player.ach.points = player.ach.points.add(1) },
        },
        14: {
            name: "Core Unfolded",
            tooltip: "Unlock both Atomic milestones.",
            done() { return hasMilestone('a', 0) && hasMilestone('a', 1) },
            onComplete() { player.ach.points = player.ach.points.add(1) },
        },
        15: {
            name: "Ready to Bond",
            tooltip: "Purchase all 8 Atomic upgrades.",
            done() { return player.a.upgrades.length >= 8 },
            onComplete() { player.ach.points = player.ach.points.add(1) },
        },
        101: {
            name() { return hasAchievement('ach', 101) ? "Echoes of Creation" : "???" },
            tooltip() { 
                return hasAchievement('ach', 101) 
                    ? "Manually select a track in the Jukebox.<br>Reward: Particle gain is boosted by 1.25x." 
                    : "Listen closely to the universe..." 
            },
            done() { return manualTrackId !== null },
            onComplete() { player.ach.secretPoints = player.ach.secretPoints.add(1) },
            style() {
                if (hasAchievement('ach', 101)) {
                    return {
                        "background": "radial-gradient(circle, #2E1065 0%, #0F0524 100%)",
                        "border": "2px solid #A855F7",
                        "box-shadow": "0 0 12px rgba(168, 85, 247, 0.6)",
                        "color": "#E9D5FF"
                    }
                } else {
                    return {
                        "background": "#120B1E",
                        "border": "2px dashed #4C1D95",
                        "color": "#6B21A8"
                    }
                }
            }
        },
        102: {
            name() { return hasAchievement('ach', 102) ? "Patience of the Void" : "???" },
            tooltip() { 
                return hasAchievement('ach', 102) 
                    ? "Reach 0.0050 particles without performing an Atomic reset.<br>Reward: Start with 0.0002 extra particle/sec." 
                    : "Sometimes, doing nothing is the hardest part." 
            },
            done() { return player.points.gte(0.005) && player.a.points.eq(0) && player.a.upgrades.length === 0 },
            onComplete() { player.ach.secretPoints = player.ach.secretPoints.add(1) },
            style() {
                if (hasAchievement('ach', 102)) {
                    return {
                        "background": "radial-gradient(circle, #2E1065 0%, #0F0524 100%)",
                        "border": "2px solid #A855F7",
                        "box-shadow": "0 0 12px rgba(168, 85, 247, 0.6)",
                        "color": "#E9D5FF"
                    }
                } else {
                    return {
                        "background": "#120B1E",
                        "border": "2px dashed #4C1D95",
                        "color": "#6B21A8"
                    }
                }
            }
        },
    },
    tabFormat: [
        "main-display",
        "blank",
        ["display-text", "<h2 style='color: #FFCC00; text-shadow: 0 0 8px rgba(255,204,0,0.5);'>Normal Achievements</h2>"],
        "blank",
        ["achievements", [1]],
        "blank",
        "h-line",
        "blank",
        ["display-text", "<h2 style='color: #A855F7; text-shadow: 0 0 8px rgba(168,85,247,0.5);'>Secret Achievements</h2>"],
        "blank",
        ["achievements", [10]],
    ],
    layerShown() { return true }
})

