import type { MinecraftRPCWebSocket } from "../models"
import type { ServerSaveResult, ServerStatusResult, ServerStopResult, ServerSystemMessageResult, SystemMessage } from "../types"

export class ServerMethods {
    private rpc: MinecraftRPCWebSocket

    constructor(rpc: MinecraftRPCWebSocket) {
        this.rpc = rpc
    }

    async status(): Promise<ServerStatusResult> {
        return this.rpc.call("minecraft:server/status")
    }

    async save(flush: boolean = false): Promise<ServerSaveResult> {
        return this.rpc.call("minecraft:server/save", { flush })
    }

    async stop(): Promise<ServerStopResult> {
        return this.rpc.call("minecraft:server/stop")
    }

    async systemMessage(message: SystemMessage): Promise<ServerSystemMessageResult> {
        return this.rpc.call("minecraft:server/system_message")
    }
}