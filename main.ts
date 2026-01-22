import { WebSocket } from 'ws'
import { MinecraftRPCWebSocket } from './models';
import { ServerMethods } from './methods/server';
import { makeAllowlistMethods, type AllowlistMethods } from './methods/allowlist';
import { makePlayersMethods, type PlayersMethods } from './methods/player';
import type { NotificationParamsMap } from './types';

class MinecraftServerManagementMethods {
    rpc: MinecraftRPCWebSocket
    server: ServerMethods;
    allowlist: AllowlistMethods;
    players: PlayersMethods;

    constructor(rpc: MinecraftRPCWebSocket) {
        this.rpc = rpc
        this.server = new ServerMethods(this.rpc)
        this.allowlist = makeAllowlistMethods(this.rpc)
        this.players = makePlayersMethods(this.rpc)
    }
}

class OpenedMinecraftServerManagementWebSocket {
    rpc: MinecraftRPCWebSocket
    methods: MinecraftServerManagementMethods

    constructor(ws: WebSocket) {
        this.rpc = new MinecraftRPCWebSocket(ws)

        this.methods = new MinecraftServerManagementMethods(this.rpc);
    }

    on<T extends keyof NotificationParamsMap>(method: T, callback: (param: NotificationParamsMap[T]) => void) {
        this.rpc.on(method, callback)
    }

    close() {
        this.rpc.close()
    }
}

export class MinecraftWebSocketUnconnected {
    url: string;
    origin: string;
    token: string;

    constructor(url: string, origin: string, token: string) {
        this.url = url;
        this.origin = origin;
        this.token = token;
    }

    async open(): Promise<OpenedMinecraftServerManagementWebSocket> {
        return new Promise((resolve, _reject) => {
            const ws = new WebSocket(this.url, {
                origin: this.origin,
                headers: {
                    authorization: `Bearer ${this.token}`
                }
            })

            ws.on('open', () => {
                resolve(new OpenedMinecraftServerManagementWebSocket(ws))
            })
        })
    }
}