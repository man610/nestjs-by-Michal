import { AutoMap } from '@automapper/classes';

export class SimpleBioDto {
  @AutoMap()
  birthday: Date;

  @AutoMap()
  avatarUrl: string;
}
