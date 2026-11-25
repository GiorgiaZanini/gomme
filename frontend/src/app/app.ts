import {Component, inject, OnInit, signal} from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {FiltriRicerca} from './component/filtri-ricerca/filtri-ricerca';
import {Tabella} from './component/tabella/tabella';
import {GommeService} from './services/gomme.service';
import {Gomma} from './models/gomma';

@Component({
  imports: [RouterOutlet, FiltriRicerca, Tabella],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App implements OnInit {
  private gommeService = inject(GommeService);
  gomme = signal<Gomma[]>([]);
  selezionata = signal<Gomma | null>(null);

  ngOnInit() {
    this.gommeService.findAll().subscribe(risultato => this.gomme.set(risultato));
  }

  invertiStagione() {
    const g = this.selezionata();
    if (g === null) {
      return;
    }
    this.gommeService.invertiStagione(g.id).subscribe(aggiornata => {
      this.gomme.update(lista => lista.map(x => x.id === aggiornata.id ? aggiornata : x));
      this.selezionata.set(aggiornata);
    });
  }
}
