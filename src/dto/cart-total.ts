import { AutoMap } from '@automapper/classes';

export class CartTotal {
  @AutoMap()
  name: string;

  @AutoMap()
  total: number;
}
