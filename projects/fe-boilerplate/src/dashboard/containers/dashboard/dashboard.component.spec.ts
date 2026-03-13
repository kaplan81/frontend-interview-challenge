import { Component, DebugElement } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';

import { UnitService } from '../../../app/app/services/unit.service';
import { DashboardComponent } from './dashboard.component';

@Component({ selector: 'smp-dirty-units-panel', template: '', standalone: true })
class DirtyUnitsPanelStub {}

@Component({ selector: 'smp-clean-units-panel', template: '', standalone: true })
class CleanUnitsPanelStub {}

describe('DashboardComponent', () => {
  let fixture: ComponentFixture<DashboardComponent>;
  let component: DashboardComponent;
  let debugEl: DebugElement;
  let nativeEl: Element | HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashboardComponent],
      providers: [
        {
          provide: UnitService,
          useValue: {
            getUnits: vi.fn(() => of([])),
            updateUnit: vi.fn(() => of(null as never)),
          },
        },
      ],
    })
      .overrideComponent(DashboardComponent, {
        remove: { imports: [] },
        add: { imports: [DirtyUnitsPanelStub, CleanUnitsPanelStub] },
      })
      .compileComponents();
    fixture = TestBed.createComponent(DashboardComponent);
    component = fixture.componentInstance;
    debugEl = fixture.debugElement;
    nativeEl = debugEl.nativeElement;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('setTab()', () => {
    it('should switch active tab to clean', () => {
      component.setTab('clean');
      expect(component.activeTab()).toBe('clean');
    });

    it('should switch active tab to dirty', () => {
      component.setTab('clean');
      component.setTab('dirty');
      expect(component.activeTab()).toBe('dirty');
    });
  });

  describe('onToggleSort()', () => {
    it('should toggle sortByUrgency', () => {
      expect(component.sortByUrgency()).toBe(false);
      component.onToggleSort();
      expect(component.sortByUrgency()).toBe(true);
    });
  });
});
