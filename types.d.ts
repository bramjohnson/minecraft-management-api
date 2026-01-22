export interface Version {
    protocol: number;
    name: string;
}

export interface Player {
    name: string;
    id: string;
}

export interface KickPlayer {
    player: Player;
    message: Message;
}

export interface ServerStatus {
    started: boolean;
    version: Version;
    players: Player[];
}

export interface Message {
    translatable: string
    translatableParams: string[]
    literal: string
}

export interface SystemMessage {
    receivingPlayers: Player[]
    overlay: boolean
    message: Message
}

export interface ServerStatusResult {
    status: ServerStatus;
}

export interface ServerSaveResult {
    saving: boolean;
}

export interface ServerStopResult {
    stopping: boolean;
}

export interface ServerSystemMessageResult {
    sent: boolean;
}

export interface AllowlistResult {
    allowlist: Player[];
}

export interface PlayersRootResult {
    players: Player[];
}
export interface PlayersKickedResult {
    kicked: Player[];
}

export interface RPCResult<T> {
    jsonrpc: string;
    id?: number;
    method?: string;
    result?: T;
    params?: T;
}

interface PlayerPayload {
    player: Player
}

type NotificationParamsMap = {
    "minecraft:notification/server/saved": undefined,
    "minecraft:notification/server/saving": undefined,
    "minecraft:notification/players/joined": PlayerPayload,
    "minecraft:notification/players/left": PlayerPayload,
}

type MethodMap = {
    "minecraft:server/status": ServerStatusResult,
    "minecraft:server/save": ServerSaveResult,
    "minecraft:server/stop": ServerStopResult,
    "minecraft:server/system_message": ServerSystemMessageResult,
    "minecraft:allowlist": AllowlistResult,
    "minecraft:allowlist/set": AllowlistResult,
    "minecraft:allowlist/add": AllowlistResult,
    "minecraft:players": PlayersRootResult
    "minecraft:players/kick": PlayersKickedResult
}