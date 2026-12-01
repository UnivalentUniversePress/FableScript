"use strict";
const $f$$capsR = {};
const $f$$performR = (op, ...args) => $f$$capsR[op](...args);
const $f$$handleR = (thunk, onValue, cs) => { const saved = {}; for (const op in cs) { saved[op] = $f$$capsR[op]; $f$$capsR[op] = cs[op]; } let $r; try { $r = thunk(); } finally { for (const op in cs) { $f$$capsR[op] = saved[op]; } } return onValue($r); };
const $f$$u8is = (() => { const $a = globalThis.Reflect.apply, $g = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(Uint8Array.prototype), globalThis.Symbol.toStringTag).get; return (v) => $a($g, v, []) === 'Uint8Array'; })();
const $f$$ffiBad = (f, w, r, d) => { throw new Error('foreign function `' + f + '`: ' + w + ' (it is ' + (d !== undefined ? d : r === undefined ? 'undefined' : r === null ? 'null' : typeof r === 'function' ? 'a function' : typeof r === 'object' ? 'an object' : 'the ' + typeof r + ' ' + String(r)) + ')'); };
const $f$$ffiGlobal = (n) => { const $v = globalThis[n]; return typeof $v === 'function' ? $v : $f$$ffiBad(n, 'it must name a function of the JavaScript global scope', $v); };
const $f$$ffiNode = (m, n) => { const $v = globalThis.process.getBuiltinModule(m)[n]; return typeof $v === 'function' ? $v : $f$$ffiBad(n, 'it must name a function exported by ' + m, $v); };
const $f$$ffiOutInt = (f, w, x) => x >= -9007199254740991n && x <= 9007199254740991n ? Number(x) : $f$$ffiBad(f, w + ' must fit a JavaScript number exactly, within +/-(2^53 - 1)', x, String(x));
const $f$$ffiInInt = (f, r) => typeof r === 'bigint' ? r : Number.isInteger(r) ? BigInt(r) : $f$$ffiBad(f, 'its result must be an Int, an integral JavaScript number', r);
const $f$$ffiInStr = (f, r) => typeof r === 'string' ? r : $f$$ffiBad(f, 'its result must be a String', r);
const $f$$ffiInBool = (f, r) => typeof r === 'boolean' ? r : $f$$ffiBad(f, 'its result must be a Bool', r);
const $f$$ffiInBytes = (f, r) => $f$$u8is(r) ? r : $f$$ffiBad(f, 'its result must be Bytes, a Uint8Array', r);
const $f$$xBlame = class BlameError extends Error { constructor(m, b) { super(m); this.name = 'BlameError'; this.blame = b; } get [globalThis.Symbol.for('fable.blame')]() { return true; } static [globalThis.Symbol.hasInstance](v) { return v !== null && (typeof v === 'object' || typeof v === 'function') && v[globalThis.Symbol.for('fable.blame')] === true; } };
const $f$$xBad = (f, site, fault, clause, pred, w, v, d) => { const $h = v === undefined ? 'undefined' : v === null ? 'null' : typeof v === 'function' ? 'a function' : typeof v === 'object' ? 'an object' : String(v); const $s = d !== undefined ? d : v === null || typeof v === 'object' || typeof v === 'function' || v === undefined ? $h : 'the ' + typeof v + ' ' + $h; throw new $f$$xBlame('foreign export `' + f + '`: ' + w + ' (it is ' + $s + ')', { fault: fault, clause: clause, predicate: pred, site: site, values: [d !== undefined ? d : $h] }); };
const $f$$xCall = (f, md, ns, ss, r, fn, xs, va, cv, hin, hout, ct, nl) => { const $site = md + ': ' + f; const $an = (t) => (/^[AEIOU]/.test(t) ? 'an ' : 'a ') + t; const $pv = (x, t) => { let $b = 256, $c; const $num = (v, k) => { if (k === 'i') return String(v); if (v !== v) return '0.0 / 0.0'; if (v === 1 / 0) return '1.0 / 0.0'; if (v === -1 / 0) return '-1.0 / 0.0'; if (v === 0 && 1 / v < 0) return '-0.0'; const $s = String(v); return /^-?[0-9]+$/.test($s) ? $s + '.0' : $s; }; const $str = (v) => '\x22' + v.replace(/[\x22\\\n\r\t]/g, (q) => q === '\n' ? '\\n' : q === '\r' ? '\\r' : q === '\t' ? '\\t' : '\\' + q) + '\x22'; const $l = (n, g) => { const $a = []; for (let $i = 0; $i < n; $i++) { if ($b <= 0) { $a.push('...'); break; } $a.push(g($i)); } return $a.join(', '); }; const $r = (v, k) => { if (--$b < 0) return '...'; switch (typeof v) { case 'bigint': return String(v); case 'number': return $num(v, k); case 'string': return $str(v); case 'boolean': return String(v); case 'undefined': return '{}'; case 'function': return '<function>'; case 'symbol': return '<host value>'; } if (v === null) return '<host value>'; if (va !== undefined && v instanceof va.V) return va.show(v, $r, $l); if (globalThis.Array.isArray(v)) return '[' + $l(v.length, ($i) => $r(v[$i], '')) + ']'; if (v instanceof Uint8Array) return '<Bytes [' + $l(v.length, ($i) => String(v[$i])) + ']>'; if (v instanceof Map) return '<HashMap>'; const $p = Object.getPrototypeOf(v); if ($p !== Object.prototype && $p !== null) return '<host value>'; if ($c === undefined) { $c = new Map(); for (let $i = 0; $i < ct.length; $i++) if (!$c.has(ct[$i][0])) $c.set(ct[$i][0], ct[$i]); } const $d = Object.getOwnPropertyDescriptor(v, 'tag'); const $e = $d !== undefined && typeof $d.value === 'string' ? $c.get($d.value) : undefined; const $f = (n, h) => { const $g = Object.getOwnPropertyDescriptor(v, n); return $g === undefined || $g.get !== undefined ? '...' : $r($g.value, h); }; if ($e !== undefined) return $e.length === 1 ? $e[0] : $e[0] + '(' + $l(($e.length - 1) / 2, ($i) => $f($e[1 + 2 * $i], $e[2 + 2 * $i])) + ')'; const $n = Object.keys(v).sort(); return $n.length === 0 ? '{}' : '{ ' + $l($n.length, ($i) => $n[$i] + ' = ' + $f($n[$i], '')) + ' }'; }; return $r(x, t === 'Number' ? 'n' : t === 'Int53' ? 'i' : ''); }; const $X = va === undefined ? undefined : { cv: cv, hin: hin, hout: hout, nl: nl, an: $an, pv: $pv, bad: (fault, c, p, w, v, d) => $f$$xBad(f, $site, fault, c, p, w, v, d), m: new globalThis.WeakMap(), cs: new Map(), px: false }; const $in = (w, c, s, v, t) => { switch (s[0]) { case 'n': return typeof v === 'number' ? v : $f$$xBad(f, $site, 'Caller', c, t || 'Number', w + ' must be ' + (t ? $an(t) : 'a Number'), v); case 's': return typeof v === 'string' ? v : $f$$xBad(f, $site, 'Caller', c, t || 'String', w + ' must be ' + (t ? $an(t) : 'a String'), v); case 'b': return typeof v === 'boolean' ? v : $f$$xBad(f, $site, 'Caller', c, t || 'Bool', w + ' must be ' + (t ? $an(t) : 'a Bool'), v); case 'y': return $f$$u8is(v) ? v : $f$$xBad(f, $site, 'Caller', c, t || 'Bytes', w + ' must be ' + (t ? $an(t) : 'Bytes, a Uint8Array'), v); case 'o': return v; case 'q': return v === null ? nl[0] : nl[1]($in(w, c, s.slice(1), v, t)); case 'f': { const $d = s.indexOf('.'), $q = cv[+s.slice(1, $d)]; const $x = $in(w, c, s.slice($d + 1), v, $q[1]); return hin($q[0], $x, () => $f$$xBad(f, $site, 'Caller', c, $q[1], w + ' must be ' + $an($q[1]) + ', and its `Foreign` instance refuses it', v)); } } return va.in($X, s, v, w, c); }; const $out = (w, c, s, x) => { switch (s[0]) { case 'y': case 's': case 'b': case 'n': case 'o': return x; case 'q': return x.tag === nl[0].tag ? null : $out(w, c, s.slice(1), x.value); case 'f': { const $d = s.indexOf('.'), $q = cv[+s.slice(1, $d)]; return $out(w, c, s.slice($d + 1), hout($q[0], x, () => $f$$xBad(f, $site, 'Supplier', c, $q[1], w + ' is ' + $an($q[1]) + ' that its `Foreign` instance cannot encode for JavaScript', x, $pv(x, $q[1])))); } } return va.res($X, s, x, w, c); }; const $ys = []; for (let $i = 0; $i < ss.length; $i++) $ys[$i] = $in('its parameter `' + ns[$i] + '`', f + ': parameter ' + ns[$i], ss[$i], xs[$i]); const $y = fn(...$ys); return r === 'u' ? undefined : $out('its result', f + ': result', r, $y); };
const $f$$v$IO$0 = { tag: "IO" };
const $f$$v$Analytics$0 = { tag: "Analytics" };
const $f$None = { tag: "None" };
const $f$Some = ($f$value) => ({ tag: "Some", value: $f$value });

