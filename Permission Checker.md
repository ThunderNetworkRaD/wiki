Con 2 valori, x e y, il valore vuoto, e `*`

| Permesso | Richiesto | Risultato | Descrizione                                           |
| -------- | --------- | --------- | ----------------------------------------------------- |
| `*`      | `*`       | VERO      | Due permessi uguali (es: `a.* & a.*`)                 |
| `x`      | `x`       | `VERO`    | Due permessi uguali (es: `a.b & a.b`)                 |
| `x`      | `y`       | `FALSO`   | Due permessi diversi (es: `a.b & a.c`)                |
|          | `x`       | `VERO`    | Il vuoto rappresenta tutti i permessi (es: `a & a.b`) |
| `x`      |           | `FALSO`   | Il vuoto rappresenta tutti i permessi (es: `a.b & a`) |
|          | `*`       | `VERO`    | Il vuoto include \* (es: `a & a.*`)                   |
| `*`      |           | `FALSO`   | Il vuoto include \* (es: `a.* & a`)                   |
| `*`      | `x`       | `VERO`    | \* include tutti (es: `a.* & a.b`)                    |
| `x`      | `*`       | `FALSO`   | `*` include tutti (es: `a.b & a.*`)                   |
|          |           | N/A       | Non si può presentare una soluzione del genere.       |
