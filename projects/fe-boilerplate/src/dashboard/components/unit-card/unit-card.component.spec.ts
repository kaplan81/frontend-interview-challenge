import { expect } from '@jest/globals';
import { DebugElement } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Unit } from '../../../app/app/models/unit.model';
import { UnitCardComponent } from './unit-card.component';

const unitMock: Unit = {
  id: 1,
  name: 'Room 101',
  isClean: false,
  priority: 'high',
  cleanedBy: null,
  cleanedAt: null,
};

describe('UnitCardComponent', () => {
  let fixture: ComponentFixture<UnitCardComponent>;
  let component: UnitCardComponent;
  let debugEl: DebugElement;
  let nativeEl: Element | HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UnitCardComponent],
    }).compileComponents();
    fixture = TestBed.createComponent(UnitCardComponent);
    component = fixture.componentInstance;
    debugEl = fixture.debugElement;
    nativeEl = debugEl.nativeElement;
    component.unit = unitMock;
  });

  it('should match snapshot', () => {
    fixture.detectChanges();
    expect(fixture).toMatchSnapshot();
  });

  describe('priorityBadgeClass', () => {
    it('should return red classes for high priority', () => {
      expect(component.priorityBadgeClass).toContain('bg-red-100');
    });
  });
});
