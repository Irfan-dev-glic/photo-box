// Backgrounds use the same 1080×1920 coordinates in previews and exports.
function artwork(body: string): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" viewBox="0 0 1080 1920">${body}</svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

function heading(title: string, label: string, color: string, family = 'sans-serif') {
  return `<g fill="${color}" text-anchor="middle">
    <text x="540" y="103" font-family="monospace" font-size="25" font-weight="700" letter-spacing="7">${label}</text>
    <text x="540" y="191" font-family="${family}" font-size="80" font-weight="bold">${title}</text>
  </g>`;
}

const sparkle = 'M0-32 Q5-5 32 0 Q5 5 0 32 Q-5 5-32 0 Q-5-5 0-32Z';
const petal = 'M0 0 C-40-16-42-60-15-50 Q0-67 15-50 C42-60 40-16 0 0Z';

export const frameArtwork = {
  aurora: artwork(`
    <defs><linearGradient id="night" x2="75%" y2="100%"><stop stop-color="#251146"/><stop offset=".52" stop-color="#54276C"/><stop offset="1" stop-color="#2A1649"/></linearGradient>
    <radialGradient id="glow"><stop stop-color="#F468AA" stop-opacity=".9"/><stop offset="1" stop-color="#F468AA" stop-opacity="0"/></radialGradient></defs>
    <path fill="url(#night)" d="M0 0h1080v1920H0z"/><ellipse cx="990" cy="470" rx="590" ry="920" fill="url(#glow)"/>
    <ellipse cx="10" cy="1500" rx="540" ry="530" fill="url(#glow)"/>
    <rect x="37" y="41" width="1006" height="1838" rx="72" fill="none" stroke="#FCD1FF" stroke-opacity=".7" stroke-width="3"/>
    <g fill="#FFE1FE"><path d="${sparkle}" transform="translate(139 155)"/><path d="${sparkle}" transform="translate(941 153)"/><path d="${sparkle}" transform="translate(540 1730) scale(.7)"/></g>
    ${heading('Aurora Blush', 'NIGHT LIGHTS / 01', '#FFF4FE')}`),
  matcha: artwork(`
    <defs><pattern id="check" width="76" height="76" patternUnits="userSpaceOnUse"><path fill="#A3C567" d="M0 0h38v38H0zm38 38h38v38H38z"/></pattern></defs>
    <path fill="#E5F3BB" d="M0 0h1080v1920H0z"/><path fill="url(#check)" opacity=".34" d="M0 0h1080v1920H0z"/>
    <rect x="47" y="46" width="986" height="1828" rx="74" fill="#EFF8D1" stroke="#456522" stroke-width="5"/>
    <path d="M137 180Q121 114 209 119Q210 169 137 180M943 180Q959 114 871 119Q870 169 943 180" fill="#8DB745"/>
    <path d="M420 1713h240" stroke="#799D38" stroke-width="7" stroke-linecap="round" stroke-dasharray="4 20"/>
    ${heading('Matcha Bento', 'THE SOFT CUT / 02', '#273919')}`),
  zine: artwork(`
    <defs><pattern id="dots" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="4" cy="4" r="2.5" fill="#675545" opacity=".2"/></pattern></defs>
    <path fill="#F5EBDD" d="M0 0h1080v1920H0z"/><path fill="url(#dots)" d="M0 0h1080v1920H0z"/>
    <path stroke="#241B17" stroke-width="6" fill="none" d="M57 59h966v1802H57zM86 222h908M86 236h908"/>
    <path d="M0 1695l166 12 106-17 150 13 141-11 191 11 129-17 197 12v38H0z" fill="#C83329"/>
    <path d="M803 293l171-48 15 52-174 51zM95 1594l165-32 10 55-161 35z" fill="#CC9A68" opacity=".65"/>
    ${heading('INDIE ZINE', 'VOLUME 01 / PRINT EDITION', '#241B17', 'serif')}`),
  holo: artwork(`
    <defs><linearGradient id="foil" x2="90%" y2="100%"><stop stop-color="#EAD6FE"/><stop offset=".22" stop-color="#9FAEFD"/><stop offset=".42" stop-color="#BEFFEA"/><stop offset=".62" stop-color="#F6BAEB"/><stop offset=".82" stop-color="#B4B8FD"/><stop offset="1" stop-color="#E3FBFF"/></linearGradient></defs>
    <path fill="url(#foil)" d="M0 0h1080v1920H0z"/>
    <rect x="35" y="36" width="1010" height="1848" rx="115" fill="none" stroke="#FFF" stroke-opacity=".72" stroke-width="8"/>
    <g fill="#FFF" stroke="#544481" stroke-width="2"><path d="${sparkle}" transform="translate(150 150) scale(1.35)"/><path d="${sparkle}" transform="translate(930 150) scale(1.35)"/><path d="${sparkle}" transform="translate(540 955) scale(.75)"/><path d="${sparkle}" transform="translate(540 1719)"/></g>
    ${heading('Holo Pop', 'CHROME MEMORY / 04', '#231946')}`),
  sakura: artwork(`
    <defs><pattern id="petals" width="175" height="230" patternUnits="userSpaceOnUse"><path d="${petal}" fill="#EF91AB" opacity=".45" transform="translate(53 68) rotate(37) scale(.48)"/><path d="${petal}" fill="#CE547D" opacity=".32" transform="translate(132 180) rotate(-44) scale(.37)"/></pattern></defs>
    <path fill="#FFF1F4" d="M0 0h1080v1920H0z"/><path fill="url(#petals)" d="M0 0h1080v1920H0z"/>
    <rect x="65" y="51" width="950" height="1818" rx="140" fill="none" stroke="#C75B82" stroke-width="4" stroke-dasharray="3 14" stroke-linecap="round"/>
    <g transform="translate(540 1722) scale(.7)" fill="#D55C8A">${[0, 72, 144, 216, 288].map((angle) => `<path d="${petal}" transform="rotate(${angle})"/>`).join('')}<circle r="12" fill="#FFF1F4"/></g>
    ${heading('Sakura Rain', 'IN FULL BLOOM / 05', '#6C2343', 'serif')}`),
  postcard: artwork(`
    <defs><pattern id="airmail" width="120" height="120" patternUnits="userSpaceOnUse" patternTransform="rotate(32)"><path fill="#AB3C35" d="M0 0h29v120H0z"/><path fill="#3C5778" d="M60 0h29v120H60z"/></pattern></defs>
    <path fill="#F5E8CE" d="M0 0h1080v1920H0z"/><path fill="url(#airmail)" d="M0 0h1080v1920H0z"/><path fill="#F5E8CE" d="M37 37h1006v1846H37z"/>
    <rect x="837" y="65" width="135" height="119" rx="5" fill="#E9D3AA" stroke="#AB3C35" stroke-width="5" stroke-dasharray="4 7"/>
    <text x="905" y="136" fill="#AB3C35" font-family="monospace" font-size="44" text-anchor="middle">06</text>
    <path stroke="#AB3C35" stroke-width="4" d="M115 218h850m-785 1500h720"/>
    ${heading('Par Avion', 'AIR MAIL / PHOTO CLUB', '#273854', 'serif')}`),
};