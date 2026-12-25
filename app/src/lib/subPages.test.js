import { closeDetours } from './subPages';

describe('closeDetours', () => {
  test.each(['water', 'fast', 'facts'])('closes Nutrition → %s when leaving Nutrition', (sub) => {
    const pages = { nutrition: { sub, day: null, gen: 3 } };
    expect(closeDetours(pages, 'today')).toEqual({ nutrition: { sub: null, day: null, gen: 3 } });
  });

  test('closes it when the app goes to the background (no page kept)', () => {
    const pages = { nutrition: { sub: 'water', day: null, gen: 1 } };
    expect(closeDetours(pages).nutrition.sub).toBeNull();
  });

  test('keeps it while Nutrition is the page being shown', () => {
    const pages = { nutrition: { sub: 'fast', day: null, gen: 1 } };
    expect(closeDetours(pages, 'nutrition')).toBe(pages);
  });

  test('leaves other pages and the plain food log alone, returning the same object', () => {
    const pages = { nutrition: { sub: 'food', day: '2026-11-10', gen: 2 }, settings: { sub: 'sync', gen: 1 }, social: { sub: 'chat', gen: 1 } };
    expect(closeDetours(pages, 'today')).toBe(pages);
  });
});
