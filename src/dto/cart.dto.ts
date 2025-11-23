import { AutoMap } from '@automapper/classes';

export class CartItemDto {
  @AutoMap()
  id: string;
  @AutoMap()
  name: string;
  @AutoMap()
  price: number;
  @AutoMap()
  quantity: number;
  @AutoMap()
  itemId: string;

  @AutoMap()
  get total(): number {
    return this.price * this.quantity;
  }
}
