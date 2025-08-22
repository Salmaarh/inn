export interface Scenario {
  id?: number;            // facultatif si auto-généré
  serviceKey: string;
  name: string;
  description?: string;
  steps?: string;         // ou JSON si tu stockes les étapes
}

export interface ScenarioExecutionLog {
  id?: number;
  serviceKey: string;
  scenarioName: string;
  executionTime: string;  // ou Date
  status: string;
  message?: string;
   
}
