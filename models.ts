import { WebSocket } from 'ws'
import type { MethodMap, NotificationParamsMap, RPCResult as RPCMessage } from './types';

type TypeResolvePair<T extends keyof MethodMap> = {
    type: T,
    resolve: (result: MethodMap[T]) => void,
}

export class MinecraftRPCWebSocket {
    private ws: WebSocket
    private messages: Map<number, TypeResolvePair<keyof MethodMap>>
    private nextID: number;
    private listeners: Map<keyof NotificationParamsMap, ((params: NotificationParamsMap[keyof NotificationParamsMap]) => void)[]>;

    constructor(ws: WebSocket) {
        this.ws = ws;
        this.messages = new Map()
        this.nextID = 0;
        this.listeners = new Map();

        this.ws.on('message', (msg) => {
            const response = JSON.parse(msg.toString()) as RPCMessage<any>;

            if (response.id === undefined) {
                if (response.method !== undefined) {
                    return this.handleNotification(response.method as keyof NotificationParamsMap, response.params)
                } else {
                    console.log("Found a weird guy !", response)
                    return;
                }
            }

            const resolution = this.messages.get(response.id)
            if (resolution === undefined) {
                console.log("AHHHHHHHH: The minecraft management protocol sent a message with an unknown id. Time to panic.")
                return;
            }

            resolution.resolve(response.result)
        })
    }

    private handleNotification<T extends keyof NotificationParamsMap>(method: keyof NotificationParamsMap, params: NotificationParamsMap[T] | undefined) {
        if (!method.startsWith("minecraft:notification")) {
            console.log("AAHHHHHHHH: Received an event from the management protocol that was not prefixed with minecraft:notification")
            return;
        }

        const listeners = this.listeners.get(method);
        if (listeners === undefined) {
            console.log("Method could not be found", method)
            return
        }

        for (const listener of listeners) {
            listener(params)
            return;
        }

        return
    }

    on<T extends keyof NotificationParamsMap>(method: T, callback: (param: NotificationParamsMap[T]) => void) {
        const methodListeners = this.listeners.get(method) || []
        const castedCallback = callback as (param: NotificationParamsMap[keyof NotificationParamsMap]) => void;
        this.listeners.set(method, [...methodListeners, castedCallback])
    }

    close() {
        this.ws.close();
    }

    private useID(): number {
        this.nextID += 1;
        return this.nextID;
    }

    private getPayload(method: string, id: number, params: object | undefined) {
        const payload = {
            jsonrpc: "2.0",
            method,
            id,
        }

        if (params !== undefined) {
            return { ...payload, params }
        }

        return payload
    }

    async call<T extends keyof MethodMap>(method: T, params?: object): Promise<MethodMap[T]> {
        const thisID = this.useID();
        const payload = this.getPayload(method, thisID, params)

        return new Promise((resolve, _reject) => {
            const pair: TypeResolvePair<T> = {
                type: method,
                resolve: resolve
            }

            this.messages.set(thisID, pair as unknown as TypeResolvePair<keyof MethodMap>)
            this.ws.send(JSON.stringify(payload))
        })
    }
}