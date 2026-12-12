"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildItems = void 0;
const Parts_1 = require("./Parts");
/**
 * The spaceship's parts, in the original's order (civd `GAME.C` `improvements` 22-24): SS Structural, then the
 * components (Fuel, Propulsion), then the modules (Habitation, Life Support, Solar Panel). A city's build list keeps
 * this order.
 */
exports.buildItems = [
    Parts_1.Structural,
    Parts_1.Fuel,
    Parts_1.Propulsion,
    Parts_1.Habitation,
    Parts_1.LifeSupport,
    Parts_1.Power,
];
exports.default = exports.buildItems;
//# sourceMappingURL=buildOrder.js.map