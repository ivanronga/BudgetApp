const path = require('path');
require('dotenv').config();
const FtpDeploy = require('ftp-deploy');

const ftpDeploy = new FtpDeploy();

ftpDeploy
  .deploy({
    user:       process.env.FTP_USER,
    password:   process.env.FTP_PASSWORD,
    host:       process.env.FTP_HOST,
    port:       21,
    localRoot:  path.join(__dirname, 'dist'),
    remoteRoot: process.env.FTP_REMOTE_PATH,
    include:    ['*', '**/*'],
    deleteRemote: false,
    forcePasv:  true,
  })
  .then(() => console.log('Deploy complete.'))
  .catch(err => { console.error('Deploy failed:', err); process.exit(1); });
