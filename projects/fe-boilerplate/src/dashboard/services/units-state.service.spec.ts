import { expect } from '@jest/globals';
import { TestBed } from '@angular/core/testing';
import { MockProvider } from 'ng-mocks';
import { of } from 'rxjs';

import { UnitService } from '../../app/app/services/unit.service';
import { Unit } from '../../app/app/models/unit.model';
import { UnitsStateService } from './units-state.service';
import { CleanFormData } from '../models/clean-form.model';

const unitsMock: Unit[] = [
  { id: 1, name: 'Room 101', isClean: false, priority: 'high', cleanedBy: null, cleanedAt: null },
  { id: 2, name: 'Room 102', isClean: true, priority: 'low', cleanedBy: 'Alice', cleanedAt: '2025-04-01T09:30:00' },
];

describe('UnitsStateService', () => {
  let service: UnitsStateService;
  let unitServiceMock: UnitService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        MockProvider(UnitService, {
          getUnits: jest.fn(() => of(unitsMock)),
          updateUnit: jest.fn(() => of(unitsMock[0])),
        }),
      ],
    });
    service = TestBed.inject(UnitsStateService);
    unitServiceMock = TestBed.inject(UnitService);
  });

  it('should be injectable', () => {
    expect(service).toBeTruthy();
  });

  describe('dirtyUnits()', () => {
    it('should return only dirty units', () => {
      expect(service.dirtyUnits()).toEqual([unitsMock[0]]);
    });
  });

  describe('cleanUnits()', () => {
    it('should return only clean units', () => {
      expect(service.cleanUnits()).toEqual([unitsMock[1]]);
    });
  });

  describe('markClean()', () => {
    it('should call updateUnit with isClean true', () => {
      const data: CleanFormData = { cleanedBy: 'Bob', cleanedAt: '2025-04-02T10:00:00' };
      service.markClean(1, data);
      expect(unitServiceMock.updateUnit).toHaveBeenCalledWith(
        1,
        expect.objectContaining({ isClean: true, cleanedBy: 'Bob' }),
      );
    });
  });

  describe('markDirty()', () => {
    it('should call updateUnit with isClean false', () => {
      service.markDirty(2);
      expect(unitServiceMock.updateUnit).toHaveBeenCalledWith(
        2,
        expect.objectContaining({ isClean: false, cleanedBy: null }),
      );
    });
  });
});
