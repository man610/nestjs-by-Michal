import { AutoMap } from '@automapper/classes';

export class CartItemDto {
  @AutoMap()
  name: string;
  @AutoMap()
  price: number;
  @AutoMap()
  quantity: number;

  @AutoMap()
  get total(): number {
    return this.price * this.quantity;
  }
}
