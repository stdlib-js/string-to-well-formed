"use strict";var t=function(r,i){return function(){try{return i||r((i={exports:{}}).exports,i),i.exports}catch(e){throw (i=0, e)}};};var n=t(function(m,a){
var F=require('@stdlib/assert-is-string/dist'),l=require('@stdlib/error-tools-fmtprodmsg/dist'),o=require('@stdlib/assert-is-well-formed-string/dist'),u=/[\uDC00-\uDFFF]/,f=/[\uD800-\uDBFF]/;function v(r){var i,e;if(i="",!F(r))throw new TypeError(l('1u93B',r));if(o(r)){for(e=0;e<r.length;e++)i+=r[e];return i}for(e=0;e<r.length;e++)f.test(r[e])?e<r.length-1&&u.test(r[e+1])?(i+=r[e]+r[e+1],e+=1):i+="\uFFFD":u.test(r[e])?i+="\uFFFD":i+=r[e];return i}a.exports=v
});var g=n();module.exports=g;
/** @license Apache-2.0 */
//# sourceMappingURL=index.js.map
