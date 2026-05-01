const { defineConfig } = require("vite");
const react = require("@vitejs/plugin-react").default;
const path = require("path");
const fs = require("fs");

/**
 * Create a Vite configuration for building a specific component
 * @param {Object} pkg - Package information
 * @param {string} pkg.name - Package name
 * @param {string} pkg.path - Package path
 * @param {string} pkg.type - Package type (component, mixed, etc.)
 * @returns {Object} Vite configuration
 */
function createComponentViteConfig(pkg) {
  // When the Vite config runs, it's already in the package directory
  // So src and dist paths should be relative to current working directory
  const srcPath = "./src";
  const distPath = "./dist";

  // Find all entry points in src directory
  const getEntryPoints = () => {
    const entries = {};

    // Check if src directory exists
    if (!fs.existsSync(srcPath)) {
      console.warn(`Source directory not found: ${srcPath}`);
      return entries;
    }

    // Main index entry
    const indexTsx = path.join(srcPath, "index.tsx");
    const indexTs = path.join(srcPath, "index.ts");

    if (fs.existsSync(indexTsx)) {
      entries.index = indexTsx;
    } else if (fs.existsSync(indexTs)) {
      entries.index = indexTs;
    }

    // Check for additional entry points (like fallback components)
    if (fs.existsSync(srcPath)) {
      const srcFiles = fs.readdirSync(srcPath, { withFileTypes: true });
      srcFiles.forEach((file) => {
        if (
          file.isFile() &&
          (file.name.endsWith(".tsx") || file.name.endsWith(".ts")) &&
          file.name !== "index.tsx" &&
          file.name !== "index.ts" &&
          !file.name.includes(".test.") &&
          !file.name.includes(".spec.") &&
          !file.name.includes(".stories.")
        ) {
          const baseName = path.basename(file.name, path.extname(file.name));
          entries[baseName] = path.join(srcPath, file.name);
        }
      });
    }

    return entries;
  };

  const plugins = [];
  if (pkg.type === "component" || pkg.type === "mixed") {
    plugins.push(react());
  }

  return defineConfig({
    plugins,

    build: {
      lib: {
        entry: getEntryPoints(),
        name: pkg.name,
        formats: ["es"],
        fileName: (format, entryName) => {
          return entryName === "index" ? "index.js" : `${entryName}.js`;
        },
      },
      outDir: distPath,
      emptyOutDir: true,
      sourcemap: true,
      minify: "terser",
      target: "es2019",
      reportCompressedSize: false,
      // Force more aggressive minification
      cssCodeSplit: false,

      // Rollup options for library builds
      rollupOptions: {
        external: [
          "react",
          "react-dom",
          "react/jsx-runtime",
          /@cspl\/.*/,
          "tailwind-merge",
          "class-variance-authority",
          "clsx",
          "react-player",
        ],
        output: [
          {
            format: "es",
            entryFileNames: "[name].js",
            chunkFileNames: "chunks/[name]-[hash].js",
            manualChunks: {
              utils: [],
            },
            // Force minification in output
            compact: true,
            minifyInternalExports: true,
            generatedCode: {
              constBindings: true,
            },
          },
        ],
      },

      // Terser options for better minification
      terserOptions: {
        compress: {
          drop_console: true,
          drop_debugger: true,
          pure_funcs: ["console.log"],
          passes: 2,
          unsafe: true,
          unsafe_comps: true,
          unsafe_Function: true,
          unsafe_math: true,
          unsafe_symbols: true,
          unsafe_methods: true,
          unsafe_proto: true,
          unsafe_regexp: true,
          unsafe_undefined: true,
        },
        mangle: {
          safari10: true,
          toplevel: true,
        },
        format: {
          comments: false,
          beautify: false,
          preserve_annotations: false,
        },
      },
    },

    // Type generation
    define: {
      "process.env.NODE_ENV": JSON.stringify(
        process.env.NODE_ENV || "production",
      ),
    },

    resolve: {
      alias: {
        "@cspl/theme": path.resolve(process.cwd(), "../../theme/src"),
        "@cspl": path.resolve(process.cwd(), "../../"),
        "@": path.resolve(process.cwd(), "../../../"),
      },
    },

    esbuild: {
      jsx: "automatic",
      target: "es2019",
      minify: true,
    },
  });
}

module.exports = { createComponentViteConfig };
