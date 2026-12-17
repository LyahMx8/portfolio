const fs = require('fs');
const path = require('path');
const https = require('https');

// Mapeo de tus marcas a su dominio oficial
const marcas = {
  'northstar-bluescope': 'bluescope.com',
  'cemex': 'cemex.com',
  'banco-pichincha': 'pichincha.com',
  'veklury': 'veklury.com',
  'healthy-sexuals': 'healthysexuals.com',
  'rinvoq': 'rinvoq.com',
  'biktarvy': 'biktarvy.com',
  'help-stop-the-virus': 'helpstopthevirus.com',
  'skyrizi': 'skyrizi.com',
  'venclexta': 'venclexta.com',
  'crohns-and-colitis': 'crohnscolitisfoundation.org',
  'eczema-hq': 'eczemahq.com',
  'supernus': 'supernus.com',
  'apokyn': 'apokyn.com',
  'glauser': 'glauser.com.co',
  'haceb': 'haceb.com',
  'calzacosta': 'calzacosta.com',
  'adidas': 'adidas.com',
  'reebok': 'reebok.com',
  'vivanda': 'vivanda.com.pe',
  'mic': 'mic.com.co',
  'littlemic': 'littlemic.com.co',
  'movies': 'moviesshop.co',
  'farmacias-pasteur': 'farmaciaspasteur.com.co',
  'pilatos': 'pilatos.com',
  'coopidrogas': 'coopidrogas.com.co',
  'colombina': 'colombina.com',
  'honda-motos': 'motos.honda.com.co',
  'htcolombia': 'htcolombia.com',
  'ayuda-en-accion': 'ayudaenaccion.org.co',
  'cavelier': 'cavelier.com',
  'avvio': 'avvio.com',
  'titularizadora': 'titularizadora.com',
  'canon': 'canon.com.co',
  'mercadolibre-tucarro': 'tucarro.com.co',
  'laboratorios-merey': 'laboratoriosmerey.com'
};

const dir = path.join(__dirname, 'logos');
if (!fs.existsSync(dir)) fs.mkdirSync(dir);

Object.entries(marcas).forEach(([nombre, dominio]) => {
  // Unavatar busca automáticamente en Clearbit, Brandfetch y favicons en alta resolución
  const url = `https://unavatar.io/${dominio}?fallback=false`;
  const filePath = path.join(dir, `${nombre}.png`);

  https.get(url, (res) => {
    if (res.statusCode === 200) {
      const file = fs.createWriteStream(filePath);
      res.pipe(file);
      file.on('finish', () => {
        file.close();
        console.log(`✅ Descargado: ${nombre}`);
      });
    } else {
      console.log(`⚠️ No encontrado automáticamente: ${nombre} (${dominio})`);
    }
  }).on('error', (err) => {
    console.log(`❌ Error con ${nombre}: ${err.message}`);
  });
});