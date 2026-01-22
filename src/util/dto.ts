import type {
  ServerStatus,
  ServerStatusDTO,
  ServerStatusResult,
  ServerStatusResultDTO,
} from "../types";

export function serverStatusResultFromDTO(
  src: ServerStatusResultDTO,
): ServerStatusResult {
  console.log(src);
  return {
    status: serverStatusFromDTO(src.status),
  };
}

export function serverStatusFromDTO(src: ServerStatusDTO): ServerStatus {
  return {
    started: src.started,
    version: src.version,
    players: src.players || [],
  };
}
