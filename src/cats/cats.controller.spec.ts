import { Test, TestingModule } from '@nestjs/testing';
import { vi } from 'vitest';
import { CatsController } from './cats.controller.js';
import { CatsService } from './cats.service.js';

describe('CatsController', () => {
  let catsController: CatsController;
  let catsService: CatsService;

  beforeEach(() => {
    catsService = new CatsService();
    catsController = new CatsController(catsService);
  });

  describe('findAll', () => {
    it('should return an array of cats', async () => {
      // 1. preparation
      const result = ['test'];
      // 2. action
      vi.spyOn(catsService, 'findAll').mockImplementation(() => result);
      // 3. expectation
      expect(await catsController.findAll()).toBe(result);
    });
  });

  describe('findOne', () => {
    it('should return 1 cat', async () => {
      // 1. Preparation
      // 2. action
      vi.spyOn(catsService, 'findOne').mockImplementation(() => 'Ginger Cat');
      // 3. expectation
      expect(await catsController.findOne('ginger')).toBe('Ginger Cat');
    });
  });
});
