import esbuildModule from 'rollup-plugin-esbuild';
import commonjs from '@rollup/plugin-commonjs';
import nodeResolve from '@rollup/plugin-node-resolve';
import terser from '@rollup/plugin-terser';
import serve from 'rollup-plugin-serve';
import json from '@rollup/plugin-json';

const esbuild = esbuildModule.default || esbuildModule;

const dev = process.env.ROLLUP_WATCH;
const port = process.env.PORT || 5000;

const serveopts = {
  contentBase: ['./dist'],
  host: '0.0.0.0',
  port: port,
  allowCrossOrigin: true,
  headers: {
    'Access-Control-Allow-Origin': '*',
  },
};

const plugins = [
  nodeResolve({}),
  commonjs(),
  esbuild({
    target: 'es2017',
    tsconfig: 'tsconfig.json',
    // Transform bundled dependencies too, so the output does not rely on
    // syntax newer than the configured target.
    exclude: [],
  }),
  json(),
  dev && serve(serveopts),
  !dev &&
    terser({
      mangle: {
        safari10: true,
      },
    }),
];

export default [
  {
    input: 'src/button-card.ts',
    output: {
      dir: './dist',
      format: 'es',
      sourcemap: dev ? true : false,
    },
    plugins: [...plugins],
    watch: {
      exclude: 'node_modules/**',
    },
  },
];
