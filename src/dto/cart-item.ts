import { AutoMap } from '@automapper/classes';
import { Item } from './item';

export class CartItem {
  @AutoMap()
  id: string;
  @AutoMap(() => Item)
  item: Item;
  @AutoMap()
  quantity: number;
}
