import { AutoMap } from '@automapper/classes';
import { BioDto } from './bio.dto';
import { SimpleBioDto } from './simple-bio.dto';

export class UserDto {
  @AutoMap()
  firstName: string;

  @AutoMap()
  lastName: string;

  @AutoMap()
  fullName: string;

  @AutoMap()
  username: string;

  @AutoMap()
  ignore: string;

  @AutoMap()
  conditional: string;

  @AutoMap()
  tax: number;

  @AutoMap()
  constantValue: string;

  @AutoMap(() => BioDto)
  bio: BioDto;
}