const $f$Refl = { tag: "Refl" };

const $f$Click = { tag: "Click" };
const $f$KeyPress = { tag: "KeyPress" };
const $f$Resize = { tag: "Resize" };

function $f$numberToInt($f$x) {
  return ((($f$$x1, $f$$x2, $f$$x3) => Number.isSafeInteger($f$$x1) ? $f$$x2(BigInt($f$$x1)) : $f$$x3))($f$x, ($f$k) => $f$Some($f$k), $f$None);
}

function $f$safeInt($f$n) {
  return $f$n >= 0n - 9007199254740991n && $f$n <= 9007199254740991n;
}

function $f$exactAt($f$n, $f$b) {
  return $f$b ? $f$Some(Number($f$n)) : $f$None;
}

function $f$intToNumberExact($f$n) {
  return $f$exactAt($f$n, $f$safeInt($f$n));
}

function $f$lawAt($f$x, $f$b, $f$h, $f$r, $f$e) {
  if ($f$b) {
    {
      const $f$$sw = $f$e;
      return $f$Refl;
    }
  } else {
    {
      const $f$$sw = $f$e;
      switch ($f$$sw.tag) {

      }
    }
  }
}

function $f$intNumberRoundTrip($f$x, $f$r, $f$e) {
  return $f$lawAt($f$x, $f$safeInt($f$x), $f$Refl, $f$r, $f$e);
}

