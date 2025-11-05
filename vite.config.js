/** @type {import('vite').UserConfig} */
export default {
  plugins: [],
  define: {
    'process.env': process.env
  },
  server: {
    port: 5173,
    open: true
  }
}