import { expect } from '@jest/globals';
import { DebugElement } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MockComponents, MockProvider } from 'ng-mocks';
import { of } from 'rxjs';

import { UnitService } from '../../../app/app/services/unit.service';
import { CleanUnitsPanelComponent } from '../../components/clean-units-panel/clean-units-panel.component';
import { DirtyUnitsPanelComponent } from '../../components/dirty-units-panel/dirty-units-panel.component';
import { DashboardComponent } from './dashboard.component';

describe('DashboardComponent', () => {
  let fixture: ComponentFixture<DashboardComponent>;
  let component: DashboardComponent;
  let debugEl: DebugElement;
  let nativeEl: Element | HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashboardComponent, MockComponents(DirtyUnitsPanelComponent, CleanUnitsPanelComponent)],
      providers: [
        MockProvider(UnitService, {
          getUnits: jest.fn(() => of([])),
          updateUnit: jest.fn(() => of(null as never)),
        }),
      ],
    }).compileComponents();
    fixture = TestBed.createComponent(DashboardComponent);
    component = fixture.componentInstance;
    debugEl = fixture.debugElement;
    nativeEl = debugEl.nativeElement;
  });

  it('should match snapshot', async () => {
    await fixture.whenStable();
    expect(fixture).toMatchSnapshot();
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
