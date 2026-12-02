// Configuration PM2 : garde le bot en ligne 24 h/24 et le relance s'il s'arrête.
//   pm2 start ecosystem.config.cjs && pm2 save && pm2 startup
module.exports = {
  apps: [
    {
      name: 'ligue-des-ombres-bot',
      script: 'src/index.js',
      cwd: __dirname,
      instances: 1,
      autorestart: true,
      restart_delay: 5000,
      max_restarts: 50,
      env: { NODE_ENV: 'production' },
    },
  ],
};
