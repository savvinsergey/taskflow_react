import boundaries from "./fsd-boundaries.mjs";
import nx from "@nx/eslint-plugin";
import baseConfig from "../../eslint.config.mjs";

export default [
    ...nx.configs["flat/react"],
    ...baseConfig,
    {
        files: [
            "**/*.ts",
            "**/*.tsx",
            "**/*.js",
            "**/*.jsx"
        ],
        plugins: { fsd: { rules: { boundaries } } },
        rules: { "fsd/boundaries": "error" }
    }
];
