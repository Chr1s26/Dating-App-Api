import { Body, Controller, Delete, Get, HttpCode, HttpException, HttpStatus, NotFoundException, Param, ParseUUIDPipe, Post, Put, Query, UseGuards, ValidationPipe } from '@nestjs/common';
import { CreateProfileDto } from './dto/create-profile.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { ProfilesService } from './profiles.service';
import type { UUID } from 'crypto';
import { ProfilesGuard } from './profiles.guard';

@Controller('profiles')
export class ProfilesController {

    constructor(private profileService: ProfilesService){}

    @Get()
    findAll(){
        return this.profileService.findAll();
    }

    @Get(':id')
    findOne(@Param('id', ParseUUIDPipe) id: UUID){
        try{
            return this.profileService.findOne(id);
        }catch(error){
            throw new NotFoundException(error.message)
        }
        // throw new HttpException('Not Found', HttpStatus.NOT_FOUND);
        // throw new NotFoundException();
    }

    @Post()
    create(@Body(new ValidationPipe()) createProfileDto: CreateProfileDto){
        return this.profileService.create(createProfileDto);
    }

    @Put(':id')
    update(@Param('id', ParseUUIDPipe) id: UUID, @Body(new ValidationPipe()) updateProfileDto: UpdateProfileDto){
        return this.profileService.update(id,updateProfileDto);
    }

    @Delete(':id')
    @UseGuards(ProfilesGuard)
    @HttpCode(HttpStatus.NO_CONTENT)
    delete(@Param('id', ParseUUIDPipe) id: UUID){
        this.profileService.delete(id);
    }
}
