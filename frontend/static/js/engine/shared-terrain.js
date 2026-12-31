// Bộ nền đất, hố đất, bờ sông dùng chung MỌI chương (TERRAIN-01, TERRAIN-02). `setLevel` trộn
// `tiles` này vào dưới CHAPTER.tiles / LEVEL.tiles nên chương không phải khai báo;
// muốn khác thì ghi đè từng khoá trong `tiles` của chương hoặc màn.

const pit = {
  back: 'PROP_PIT_BACK', floor: 'PROP_PIT_FLOOR', left: 'PROP_PIT_EDGE_LEFT', right: 'PROP_PIT_EDGE_RIGHT', rocks: 'PROP_PIT_ROCKS'
};
const riverBank = { left: 'PROP_RIVER_BANK_LEFT', right: 'PROP_RIVER_BANK_RIGHT', back: 'PROP_PIT_BACK' };
const soil = 'TILESET_GROUND_SOIL';
const top = 'TILESET_GROUND_TOP';

export const SHARED_TERRAIN = {
  tiles: { soil, top, waterDeep: '#0b3a4a', pit, riverBank },
  props: [...new Set([...Object.values(pit), ...Object.values(riverBank)])]
};
SHARED_TERRAIN.maps = [{
  root: '/static/assets/images/shared/maps-32bit/', manifest: 'maps_shared.json', ids: [...SHARED_TERRAIN.props, soil, top]
}];
