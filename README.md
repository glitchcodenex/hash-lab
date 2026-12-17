# HASH//LAB

Browser-based SHA-256 text hashing laboratory. Privacy-first: all processing happens locally in your browser, nothing is uploaded.

## Features

- Hash exact UTF-8 bytes of any text input.
- 64 lowercase hex character digest.
- Character and byte (UTF-8) counts.
- Copy digest and download as `.txt`.
- Verify against an expected hash (case-insensitive).
- No backend, database, auth, or network requests for your text.

## Run locally

Open `index.html` in any modern browser, or serve the folder:

```sh
python3 -m http.server 3000
```

## License

MIT
