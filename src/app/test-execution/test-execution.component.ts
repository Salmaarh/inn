import { Component, OnInit } from '@angular/core';
import { TestReport, TestService } from '../services/test-execution.service';

@Component({
  selector: 'app-test-dashboard',
  templateUrl: './test-execution.component.html',
  styleUrls: ['./test-execution.component.css']
})
export class TestExecutionComponent implements OnInit {

  testName = 'MonTestAutomatique';
  reports: TestReport[] = [];
runResult: any;

  constructor(private testService: TestService) { }

  ngOnInit(): void {
    this.loadReports();
  }

  // Exécution du test
  runTest() {
    this.testService.runTest(this.testName).subscribe({
      next: (res) => {
        const newReport: TestReport = {
          id: this.reports.length + 1, // ou récupéré depuis le backend
          testName: this.testName,
          status: res.status,
          startTime: res.startTime,
          endTime: res.endTime,
          errorMessage: res.message
        };
        // Ajouter le nouveau résultat en tête du tableau
        this.reports = [newReport, ...this.reports];
      },
      error: err => console.error('Erreur exécution test', err)
    });
  }

  // Télécharger PDF
  downloadPdf() {
    this.testService.downloadPdf().subscribe({
      next: blob => {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'rapport-tests.pdf';
        a.click();
        window.URL.revokeObjectURL(url);
      },
      error: err => console.error('Erreur téléchargement PDF', err)
    });
  }

  // Charger les rapports existants
  loadReports() {
    this.testService.getReports().subscribe({
      next: data => this.reports = data,
      error: err => console.error('Erreur chargement rapports', err)
    });
  }
}
