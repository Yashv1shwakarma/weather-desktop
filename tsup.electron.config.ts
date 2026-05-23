import { defineConfig } from "tsup";

export default defineConfig({
  entry: ["electron/main.ts", "electron/preload.ts"],
  format: ["cjs"],
  dts: false,
  sourcemap: true,
  clean: true,
  outDir: "dist-electron",
  target: "node18",
  platform: "node",
  external: ["electron"],
});

