import { BadRequestException, Injectable } from '@nestjs/common';
import { CreatePokemonDto } from './dto/create-pokemon.dto';
import { UpdatePokemonDto } from './dto/update-pokemon.dto';
import { Model } from 'mongoose';
import { Pokemon } from './entities/pokemon.entity';
import { InjectModel } from '@nestjs/mongoose';

@Injectable()
export class PokemonsService {

  constructor(
    @InjectModel(Pokemon.name)
    private readonly pokemonModel: Model<Pokemon>
  ){}

  async create(createPokemonDto: CreatePokemonDto) {
    createPokemonDto.name = createPokemonDto.name.toLocaleLowerCase();
    try {
    const pokemon = await this.pokemonModel.create(createPokemonDto);

    return pokemon;

  } catch (error: any) {

    if ( error.code === 11000) {
      throw new BadRequestException(`Pokemon exists in db ${JSON.stringify( error.keyValue )}`);
    }

    console.log(error);
    throw new BadRequestException(`No se puede crear el pokemon - revise el log`);

  }
}


  findAll() {
    return `This action returns all pokemons`;
  }

  findOne(id: number) {
    return `This action returns a #${id} pokemon`;
  }

  update(id: number, updatePokemonDto: UpdatePokemonDto) {
    return `This action updates a #${id} pokemon`;
  }

  remove(id: number) {
    return `This action removes a #${id} pokemon`;
  }
}

export default PokemonsService;
