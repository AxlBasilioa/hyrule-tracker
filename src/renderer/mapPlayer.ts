import type { PlayerState } from '../shared/types';

export type MapPlayerLocation = Pick<PlayerState, 'placeId' | 'mapId'>;

export function mapPlayerLocation(player: PlayerState | undefined | null): MapPlayerLocation | undefined {
  return player ? { placeId: player.placeId, mapId: player.mapId } : undefined;
}

export function sameMapPlayerLocation(a: MapPlayerLocation | undefined, b: MapPlayerLocation | undefined): boolean {
  return a === b || (!!a && !!b && a.placeId === b.placeId && a.mapId === b.mapId);
}
