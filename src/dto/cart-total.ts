import { AutoMap } from '@automapper/classes';

export class CartTotal {
  @AutoMap()
  id: string;

  @AutoMap()
  name: string;

  @AutoMap()
  total: number;
}
