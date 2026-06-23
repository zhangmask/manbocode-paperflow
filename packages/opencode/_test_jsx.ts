// Test which import path works for solid-js jsx-runtime
import { jsx, jsxs, jsxDEV, Fragment } from "solid-js/h/jsx-runtime"
console.log("OK: jsx, jsxs, jsxDEV, Fragment from solid-js/h/jsx-runtime")
console.log("jsx:", typeof jsx)
console.log("jsxDEV:", typeof jsxDEV)
console.log("Fragment:", typeof Fragment)
