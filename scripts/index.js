const fs = require('fs');
const path = require('path');
const matter = require('gray-matter');

// Cartella base del progetto
const docsDir = path.join(__dirname, '..');

// Nome della cartella da escludere
const excludedDir = ['.trash', "node_modules"];

function generateIndex() {
  // Funzione ricorsiva per cercare tutti i file .md, escludendo `.trash`
  function findMdFiles(dir) {
    const files = fs.readdirSync(dir);
    const mdFiles = [];

    files.forEach(file => {
      const filePath = path.join(dir, file);
      const stats = fs.statSync(filePath);

      if (stats.isDirectory()) {
        // Escludi la cartella .trash
        if (!excludedDir.includes(file)) {
          mdFiles.push(...findMdFiles(filePath));
        }
      } else if (path.extname(file) === '.md') {
        // Se è un file .md, aggiungilo alla lista
        mdFiles.push(filePath);
      }
    });

    return mdFiles;
  }

  // Crea l'array di oggetti per l'indice
  const index = findMdFiles(docsDir).map(file => {
    const content = fs.readFileSync(file, 'utf8');
    const { data } = matter(content);
    
    return {
      slug: data.slug || file.replace(docsDir, '').replace(/\.md$/, '').replace(/ /g, "%20").slice(1), // Rimuove il percorso assoluto e i separatori iniziali
      ...data
    };
  }).filter(post => post.public === "true");

  // Scrive l'array nel file index.json (formattato in modo leggibile)
  const indexPath = path.join(__dirname, '../index.json');
  fs.writeFileSync(indexPath, JSON.stringify(index, null, 2));
  console.log('index.json aggiornato con successo.');
}

generateIndex();
