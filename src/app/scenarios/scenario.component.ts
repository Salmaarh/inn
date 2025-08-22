import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-scenarios',
  templateUrl: './scenario.component.html',
  styleUrls: ['./scenarios.component.css']
})
export class ScenariosComponent implements OnInit {

  scenarios: any[] = [];   //  Toujours initialisé
  logs: any[] = [];        //  Toujours initialisé
  executionResult: string | null = null;

  newScenario: any = { serviceKey: '', name: '', description: '' };

  webservices: { name: string; selected: boolean }[] = [
    { name: 'DeleteSubscriber', selected: false },
    { name: 'CreateSubscriber', selected: false },
    { name: 'AdjustAccount', selected: false }
  ];

  selectedServiceKey: string = '';
scenario: any;
log: any;

  ngOnInit() {
    // Exemple: charger des données fictives
    this.loadScenarios();
  }

  loadScenarios() {
    this.scenarios = [
      { name: 'Scenario 1', description: 'Description du scénario 1' },
      { name: 'Scenario 2', description: 'Description du scénario 2' }
    ];
  }

  executeScenario(index: number) {
    this.executionResult = `Scénario "${this.scenarios[index].name}" exécuté avec succès ✅`;
  }

  addServicePrompt() {
    const newService = prompt('Entrez le nom du nouveau service :');
    if (newService) {
      this.webservices.push({ name: newService, selected: false });
      this.selectedServiceKey = newService;
    }
  }

  saveScenario() {
    this.scenarios.push({ ...this.newScenario });
    this.newScenario = { serviceKey: '', name: '', description: '' };
  }
}
