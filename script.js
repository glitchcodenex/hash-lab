const textInput = document.getElementById('textInput');
const charCount = document.getElementById('charCount');
const byteCount = document.getElementById('byteCount');
const hashBtn = document.getElementById('hashBtn');
const clearBtn = document.getElementById('clearBtn');
const result = document.getElementById('result');
const resultMeta = document.getElementById('resultMeta');
const copyBtn = document.getElementById('copyBtn');
const downloadBtn = document.getElementById('downloadBtn');
const expectedHash = document.getElementById('expectedHash');
const verifyBtn = document.getElementById('verifyBtn');
const verifyResult = document.getElementById('verifyResult');

let currentHash = '';

function updateCounts() {
  const text = textInput.value;
  charCount.textContent = text.length;
  byteCount.textContent = new TextEncoder().encode(text).length;
}

async function sha256(text) {
  const bytes = new TextEncoder().encode(text);
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(digest)).map(b => b.toString(16).padStart(2, '0')).join('');
}

async function generateDigest() {
  const text = textInput.value;
  if (!text) {
    result.textContent = 'Enter text to hash.';
    result.classList.add('empty');
    return;
  }
  const hash = await sha256(text);
  currentHash = hash;
  result.textContent = hash;
  result.classList.remove('empty');
  resultMeta.hidden = false;
  copyBtn.disabled = false;
  downloadBtn.disabled = false;
  verifyBtn.disabled = expectedHash.value.trim() === '';
}

function clearAll() {
  textInput.value = '';
  currentHash = '';
  result.textContent = 'No digest yet.';
  result.classList.add('empty');
  resultMeta.hidden = true;
  copyBtn.disabled = true;
  downloadBtn.disabled = true;
  verifyBtn.disabled = true;
  verifyResult.textContent = '';
  verifyResult.className = 'verify-result';
  updateCounts();
}

async function copyHash() {
  if (!currentHash) return;
  try {
    await navigator.clipboard.writeText(currentHash);
    copyBtn.textContent = 'Copied!';
    setTimeout(() => { copyBtn.textContent = 'Copy'; }, 1200);
  } catch (e) {
    copyBtn.textContent = 'Failed';
    setTimeout(() => { copyBtn.textContent = 'Copy'; }, 1200);
  }
}

function downloadHash() {
  if (!currentHash) return;
  const blob = new Blob([currentHash + '\n'], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'hash.txt';
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

function verify() {
  const expected = expectedHash.value.trim().toLowerCase();
  if (!/^[0-9a-f]{64}$/.test(expected)) {
    verifyResult.textContent = 'Invalid hash format (need 64 hex chars).';
    verifyResult.className = 'verify-result invalid';
    return;
  }
  if (expected === currentHash) {
    verifyResult.textContent = 'MATCH — hashes are identical.';
    verifyResult.className = 'verify-result match';
  } else {
    verifyResult.textContent = 'MISMATCH — hashes differ.';
    verifyResult.className = 'verify-result mismatch';
  }
}

textInput.addEventListener('input', updateCounts);
hashBtn.addEventListener('click', generateDigest);
clearBtn.addEventListener('click', clearAll);
copyBtn.addEventListener('click', copyHash);
downloadBtn.addEventListener('click', downloadHash);
verifyBtn.addEventListener('click', verify);
expectedHash.addEventListener('input', () => {
  verifyBtn.disabled = currentHash === '' || expectedHash.value.trim() === '';
});

updateCounts();
