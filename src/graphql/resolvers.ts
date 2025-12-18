import { IResolvers } from "@graphql-tools/utils";
import { createTrainer, validateUser } from "../collections/trainers";
import { signToken } from "../auth";
import { capturaPok, createPok, getPokemonbyId, getPokemons } from "../collections/pokemons";
import { getDB } from "../db/mongo";
import { trainer } from "../types/user";
import { ObjectId } from "mongodb";
import { pokemons_col } from "../utils";

export const resolvers: IResolvers = {
    Mutation: {
        startJourney: async (_,{name, password}) => {
            const trainer =  await createTrainer(name, password)
            return signToken(trainer)
        },
        login: async(_,{name, password}) => {
            const trainer =  await validateUser(name, password)
            return signToken(trainer)
            
        },
        createPokemon: async (_, {name,description,height,weight,types}, {user}) => {
            if (!user) throw new Error("No puedes elegir un entrenador si no tienes cuenta.")
            return createPok(name,description,height,weight,types)
        },
        catchPokemon: async (_, {pokemonId, nickname}, {user}) => {
            if (!user) throw new Error("No puedes elegir un entrenador si no tienes cuenta.")
            return capturaPok(pokemonId,nickname)
        }
           
    },
    Query: {
        pokemon: async (_, {id}) => {
            return await getPokemonbyId(id)
        },
        pokemons: async (_, {page, size}) => {
            return await getPokemons(page, size)
        },
    },
};
