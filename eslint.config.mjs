import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Bereich „Netze“ (aus NoSinglePoint übernommen): 3D-Szene und Simulator rechnen bewusst mit Zufall im Aufbau
  // und setzen Zustand aus der Adresse (#whatif=…). Erprobt und getestet; die React-Compiler-Regeln gelten hier als Hinweis.
  {
    files: ["src/networks/**"],
    rules: {
      "react-hooks/purity": "warn",
      "react-hooks/immutability": "warn",
      "react-hooks/set-state-in-effect": "warn",
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
