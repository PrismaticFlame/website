const btn = document.getElementById('contact-btn');
const panel = document.getElementById('email-panel');

const copyBtn = document.getElementById('copy-btn');
const email = panel.querySelector('.contact__email').textContent;

const folders = document.querySelectorAll('.folder');
const expandAll = document.getElementById('expand-all');
const collapseAll = document.getElementById('collapse-all');

const setAllFolders = (isOpen) => folders.forEach(f => { f.open = isOpen; });

expandAll.addEventListener('click', () => setAllFolders(true));
collapseAll.addEventListener('click', () => setAllFolders(false));

copyBtn.addEventListener('click', async () => {
    try {
        await navigator.clipboard.writeText(email);
        copyBtn.textContent = 'Copied';
    } catch (err) {
        console.log(err);
    }
    
    setTimeout(() => { copyBtn.textContent = 'Copy'; }, 2000);
})

btn.addEventListener('click', () => {
    const isOpen = btn.getAttribute('aria-expanded') === 'true';

    btn.setAttribute('aria-expanded', String(!isOpen));
    panel.classList.toggle('is-open', !isOpen);
});




