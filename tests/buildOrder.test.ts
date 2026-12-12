import * as Items from '../Parts';
import buildItems from '../buildOrder';
import { expect } from 'chai';

describe('buildOrder', (): void => {
  it("lists every spaceship part once, in the original game's order", (): void => {
    expect(buildItems.map((Item) => Item.name)).to.deep.equal([
      'Structural',
      'Fuel',
      'Propulsion',
      'Habitation',
      'LifeSupport',
      'Power',
    ]);
    expect(new Set(buildItems).size).to.equal(buildItems.length);
    expect(
      Object.values(Items).filter((Item) => !buildItems.includes(Item as never))
    ).to.deep.equal([]);
  });
});
