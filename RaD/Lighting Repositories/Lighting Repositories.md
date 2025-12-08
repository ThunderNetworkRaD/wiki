---
title: Lighting Repositories
description: Informations about Lighting Repositories.
image: 
date: 2025.02.16T18.00.00.000Z
public: "false"
slug: rad/lr
---

# Proxy
Il proxy reindirizza le richieste allo sharder che contiene l'host del file, e aspetta che gli venga inviato il file. Ha un ip pubblico.
Se il filer che contiene il file ha un ip pubblico manda direttamente la richiesta al filer.
Files:
- File
	- CDN
		- Caricamento
		- Scaricamento
	- Drive
		- Caricamento
		- Scaricamento
		- Modifica
- Testo (simile a pastebin)
	- Aggiunta
	- Visuallizzazione
	- Applicazione patch
Gestione:
- Registrazione Sharders
- Registrazione Filers
Proprietà dei file:
- Scadenza
- posizione
	- id dello sharder
	- id del filer
	- posizione sul disco (di default null)
- id proprietario (stringa)
- Permessi (array)
	- id (stringa)
	- permessi (array)
		- edit
		- view
		- share
# Sharder
Lo sharder riceve la richiesta dal proxy, vede a che filer deve passare la richiesta e la passa tramite websocket, ha un ip pubblico
Si deve registrare al proxy al primo avvio e deve dire che è online ad ogni avvio
- Riceve tramite richieste HTTP dal proxy per inviare un file
- E' connesso tramite websocket a un filer per richiedere di inviare il file
# Filer
Se ha un ip pubblico riceve la richiesta dal proxy e restituisce il file
Se non ha un ip pubblico riceve la richiestra tramite websocket e passa il file al proxy che ha eseguito la richiesta.
Si deve registrare al proxy al primo avvio e deve dire che è online ad ogni avvio
Se si disconnette dallo sharder e non ha un ip pubblico deve riconnettersi ad un altro, aggiornando al proxy la sua posizione.
Deve anche identificarsi sullo sharder in modo che questo possa inoltrare correttamente le richieste
- E' connesso ad uno sharder
- Riceve le richieste di invio di un file da uno sharder
- Invia il file al proxy per farlo ricevere all'utente
---
Nuovo sistema
- Server:
	- [ ] file
		- [ ] get, file
		- [ ] http: upload (html form)
		- [ ] ws: upload
		- [ ] delete, file
	- [ ] text
		- [ ] post, name, content
		- [ ] delete, name
		- [ ] put, name, new content
		- [ ] patch, name, diff
	- [ ] net
		- [ ] ws: send, to
		- [ ] ws: receive, from
		- [ ] ws: bridge, from, to
		- [ ] ws direct (a server connect to another, public IP, the path MUST contain the proxy)
		- [ ] find best path
		- [ ] request to enable the bridge
			- [ ] recursive request (a proxy ask to the proxy after)
			- [ ] direct request (the manager ask to all the proxies)
		- [ ] find best proxy
		- [ ] load (how many requests)
		- [ ] better to move (too many requests, divide the requests to multiple servers)