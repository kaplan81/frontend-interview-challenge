import { Component, DebugElement } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Unit } from '../../../app/app/models/unit.model';
import { CleanUnitsPanelComponent } from './clean-units-panel.component';

@Component({ selector: 'smp-unit-card', template: '', standalone: true })
class UnitCardStub {}

const unitsMock: Unit[] = [
  {
    id: 2,
    name: 'Room 102',
    isClean: true,
    priority: 'low',
    cleanedBy: 'Alice',
    cleanedAt: '2025-04-01T09:30:00',
  },
];

describe('CleanUnitsPanelComponent', () => {
  let fixture: ComponentFixture<CleanUnitsPanelComponent>;
  let component: CleanUnitsPanelComponent;
  let debugEl: DebugElement;
  let nativeEl: Element | HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CleanUnitsPanelComponent],
    })
      .overrideComponent(CleanUnitsPanelComponent, {
        remove: { imports: [] },
        add: { imports: [UnitCardStub] },
      })
      .compileComponents();
    fixture = TestBed.createComponent(CleanUnitsPanelComponent);
    component = fixture.componentInstance;
    debugEl = fixture.debugElement;
    nativeEl = debugEl.nativeElement;
    component.units = unitsMock;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
