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

export interface ServerStatusDTO {
  started: boolean;
  version: Version;
  players: Player[] | undefined;
}

export interface Message {
  translatable: string;
  translatableParams: string[];
  literal: string;
}

export interface SystemMessage {
  receivingPlayers: Player[];
  overlay: boolean;
  message: Message;
}

export interface ServerStatusResult {
  status: ServerStatus;
}

export interface ServerStatusResultDTO {
  status: ServerStatusDTO;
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

export interface PlayerPayload {
  player: Player;
}

export type AllowlistPayload = Player[];
export type AllowlistSetPayload = Player[];
export type AllowlistAddPayload = Player[];
export type PlayerJoinedPayload = Player[];
export type PlayerLeftPayload = Player[];

export type NotificationParamsMap = {
  "minecraft:notification/server/saved": undefined;
  "minecraft:notification/server/saving": undefined;
  "minecraft:notification/players/joined": PlayerJoinedPayload;
  "minecraft:notification/players/left": PlayerLeftPayload;
};

export type MethodMap = {
  "minecraft:server/status": ServerStatusDTO;
  "minecraft:server/save": ServerSaveResult;
  "minecraft:server/stop": ServerStopResult;
  "minecraft:server/system_message": ServerSystemMessageResult;
  "minecraft:allowlist": AllowlistPayload;
  "minecraft:allowlist/set": AllowlistSetPayload;
  "minecraft:allowlist/add": AllowlistAddPayload;
  "minecraft:players": PlayersRootResult;
  "minecraft:players/kick": PlayersKickedResult;
  "minecraft:serversettings/motd": string;
  "minecraft:serversettings/motd/set": string;
  "minecraft:serversettings/max_players": number;
  "minecraft:serversettings/max_players/set": number;
  "minecraft:serversettings/use_allowlist": boolean;
  "minecraft:serversettings/use_allowlist/set": boolean;
};
