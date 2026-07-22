import { Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { CreateProfileDto } from './dto/create-profile.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Profile } from './profile.entity';
import { Repository } from 'typeorm';
import type { UUID } from 'crypto';

@Injectable()
export class ProfileService {

    private profiles = [
        {
            id: randomUUID(),
            name: 'Gongo Longo',
            description: `Im so funny hahahaha`
        },
        {
            id: randomUUID(),
            name: 'Wanga Anga',
            description: `I hate bananas`
        },
        {
            id: randomUUID(),
            name: 'Womomo momo',
            description: `Im a top 1 software engineer from my neverhods`
        },
    ];

    constructor(
        @InjectRepository(Profile)
        private profileRepository: Repository<Profile>
    ) {}

    async findAll(): Promise<Profile[]> {
        return this.profileRepository.find();
    }

    findOne(id: UUID){
        const matchingProfile = this.profileRepository.findOneBy({id: id});

        if (!matchingProfile) {
            throw new Error(`Profile with ID ${id} not found.`)
        }
    }

    create(createProfileDto : CreateProfileDto){
        const createdProfile = {
            id: randomUUID(),
            ...createProfileDto
        };
        this.profileRepository.save(createdProfile)
        return createdProfile
    }

    update(id: string, updateProfileDto : UpdateProfileDto){
        const matchingProfile = this.profiles.find(
            (existingProfile) => existingProfile.id === id
        );

        if (!matchingProfile) {
            return {};
        }
        
        matchingProfile.name = updateProfileDto.name;
        matchingProfile.description = updateProfileDto.description;

        return matchingProfile;
    }

    delete(id: string){
        const matchingProfileIndex = this.profiles.findIndex(
            (profile) => profile.id === id
        );

        if (matchingProfileIndex > -1) {
            this.profiles.splice(matchingProfileIndex, 1);
        }




    }
}
