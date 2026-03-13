import { expect } from '@jest/globals';

import { Priority } from '../enums/priority.enum';
import { PriorityLabelPipe } from './priority-label.pipe';

describe('PriorityLabelPipe', () => {
  let pipe: PriorityLabelPipe;

  beforeEach(() => {
    pipe = new PriorityLabelPipe();
  });

  it('should create', () => {
    expect(pipe).toBeTruthy();
  });

  describe('transform()', () => {
    it('should return "Urgent" for high priority', () => {
      expect(pipe.transform(Priority.High)).toBe('Urgent');
    });

    it('should return "Standard" for medium priority', () => {
      expect(pipe.transform(Priority.Medium)).toBe('Standard');
    });

    it('should return "Routine" for low priority', () => {
      expect(pipe.transform(Priority.Low)).toBe('Routine');
    });
  });
});
