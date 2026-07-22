import { Test, TestingModule } from '@nestjs/testing';
import { FoxsController } from './foxs.controller';

describe('FoxsController', () => {
  let controller: FoxsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [FoxsController],
    }).compile();

    controller = module.get<FoxsController>(FoxsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
