import test from "node:test";
import assert from "node:assert/strict";
import { summary, matches, inspect } from "./host-status.mjs";

const sha = "a".repeat(40);
const site = { name: "mimt-web", git_repository: "takatakca/mimtcaapp", git_branch: "main", fqdn: "https://mimt.ca", uuid: "site123" };
const env = { GITHUB_REPOSITORY:site.git_repository, GITHUB_SHA:sha, GITHUB_EVENT_NAME:"workflow_dispatch",
  GITHUB_REF:"refs/heads/main", COOLIFY_TOKEN:"fixture", COOLIFY_URL:"https://hosting.invalid/api/v1/" };
test("provider logs, configuration, identifiers and arbitrary strings are omitted", () => {
  const entry = { commit: sha, is_webhook:true, status:"queued", logs:"private", configuration_snapshot: {private:1}, deployment_uuid:"private" };
  assert.deepEqual(summary({ deployments:[entry,{ status:"private", commit:"private" }] },sha),[
    { revision:"current", status:"queued", source:"push" },{ revision:"unspecified", status:"unknown", source:"unspecified" }]);
  assert.equal(summary(Array(4).fill(entry),sha).length,3);
});
test("only the expected MIMT production domain, repository and branch match", () => {
  assert.equal(matches(site,0),true);
  for (const patch of [{git_branch:"demo"},{git_repository:"another/app"},{fqdn:"https://other.invalid"},{uuid:"../apps"},{fqdn:[site.fqdn]},{git_repository:[site.git_repository]}])
    assert.equal(matches({...site,...patch},0),false);
  assert.equal(matches(site,1),false);
});
test("only GET on the configured HTTPS service, with no redirects or non-MIMT targets", async () => {
  const paths = [];
  const res=await inspect(env,async (url,opts) => {
    const u=new URL(url);
    paths.push([u.origin, u.pathname, opts.method, opts.redirect]);
    const json = u.pathname.endsWith("resources") ? [site,{name:"unrelated",uuid:"ignored"}] :
      u.pathname.includes("/deployments/") ? [{status:"finished",commit:sha}] : site;
    return {ok:true,status:200,json:async()=>json};
  });
  assert.equal(res[0].deployments[0].status,"finished");
  assert.equal(res[1].status,"no unique MIMT target");
  assert.deepEqual(paths,["resources","applications/site123","deployments/applications/site123"]
    .map(p=>["https://hosting.invalid","/api/v1/"+p,"GET","error"]));
});
test("rejects untrusted context before networking", async () => {
  let requests=0;
  for (const p of [{GITHUB_REF:"refs/heads/feature"},{GITHUB_EVENT_NAME:"push"},{GITHUB_REPOSITORY:"other/mimtcaapp"},
                   {COOLIFY_URL:"http://hosting.invalid"},{COOLIFY_URL:"https://hosting.invalid/?extra=1"},{COOLIFY_URL:"https://user@hosting.invalid"}])
    await assert.rejects(inspect({...env,...p},()=>{requests++}));
  assert.equal(requests,0);
});
test("errors reveal only allowlisted HTTP status codes", async () => {
  const out=await inspect(env,async()=>({ok:false,status:401,statusText:"private"}));
  assert.equal(out.length,3);
  assert.ok(out.every(r=>r.status==="HTTP 401"));
  assert.doesNotMatch(JSON.stringify(out),/private|fixture/);
  const err=await inspect(env,async()=>{throw Error("private")});
  assert.doesNotMatch(JSON.stringify(err),/private|fixture/);
});

test("read-only discovery supports a renamed API only after a unique resource and exact detail", async () => {
  const api = { ...site, name: "different", type: "application", uuid: "api-123", fqdn: "https://api.mimt.ca" };
  async function lookup(rows, detail, status = 200) {
    const paths = [];
    const result = await inspect(env, async (url, init) => {
      paths.push(new URL(url).pathname);
      assert.equal(init.method, "GET");
      const data = paths.length === 1 ? rows : paths.length === 2 ? detail : [{ status: "finished", commit: sha }];
      return { status, json: async () => data };
    });
    return { api: result[2], paths };
  }
  const ok = await lookup([api], api);
  assert.equal(ok.api.deployments[0].revision, "current");
  assert.deepEqual(ok.paths, ["/api/v1/resources", "/api/v1/applications/api-123", "/api/v1/deployments/applications/api-123"]);
  for (const rows of [[api, api], [api, { name: "mimt-api", uuid: "untrusted" }], [{ ...api, type: "database" }]]) {
    assert.equal((await lookup(rows, api)).paths.length, 1);
  }
  for (const patch of [{ git_branch: "dev" }, { git_repository: "other/app" }, { uuid: "other-123" }, { fqdn: site.fqdn }]) {
    const invalid = await lookup([api], { ...api, ...patch });
    assert.equal(invalid.paths.length, 2);
    assert.equal(invalid.api.status, "target not confirmed");
  }
  for (const status of [201, 206, 302]) {
    const rejected = await lookup([api], api, status);
    assert.ok(!rejected.api.deployments);
    assert.ok(!rejected.paths.some(path => path.includes("/applications/")));
  }
});
