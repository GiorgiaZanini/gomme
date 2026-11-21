package org.example.gomme.service.exception;

import lombok.Getter;

@Getter
public enum Errori {
    TargaPresente("Targa già presente in deposito"),    // conflict
    TargaNonValida("Targa non valida"),                 // errore nella compilazione
    Misura("Misura non valida"),                        // errore nella compilazione
    GommaNonTrovata("Gomma non presente in deposito");  // not found


    final String messaggio;

    Errori(String messaggio) {
        this.messaggio = messaggio;
    }
}
