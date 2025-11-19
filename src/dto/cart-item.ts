import { AutoMap } from '@automapper/classes';
import { Item } from './item';

export class CartItem {
  @AutoMap(() => Item)
  item: Item;
  @AutoMap()
  quantity: number;
}
