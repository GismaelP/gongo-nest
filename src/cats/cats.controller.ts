import { Controller, Get } from '@nestjs/common';

@Controller('cats')
export class CatsController {
    @Get()
    getcats(): string{
        return 'All cats here'
    }
}
