const UNPAINTED_BALLS = [
    "create_klinks_n_klangs:blank_ball",
    "create_klinks_n_klangs:unpainted_great_ball",
    "create_klinks_n_klangs:unpainted_ultra_ball",
    "create_klinks_n_klangs:unpainted_safari_ball",
    "create_klinks_n_klangs:unpainted_fast_ball",
    "create_klinks_n_klangs:unpainted_level_ball",
    "create_klinks_n_klangs:unpainted_heavy_ball",
    "create_klinks_n_klangs:unpainted_love_ball",
    "create_klinks_n_klangs:unpainted_friend_ball",
    "create_klinks_n_klangs:unpainted_moon_ball",
    "create_klinks_n_klangs:unpainted_sport_ball",
    "create_klinks_n_klangs:unpainted_park_ball",
    "create_klinks_n_klangs:unpainted_net_ball",
    "create_klinks_n_klangs:unpainted_dive_ball",
    "create_klinks_n_klangs:unpainted_nest_ball",
    "create_klinks_n_klangs:unpainted_repeat_ball",
    "create_klinks_n_klangs:unpainted_timer_ball",
    "create_klinks_n_klangs:unpainted_luxury_ball",
    "create_klinks_n_klangs:unpainted_dusk_ball",
    "create_klinks_n_klangs:unpainted_heal_ball",
    "create_klinks_n_klangs:unpainted_quick_ball",
    "create_klinks_n_klangs:unpainted_dream_ball",
    "create_klinks_n_klangs:unpainted_lure_ball"
];

const STENCILS = [
    "create_klinks_n_klangs:great_ball_stencil",
    "create_klinks_n_klangs:ultra_ball_stencil",
    "create_klinks_n_klangs:safari_ball_stencil",
    "create_klinks_n_klangs:fast_ball_stencil",
    "create_klinks_n_klangs:level_ball_stencil",
    "create_klinks_n_klangs:heavy_ball_stencil",
    "create_klinks_n_klangs:love_ball_stencil",
    "create_klinks_n_klangs:friend_ball_stencil",
    "create_klinks_n_klangs:moon_ball_stencil",
    "create_klinks_n_klangs:sport_ball_stencil",
    "create_klinks_n_klangs:park_ball_stencil",
    "create_klinks_n_klangs:net_ball_stencil",
    "create_klinks_n_klangs:dive_ball_stencil",
    "create_klinks_n_klangs:nest_ball_stencil",
    "create_klinks_n_klangs:repeat_ball_stencil",
    "create_klinks_n_klangs:timer_ball_stencil",
    "create_klinks_n_klangs:luxury_ball_stencil",
    "create_klinks_n_klangs:dusk_ball_stencil",
    "create_klinks_n_klangs:heal_ball_stencil",
    "create_klinks_n_klangs:quick_ball_stencil",
    "create_klinks_n_klangs:dream_ball_stencil",
    "create_klinks_n_klangs:lure_ball_stencil"
]

const PAINT = [
    "create_klinks_n_klangs:black_paint",
    "create_klinks_n_klangs:white_paint",
    "create_klinks_n_klangs:pink_paint",
    "create_klinks_n_klangs:blue_paint",
    "create_klinks_n_klangs:green_paint",
    "create_klinks_n_klangs:yellow_paint",
    "create_klinks_n_klangs:red_paint",
]

ServerEvents.recipes(event => {

    event.remove({ mod: "create_klinks_n_klangs", output: "create_klinks_n_klangs:washed_apricorn" })
    event.remove({ mod: "create_klinks_n_klangs", input: "create_klinks_n_klangs:washed_apricorn" })

    event.remove({ mod: "create_klinks_n_klangs", output: "create_klinks_n_klangs:ball_base" })
    event.remove({ mod: "create_klinks_n_klangs", input: "create_klinks_n_klangs:ball_base" })

    event.remove({ mod: "create_klinks_n_klangs", output: "create_klinks_n_klangs:ball_lid" })
    event.remove({ mod: "create_klinks_n_klangs", input: "create_klinks_n_klangs:ball_lid" })

    event.remove({ mod: "create_klinks_n_klangs", output: "create_klinks_n_klangs:poke_ball_button" })
    event.remove({ mod: "create_klinks_n_klangs", input: "create_klinks_n_klangs:poke_ball_button" })


    for (const ball of UNPAINTED_BALLS) {
        event.remove({ mod: "create_klinks_n_klangs", output: ball })
        event.remove({ mod: "create_klinks_n_klangs", input: ball })
    }

    for (const stencil of STENCILS) {
        event.remove({ mod: "create_klinks_n_klangs", output: stencil })
        event.remove({ mod: "create_klinks_n_klangs", input: stencil })
    }

    for (const paint of PAINT) {
        event.remove({ mod: "create_klinks_n_klangs", output: paint })
        event.remove({ mod: "create_klinks_n_klangs", input: paint })

        event.remove({ mod: "create_klinks_n_klangs", output: `${paint}_bucket` })
        event.remove({ mod: "create_klinks_n_klangs", input: `${paint}_bucket` })
    }

});

RecipeViewerEvents.removeEntries('item', event => {

    event.remove('create_klinks_n_klangs:washed_apricorn')
    event.remove('create_klinks_n_klangs:unfinished_ball')
    event.remove('create_klinks_n_klangs:ball_base')
    event.remove('create_klinks_n_klangs:ball_lid')
    event.remove('create_klinks_n_klangs:poke_ball_button')

    for (const ball of UNPAINTED_BALLS) {
        event.remove(ball)
    }

    for (const stencil of STENCILS) {
        event.remove(stencil)
    }

    for (const paint of PAINT) {
        event.remove(`${paint}_bucket`)
    }

});

RecipeViewerEvents.removeEntries('fluid', event => {

    for (const paint of PAINT) {
        event.remove(paint)
    }

});
