import { getDB } from "../db/mongo"
import bcrypt from "bcryptjs";
import { trainer_col } from "../utils";
import { ObjectId } from "mongodb";
import { trainer } from "../types/user";

export const createTrainer = async (name: string, password: string) => {
    const db = getDB()
    const encriptacion = await bcrypt.hash(password, 10)
    const nameNormalized = name.toLowerCase()

    const repName = await db.collection<trainer>(trainer_col).findOne({name: nameNormalized})
    if (repName) throw new Error("Nombre de entrenador ya existente.")   

    const user = await db.collection<trainer>(trainer_col).insertOne({
        _id: new ObjectId(),
        name: nameNormalized,
        password: encriptacion,
        pokemons: []
    })

    return user.insertedId.toString()
}

export const validateUser = async (name: string, password: string) => {
    const db = getDB()
    const nameNormalized = name.toLowerCase()
    const user = await db.collection<trainer>(trainer_col).findOne({name: nameNormalized})
    if (!user) throw new Error("Nombre incorrecto")

    const passwordCorrect = await bcrypt.compare(password, user.password)
    if(!passwordCorrect) throw new Error("Contraseña incorrecta")

    return user._id.toString()
}