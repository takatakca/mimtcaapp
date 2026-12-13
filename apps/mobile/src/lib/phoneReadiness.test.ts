import { describe, expect, it } from "vitest";
import { healthyResponse, inboundLabel, permissionLabel, retentionLabel } from "./phoneReadiness";

describe("mobile phone checks", () => {
  it("does not infer retention from a plan when the line has changed state", () => {
    expect(retentionLabel("grace","premium")).toBe("check.grace");
    expect(retentionLabel("porting_in","lock")).toBe("check.transfer");
    expect(retentionLabel("porting_out","premium")).toBe("check.transfer");
    expect(retentionLabel("quarantine","business_pro")).toBe("check.unavailable");
    expect(retentionLabel("released","free")).toBe("check.unavailable");
    expect(retentionLabel("active","business")).toBe("check.kept");
    expect(retentionLabel("active","free")).toBe("check.active");
  });
  it("keeps build capability, registration and sign-in distinct", () => {
    expect(inboundLabel(false,true,true)).toBe("check.noPush");
    expect(inboundLabel(true,false,true)).toBe("check.signIn");
    expect(inboundLabel(true,true,false)).toBe("check.waiting");
    expect(inboundLabel(true,true,true)).toBe("check.registered");
  });
  it("never treats an undetermined permission or unknown response as a pass", () => {
    expect(permissionLabel("granted")).toBe("check.allowed");
    expect(permissionLabel("denied")).toBe("check.denied");
    expect(permissionLabel("undetermined")).toBe("check.notAsked");
    expect(permissionLabel(null)).toBe("check.unknown");
    expect(healthyResponse(true,{ok:true})).toBe(true);
    expect(healthyResponse(false,{ok:true})).toBe(false);
    expect(healthyResponse(true,{ok:"true"})).toBe(false);
    expect(healthyResponse(true,null)).toBe(false);
  });
});
