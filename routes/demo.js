var express = require('express');
var router = express.Router();
var fs = require('fs');
var { checkSession } = require('./auth/session-mgmt');

function readJsonSafe(filePath, fallback) {
  try {
    if (fs.existsSync(filePath)) {
      return JSON.parse(fs.readFileSync(filePath, 'utf8'));
    }
  } catch (err) {
    console.error(`Failed reading ${filePath}:`, err);
  }
  return fallback;
}

router.get('/', function (req, res) {
  let sessionInfo = checkSession(req, res) || {};
  let isAdmin = Boolean(sessionInfo.isAdmin);
  let isowner = Boolean(sessionInfo.isowner);

  const molCatalog = readJsonSafe('./public/catalog/molfileCatalog.json', {});
  const modelCatalog = readJsonSafe('./public/catalog/modelFileCatalog.json', []);
  const sceneCatalog = readJsonSafe('./public/catalog/sceneCatalog.json', {});

  res.render('demo', {
    title: 'ChemAR — Interactive Interview Demo',
    isAdmin,
    isowner,
    molCatalog,
    modelCatalog,
    sceneCatalog,
  });
});

module.exports = router;
