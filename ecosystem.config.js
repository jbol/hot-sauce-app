// PM2 config for Hostinger VPS deployment
module.exports = {
  apps: [{
    name: 'hot-sauce-app',
    script: 'server.js',
    instances: 1,             // SQLite doesn't support multiple writers
    exec_mode: 'fork',
    env_production: {
      NODE_ENV: 'production',
      PORT: 3000
    },
    watch: false,
    max_memory_restart: '256M',
    error_file: './logs/err.log',
    out_file: './logs/out.log',
    merge_logs: true,
    time: true
  }]
};
