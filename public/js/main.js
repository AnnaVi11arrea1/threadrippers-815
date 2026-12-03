for (const n of document.querySelectorAll('[data-year]')) n.textContent = new Date().getFullYear();

// Hide events whose date has passed, so the list never shows stale ones.
const today = new Date().toLocaleDateString('en-CA'); // YYYY-MM-DD in local time
const events = [...document.querySelectorAll('.event[data-date]')];
for (const e of events) if (e.dataset.date < today) e.hidden = true;
if (events.every((e) => e.hidden)) document.getElementById('no-events').hidden = false;

// Terminal "typing" effect. The full text is already in the HTML (readable without JS,
// and by screen readers); here we just reveal it line by line.
const term = document.getElementById('term');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (term && !reduceMotion) {
  const lines = [...term.querySelectorAll('p')];
  const cmd = lines[0].querySelector('.t-cmd');
  const fullCmd = cmd.textContent;
  for (const line of lines.slice(1)) line.style.visibility = 'hidden';
  cmd.textContent = '';

  let i = 0;
  const typeCmd = () => {
    cmd.textContent = fullCmd.slice(0, ++i);
    if (i < fullCmd.length) setTimeout(typeCmd, 45 + Math.random() * 40);
    else setTimeout(() => revealLine(1), 300);
  };
  const revealLine = (n) => {
    if (n >= lines.length) return;
    lines[n].style.visibility = '';
    setTimeout(() => revealLine(n + 1), n === 1 ? 450 : 170);
  };
  setTimeout(typeCmd, 400);
}

const discordPresence = document.getElementById('discord-presence');
if (discordPresence) {
  const updateDiscordPresence = async () => {
    try {
      const response = await fetch('https://discord.com/api/guilds/1555398429797261472/widget.json', {
        credentials: 'omit',
        referrerPolicy: 'no-referrer',
        signal: AbortSignal.timeout(8000),
      });
      if (!response.ok) throw new Error('Discord widget unavailable');
      const { presence_count: count, instant_invite: invite } = await response.json();
      if (!Number.isSafeInteger(count) || count < 0) throw new Error('Invalid online count');

      discordPresence.textContent = `${count.toLocaleString()} ${count === 1 ? 'member' : 'members'} online`;
      discordPresence.hidden = false;
      if (typeof invite === 'string' && /^https:\/\/discord(?:\.gg\/|\.com\/invite\/)[A-Za-z0-9-]+$/.test(invite)) {
        document.getElementById('discord-join').href = invite;
      }
    } catch {
      discordPresence.hidden = true;
    }
  };

  updateDiscordPresence();
  setInterval(() => {
    if (!document.hidden) updateDiscordPresence();
  }, 60000);
}
