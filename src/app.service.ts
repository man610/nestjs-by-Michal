import { Mapper } from '@automapper/core';
import { InjectMapper } from '@automapper/nestjs';
import { Injectable } from '@nestjs/common';
import { User } from './dto/user';
import { Bio } from './dto/bio';
import { Job } from './dto/job';
import { UserDto } from './dto/user.dto';
import { Item } from './dto/item';
import { CartItem } from './dto/cart-item';
import { CartItemDto } from './dto/cart.dto';
import { CartTotal } from './dto/cart-total';

@Injectable()
export class AppService {
  constructor(@InjectMapper() private readonly mapper: Mapper) {}
  // getHello(): string {
  //   return 'Hello World!';
  // }
  getUser() {
    const user = new User();
    user.firstName = 'man';
    user.lastName = 'patel';
    user.username = 'man610';
    user.password = '123456';
    user.ignore = 'string to ignore';
    user.conditional = 'this will render on condition on isActive';
    user.isActive = true; //change  this to check conditional
    user.bio = new Bio();
    user.bio.avatarUrl = 'google.com';
    user.bio.birthday = new Date();
    user.bio.job = new Job();
    user.bio.job.title = 'Developer';
    user.bio.job.salary = 99999;
    user.taxSlab = 'A';
    user.userType = 'A';

    const userDto = this.mapper.map(user, User, UserDto, {
      extraArgs: () => ({ percentage: 0.1 }),
    });
    // userDto.ignore = 'value from service ';
    console.log(userDto);
    return userDto;
  }

  getCart() {
    const item: Item = {
      id: 'item1',
      name: 'man',
      price: 22,
      stock: 22,
    };

    const cartItem = new CartItem();
    cartItem.item = item;
    cartItem.quantity = 22;
    cartItem.id = 'cartitem1';

    const cartItemDto = this.mapper.map(cartItem, CartItem, CartItemDto);
    return cartItemDto;
    return this.mapper.map(cartItemDto, CartItemDto, CartTotal);
  }
}
