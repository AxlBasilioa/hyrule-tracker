import { describe, expect, it } from 'vitest';
import type { PlayerState } from '../src/shared/types';
import { mapPlayerLocation, sameMapPlayerLocation } from '../src/renderer/mapPlayer';

const player: PlayerState = {
  source: 'live',
  placeId: 'fuego',
  mapId: '1F',
  at: { x: 0.2, y: 0.4 },
  world: { x: 0.3, y: 0.5 },
  yaw: 45,
  pos: { x: 10, y: 20, z: 30 },
  scene: 'FireTemple',
};

describe('map player context', () => {
  it('does not invalidate the map when Link moves or turns on the same floor', () => {
    const moved: PlayerState = {
      ...player,
      at: { x: 0.6, y: 0.7 },
      world: { x: 0.7, y: 0.8 },
      yaw: 120,
      pos: { x: 40, y: 50, z: 60 },
    };

    expect(sameMapPlayerLocation(mapPlayerLocation(player), mapPlayerLocation(moved))).toBe(true);
  });

  it('invalidates the map when Link changes region or floor', () => {
    expect(sameMapPlayerLocation(mapPlayerLocation(player), mapPlayerLocation({ ...player, placeId: 'agua' }))).toBe(false);
    expect(sameMapPlayerLocation(mapPlayerLocation(player), mapPlayerLocation({ ...player, mapId: '2F' }))).toBe(false);
  });

  it('clears the map location when player tracking disappears', () => {
    expect(sameMapPlayerLocation(mapPlayerLocation(player), mapPlayerLocation(undefined))).toBe(false);
    expect(sameMapPlayerLocation(mapPlayerLocation(undefined), mapPlayerLocation(undefined))).toBe(true);
  });
});
