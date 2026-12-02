// The RingsPy card: the install commands copy to the clipboard.
export function initSoftware() {
  for (const btn of document.querySelectorAll('[data-copy-cmd]')) {
    btn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(btn.dataset.copyCmd);
        btn.textContent = 'Copied';
      } catch {
        btn.textContent = 'Select and copy';
      }
      setTimeout(() => (btn.textContent = 'Copy'), 2200);
    });
  }
}
