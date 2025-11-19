import { AutoMap } from '@automapper/classes';

export class Item {
  @AutoMap()
  name: string;
  @AutoMap()
  price: number;
  @AutoMap()
  stock: number;
}
