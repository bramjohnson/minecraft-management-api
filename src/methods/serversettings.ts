import type { MinecraftRPCWebSocket } from "../models";

export type ServersettingsMethods = ReturnType<
  typeof makeServersettingsMethods
>;

function makeMOTDMethods(rpc: MinecraftRPCWebSocket) {
  const motdClosure = async function () {
    return rpc.call("minecraft:serversettings/motd");
  };

  motdClosure["set"] = async function (message: string) {
    return rpc.call("minecraft:serversettings/motd/set", { message });
  };

  return motdClosure;
}

function makeMaxPlayersMethods(rpc: MinecraftRPCWebSocket) {
  const maxPlayersClosure = async function () {
    return rpc.call("minecraft:serversettings/max_players");
  };

  maxPlayersClosure["set"] = async function (max: number) {
    return rpc.call("minecraft:serversettings/max_players/set", { max });
  };

  return maxPlayersClosure;
}

function makeUseAllowlistMethods(rpc: MinecraftRPCWebSocket) {
  const useAllowlistMethods = async function () {
    return rpc.call("minecraft:serversettings/use_allowlist");
  };

  useAllowlistMethods["set"] = async function (used: boolean) {
    return rpc.call("minecraft:serversettings/use_allowlist/set", { used });
  };

  return useAllowlistMethods;
}

export function makeServersettingsMethods(rpc: MinecraftRPCWebSocket) {
  const serversettingsClosure = async function () {
    console.log("This method does not have an associated endpoint.");
  };

  serversettingsClosure["motd"] = makeMOTDMethods(rpc);
  serversettingsClosure["max_players"] = makeMaxPlayersMethods(rpc);
  serversettingsClosure["use_allowlist"] = makeUseAllowlistMethods(rpc);

  return serversettingsClosure;
}
