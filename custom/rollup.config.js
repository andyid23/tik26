// @ts-nocheck
import nodeResolve from '@rollup/plugin-node-resolve';
import babel from '@rollup/plugin-babel';
import esbuild from 'rollup-plugin-esbuild';

const inputFile = "src/custom.js";
export default {
  input : inputFile,
  output: {
    file: `build/custom.es6.js`,
    format: 'es',
    sourcemap: false,
    inlineDynamicImports: true,
  },
  // Self-contained: semua dependensi (lit, @haxtheweb/*) dibundel agar dapat
  // dimuat standalone di hosting statis (GitHub Pages) tanpa node_modules.
  external: () => false,
  preserveEntrySignatures: false,
  plugins: [
    /** Resolve bare module imports */
    nodeResolve(),
    /** Minify JS, compile JS to a lower language target */
    esbuild({
      minify: true,
      target: ['es2022'],
    }),
    /** Minify html and css tagged template literals */
    babel({
      babelHelpers: 'bundled',
    }),
  ],
};