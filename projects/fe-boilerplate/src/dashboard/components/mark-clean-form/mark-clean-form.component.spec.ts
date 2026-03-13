import { expect } from '@jest/globals';
import { DebugElement } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MarkCleanFormComponent } from './mark-clean-form.component';

describe('MarkCleanFormComponent', () => {
  let fixture: ComponentFixture<MarkCleanFormComponent>;
  let component: MarkCleanFormComponent;
  let debugEl: DebugElement;
  let nativeEl: Element | HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MarkCleanFormComponent],
    }).compileComponents();
    fixture = TestBed.createComponent(MarkCleanFormComponent);
    component = fixture.componentInstance;
    debugEl = fixture.debugElement;
    nativeEl = debugEl.nativeElement;
  });

  it('should match snapshot', () => {
    fixture.detectChanges();
    expect(fixture).toMatchSnapshot();
  });

  describe('onSubmit()', () => {
    it('should not emit submitted when form is invalid', () => {
      const spy = jest.spyOn(component.submitted, 'emit');
      component.form.controls.cleanedBy.setValue('');
      component.onSubmit();
      expect(spy).not.toHaveBeenCalled();
    });

    it('should emit submitted with combined cleanedAt when form is valid', () => {
      const spy = jest.spyOn(component.submitted, 'emit');
      component.form.setValue({ cleanedBy: 'Alice', cleanedDate: '2025-04-01', cleanedTime: '10:30' });
      component.onSubmit();
      expect(spy).toHaveBeenCalledWith({ cleanedBy: 'Alice', cleanedAt: '2025-04-01T10:30:00' });
    });
  });
});
