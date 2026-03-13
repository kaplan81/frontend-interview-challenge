import { Component, DebugElement } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Unit } from '../../../app/app/models/unit.model';
import { DirtyUnitsPanelComponent } from './dirty-units-panel.component';

@Component({ selector: 'smp-unit-card', template: '', standalone: true })
class UnitCardStub {}

@Component({ selector: 'smp-mark-clean-form', template: '', standalone: true })
class MarkCleanFormStub {}

const unitsMock: Unit[] = [
  { id: 1, name: 'Room 101', isClean: false, priority: 'high', cleanedBy: null, cleanedAt: null },
  { id: 3, name: 'Room 201', isClean: false, priority: 'medium', cleanedBy: null, cleanedAt: null },
];

describe('DirtyUnitsPanelComponent', () => {
  let fixture: ComponentFixture<DirtyUnitsPanelComponent>;
  let component: DirtyUnitsPanelComponent;
  let debugEl: DebugElement;
  let nativeEl: Element | HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DirtyUnitsPanelComponent],
    })
      .overrideComponent(DirtyUnitsPanelComponent, {
        remove: { imports: [] },
        add: { imports: [UnitCardStub, MarkCleanFormStub] },
      })
      .compileComponents();
    fixture = TestBed.createComponent(DirtyUnitsPanelComponent);
    component = fixture.componentInstance;
    debugEl = fixture.debugElement;
    nativeEl = debugEl.nativeElement;
    component.units = unitsMock;
    component.sortByUrgency = false;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('onSelectUnit()', () => {
    it('should set selectedUnitId to the given id', () => {
      component.onSelectUnit(1);
      expect(component.selectedUnitId).toBe(1);
    });
  });

  describe('onUnselectUnit()', () => {
    it('should clear selectedUnitId', () => {
      component.onSelectUnit(1);
      component.onUnselectUnit();
      expect(component.selectedUnitId).toBeNull();
    });
  });
});
