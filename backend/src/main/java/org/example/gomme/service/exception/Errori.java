package org.example.gomme.service.exception;

import lombok.Getter;

@Getter
public enum Errori {
    TargaPresente("Targa già presente in deposito");

    final String messaggio;

    Errori(String messaggio) {
        this.messaggio = messaggio;
    }
}
