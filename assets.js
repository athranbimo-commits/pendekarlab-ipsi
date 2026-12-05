// Pengelola Foto Atlet & Logo Perguruan IPSI (Foto & Logo Asli + Fallback SVG Otomatis)

window.SILAT_ASSETS = {
  athleteFiles: {
    hanifan: './assets/hanifan.jpg',
    iqbal: './assets/iqbal.jpg',
    denny: './assets/denny.jpg',
    pipiet: './assets/pipiet.jpg',
    wewey: './assets/wewey.jpg',
    puspa: './assets/puspa.gif',
    sarah: './assets/sarah.jpg',
    yola_hendy: './assets/yola-hendy.jpg',
    khoirudin: './assets/mustakim.jpg',
    jeni: './assets/jeni.jpg',
    atifa: './assets/atifa.jpg'
  },

  athleteFallbackUrls: {
    hanifan: 'https://silo.kompas.id/wp-content/uploads/2018/08/hanifan.jpg',
    iqbal: 'https://s3.pixie.deka.dev/kaltimkece/media/01gxy9nyh23qrhhm9bpj1e3dm6/conversions/iqbal-pesilat-kaltim-yang-berlaga-di-asian-games-2018-800.jpg',
    denny: 'https://silat.net/wp-content/uploads/2020/09/dennyaprisani.jpg',
    pipiet: 'https://asset.kompas.com/crops/PXje93e4v2Ju1ejfo0EQoZlK4kc=/0x0:1000x667/1200x800/data/photo/2018/08/29/3692356157.jpg',
    wewey: 'https://cdns.klimg.com/bola.net/library/upload/21/2018/08/996x664/asian-games_ea78c61.jpg',
    puspa: 'https://asset.kompas.com/crops/GTgdHdmI19OgrwsAgLTKb8tLtEw=/50x0:929x586/1200x800/data/photo/2018/08/27/2868299408.gif',
    sarah: 'https://rricoid-assets.obs.ap-southeast-4.myhuaweicloud.com/berita/Surabaya/o/1735832746873-InShot_20241231_113723614/rnpigl8intacv0u.jpeg',
    yola_hendy: 'https://assetd.kompas.id/UEIBqIPqYumJnUL1Zvy8PBxkZDY=/1024x576/smart/filters:format(webp):quality(80)/https://kompas.id/wp-content/uploads/2018/09/20180903_SOSOK_C_web.jpg',
    khoirudin: 'https://koniklaten.or.id/app/uploads/2021/12/mustakim.jpg',
    jeni: 'https://micms.mediaindonesia.com/storage/app/media/FOTO/Operator/15-Jeni%20Elvis.jpg',
    atifa: 'https://shterate.or.id/wp-content/uploads/2023/05/IMG-20230510-WA0123.jpg'
  },

  perguruanFiles: {
    IPSI: './assets/logo-ipsi-256.png',
    TS: './assets/logo-tapak-suci.jpg',
    PSHT: './assets/logo-psht.png',
    MP: './assets/logo-merpati-putih.png',
    PD: './assets/logo-perisai-diri.jpg',
    PN: './assets/logo-pagar-nusa.png',
    PP: './assets/logo-perisai-putih.png',
    ASAD: './assets/logo-persinas-asad.jpg',
    BN: './assets/logo-bakti-negara.png'
  },

  perguruanFallbackUrls: {
    TS: 'http://student-activity.binus.ac.id/himdkv/wp-content/uploads/sites/11/2021/09/ts1.jpg',
    PSHT: 'https://images.seeklogo.com/logo-png/42/2/psht-persaudaraan-setia-hati-terate-logo-png_seeklogo-425941.png',
    MP: 'https://sman1jember.sch.id/asset/foto_statis/LogoMerpatiPutih.png',
    PD: 'https://img.lazcdn.com/g/p/2c2e71bcbe74196fd6f795a0888d97bd.jpg_720x720q80.jpg',
    PN: 'https://pagarnusa.or.id/wp-content/uploads/2023/01/LOGO-PAGAR-NUSA.png',
    PP: 'https://perisaiputihjakartabarat.wordpress.com/wp-content/uploads/2017/01/lambang2bperisai2bputih.png',
    ASAD: 'http://student-activity.binus.ac.id/himdkv/wp-content/uploads/sites/11/2021/09/d2fc8a1b3bcc04d2b84af2eea7d15ff7.jpg',
    BN: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjsN6hEPBiS2ewMKd7p1P3qGfkvRsnTKIzL4vaPDOkSwXpffnv7gbu6zOv7jbp06D4mGXSq0zT00Y-B733o8qxH-pyLtedPoYi2qKpDZp-0mhvNy7IV4IqQCuE6CFES15uXrbpptJbe48c/s1600/Bakti_Negara_logo.png'
  },

  getPerguruanLogo(pg) {
    const short = (pg.short || '').toUpperCase();
    if (short && this.perguruanFiles[short]) {
      return this.perguruanFiles[short];
    }
    return this.getPerguruanSvgFallback(pg);
  },

  getPerguruanSvgFallback(pg) {
    const palette = {
      organisasi: { bg1: '#1e3a8a', bg2: '#7f1d1d', accent: '#fbbf24', ring: '#f59e0b' },
      historis: { bg1: '#7f1d1d', bg2: '#1e1b4b', accent: '#fbbf24', ring: '#f59e0b' },
      nasional: { bg1: '#064e3b', bg2: '#0f172a', accent: '#34d399', ring: '#fbbf24' },
      daerah: { bg1: '#78350f', bg2: '#18181b', accent: '#f97316', ring: '#fde047' }
    };
    const p = palette[pg.scale] || palette.daerah;
    const short = (pg.short || pg.name.slice(0, 3)).toUpperCase();

    let symbol = '';
    switch (pg.motif) {
      case 'lotus':
        symbol = `<path d="M50 22 C56 34 66 38 64 50 C62 60 54 64 50 66 C46 64 38 60 36 50 C34 38 44 34 50 22 Z" fill="${p.accent}" opacity="0.9"/>
                  <path d="M50 32 C54 40 58 45 50 56 C42 45 46 40 50 32 Z" fill="#dc2626"/>`;
        break;
      case 'sun':
        symbol = `<circle cx="50" cy="46" r="15" fill="${p.accent}"/>
                  <path d="M50 20 L53 29 L47 29 Z M50 72 L53 63 L47 63 Z M24 46 L33 43 L33 49 Z M76 46 L67 43 L67 49 Z" fill="${p.accent}"/>
                  <circle cx="50" cy="46" r="7" fill="#dc2626"/>`;
        break;
      case 'shield':
        symbol = `<path d="M32 26 H68 V46 C68 60 50 70 50 70 C50 70 32 60 32 46 Z" fill="none" stroke="${p.accent}" stroke-width="3.5"/>
                  <path d="M38 34 L62 58 M62 34 L38 58" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`;
        break;
      case 'dove':
        symbol = `<path d="M22 44 Q38 28 50 42 Q62 28 78 44 Q62 46 50 56 Q38 46 22 44 Z" fill="#ffffff"/>
                  <circle cx="50" cy="34" r="4" fill="${p.accent}"/>`;
        break;
      case 'trident':
        symbol = `<path d="M50 22 V68 M36 30 V42 Q36 50 50 50 Q64 50 64 42 V30" fill="none" stroke="${p.accent}" stroke-width="3.5" stroke-linecap="round"/>
                  <circle cx="50" cy="22" r="3" fill="#fff"/>`;
        break;
      case 'kujang':
        symbol = `<path d="M54 22 C64 30 62 44 50 52 C42 57 44 66 48 70 C40 64 38 52 46 44 C54 36 54 28 54 22 Z" fill="${p.accent}"/>
                  <circle cx="54" cy="34" r="2.5" fill="#7f1d1d"/>`;
        break;
      default:
        symbol = `<polygon points="50,20 57,38 76,38 61,49 67,67 50,56 33,67 39,49 24,38 43,38" fill="${p.accent}" opacity="0.9"/>`;
    }

    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${p.bg1}"/>
          <stop offset="100%" stop-color="${p.bg2}"/>
        </linearGradient>
      </defs>
      <circle cx="50" cy="50" r="46" fill="url(#g)" stroke="${p.ring}" stroke-width="3.5"/>
      ${symbol}
      <rect x="20" y="72" width="60" height="16" rx="8" fill="#0b0d12" stroke="${p.ring}" stroke-width="1.2"/>
      <text x="50" y="83.5" text-anchor="middle" font-family="Arial,sans-serif" font-weight="800" font-size="9.5" fill="#ffffff">${short}</text>
    </svg>`;

    return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
  },

  getAthletePortrait(athlete) {
    if (athlete.id && this.athleteFiles[athlete.id]) {
      return this.athleteFiles[athlete.id];
    }
    return this.getAthleteSvgFallback(athlete);
  },

  getAthleteSvgFallback(athlete) {
    const isFemale = athlete.gender === 'putri';
    const hasHijab = Boolean(athlete.hijab);
    const isSeni = athlete.category === 'seni';
    const sashColor = isSeni ? '#f59e0b' : '#dc2626';
    const bgAccent = isSeni ? '#78350f' : '#7f1d1d';
    const skin = athlete.skin || '#d99b72';
    const initials = athlete.name
      .split(' ')
      .slice(0, 2)
      .map((w) => w[0])
      .join('')
      .toUpperCase();

    const hairOrHijab = hasHijab
      ? `<path d="M30 46 C30 22 70 22 70 46 L74 68 C64 73 36 73 26 68 Z" fill="#111827" stroke="#fbbf24" stroke-width="1.2"/>
         <ellipse cx="50" cy="44" rx="14" ry="16" fill="${skin}"/>`
      : isFemale
      ? `<path d="M32 45 C32 23 68 23 68 45 L69 58 L31 58 Z" fill="#18181b"/>
         <ellipse cx="50" cy="44" rx="14" ry="16" fill="${skin}"/>`
      : `<path d="M35 38 C35 24 65 24 65 38 Z" fill="#111827"/>
         <ellipse cx="50" cy="44" rx="14" ry="16" fill="${skin}"/>`;

    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${bgAccent}"/>
          <stop offset="100%" stop-color="#0b0d12"/>
        </linearGradient>
      </defs>
      <rect width="100" height="100" rx="16" fill="url(#bg)"/>
      <path d="M18 98 C20 72 34 65 50 65 C66 65 80 72 82 98 Z" fill="#111827" stroke="#334155" stroke-width="1.2"/>
      <path d="M40 66 L50 82 L60 66" fill="none" stroke="${sashColor}" stroke-width="3.5" stroke-linejoin="round"/>
      <rect x="27" y="84" width="46" height="6" rx="2" fill="${sashColor}"/>
      ${hairOrHijab}
      <rect x="6" y="6" width="26" height="14" rx="5" fill="rgba(11,13,18,0.8)" stroke="#fbbf24" stroke-width="0.9"/>
      <text x="19" y="16" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="8" fill="#fbbf24">${initials}</text>
    </svg>`;

    return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
  }
};
