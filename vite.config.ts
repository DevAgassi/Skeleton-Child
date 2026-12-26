/**
 * This project's Vite build — the only one: the engine never builds, and
 * nothing here references "../Skeleton" anymore.
 *
 * Formerly called into the engine's shared factory (Skeleton/vite/config.ts,
 * defineSkeletonConfig), which scanned this root AND a sibling "../Skeleton"
 * checkout together into one manifest. That merge is gone: this theme now
 * owns every block/view entry itself. @shared/@use (the engine's shared JS
 * helpers/hooks) are plain local files now too — copied into
 * resources/scripts/skeleton-shared/ and skeleton-hooks/ (not this project's
 * own resources/scripts/shared/, which is @app's target — same folder name,
 * different alias, kept apart on purpose). See deploy-and-decoupling-plan.md
 * (in Skeleton-Child, the project this template feeds) for the reasoning; an
 * npm-package version of this was tried and dropped as unnecessary — this is
 * a feature layer new projects fork and then own, not something worth a live
 * dependency for.
 *
 * The last engine-owned admin-only pieces (admin.js's admin-boot import,
 * admin.css's editor.css import, plus the Docs/Debug admin pages) used to
 * pull raw files from "../Skeleton" through a @skeleton alias. They're gone
 * too now — the engine enqueues those directly (plain wp_enqueue_script/
 * wp_enqueue_style, no bundling, they never needed one), and the editor.css
 * rules moved into this theme's admin.css (engine 0.0.27), so
 * a "../Skeleton" checkout is no longer required for this build at all — only
 * for WordPress itself to find the parent theme at runtime, same as any
 * parent/child theme pair.
 */
/// <reference types="node" />
import { defineConfig, type Plugin } from "vite";
import tailwindcss from "@tailwindcss/vite";
import laravel from "laravel-vite-plugin";
import { glob } from "glob";
import path from "node:path";
import fs from "node:fs/promises";
import { existsSync } from "node:fs";

const root = import.meta.dirname;

// Where @app points; its modules get a chunk of their own (codeSplitting).
const appShared = path.resolve(root, "resources/scripts/shared");

// @shared/@use — moved-in engine helpers, plain local files.
const skeletonShared = path.resolve(root, "resources/scripts/skeleton-shared");
const skeletonHooks = path.resolve(root, "resources/scripts/skeleton-hooks");

/** Entries discovered by convention. */
const entries = [
	...glob.sync(["blocks/*/index.js", "views/*/index.js"], { cwd: root }),
	"resources/scripts/app.js",
	"resources/scripts/admin.js",
].filter((entry) => existsSync(path.join(root, entry)));

/** Templates whose edits trigger a full page reload in dev. */
const REFRESH_GLOBS = [
	"blocks/**/*.{twig,php}",
	"views/**/*.{twig,php}",
	"ui/**/*.{twig,php}",
];
const REFRESH_DIRS = REFRESH_GLOBS.map((glob) => glob.split("/**")[0]);

/** Flags entries whose JS chunk only ever imported a stylesheet, so PHP can
 *  enqueue the CSS without registering an empty script module (many blocks
 *  are `import "./index.css"` and nothing else). */
function flagCssOnlyEntries(): Plugin {
	const cssOnlyOutputFiles = new Set<string>();

	const isCssOnlyChunkCode = (code: string): boolean => {
		if (!code) return true;
		let cleaned = code
			.replace(/\/\*[\s\S]*?\*\//g, "")
			.replace(/\/\/[^\n\r]*/g, "")
			.replace(/['"]use strict['"];?/g, "")
			.replace(/\bexport\s*\{\s*\}\s*;?/g, "")
			.replace(
				/\bimport\s*(?:['"])([^'"]+\.(?:css|scss|sass|less|styl))(?:\?[^'"]*)?['"]\s*;?/g,
				"",
			);
		return cleaned.replace(/[\s;]+/g, "").length === 0;
	};

	return {
		name: "skeleton-child-flag-css-only",
		apply: "build",
		generateBundle(_options, bundle) {
			for (const output of Object.values(bundle)) {
				if (output.type !== "chunk" || !output.isEntry) continue;
				if (isCssOnlyChunkCode(output.code ?? "")) {
					cssOnlyOutputFiles.add(output.fileName);
				}
			}
		},
		async closeBundle() {
			const manifestPath = path.resolve(root, "dist", "manifest.json");
			try {
				const raw = await fs.readFile(manifestPath, "utf8");
				const manifest = JSON.parse(raw) as Record<string, any>;
				for (const entry of Object.values(manifest)) {
					if (entry && typeof entry === "object" && typeof entry.file === "string") {
						if (cssOnlyOutputFiles.has(entry.file)) entry.cssOnly = true;
					}
				}
				await fs.writeFile(manifestPath, JSON.stringify(manifest, null, 2));
			} catch (err) {
				console.warn("[vite] Failed to flag css-only entries in dist/manifest.json", err);
			}
		},
	};
}

/** Re-adds the unfiltered directory watch the refresh globs above narrow to
 *  twig/php only — an edit to a block's index.css needs to reach the dev
 *  server too. Must run after laravel-vite-plugin's own refresh plugin. */
function watchRoots(dirs: string[]): Plugin {
	return {
		name: "skeleton-child-watch-roots",
		apply: "serve",
		configureServer(server) {
			for (const dir of dirs) {
				if (existsSync(dir)) server.watcher.add(dir.split(path.sep).join("/"));
			}
		},
	};
}

export default defineConfig({
	base: "./",
	resolve: {
		alias: {
			"@shared": skeletonShared,
			"@use": skeletonHooks,
			"@app": appShared,
		},
	},
	plugins: [
		tailwindcss(),
		flagCssOnlyEntries(),
		laravel({
			input: entries,
			refresh: REFRESH_GLOBS,
			publicDirectory: "dist",
			buildDirectory: ".",
		}),
		// Last on purpose — undoes the watcher narrowing laravel-vite-plugin's
		// refresh option causes. See watchRoots().
		watchRoots(REFRESH_DIRS.map((dir) => path.resolve(root, dir))),
	],
	build: {
		rolldownOptions: {
			external: [/^@wordpress\/.*/],
			output: {
				codeSplitting: {
					groups: [
						{ name: "swiper", test: /node_modules[\\/]swiper/ },
						{ name: "app-shared", test: /resources[\\/]scripts[\\/]shared[\\/]/ },
						{ name: "shared-core", test: /resources[\\/]scripts[\\/]skeleton-shared[\\/]/ },
						{ name: "use-core", test: /resources[\\/]scripts[\\/]skeleton-hooks[\\/]/ },
					],
				},
			},
		},
	},
	server: {
		port: 3001, // the next free one when taken
		ws: { host: "localhost" },
		fs: {
			allow: [root],
		},
	},
});
