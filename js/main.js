const CMDS = [
	['whoami', 'Eran. Infra and reliability engineer.\n20 years in production: Google, Jump Trading, Auros.'],
	['uptime', 'up 20 years, load average: calm, calm, calm'],
	['ping eran', '64 bytes from eran.xyz: icmp_seq=1 ttl=64 time=0.04 ms\n(usually replies within a day)'],
	['contact', '→ opening mail…', 'mailto:eran@eran.xyz'],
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
}

function filter() {
	const query = input.value.trim().toLowerCase();
	visible = CMDS.filter(([name]) => name.includes(query));
	selected = 0;
	render();
}

function openMenu(event) {
	if (event) event.preventDefault();
	if (!menu.open) menu.showModal();
	input.value = '';
	out.textContent = '';
	filter();
	input.focus();
}

function run(i) {
	const cmd = visible[i];
	if (!cmd) return;
	const [, reply, url] = cmd;
	out.textContent = reply;
	if (!url) return;
	if (url.startsWith('mailto:')) {
		copyEmail(url);
		window.location.href = url;
	}
	else window.open(url, '_blank', 'noopener');
}

input.addEventListener('input', filter);
input.addEventListener('keydown', (e) => {
	if (e.key === 'ArrowDown') selected = Math.min(selected + 1, visible.length - 1);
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
let toastTimer;

function showToast(text) {
	toast.textContent = text;
	toast.hidden = false;
	clearTimeout(toastTimer);
	toastTimer = setTimeout(() => { toast.hidden = true; }, 2500);
}

function copyEmail(mailto) {
	const address = mailto.replace('mailto:', '');
	showToast(address);
	navigator.clipboard?.writeText(address).then(() => showToast(`copied ${address}`), () => {});
}

document.querySelectorAll('a[href^="mailto:"]').forEach((a) => a.addEventListener('click', () => copyEmail(a.href)));

document.querySelectorAll('[data-open-menu]').forEach((el) => el.addEventListener('click', openMenu));

document.addEventListener('keydown', (e) => {
	if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') openMenu(e);
});
