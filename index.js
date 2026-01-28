const crypto = require('crypto');
const fs = require('fs');
const readline = require('readline');

// Configuration
const TARGET_HASH = "15e774455e8ac400d3dd7837699314e63c2363ec5d520a1e9d631a831a441e36";
const SALT = "moab";
const WORDLIST_PATH = '/usr/share/dict/words'; // Standard path on macOS/Linux. 

async function startBruteforce() {
  if (!fs.existsSync(WORDLIST_PATH)) {
    console.error(`Dictionary file not found: ${WORDLIST_PATH}`);
    return;
  }

  const fileStream = fs.createReadStream(WORDLIST_PATH);
  const rl = readline.createInterface({
    input: fileStream,
    terminal: false
  });

  console.log(`Starting bruteforce with: ${WORDLIST_PATH}`);
  let count = 0;

  for await (const line of rl) {
    const word = line.trim();
    if (!word) continue;

    const variations = [word, word.toLowerCase(), word.toUpperCase()];
    
    for (const cand of variations) {
      const payload = `${cand}${SALT}`;
      const hash = crypto.createHash('sha256').update(payload).digest('hex');

      if (hash === TARGET_HASH) {
        console.log("\nMATCH FOUND!");
        console.log(`Passphrase : ${cand}`);
        console.log(`Complete input: ${payload}`);
        process.exit(0);
      }
    }

    count++;
    if (count % 10000 === 0) {
      process.stdout.write(`\rWords tested: ${count}...`);
    }
  }

  console.log("\nEnd of dictionary. No match found.");
}

startBruteforce();