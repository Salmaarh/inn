import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Scenario, ScenarioExecutionLog } from '../modules/scenario.model';


@Injectable({
  providedIn: 'root'
})
export class ScenarioService {

  private baseUrl = 'http://localhost:9090/api/scenarios';

  constructor(private http: HttpClient) { }

  // 1. Lister scénarios par serviceKey
  getScenarios(serviceKey: string): Observable<Scenario[]> {
    return this.http.get<Scenario[]>(`${this.baseUrl}/${serviceKey}`);
  }

  // 2. Exécuter scénario
  executeScenario(serviceKey: string, index: number): Observable<string> {
    return this.http.post(`${this.baseUrl}/execute?serviceKey=${serviceKey}&index=${index}`, {}, { responseType: 'text' });
  }

  // 3. Lister services
  getAvailableServiceKeys(): Observable<string[]> {
    return this.http.get<string[]>(`${this.baseUrl}/services`);
  }

  // 4. Lister logs
  getExecutionLogs(): Observable<ScenarioExecutionLog[]> {
    return this.http.get<ScenarioExecutionLog[]>(`${this.baseUrl}/executions`);
  }

  // 5. Sauvegarder scénario
  saveScenario(scenario: Scenario): Observable<string> {
    return this.http.post(`${this.baseUrl}/save`, scenario, { responseType: 'text' });
  }
}
