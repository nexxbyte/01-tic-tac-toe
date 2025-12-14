import js from "@eslint/js";
import globals from "globals";
import pluginReact from "eslint-plugin-react";

export default [
	js.configs.recommended,
	{
		files: ["**/*.{js,mjs,cjs,jsx}"],
		plugins: {
			react: pluginReact,
		},
		languageOptions: {
			globals: globals.browser,
			parserOptions: {
				ecmaVersion: "latest",
				sourceType: "module",
				ecmaFeatures: {
					jsx: true,
				},
			},
		},
		rules: {
			...pluginReact.configs.recommended.rules,
			"react/react-in-jsx-scope": "off",
			"react/prop-types": "off",
			"no-unused-vars": ["error", { varsIgnorePattern: "^[A-Z]" }],
		},
		settings: {
			react: {
				version: "detect",
			},
		},
	},
];
