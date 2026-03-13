import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Unit } from '../models/unit.model';

@Injectable({ providedIn: 'root' })
export class UnitService {
  static readonly baseUrl = '/api/units';
  #http = inject(HttpClient);

  getUnits(): Observable<Unit[]> {
    return this.#http.get<Unit[]>(UnitService.baseUrl);
  }

  getUnit(id: number): Observable<Unit> {
    return this.#http.get<Unit>(`${UnitService.baseUrl}/${id}`);
  }

  updateUnit(id: number, payload: Unit): Observable<Unit> {
    return this.#http.put<Unit>(`${UnitService.baseUrl}/${id}`, payload);
  }
}
