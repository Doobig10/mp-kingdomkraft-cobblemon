ServerEvents.recipes(event => {

    event.shaped(
        Item.of("minecraft:bookshelf", 1),
        [
            "PPP",
            "BBB",
            "PPP"
        ],
        {
            P: "#minecraft:planks",
            B: "minecraft:book"
        }
    )

})