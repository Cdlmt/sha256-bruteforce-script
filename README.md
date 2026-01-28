# SHA256 Bruteforce Script

Simple dictionary-based SHA256 hash bruteforce tool.

## Usage

1. Edit `index.js` to set your target hash, salt, and wordlist path
2. Run:

```bash
npm start
```

## Configuration

- `TARGET_HASH` - The SHA256 hash to crack
- `SALT` - Salt appended to each word
- `WORDLIST_PATH` - Path to dictionary file (default: `/usr/share/dict/words`)

## License

ISC
