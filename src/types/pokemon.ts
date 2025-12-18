import { ObjectId } from "mongodb"

enum PokemonType {
        NORMAL,
        FIRE,
        WATER,
        ELECTRIC,
        GRASS,
        ICE,
        FIGHTING,
        POISON,
        GROUND,
        FLYING,
        PSYCHIC,
        BUG,
        ROCK,
        GHOST,
        DRAGON
}

export type Pokemon = {
    _id: ObjectId,
    name: String,
    description: string,
    height: number,
    weight: number,
    types: [PokemonType]
}

