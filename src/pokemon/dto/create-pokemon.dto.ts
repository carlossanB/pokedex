import { IsInt, IsPositive, IsString, Min, MinLength } from "class-validator";



export class CreatePokemonDto {

    
    // isInt, isPositive, main 1
    @IsInt()
    @IsPositive()
    @Min(1)
    no!: number;

    // isString, Minlength 1
    @IsString({message:"El campo debe ser un string"})
    @MinLength(2)
    name!: string;


}
