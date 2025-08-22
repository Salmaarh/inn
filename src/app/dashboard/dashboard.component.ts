import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { interval } from 'rxjs';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {

  data: any;

  constructor(private router: Router) { }

  ngOnInit(): void {
    // Chargement initial des données
    // this.loadData();

    // Actualisation toutes les 30 secondes sans recharger la page
    // interval(30000).subscribe(() => {
    //   this.loadData();
    // });
  }

  // Navigation vers une route Angular
  navigateToPage(path: string) {
    this.router.navigate([path]);
  }

  // Téléchargement d'un fichier
  downloadFile(filePath: string) {
    const link = document.createElement('a');
    link.href = filePath;
    link.target = '_blank'; // ouvre le fichier dans un nouvel onglet si nécessaire
    link.download = '/assets/Guide informatif.docx'; // conserve le nom original du fichier
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  // Exemple de chargement de données
  // loadData(): void {
  //   console.log('Actualisation des données');
  //   // Appelle ton service pour récupérer les stats dynamiques
  // }
}
