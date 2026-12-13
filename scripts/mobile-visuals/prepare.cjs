// Run only against a fresh working copy of this lab branch, outside the release pipeline.
const fs=require("node:fs");
const path=require("node:path");
if(process.env.MIMT_VISUALS!=="samples")throw Error('Test context required');
process.chdir(path.resolve(__dirname,'../../apps/mobile'));
const json=JSON.parse(fs.readFileSync('package.json'));
if(json.main!=='expo-router/entry')throw Error('New workspace required');
for(const f of ['visuals.jsx','fixtures.js'])fs.copyFileSync(path.join(__dirname,f),f);
fs.writeFileSync('package.json',JSON.stringify({...json,main:'./visuals.jsx'},null,2));
const config=fs.readFileSync('app.config.ts','utf8').replace('name: "MIMT",','name: "MIMT Exemples",')
 .replace('package: "ca.mimt.app"', 'package: "ca.mimt.visuals"')
 .replace('blockedPermissions: [','blockedPermissions: ["android.permission.INTERNET",')
 .replace('"./plugins/withUnifiedFirebaseMessaging",','');
fs.writeFileSync('app.config.ts',config);
fs.appendFileSync('metro.config.js',`
const testModules = /\\/src\\/(auth\\/session|api\\/client|services\\/(call|iap)|components\\/Ads)$/;
const originalResolver = config.resolver.resolveRequest;
config.resolver.resolveRequest = (ctx, moduleName, platform) => {
  const dir = path.dirname(ctx.originModulePath);
  if (dir.startsWith(projectRoot + path.sep) && !dir.includes('node_modules') &&
      (moduleName === 'expo-router' || testModules.test(path.resolve(dir,moduleName)))) {
    return {type:"sourceFile",filePath:path.join(projectRoot,'fixtures.js')};
  }
  return (originalResolver || ctx.resolveRequest)(ctx, moduleName, platform);
};
`);
