package org.example.gomme.service;

import org.example.gomme.dto.AddGommeDTO;
import org.example.gomme.mapper.GommeMapper;
import org.example.gomme.model.Gomme;
import org.example.gomme.model.Season;
import org.example.gomme.repository.GommeRepository;
import org.example.gomme.service.exception.ErroreGomma;
import org.example.gomme.service.exception.Errori;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class GommeService {

    private final GommeRepository gommeRepository;

    public GommeService(GommeRepository gommeRepository) {
        this.gommeRepository = gommeRepository;
    }

    public List<Gomme> findAll() {
        return gommeRepository.findAll();
    }

    public List<Gomme> findByTarga(String targa) {
        return gommeRepository.findByTarga(targa);
    }

    public List<Gomme> findByCliente(String cliente) {
        return gommeRepository.findByCliente(cliente);
    }

    public List<Gomme> findByMisura(String misura) {
        return gommeRepository.findByMisura(misura);
    }

    public List<Gomme> findByNoleggio(String noleggio) {
        return gommeRepository.findByNoleggio(noleggio);
    }

    public List<Gomme> findBySeason(Season season) {
        return gommeRepository.findBySeason(season);
    }

    public List<Gomme> findByModello(String modello) {
        return gommeRepository.findByModello(modello);
    }

    public Gomme create(AddGommeDTO gommaDTO) {
        Gomme gomma = GommeMapper.toEntity(gommaDTO);
        controllaDuplicati(gomma);
        return gommeRepository.save(gomma);
    }

    public Gomme update(long id, AddGommeDTO gommaDTO) {
        if (!gommeRepository.existsById(id)) {
            throw new ErroreGomma(Errori.GommaNonTrovata.getMessaggio());
        }
        Gomme gomma = GommeMapper.toEntity(id, gommaDTO);
        controllaDuplicati(gomma);
        return gommeRepository.save(gomma);
    }

    private void controllaDuplicati(Gomme gomma) {
        // controlla se ci sono doppioni
        List<Gomme> gommaCheck = gommeRepository.findByTarga(gomma.getTarga());
        if (!gommaCheck.isEmpty()) {
            for (Gomme g : gommaCheck) {
                // per l'update, salta la gomma che stà modificando
                if (g.getId() == gomma.getId()) {
                    continue;
                }
                // ANTERIORE/POSTERIORE
                if (g.getPosizione() == null || gomma.getPosizione() == null || g.getPosizione() == gomma.getPosizione()) {
                    // controlla posizione nel magazzino
                    if (g.getEdificio().equals(gomma.getEdificio()) && g.getArea().equals(gomma.getArea()) && g.getFila() == gomma.getFila()) {
                        throw new ErroreGomma(Errori.TargaPresente.getMessaggio());
                    }
                }
            }
        }
    }

    public Gomme invertiStagione(long id) {
        Gomme gomma = gommeRepository.findById(id).orElseThrow(() -> new ErroreGomma(Errori.GommaNonTrovata.getMessaggio()));
        if (gomma.getSeason() != Season.ALL_SEASONS) {
            if (gomma.getSeason() == Season.SUMMER) {
                gomma.setSeason(Season.WINTER);
                return gommeRepository.save(gomma);
            }
            gomma.setSeason(Season.SUMMER);
            return gommeRepository.save(gomma);
        }
        return gomma;
    }

    public void delete(Gomme gomma) {
        gommeRepository.delete(gomma);
    }

    public void deleteAll(List<Gomme> gomme) {
        gommeRepository.deleteAll(gomme);
    }
}
