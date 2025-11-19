import { AutoMap } from '@automapper/classes';
import { Bio } from './bio';

export class User {
  @AutoMap()
  firstName: string;

  @AutoMap()
  lastName: string;

  @AutoMap()
  username: string;

  password: string; // <- we purposely left this one out because we don't want to map "password"

  @AutoMap()
  ignore: string;

  @AutoMap()
  conditional: string;

  @AutoMap()
  isActive: boolean;

  @AutoMap()
  taxSlab: string;

  @AutoMap()
  userType: string;

  @AutoMap(() => Bio)
  bio: Bio;
}
