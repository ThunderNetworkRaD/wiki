const fs = require("fs");
const path = require("path");
const { execSync } = require("child_process");
const matter = require("gray-matter");

const repoDir = path.join(__dirname, "..");
const indexFile = path.join(repoDir, "index.json");
const excludedDirs = [".trash", "node_modules"];

// Ottieni tutte le branch disponibili
const branches = execSync("git branch -r", { encoding: "utf8" })
  .split("\n")
  .map(b => b.trim().replace("origin/", ""))
  .filter(b => b && !b.includes("HEAD") && b !== "main");

// Funzione per trovare file Markdown, ignorando `.trash` e `node_modules`
function findMdFiles(dir) {
  const files = fs.readdirSync(dir, { withFileTypes: true });
  let mdFiles = [];

  for (const file of files) {
    const filePath = path.join(dir, file.name);
    if (file.isDirectory() && !excludedDirs.includes(file.name)) {
      mdFiles.push(...findMdFiles(filePath));
    } else if (file.isFile() && file.name.endsWith(".md")) {
      mdFiles.push(filePath);
    }
  }
  return mdFiles;
}

let index = [];

branches.forEach(branch => {
  console.log(`🔄 Checkout della branch: ${branch}`);
  execSync(`git checkout ${branch}`, { stdio: "ignore" });

  const mdFiles = findMdFiles(repoDir);

  mdFiles.forEach(file => {
    const content = fs.readFileSync(file, "utf8");
    const { data } = matter(content);

    if (data.public === "true") {
      index.push({
        slug: data.slug || file.replace(repoDir, "").replace(/\.md$/, "").replace(/ /g, "%20").slice(1),
        path: file.replace(repoDir, "").replace(/\.md$/, "").replace(/ /g, "%20").slice(1),
        language: branch, // Imposta la lingua dalla branch
        ...data
      });
    }
  });
});

// Salva il file JSON con i dati
fs.writeFileSync(indexFile, JSON.stringify(index, null, 2));
console.log("✅ index.json creato con successo.");
