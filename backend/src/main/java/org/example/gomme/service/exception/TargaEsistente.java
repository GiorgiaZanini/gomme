package org.example.gomme.service.exception;

public class TargaEsistente extends RuntimeException {
    public TargaEsistente(String message) {
        super(message);
    }

    public TargaEsistente() {
        super("Targa già presente in deposito");
    }
}
