export default [
  { ignores: ["docs/**", "pages/**"] },
  {
    rules: {
      "no-dupe-keys": "error",
      "no-unreachable": "error",
      "no-const-assign": "error",
      "no-debugger": "error",
      "no-fallthrough": "error",
      "no-redeclare": "error",
    },
  },
];
