import fs from "node:fs";
import path from "node:path";
import { createJiti } from "jiti";
import { describe, expect, it } from "vitest";
import {
  buildPluginLoaderJitiOptions,
  resolvePluginSdkScopedAliasMap,
} from "../../src/plugins/sdk-alias.ts";

describe("line runtime api", () => {
  it("loads through Jiti without duplicate export errors", () => {
    const distPluginSdkRoot = path.join(process.cwd(), "dist", "plugin-sdk");
    if (!fs.existsSync(distPluginSdkRoot)) {
      return;
    }
    const runtimeApiPath = path.join(process.cwd(), "extensions", "line", "runtime-api.ts");
    const jiti = createJiti(import.meta.url, {
      ...buildPluginLoaderJitiOptions(resolvePluginSdkScopedAliasMap({ modulePath: runtimeApiPath })),
      tryNative: false,
    });

    expect(jiti(runtimeApiPath)).toMatchObject({
      buildTemplateMessageFromPayload: expect.any(Function),
      downloadLineMedia: expect.any(Function),
      isSenderAllowed: expect.any(Function),
      probeLineBot: expect.any(Function),
      pushMessageLine: expect.any(Function),
    });
  }, 240_000);
});
