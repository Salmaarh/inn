import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface TestReport {
  id: number;
  testName: string;
  status: string;
  startTime: string;
  endTime: string;
  errorMessage?: string;
}

@Injectable({
  providedIn: 'root'
})
export class TestService {
  private baseUrl = 'http://localhost:9090/api';

  constructor(private http: HttpClient) {}

 runTest(testName: string): Observable<{ status: string; startTime: string; endTime: string; message: string }> {
  return this.http.post<{ status: string; startTime: string; endTime: string; message: string }>(
    `${this.baseUrl}/tests/run`, 
    { testName }
  );
}


  downloadPdf(): Observable<Blob> {
    return this.http.get(`${this.baseUrl}/reports/export/pdf`, { responseType: 'blob' });
  }

  getReports(): Observable<TestReport[]> {
    return this.http.get<TestReport[]>(`${this.baseUrl}/tests`);
  }
}
