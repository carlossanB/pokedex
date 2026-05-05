import { Controller, Post, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { PokemonsService } from './pokemon.service';
import { CreatePokemonDto } from './dto/create-pokemon.dto';

@Controller('pokemon')
export class PokemonController {

  constructor(private readonly pokemonService: PokemonsService) {}

  @HttpCode(HttpStatus.OK)
  @Post()
  create(@Body() CreatePokemonDto: CreatePokemonDto) {
    return this.pokemonService.create(CreatePokemonDto);
  }
}