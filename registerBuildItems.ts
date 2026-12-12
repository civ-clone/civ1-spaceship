import buildItems from './buildOrder';
import { instance as availableBuildItemsRegistryInstance } from '@civ-clone/core-city-build/AvailableCityBuildItemsRegistry';

availableBuildItemsRegistryInstance.register(...buildItems);
