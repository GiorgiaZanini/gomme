import {Component, computed, input, output, signal} from '@angular/core';
import {Gomma} from '../../models/gomma';
import {AREE, EDIFICI, STAGIONI} from '../../models/etichette';

type Verso = 'asc' | 'desc';

interface Colonna {
  chiave: keyof Gomma;
  titolo: string;
  ordinabile?: boolean;
}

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

  colonne: Colonna[] = [
    { chiave: 'targa', titolo: 'Targa' },
    { chiave: 'cliente', titolo: 'Cliente' },
    { chiave: 'misura', titolo: 'Misura' },
    { chiave: 'carico', titolo: 'Carico' },
    { chiave: 'speed', titolo: 'Velocità' },
    { chiave: 'posizione', titolo: 'Posizione', ordinabile: false },
    { chiave: 'season', titolo: 'Stagione' },
    { chiave: 'modello', titolo: 'Modello Auto' },
    { chiave: 'vendita', titolo: 'Vendita' },
    { chiave: 'noleggio', titolo: 'Noleggio' },
    { chiave: 'edificio', titolo: 'Edificio' },
    { chiave: 'area', titolo: 'Area' },
    { chiave: 'fila', titolo: 'Fila' },
    { chiave: 'quantity', titolo: 'Quantità' },
  ];

  gomme = input<Gomma[]>([]);

  ordinamento = signal<{ chiave: keyof Gomma; verso: Verso }>({ chiave: 'targa', verso: 'asc' });

  gommeOrdinate = computed(() => {
    const { chiave, verso } = this.ordinamento();
    const segno = verso === 'asc' ? 1 : -1;

    return [...this.gomme()].sort((a, b) => {
      const va = this.valore(a, chiave);
      const vb = this.valore(b, chiave);

      if (va !== vb) {
        if (va === null) return 1;
        if (vb === null) return -1;
        const confronto = typeof va === 'number' && typeof vb === 'number'
          ? va - vb
          : String(va).localeCompare(String(vb));
        if (confronto !== 0) return confronto * segno;
      }
      return a.targa.localeCompare(b.targa) * segno;
    });
  });

  selezionata = signal<Gomma | null>(null);
  selezione = output<Gomma | null>();

  valore(g: Gomma, chiave: keyof Gomma): string | number | null {
    switch (chiave) {
      case 'season': return this.stagioni[g.season];
      case 'edificio': return this.edifici[g.edificio];
      case 'area': return this.aree[g.area];
      case 'vendita': return g.vendita === null ? null : (g.vendita ? 'Sì' : 'No');
      default: return g[chiave] as string | number | null;
    }
  }

  cambiaOrdinamento(c: Colonna) {
    if (c.ordinabile === false) {
      return;
    }
    const attuale = this.ordinamento();
    if (attuale.chiave === c.chiave) {
      this.ordinamento.set({ chiave: c.chiave, verso: attuale.verso === 'asc' ? 'desc' : 'asc' });
    } else {
      this.ordinamento.set({ chiave: c.chiave, verso: 'asc' });
    }
  }

  seleziona(g: Gomma) {
    if (this.selezionata()?.id === g.id) {
      this.selezionata.set(null);
    } else {
      this.selezionata.set(g);
    }
    this.selezione.emit(this.selezionata());
  }
}