const $f$Int$whas$wForeign = { Rep: () => "Number", toHost: $f$intToNumberExact, fromHost: $f$numberToInt, roundTrip: $f$intNumberRoundTrip };

function $f$hostIn($f$$d$Foreign$A, $f$r, $f$bad) {
  {
    const $f$$sw = $f$$d$Foreign$A.fromHost($f$r);
    switch ($f$$sw.tag) {
      case "Some": { return $f$$sw.value; }
      default: return $f$bad();
    }
  }
}

function $f$hostOut($f$$d$Foreign$A, $f$x, $f$bad) {
  {
    const $f$$sw = $f$$d$Foreign$A.toHost($f$x);
    switch ($f$$sw.tag) {
      case "Some": { return $f$$sw.value; }
      default: return $f$bad();
    }
  }
}

const $f$showLine = ($f$line) => void $f$$ffiGlobal("showLine")($f$line);

function $f$save($f$name) {
  return $f$showLine("track: " + $f$name);
}

function $f$on($f$e, $f$payload, $f$handler) {
  return $f$$handleR(() => $f$handler($f$payload), ($f$u) => $f$u, { track: ($f$name) => $f$save($f$name) });
}

function $f$logClick($f$p) {
  return $f$$performR("track", "click at " + (String($f$p.x) + (", " + String($f$p.y))));
}

function $f$logKey($f$p) {
  return $f$$performR("track", "key " + $f$p.key);
}

function $f$logResize($f$p) {
  return $f$$performR("track", "resize to " + (String($f$p.width) + (" x " + String($f$p.height))));
}

function $f$clicked($f$x, $f$y) {
  return $f$on($f$Click, { x: $f$x, y: $f$y }, $f$logClick);
}

function $f$keyPressed($f$key) {
  return $f$on($f$KeyPress, { key: $f$key }, $f$logKey);
}

function $f$resized($f$width, $f$height) {
  return $f$on($f$Resize, { width: $f$width, height: $f$height }, $f$logResize);
}

const $f$$xd$clicked$0 = $f$Int$whas$wForeign;

const $f$$xd$clicked$1 = $f$Int$whas$wForeign;

const $f$$xd$resized$0 = $f$Int$whas$wForeign;

const $f$$xd$resized$1 = $f$Int$whas$wForeign;

var BlameError = $f$$xBlame;

const $f$$xct = [["None"], ["Some", "value", ""], ["Refl"], ["Click"], ["KeyPress"], ["Resize"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["Analytics"], ["Analytics"], ["Analytics"], ["Analytics"], ["Analytics"], ["Analytics"], ["IO"], ["IO"], ["Analytics"], ["Analytics"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["Analytics"], ["Analytics"], ["Analytics"], ["Analytics"], ["Analytics"], ["Analytics"], ["IO"], ["IO"], ["Analytics"], ["Analytics"], ["IO"], ["IO"], ["IO"], ["IO"]];

function clicked($f$$a0, $f$$a1) {
  return $f$$xCall("clicked", "events.fab", ["x", "y"], ["f0.n", "f1.n"], "u", $f$clicked, [$f$$a0, $f$$a1], undefined, [[$f$$xd$clicked$0, "Int"], [$f$$xd$clicked$1, "Int"]], $f$hostIn, $f$hostOut, $f$$xct);
}

function keyPressed($f$$a0) {
  return $f$$xCall("keyPressed", "events.fab", ["key"], ["s"], "u", $f$keyPressed, [$f$$a0]);
}

function resized($f$$a0, $f$$a1) {
  return $f$$xCall("resized", "events.fab", ["width", "height"], ["f0.n", "f1.n"], "u", $f$resized, [$f$$a0, $f$$a1], undefined, [[$f$$xd$resized$0, "Int"], [$f$$xd$resized$1, "Int"]], $f$hostIn, $f$hostOut, $f$$xct);
}