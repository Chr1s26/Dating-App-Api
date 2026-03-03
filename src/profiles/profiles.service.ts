import { Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { CreateProfileDto } from './dto/create-profile.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { profile } from 'console';

@Injectable()
export class ProfilesService {
    private profiles = [
        {
            id : randomUUID(),
            name : 'Mr Htet',
            description : 'a;ldkfljsadlfdlffflfajsfkdf;adsfkdaj'
        },
        {
            id : randomUUID(),
            name : 'Mr Hsu',
            description : 'a;ldkfljsadlfdlffflfajsfkdf;adsfkdaj'
        },
        {
            id : randomUUID(),
            name : 'Mr Linn',
            description : 'a;ldkfljsadlfdlffflfajsfkdf;adsfkdaj'
        },
    ];

    findAll(){
        return this.profiles;
    }

    findOne(id: string){
        const matchingProfile = this.profiles.find((profile) => profile.id === id);

        if(!matchingProfile){
            throw new Error(`Profile with this id ${id} not found !!!`);
        }

        return matchingProfile;
    }

    create(createProfileDto: CreateProfileDto){
        const createdProfiles = 
        {
            id : randomUUID(),
            ...createProfileDto
        };
        

        this.profiles.push(createdProfiles);
        return createdProfiles;
    }

    update(id: string, updateProfileDto: UpdateProfileDto){
        const matchingProfile = this.profiles.find((profile) => profile.id === id);

        if(!matchingProfile){
            throw new NotFoundException(`Profile with this id ${id} not found !!!`)
        }

        matchingProfile.name = updateProfileDto.name;
        matchingProfile.description = updateProfileDto.description;

        return matchingProfile;
    }

    delete(id: string){
        const matchingProfileIndex = this.profiles.findIndex((profile) => profile.id === id);

        if(matchingProfileIndex == -1){
            throw new NotFoundException(`Profile with this id ${id} not found !!!`);
        }

        this.profiles.splice(matchingProfileIndex,1);
    }
}
