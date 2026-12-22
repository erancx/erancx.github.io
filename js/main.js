const CMDS = [
	['whoami', 'Eran. Infra and reliability engineer.\n20 years in production: Google, Jump Trading, Auros.'],
	['uptime', 'up 20 years, load average: calm, calm, calm'],
	['ping eran', '64 bytes from eran.xyz: icmp_seq=1 ttl=64 time=0.04 ms\n(usually replies within a day)'],
	['work', '', '#work'],
	['skills', '', '#skills'],
	['experience', '', '#experience'],
	['contact', '', 'mailto:eran@eran.xyz'],
	['linkedin', '→ opening LinkedIn…', 'https://www.linkedin.com/in/erandavidovich'],
	['github', '→ opening GitHub…', 'https://github.com/erancx'],
	['sudo hire eran', '[sudo] password for recruiter: ********\nAccess granted. Say hi → eran@eran.xyz'],
];

const menu = document.getElementById('menu');
const input = document.getElementById('menu-input');
const list = document.getElementById('menu-list');
const out = document.getElementById('menu-out');
let visible = CMDS;
let selected = 0;

function render() {
	list.replaceChildren(...visible.map(([name], i) => {
		const item = document.createElement('div');
		item.className = 'item';
		item.id = `menu-item-${i}`;
		item.role = 'option';
		item.dataset.i = i;
		item.textContent = `› ${name}`;
		return item;
	}));
	highlight();
}

function highlight() {
	[...list.children].forEach((item, i) => {
		item.classList.toggle('on', i === selected);
		item.ariaSelected = String(i === selected);
	});
	input.setAttribute('aria-activedescendant', visible.length ? `menu-item-${selected}` : '');
}

function filter() {
	const query = input.value.trim().toLowerCase();
	visible = CMDS.filter(([name]) => name.includes(query));
	selected = 0;
	out.textContent = visible.length ? '' : `command not found: ${query}`;
	render();
}

function openMenu(event) {
	if (event) event.preventDefault();
	if (!menu.open) menu.showModal();
	input.value = '';
	filter();
	input.focus();
}

function run(i) {
	const cmd = visible[i];
	if (!cmd) return;
	const [, reply, url] = cmd;
	out.textContent = reply;
	if (!url) return;
	if (url.startsWith('https:')) {
		window.open(url, '_blank', 'noopener');
		return;
	}
	menu.close();
	if (url.startsWith('mailto:')) showEmail(url);
	window.location.href = url;
}

input.addEventListener('input', filter);
input.addEventListener('keydown', (e) => {
	if (e.key === 'ArrowDown') selected = Math.min(selected + 1, Math.max(visible.length - 1, 0));
	else if (e.key === 'ArrowUp') selected = Math.max(selected - 1, 0);
	else if (e.key === 'Enter') return run(selected);
	else return;
	e.preventDefault();
	highlight();
});

list.addEventListener('mousemove', (e) => {
	const item = e.target.closest('.item');
	if (item && Number(item.dataset.i) !== selected) {
		selected = Number(item.dataset.i);
		highlight();
	}
});
list.addEventListener('click', (e) => {
	const item = e.target.closest('.item');
	if (item) run(Number(item.dataset.i));
});

menu.addEventListener('click', (e) => {
	if (e.target === menu) menu.close();
});

const toast = document.getElementById('toast');
const toastText = document.getElementById('toast-text');
const toastCopy = document.getElementById('toast-copy');
let toastTimer;

function showEmail(mailto) {
	toastText.textContent = mailto.replace('mailto:', '');
	toastCopy.textContent = 'copy';
	toast.hidden = false;
	hideToastAfter(8000);
}

function hideToastAfter(ms) {
	clearTimeout(toastTimer);
	toastTimer = setTimeout(() => { toast.hidden = true; }, ms);
}

toastCopy.addEventListener('click', async () => {
	try {
		await navigator.clipboard.writeText(toastText.textContent);
		toastCopy.textContent = 'copied';
		hideToastAfter(2000);
	} catch {
		toastCopy.textContent = 'copy failed';
	}
});

document.querySelectorAll('a[href^="mailto:"]').forEach((a) => a.addEventListener('click', () => showEmail(a.href)));

document.querySelectorAll('[data-open-menu]').forEach((el) => el.addEventListener('click', openMenu));

document.addEventListener('keydown', (e) => {
	if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') openMenu(e);
});
