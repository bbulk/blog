import '@fontsource/open-sans/400.css';
import '@fontsource/open-sans/400-italic.css';
import '@fontsource/open-sans/600.css';
import '@fontsource/open-sans/700.css';
import '@fontsource/source-sans-3/600.css';
import '@fontsource/source-sans-3/700.css';
import 'highlight.js/styles/github-dark.css';

import hljs from 'highlight.js/lib/core';
import bash from 'highlight.js/lib/languages/bash';
import ini from 'highlight.js/lib/languages/ini';
import java from 'highlight.js/lib/languages/java';
import xml from 'highlight.js/lib/languages/xml';

hljs.registerLanguage('bash', bash);
hljs.registerLanguage('ini', ini);
hljs.registerLanguage('java', java);
hljs.registerLanguage('xml', xml);
hljs.highlightAll();

const COPY_FEEDBACK_MILLIS = 2000;

for (const button of document.querySelectorAll('[data-copy-url]')) {
  const status = button.parentElement.querySelector('.post__share-status');
  let resetTimer;
  button.addEventListener('click', async () => {
    let isCopied = true;
    try {
      await navigator.clipboard.writeText(button.dataset.copyUrl);
    } catch {
      isCopied = false;
    }
    button.classList.toggle('is-copied', isCopied);
    status.textContent = isCopied ? 'Link copied' : 'Could not copy the link';
    status.classList.add('is-visible');
    clearTimeout(resetTimer);
    resetTimer = setTimeout(() => {
      button.classList.remove('is-copied');
      status.classList.remove('is-visible');
      status.textContent = '';
    }, COPY_FEEDBACK_MILLIS);
  });
}
