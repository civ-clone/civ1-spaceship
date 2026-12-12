import {
  Fuel,
  Habitation,
  LifeSupport,
  Power,
  Propulsion,
  Structural,
} from './Parts';

/**
 * The spaceship's parts, in the original's order (civd `GAME.C` `improvements` 22-24): SS Structural, then the
 * components (Fuel, Propulsion), then the modules (Habitation, Life Support, Solar Panel). A city's build list keeps
 * this order.
 */
export const buildItems = [
  Structural,
  Fuel,
  Propulsion,
  Habitation,
  LifeSupport,
  Power,
];

export default buildItems;
