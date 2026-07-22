import { Controller, Get, HttpCode, Post, Req } from '@nestjs/common';

@Controller('foxs')
export class FoxsController {
  @Post('create')
  createFox(): string{
    return 'This action adds a new foxo uwu'
  }

  @Get('search/{*path}')
  @HttpCode(204)
  FindFox(@Req() request: Request): string{
    return `This action show you foxo ${request.headers}`
  }

  @Get()
  findAll(@Req() request: Request): string {
    console.log(request.headers)
    return 'This action return all Fox uwu';
  }
}
