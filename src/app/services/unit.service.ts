import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Unit } from '../models/unit.model';

@Injectable({ providedIn: 'root' })
export class UnitService {
  http = inject(HttpClient);

  private readonly baseUrl = '/api/units';

  getUnits(): Observable<Unit[]> {
    return of([]);
  }
  getUnit(id: number): Observable<Unit> {
    return of({} as Unit);
  }
  updateUnit(id: number, payload: Unit): Observable<Unit> {
    return of({} as Unit);
  }
}
