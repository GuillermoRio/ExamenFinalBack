import { ObjectId } from "mongodb";
import { getDB } from "../db/mongo";
import { Pokemon } from "../types/pokemon";
import { pokemons_col, pokemonsOwned_col, trainer_col } from "../utils";
import { error } from "console";
import { OwnedPokemon } from "../types/ownedpokemon";
import { trainer } from "../types/user";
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
    
    export const createPok = async (name: string,description: string,height: number, weight: number, types: [PokemonType]) => {
    const db = getDB()
    if ((await db.collection<Pokemon>(pokemons_col).findOne({name: name}))) throw new Error ("Pokemon con ese nombre ya creadp.")

    const newPok: Pokemon = {
        _id: new ObjectId(),
        name,
        description,
        height,
        weight,
        types
    }
    if (types.length > 2 || types.length < 1) throw new Error("1 type como minimo 2 como maximo Crack")
    await db.collection<Pokemon>(pokemons_col).insertOne(newPok)
    return newPok
}

export const getPokemons = async (page?: number, size?: number) => {
    const db = getDB();
    page = page || 1;
    size = size || 10;
    return await db.collection<Pokemon>(pokemons_col).find().skip((page - 1) * size).limit(size).toArray();
};

export const getPokemonbyId = async (id: string) => {
    const db = getDB();
    const pok = await db.collection<Pokemon>(pokemons_col).findOne({_id: new ObjectId(id)});
    if (!pok)return new Error(`El id ${id} no tiene pokemon asignado.`)
    return pok
};

export const capturaPok = async (pokemonId: string, nickname: string) => {
    const db = getDB()
    const pokID = new ObjectId(pokemonId)
    const pok = await db.collection<Pokemon>(pokemons_col).findOne(pokID);
    if (!pok)return new Error(`El id ${pokID} no tiene pokemon asignado.`)
    const attack = Math.floor(Math.random() * 100) + 1
    const defense = Math.floor(Math.random() * 100) + 1
    const speed = Math.floor(Math.random() * 100) + 1
    const special = Math.floor(Math.random() * 100) + 1
    const level = Math.floor(Math.random() * 100) + 1
    const _id = new ObjectId()
    const OwnedPok: OwnedPokemon = {
        _id,
        pokemon: pokID,
        nickname,
        attack,
        defense,
        speed,
        special,
        level
    }

    await db.collection<OwnedPokemon>(pokemonsOwned_col).insertOne(OwnedPok)
    const result = {
        _id,
        pokemon: getPokemonbyId(pokID.toString()),
        nickname,
        attack,
        defense,
        speed,
        special,
        level
    }

    return result
}