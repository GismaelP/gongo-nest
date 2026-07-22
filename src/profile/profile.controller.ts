import { BadRequestException, Body, Controller, Get, Param, Post, Put, Query, Delete, HttpCode, HttpStatus, NotFoundException, ParseUUIDPipe, UseGuards } from '@nestjs/common';
import { CreateProfileDto } from './dto/create-profile.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { ProfileService } from './profile.service';
import type { UUID } from 'crypto';
import { ProfileGuard } from './profile.guard';

@Controller('profile')
export class ProfileController {
    constructor(private profileService: ProfileService) {}
    
    @Get()
    findAll() {
        return this.profileService.findAll();
    }

    @Get('location')
    findAllLocations(@Query('location') location: string) {
        return [{location}];
    }

    @Get(':id')
    findOne(@Param('id', ParseUUIDPipe) id: UUID) {
        try {
            return this.profileService.findOne(id);
        } catch(error) {
            throw new NotFoundException(error.message);
        }
        
    }

    @Post()
    create(@Body() createProfileDto: CreateProfileDto) {
        if (!createProfileDto.name || !createProfileDto.description) {
            throw new BadRequestException('Missing required fields');
        }
        return this.profileService.create(createProfileDto);
    }

    @Put(':id')
    update(
        @Param('id', ParseUUIDPipe) id: UUID,
        @Body() updateProfileDto: UpdateProfileDto
    ) {
        return this.profileService.update(id, updateProfileDto);
    }

    @Delete(':id')
    @UseGuards(ProfileGuard)
    @HttpCode(HttpStatus.NO_CONTENT)
    remove(@Param('id') id: string) {
        return this.profileService.delete(id);
    }

}
