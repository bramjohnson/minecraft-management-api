import type { MinecraftRPCWebSocket } from "../models"
import type { Player } from "../types"

export type AllowlistMethods = ReturnType<typeof makeAllowlistMethods>

export function makeAllowlistMethods(rpc: MinecraftRPCWebSocket) {
    const allowlistClosure = async function() {
        return rpc.call("minecraft:allowlist")
    }

    allowlistClosure['set'] = async function(players: Player[]) {
        return rpc.call("minecraft:allowlist/set")
    }

    allowlistClosure['add'] = async function(add: Player[]) {
        return rpc.call("minecraft:allowlist/add")
    }

    return allowlistClosure
}