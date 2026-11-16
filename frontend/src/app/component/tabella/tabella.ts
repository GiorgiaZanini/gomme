import {Component, computed, input, output, signal} from '@angular/core';
import {Gomma} from '../../models/gomma';
import {AREE, EDIFICI, STAGIONI} from '../../models/etichette';

@Component({
  imports: [],
  selector: 'app-tabella',
  styleUrl: './tabella.css',
  templateUrl: './tabella.html',
})
export class Tabella {
  protected readonly stagioni = STAGIONI;
  protected readonly edifici = EDIFICI;
  protected readonly aree = AREE;

  gomme = input<Gomma[]>([]);

  gommeOrdinate = computed(() =>
    [...this.gomme()].sort((a, b) => a.targa.localeCompare(b.targa))
  );

  selezionata = signal<Gomma | null>(null);
  selezione = output<Gomma | null>();

  seleziona(g: Gomma) {
    if (this.selezionata()?.id === g.id) {
      this.selezionata.set(null);
    } else {
      this.selezionata.set(g);
    }
    this.selezione.emit(this.selezionata());
  }
}
