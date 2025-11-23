import {
  CamelCaseNamingConvention,
  condition,
  createMap,
  forMember,
  forSelf,
  fromValue,
  ignore,
  mapDefer,
  mapFrom,
  Mapper,
  MappingProfile,
  mapWith,
  mapWithArguments,
  namingConventions,
  nullSubstitution,
  typeConverter,
  undefinedSubstitution,
} from '@automapper/core';
import { AutomapperProfile, InjectMapper } from '@automapper/nestjs';
import { Injectable } from '@nestjs/common';
import { Bio } from 'src/dto/bio';
import { BioDto } from 'src/dto/bio.dto';
import { CartItem } from 'src/dto/cart-item';
import { CartTotal } from 'src/dto/cart-total';
import { CartItemDto } from 'src/dto/cart.dto';
import { Item } from 'src/dto/item';
import { SimpleBioDto } from 'src/dto/simple-bio.dto';
import { User } from 'src/dto/user';
import { UserDto } from 'src/dto/user.dto';
import { taxResolver, taxResolverWithArg } from 'src/helper/resolver';

@Injectable()
export class MapperProfile extends AutomapperProfile {
  constructor(@InjectMapper() mapper: Mapper) {
    super(mapper);
  }

  override get profile() {
    return (mapper: Mapper) => {
      //self
      createMap(
        mapper,
        CartItem,
        CartItemDto,
        forSelf(Item, (s) => s.item),
        namingConventions(new CamelCaseNamingConvention()),
      );
      createMap(
        mapper,
        CartItemDto,
        CartTotal,
        // forMember((d)=>d.total,mapFrom((s)=>s.total))
        // namingConventions(new CamelCaseNamingConvention()),
      );

      createMap(mapper, Bio, SimpleBioDto);
      createMap(
        mapper,
        Bio,
        BioDto,
        //converting types
        typeConverter(Date, String, (d) => d.toDateString()),
        //will Map job.title to jobTitle
        //SnakeCaseNamingConvention() are there like job.title to job_title
        //also we can build custom by implementing NamingConvention from autoMapper
        namingConventions(new CamelCaseNamingConvention()), //must
      );
      createMap(
        mapper,
        User,
        UserDto,
        //map from one key to other one or more key with diff name
        forMember(
          (d) => d.fullName,
          mapFrom((s) => s.firstName + ' ' + s.lastName),
        ),
        //ignore mapping
        forMember((d) => d.ignore, ignore()),

        //conditional
        // forMember(
        //   (d) => d.conditional,
        //   condition((s) => s.isActive),
        // ),

        //with args
        forMember((d) => d.tax, mapWithArguments(taxResolverWithArg)),

        //resolver
        // forMember((d) => d.tax, mapFrom(taxResolver)),

        //raw value
        // forMember((d) => d.constantValue, fromValue('hello')),

        //sub of null
        // forMember((d) => d.constantValue, nullSubstitution('hello i am null')),

        //sub of undefine
        // forMember(
        //   (d) => d.constantValue,
        //   undefinedSubstitution('hello i am undefine '),
        // ),

        forMember(
          (d) => d.bio,
          mapDefer((s) =>
            s.userType === 'A'
              ? mapWith(SimpleBioDto, Bio, (s) => s.bio)
              : mapWith(BioDto, Bio, (s) => s.bio),
          ),
        ),

        // In some cases where nested models do not work automatically, this is to specify the nested Destination of
        // the member as well as the nested Source
      );
    };
  }
}

//for flatten
// -->https://automapperts.netlify.app/docs/fundamentals/auto-flattening
