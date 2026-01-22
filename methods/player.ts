import type { MinecraftRPCWebSocket } from "../models"
import type {  KickPlayer } from "../types"

export type PlayersMethods = ReturnType<typeof makePlayersMethods>

export function makePlayersMethods(rpc: MinecraftRPCWebSocket) {
    const playersClosure = async function () {
        return rpc.call("minecraft:players")
    }

    playersClosure['kick'] = async function (players: KickPlayer[]) {
        return rpc.call("minecraft:players/kick")
    }

    return playersClosure
}
