"use strict";
const $f$$freePure = (v) => ({ tag: "Pure", val: v });
const $f$$freeOp = (op, ...args) => ({ tag: "Op", op, args, k: (v) => ({ tag: "Pure", val: v }) });
const $f$$freeBind = (m, k) => m.tag === "Pure" ? k(m.val) : m.tag === "Ret" ? m : ({ tag: "Op", op: m.op, args: m.args, k: (v) => $f$$freeBind(m.k(v), k) });
const $f$$freeHandle = (m, onValue, cs) => (m.tag === "Pure" || m.tag === "Ret") ? onValue(m.val) : cs[m.op] ? cs[m.op](...m.args, (v) => $f$$freeHandle(m.k(v), onValue, cs)) : ({ tag: "Op", op: m.op, args: m.args, k: (v) => $f$$freeHandle(m.k(v), onValue, cs) });
const $f$$freeRet = (v) => ({ tag: "Ret", val: v });
const $f$$freeCatchRet = (m) => m.tag === "Ret" ? $f$$freePure(m.val) : m.tag === "Pure" ? m : ({ tag: "Op", op: m.op, args: m.args, k: (v) => $f$$freeCatchRet(m.k(v)) });
const $f$$loopCont = (acc) => ({ tag: "Cont", acc });
const $f$$loopBrk = (acc) => ({ tag: "Brk", acc });
const $f$$freeForOf = (list, nil, acc, step) => list.tag === nil ? $f$$freePure(acc) : $f$$freeBind(step(list.head, acc), (sig) => sig.tag === "Brk" ? $f$$freePure(sig.acc) : $f$$freeForOf(list.tail, nil, sig.acc, step));
const $f$$freeWhile = (cond, acc, step) => cond(acc) ? $f$$freeBind(step(acc), (sig) => sig.tag === "Brk" ? $f$$freePure(sig.acc) : $f$$freeWhile(cond, sig.acc, step)) : $f$$freePure(acc);
const $f$$freeForC = (cond, i, acc, body, adv) => cond(i, acc) ? $f$$freeBind(body(i, acc), (sig) => sig.tag === "Brk" ? $f$$freePure(sig.acc) : $f$$freeForC(cond, adv(i, acc), sig.acc, body, adv)) : $f$$freePure(acc);
const $f$$freeForCw = (cond, i, acc, body, adv) => cond(i, acc) ? $f$$freeBind(body(i, acc), (sig) => sig.tag === "Brk" ? $f$$freePure({ c: i, a: sig.acc }) : $f$$freeForCw(cond, adv(i, acc), sig.acc, body, adv)) : $f$$freePure({ c: i, a: acc });
const $f$$now = (f) => { let $d = false, $v; return () => { if (!$d) { $v = f(); $d = true; } return $v; }; };
const $f$$lap = (f, x) => { let $d = false, $v; return () => { if (!$d) { $v = f()(x()); $d = true; } return $v; }; };
const $f$$dfix = (s) => { let $d = false, $v; const $t = () => { if (!$d) { $v = s($t); $d = true; } return $v; }; return $t; };
const $f$$fix = (s) => $f$$dfix(s)();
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
const $f$$xvView = class { constructor(h, d, c, w, l) { this.h = h; this.d = d; this.c = c; this.w = w; this.l = l; } };
const $f$$xvRt = (() => { const $G = globalThis, $A = $G.Array.isArray, $get = $G.Reflect.get, $set = $G.Reflect.set, $gd = $G.Reflect.getOwnPropertyDescriptor, $P = $G.Proxy, $W = $G.WeakMap, $V = $f$$xvView; const $toP = new $W(), $ofP = new $W(), $ids = new Map(); const $isA = (v) => { try { return $A(v); } catch (e) { return false; } }; const $ix = (k) => { if (typeof k !== 'string') return -1; const $n = +k; return $n >>> 0 === $n && $n !== 4294967295 && '' + $n === k ? $n : -1; }; const $len = (h, X, w, l) => { const $n = h.length; return typeof $n === 'number' && $n >>> 0 === $n ? $n : X.bad('Caller', l, 'Array', w + ' has a length that is not an array length', $n); }; const $did = (q) => { let $i = $ids.get(q); if ($i === undefined) { $i = $ids.size; $ids.set(q, $i); } return $i; }; const $NO = {}, $nok = () => $NO; const $at = (l, j) => typeof j === 'number' ? l + '[' + j + ']' : l; const $lf = (X, k, t, chk) => ({ k: k, rep: k, t: t, I: undefined, dec: (r, w, l, u, j) => chk(r) ? r : X.bad('Caller', $at(l, j), u || t, w + ' must be ' + X.an(u || t), r), enc: (x) => x }); const $codec = (X, s) => { let $D = X.cs.get(s); if ($D !== undefined) return $D; $D = $mk(X, s); X.cs.set(s, $D); return $D; }; const $mk = (X, s) => { switch (s[0]) { case 'n': return $lf(X, 'n', 'Number', (r) => typeof r === 'number'); case 's': return $lf(X, 's', 'String', (r) => typeof r === 'string'); case 'b': return $lf(X, 'b', 'Bool', (r) => typeof r === 'boolean'); case 'y': return $lf(X, 'y', 'Bytes', $f$$u8is); case 'o': return { k: 'o', rep: 'o', t: 'host value', I: undefined, dec: (r) => r, enc: (x) => x }; case 'q': { const $L = $codec(X, s.slice(1)); return { k: 'q' + $L.k, rep: 'q' + $L.rep, t: $L.t, I: undefined, dec: (r, w, l, u, j) => r === null ? X.nl[0] : X.nl[1]($L.dec(r, w, l, u, j)), enc: (x, w, l, j, p) => x.tag === X.nl[0].tag ? null : $L.enc(x.value, w, l, j, p) }; } case 'f': { const $d = s.indexOf('.'), $q = X.cv[+s.slice(1, $d)], $L = $codec(X, s.slice($d + 1)), $t = $q[1]; return { k: 'f' + $did($q[0]) + '.' + $L.k, rep: $L.rep, t: $t, I: undefined, dec: (r, w, l, u, j) => { const $y = X.hin($q[0], $L.dec(r, w, l, $t, j), $nok); return $y !== $NO ? $y : X.bad('Caller', $at(l, j), $t, w + ' must be ' + X.an($t) + ', and its `Foreign` instance refuses it', r); }, enc: (x, w, l, j, p) => { const $y = X.hout($q[0], x, $nok); return $L.enc($y !== $NO ? $y : X.bad('Supplier', $at(l, j), $t, (typeof p === 'string' ? p + w : w) + ' is ' + X.an($t) + ' that its `Foreign` instance cannot encode for JavaScript', x, X.pv(x, $t)), w, l, j, p); } }; } } const $I = $codec(X, s.slice(1)); return { k: 'a' + $I.k, rep: 'a' + $I.rep, t: 'Array', I: $I, dec: (r, w, l, u, j) => $in(X, $I, r, w, $at(l, j), u), enc: (x, w, l, j, p) => $out(X, $I, x, typeof p === 'string' ? p + w : w, $at(l, j)) }; }; const $in = (X, I, r, w, l, u) => { if (!$isA(r)) return X.bad('Caller', l, u || 'Array', w + ' must be ' + (u ? X.an(u) : 'an Array'), r); const $o = $ofP.get(r); if ($o !== undefined && $o.k === I.k) { X.px = true; return $o.a; } const $m = X.m.get(r); if ($m !== undefined) { for (let $i = 0; $i < $m.length; $i++) if ($m[$i].d.k === I.k) return $m[$i]; if ($m[0].d.rep !== I.rep) return X.bad('Caller', l, 'Array', w + ' is an Array the call already holds at another type', r); } const $v = new $V(r, I, X, w, l); if ($m === undefined) X.m.set(r, [$v]); else $m[$m.length] = $v; return $v; }; const $out = (X, I, x, w, l) => { if (x instanceof $V) return x.h; X.px = true; let $p = $toP.get(x); if ($p === undefined) { $p = $px(X, I, x, w, l); $toP.set(x, $p); $ofP.set($p, { a: x, k: I.k }); } return $p; }; const $res = (X, D, x, w, l, M) => { if (x instanceof $V) return x.h; const $p = $toP.get(x); if ($p !== undefined) return $p; let $n = M.get(x); if ($n !== undefined) return $n; $n = []; M.set(x, $n); const $E = D.I; for (let $i = 0; $i < x.length; $i++) $n[$i] = $E.I !== undefined ? $res(X, $E, x[$i], w, l + '[' + $i + ']', M) : $E.enc(x[$i], w, l + '[' + $i + ']'); return $n; }; const $px = (X, I, a, w, l) => { const $no = (what, v) => X.bad('Caller', l, 'Array', w + ' is an Array of the program, and ' + what, v); const $put = (t, i, v) => { if (i > t.length) $no('a host write may not leave a hole in it', v); t[i] = I.dec(v, w, l, '', i); return true; }; const $cut = (t, v) => { if (typeof v === 'number' && v >>> 0 === v && v <= t.length) { t.length = v; return true; } return $no('a host write may not lengthen it past its elements', v); }; return new $P(a, { get: (t, k, rc) => { const $i = $ix(k); return $i < 0 ? $get(t, k, rc) : $i < t.length ? I.enc(t[$i], w, l, $i) : undefined; }, set: (t, k, v, rc) => { const $i = $ix(k); return $i >= 0 ? $put(t, $i, v) : k === 'length' ? $cut(t, v) : $no('a host may write only an element or its length', k); }, defineProperty: (t, k, d) => { if ('get' in d || 'set' in d) return $no('a host may not define an accessor on it', k); if (d.writable === false || d.enumerable === false || d.configurable === false) return $no('a host may not freeze or hide a property of it', k); if (!('value' in d)) return $no('a host may define only a value on it', k); const $i = $ix(k); return $i >= 0 ? $put(t, $i, d.value) : k === 'length' ? $cut(t, d.value) : $no('a host may write only an element or its length', k); }, deleteProperty: (t, k) => $no('a host may not delete an element of it', k), preventExtensions: (t) => $no('a host may not freeze it', a), setPrototypeOf: (t, p) => $no('a host may not change its prototype', p), getOwnPropertyDescriptor: (t, k) => { const $d = $gd(t, k), $i = $ix(k); if ($d !== undefined && $i >= 0) $d.value = I.enc($d.value, w, l, $i); return $d; } }); }; const $vl = (v) => $len(v.h, v.c, v.w, v.l); const $nw = (v, what) => v.c.bad('Caller', v.l, 'Array', v.w + ' refuses ' + what + ': the host\'s Array is frozen, sealed or fixed in length', v.h); return { V: $V, in: (X, s, v, w, c) => $codec(X, s).dec(v, w, c), res: (X, s, x, w, c) => X.px ? $codec(X, s).enc(x, w, c) : $res(X, $codec(X, s), x, w, c, new Map()), show: (v, r, ls) => { const $h = v.h, $n = $h.length; if (typeof $n !== 'number' || $n >>> 0 !== $n) return '<host value>'; return '[' + ls($n, ($i) => { const $x = $h[$i]; try { return r(v.d.dec($x, v.w, v.l), ''); } catch (e) { return r($x, ''); } }) + ']'; }, len: (v) => BigInt($vl(v)), get: (v, i, k, d) => { const $n = $vl(v), $j = Number(i); return i >= 0n && $j < $n ? k(v.d.dec(v.h[$j], v.w, v.l, '', $j)) : d; }, set: (v, i, x) => { const $n = $vl(v), $j = Number(i); if (i >= 0n && $j < $n) { if (!$set(v.h, $j, v.d.enc(x, v.w, v.l, $j, 'the value written into '))) $nw(v, 'a write'); return true; } return false; }, push: (v, x) => { const $n = $vl(v); if (!$set(v.h, $n, v.d.enc(x, v.w, v.l, $n, 'the value pushed onto '))) $nw(v, 'a push'); }, pop: (v, k, d) => { const $n = $vl(v); if ($n > 0) { const $x = v.d.dec(v.h[$n - 1], v.w, v.l, '', $n - 1); if (!$set(v.h, 'length', $n - 1)) $nw(v, 'a pop'); return k($x); } return d; } }; })();
const $f$$xvLen = (a) => a instanceof $f$$xvView ? $f$$xvRt.len(a) : BigInt(a.length);
const $f$$xvGet = (a, i, k, d) => a instanceof $f$$xvView ? $f$$xvRt.get(a, i, k, d) : i >= 0n && i < BigInt(a.length) ? k(a[Number(i)]) : d;
const $f$$xvSet = (a, i, x) => { if (a instanceof $f$$xvView) return $f$$xvRt.set(a, i, x); if (i >= 0n && i < BigInt(a.length)) { a[Number(i)] = x; return true; } return false; };
const $f$$xvPush = (a, x) => { if (a instanceof $f$$xvView) $f$$xvRt.push(a, x); else a.push(x); };
const $f$$xvPop = (a, k, d) => a instanceof $f$$xvView ? $f$$xvRt.pop(a, k, d) : a.length > 0 ? k(a.pop()) : d;
const $f$$v$IO$0 = { tag: "IO" };
const $f$$v$Report$0 = { tag: "Report" };
const $f$None = { tag: "None" };
const $f$Some = ($f$value) => ({ tag: "Some", value: $f$value });

const $f$Refl = { tag: "Refl" };

const $f$Z = { tag: "Z" };
const $f$S = ($f$pred) => ({ tag: "S", pred: $f$pred });

const $f$FZ = { tag: "FZ" };
const $f$FS = ($f$pred) => ({ tag: "FS", pred: $f$pred });

const $f$VNil = { tag: "VNil" };
const $f$VCons = ($f$head, $f$tail) => ({ tag: "VCons", head: $f$head, tail: $f$tail });

const $f$Bar = { tag: "Bar" };
const $f$Square = { tag: "Square" };
const $f$Tee = { tag: "Tee" };
const $f$Ess = { tag: "Ess" };
const $f$Zed = { tag: "Zed" };
const $f$Jay = { tag: "Jay" };
const $f$Ell = { tag: "Ell" };

const $f$Empty = { tag: "Empty" };
const $f$Filled = ($f$kind) => ({ tag: "Filled", kind: $f$kind });

const $f$At = ($f$x, $f$y) => ({ tag: "At", x: $f$x, y: $f$y });

const $f$North = { tag: "North" };
const $f$East = { tag: "East" };
const $f$South = { tag: "South" };
const $f$West = { tag: "West" };

const $f$MkPiece = ($f$kind, $f$turn, $f$x, $f$y) => ({ tag: "MkPiece", kind: $f$kind, turn: $f$turn, x: $f$x, y: $f$y });

const $f$Supply$mk = ($f$kind, $f$seed, $f$rest) => ({ tag: "Supply$mk", kind: $f$kind, seed: $f$seed, get rest() { return $f$rest(); } });

const $f$Left = { tag: "Left" };
const $f$Right = { tag: "Right" };
const $f$Rotate = { tag: "Rotate" };
const $f$Down = { tag: "Down" };
const $f$Drop = { tag: "Drop" };

const $f$MkGame = ($f$well, $f$piece, $f$upcoming) => ({ tag: "MkGame", well: $f$well, piece: $f$piece, upcoming: $f$upcoming });

const $f$MkOutcome = ($f$game, $f$lines, $f$over) => ({ tag: "MkOutcome", game: $f$game, lines: $f$lines, over: $f$over });

const $f$MkColumn = ($f$depth, $f$tall, $f$holes) => ({ tag: "MkColumn", depth: $f$depth, tall: $f$tall, holes: $f$holes });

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

function $f$arrayGetOr($f$a, $f$i, $f$d) {
  return $f$$xvGet($f$a, $f$i, ($f$x) => $f$x, $f$d);
}

function $f$arraySet($f$a, $f$i, $f$x) {
  return $f$$xvSet($f$a, $f$i, $f$x);
}

const $f$announce = ($f$message) => void $f$$ffiGlobal("announce")($f$message);

const $f$two = $f$S($f$S($f$Z));

const $f$three = $f$S($f$two);

const $f$four = $f$S($f$three);

const $f$ten = $f$S($f$S($f$S($f$S($f$S($f$S($f$four))))));

function $f$plus($f$$p0, $f$$p1) {
  let $f$$h = undefined;
  let $f$$t = undefined;
  while (true) {
    let $f$a = $f$$p0;
    let $f$b = $f$$p1;
    let $f$$v = $f$a;
    switch ($f$$v.tag) {
      case "Z": { let $f$$b = $f$b; if ($f$$t === undefined) {
  return $f$$b;
} else {
  $f$$t.pred = $f$$b;
  return $f$$h;
} }
      default: { let $f$k = $f$$v.pred; let $f$$n = $f$S(undefined); if ($f$$t === undefined) {
  $f$$h = $f$$n;
} else {
  $f$$t.pred = $f$$n;
} $f$$t = $f$$n; $f$$p0 = $f$k; $f$$p1 = $f$b; continue; }
    }
  }
}

const $f$width = $f$ten;

const $f$height = $f$plus($f$ten, $f$ten);

function $f$Kind$whas$wEq$m$eq($f$$a, $f$$b) {
  {
    const $f$$sw = $f$$a;
    switch ($f$$sw.tag) {
      case "Bar": { {
  const $f$$sw = $f$$b;
  switch ($f$$sw.tag) {
    case "Bar": { return true; }
    case "Square": { return false; }
    case "Tee": { return false; }
    case "Ess": { return false; }
    case "Zed": { return false; }
    case "Jay": { return false; }
    default: return false;
  }
} }
      case "Square": { {
  const $f$$sw = $f$$b;
  switch ($f$$sw.tag) {
    case "Bar": { return false; }
    case "Square": { return true; }
    case "Tee": { return false; }
    case "Ess": { return false; }
    case "Zed": { return false; }
    case "Jay": { return false; }
    default: return false;
  }
} }
      case "Tee": { {
  const $f$$sw = $f$$b;
  switch ($f$$sw.tag) {
    case "Bar": { return false; }
    case "Square": { return false; }
    case "Tee": { return true; }
    case "Ess": { return false; }
    case "Zed": { return false; }
    case "Jay": { return false; }
    default: return false;
  }
} }
      case "Ess": { {
  const $f$$sw = $f$$b;
  switch ($f$$sw.tag) {
    case "Bar": { return false; }
    case "Square": { return false; }
    case "Tee": { return false; }
    case "Ess": { return true; }
    case "Zed": { return false; }
    case "Jay": { return false; }
    default: return false;
  }
} }
      case "Zed": { {
  const $f$$sw = $f$$b;
  switch ($f$$sw.tag) {
    case "Bar": { return false; }
    case "Square": { return false; }
    case "Tee": { return false; }
    case "Ess": { return false; }
    case "Zed": { return true; }
    case "Jay": { return false; }
    default: return false;
  }
} }
      case "Jay": { {
  const $f$$sw = $f$$b;
  switch ($f$$sw.tag) {
    case "Bar": { return false; }
    case "Square": { return false; }
    case "Tee": { return false; }
    case "Ess": { return false; }
    case "Zed": { return false; }
    case "Jay": { return true; }
    default: return false;
  }
} }
      default: {
  const $f$$sw = $f$$b;
  switch ($f$$sw.tag) {
    case "Bar": { return false; }
    case "Square": { return false; }
    case "Tee": { return false; }
    case "Ess": { return false; }
    case "Zed": { return false; }
    case "Jay": { return false; }
    default: return true;
  }
}
    }
  }
}

const $f$Kind$whas$wEq = { eq: $f$Kind$whas$wEq$m$eq };

function $f$Kind$whas$wShow$m$show($f$$a) {
  {
    const $f$$sw = $f$$a;
    switch ($f$$sw.tag) {
      case "Bar": { return "Bar"; }
      case "Square": { return "Square"; }
      case "Tee": { return "Tee"; }
      case "Ess": { return "Ess"; }
      case "Zed": { return "Zed"; }
      case "Jay": { return "Jay"; }
      default: return "Ell";
    }
  }
}

const $f$Kind$whas$wShow = { show: $f$Kind$whas$wShow$m$show };

function $f$blank($f$$p0) {
  let $f$$h = undefined;
  let $f$$t = undefined;
  while (true) {
    let $f$w = $f$$p0;
    let $f$$v = $f$w;
    switch ($f$$v.tag) {
      case "Z": { let $f$$b = $f$VNil; if ($f$$t === undefined) {
  return $f$$b;
} else {
  $f$$t.tail = $f$$b;
  return $f$$h;
} }
      default: { let $f$k = $f$$v.pred; let $f$$n = $f$VCons($f$Empty, undefined); if ($f$$t === undefined) {
  $f$$h = $f$$n;
} else {
  $f$$t.tail = $f$$n;
} $f$$t = $f$$n; $f$$p0 = $f$k; continue; }
    }
  }
}

function $f$filled($f$c) {
  {
    const $f$$sw = $f$c;
    switch ($f$$sw.tag) {
      case "Empty": { return false; }
      default: return true;
    }
  }
}

function $f$isFull($f$$p0) {
  while (true) {
    let $f$line = $f$$p0;
    let $f$$v = $f$line;
    switch ($f$$v.tag) {
      case "VNil": { return true; }
      default: { let $f$c = $f$$v.head; let $f$rest = $f$$v.tail; if ($f$filled($f$c)) {
  $f$$p0 = $f$rest;
  continue;
} else {
  return false;
} }
    }
  }
}

function $f$isBlank($f$$p0) {
  while (true) {
    let $f$line = $f$$p0;
    let $f$$v = $f$line;
    switch ($f$$v.tag) {
      case "VNil": { return true; }
      default: { let $f$c = $f$$v.head; let $f$rest = $f$$v.tail; if (!$f$filled($f$c)) {
  $f$$p0 = $f$rest;
  continue;
} else {
  return false;
} }
    }
  }
}

function $f$settle($f$$p0, $f$$p1) {
  let $f$$h = undefined;
  let $f$$t = undefined;
  while (true) {
    let $f$line = $f$$p0;
    let $f$below = $f$$p1;
    let $f$$v = $f$below;
    switch ($f$$v.tag) {
      case "VNil": { let $f$$b = $f$VCons($f$line, $f$VNil); if ($f$$t === undefined) {
  return $f$$b;
} else {
  $f$$t.tail = $f$$b;
  return $f$$h;
} }
      default: { let $f$top = $f$$v.head; let $f$rest = $f$$v.tail; if ($f$isBlank($f$top)) {
  let $f$$n = $f$VCons($f$top, undefined);
  if ($f$$t === undefined) {
    $f$$h = $f$$n;
  } else {
    $f$$t.tail = $f$$n;
  }
  $f$$t = $f$$n;
  $f$$p0 = $f$line;
  $f$$p1 = $f$rest;
  continue;
} else {
  let $f$$b = $f$VCons($f$line, $f$VCons($f$top, $f$rest));
  if ($f$$t === undefined) {
    return $f$$b;
  } else {
    $f$$t.tail = $f$$b;
    return $f$$h;
  }
} }
    }
  }
}

function $f$clearLines($f$$p0, $f$$p1) {
  let $f$$h = undefined;
  let $f$$t = undefined;
  while (true) {
    let $f$w = $f$$p0;
    let $f$well = $f$$p1;
    let $f$$v = $f$well;
    switch ($f$$v.tag) {
      case "VNil": { let $f$$b = $f$VNil; if ($f$$t === undefined) {
  return $f$$b;
} else {
  $f$$t.tail = $f$$b;
  return $f$$h;
} }
      default: { let $f$line = $f$$v.head; let $f$rest = $f$$v.tail; if ($f$isFull($f$line)) {
  let $f$$n = $f$VCons($f$blank($f$w), undefined);
  if ($f$$t === undefined) {
    $f$$h = $f$$n;
  } else {
    $f$$t.tail = $f$$n;
  }
  $f$$t = $f$$n;
  $f$$p0 = $f$w;
  $f$$p1 = $f$rest;
  continue;
} else {
  let $f$$b = $f$settle($f$line, $f$clearLines($f$w, $f$rest));
  if ($f$$t === undefined) {
    return $f$$b;
  } else {
    $f$$t.tail = $f$$b;
    return $f$$h;
  }
} }
    }
  }
}

function $f$countFull($f$well) {
  {
    const $f$$sw = $f$well;
    switch ($f$$sw.tag) {
      case "VNil": { return 0n; }
      default: { let $f$line = $f$$sw.head; let $f$rest = $f$$sw.tail; return ($f$isFull($f$line) ? 1n : 0n) + $f$countFull($f$rest); }
    }
  }
}

function $f$position($f$n, $f$i) {
  {
    const $f$$sw = $f$n;
    switch ($f$$sw.tag) {
      case "Z": { return $f$None; }
      default: { let $f$k = $f$$sw.pred; return $f$i === 0n ? $f$Some($f$FZ) : $f$next($f$position($f$k, $f$i - 1n)); }
    }
  }
}

function $f$next($f$p) {
  {
    const $f$$sw = $f$p;
    switch ($f$$sw.tag) {
      case "None": { return $f$None; }
      default: { let $f$i = $f$$sw.value; return $f$Some($f$FS($f$i)); }
    }
  }
}

function $f$at($f$$p0, $f$$p1) {
  while (true) {
    let $f$i = $f$$p0;
    let $f$xs = $f$$p1;
    let $f$$v = $f$i;
    switch ($f$$v.tag) {
      case "FZ": { let $f$$v1 = $f$xs; switch ($f$$v1.tag) {
  default: return $f$$v1.head;
} }
      default: { let $f$j = $f$$v.pred; let $f$$v1 = $f$xs; switch ($f$$v1.tag) {
  default: { let $f$rest = $f$$v1.tail; $f$$p0 = $f$j; $f$$p1 = $f$rest; continue; }
} }
    }
  }
}

function $f$update($f$$p0, $f$$p1, $f$$p2) {
  let $f$$h = undefined;
  let $f$$t = undefined;
  while (true) {
    let $f$i = $f$$p0;
    let $f$f = $f$$p1;
    let $f$xs = $f$$p2;
    let $f$$v = $f$i;
    switch ($f$$v.tag) {
      case "FZ": { let $f$$v1 = $f$xs; switch ($f$$v1.tag) {
  default: { let $f$x = $f$$v1.head; let $f$$b = $f$VCons($f$f($f$x), $f$$v1.tail); if ($f$$t === undefined) {
  return $f$$b;
} else {
  $f$$t.tail = $f$$b;
  return $f$$h;
} }
} }
      default: { let $f$j = $f$$v.pred; let $f$$v1 = $f$xs; switch ($f$$v1.tag) {
  default: { let $f$x = $f$$v1.head; let $f$rest = $f$$v1.tail; let $f$$n = $f$VCons($f$x, undefined); if ($f$$t === undefined) {
  $f$$h = $f$$n;
} else {
  $f$$t.tail = $f$$n;
} $f$$t = $f$$n; $f$$p0 = $f$j; $f$$p1 = $f$f; $f$$p2 = $f$rest; continue; }
} }
    }
  }
}

function $f$shape($f$a, $f$b, $f$c, $f$d) {
  return $f$VCons($f$a, $f$VCons($f$b, $f$VCons($f$c, $f$VCons($f$d, $f$VNil))));
}

function $f$base($f$k) {
  {
    const $f$$sw = $f$k;
    switch ($f$$sw.tag) {
      case "Bar": { return $f$shape($f$At(-1n, 0n), $f$At(0n, 0n), $f$At(1n, 0n), $f$At(2n, 0n)); }
      case "Square": { return $f$shape($f$At(0n, 0n), $f$At(1n, 0n), $f$At(0n, 1n), $f$At(1n, 1n)); }
      case "Tee": { return $f$shape($f$At(-1n, 0n), $f$At(0n, 0n), $f$At(1n, 0n), $f$At(0n, 1n)); }
      case "Ess": { return $f$shape($f$At(0n, 0n), $f$At(1n, 0n), $f$At(-1n, 1n), $f$At(0n, 1n)); }
      case "Zed": { return $f$shape($f$At(-1n, 0n), $f$At(0n, 0n), $f$At(0n, 1n), $f$At(1n, 1n)); }
      case "Jay": { return $f$shape($f$At(-1n, 0n), $f$At(0n, 0n), $f$At(1n, 0n), $f$At(1n, 1n)); }
      default: return $f$shape($f$At(-1n, 0n), $f$At(0n, 0n), $f$At(1n, 0n), $f$At(-1n, 1n));
    }
  }
}

function $f$clockwise($f$t) {
  {
    const $f$$sw = $f$t;
    switch ($f$$sw.tag) {
      case "North": { return $f$East; }
      case "East": { return $f$South; }
      case "South": { return $f$West; }
      default: return $f$North;
    }
  }
}

function $f$rotate($f$$p0) {
  let $f$$h = undefined;
  let $f$$t = undefined;
  while (true) {
    let $f$spots = $f$$p0;
    let $f$$v = $f$spots;
    switch ($f$$v.tag) {
      case "VNil": { let $f$$b = $f$VNil; if ($f$$t === undefined) {
  return $f$$b;
} else {
  $f$$t.tail = $f$$b;
  return $f$$h;
} }
      default: { let $f$s = $f$$v.head; let $f$rest = $f$$v.tail; let $f$$v1 = $f$s; switch ($f$$v1.tag) {
  default: { let $f$x = $f$$v1.x; let $f$y = $f$$v1.y; let $f$$n = $f$VCons($f$At(0n - $f$y, $f$x), undefined); if ($f$$t === undefined) {
  $f$$h = $f$$n;
} else {
  $f$$t.tail = $f$$n;
} $f$$t = $f$$n; $f$$p0 = $f$rest; continue; }
} }
    }
  }
}

function $f$turned($f$k, $f$t) {
  return $f$Kind$whas$wEq.eq($f$k, $f$Square) ? $f$base($f$k) : ((($f$$sw) => {
  switch ($f$$sw.tag) {
    case "North": { return $f$base($f$k); }
    case "East": { return $f$rotate($f$base($f$k)); }
    case "South": { return $f$rotate($f$rotate($f$base($f$k))); }
    default: return $f$rotate($f$rotate($f$rotate($f$base($f$k))));
  }
}))($f$t);
}

const $f$solid = $f$VCons($f$Filled($f$Tee), $f$VCons($f$Filled($f$Tee), $f$VNil));

const $f$half = $f$VCons($f$Filled($f$Ell), $f$VCons($f$Empty, $f$VNil));

function $f$bind($f$m, $f$k) {
  {
    const $f$$sw = $f$m;
    switch ($f$$sw.tag) {
      case "None": { return $f$None; }
      default: { let $f$x = $f$$sw.value; return $f$k($f$x); }
    }
  }
}

function $f$pure($f$x) {
  return $f$Some($f$x);
}

function $f$cellAt($f$well, $f$x, $f$y) {
  return $f$bind($f$position($f$height, $f$y), ($f$row) => $f$bind($f$position($f$width, $f$x), ($f$col) => $f$pure($f$at($f$col, $f$at($f$row, $f$well)))));
}

function $f$free($f$well, $f$x, $f$y) {
  {
    const $f$$sw = $f$cellAt($f$well, $f$x, $f$y);
    switch ($f$$sw.tag) {
      case "None": { return false; }
      default: { let $f$c = $f$$sw.value; return !$f$filled($f$c); }
    }
  }
}

function $f$fitsAll($f$$p0, $f$$p1, $f$$p2, $f$$p3) {
  while (true) {
    let $f$well = $f$$p0;
    let $f$px = $f$$p1;
    let $f$py = $f$$p2;
    let $f$spots = $f$$p3;
    let $f$$v = $f$spots;
    switch ($f$$v.tag) {
      case "VNil": { return true; }
      default: { let $f$s = $f$$v.head; let $f$rest = $f$$v.tail; let $f$$v1 = $f$s; switch ($f$$v1.tag) {
  default: { let $f$x = $f$$v1.x; let $f$y = $f$$v1.y; if ($f$free($f$well, $f$px + $f$x, $f$py + $f$y)) {
  $f$$p0 = $f$well;
  $f$$p1 = $f$px;
  $f$$p2 = $f$py;
  $f$$p3 = $f$rest;
  continue;
} else {
  return false;
} }
} }
    }
  }
}

function $f$fits($f$well, $f$p) {
  {
    const $f$$sw = $f$p;
    let $f$k = $f$$sw.kind;
    let $f$t = $f$$sw.turn;
    let $f$x = $f$$sw.x;
    let $f$y = $f$$sw.y;
    return $f$fitsAll($f$well, $f$x, $f$y, $f$turned($f$k, $f$t));
  }
}

function $f$paintCell($f$well, $f$x, $f$y, $f$c) {
  {
    const $f$$sw = $f$position($f$height, $f$y);
    switch ($f$$sw.tag) {
      case "None": { return $f$well; }
      default: { let $f$row = $f$$sw.value; {
  const $f$$sw = $f$position($f$width, $f$x);
  switch ($f$$sw.tag) {
    case "None": { return $f$well; }
    default: { let $f$col = $f$$sw.value; return $f$update($f$row, ($f$line) => $f$update($f$col, ($f$old) => $f$c, $f$line), $f$well); }
  }
} }
    }
  }
}

function $f$stamp($f$$p0, $f$$p1, $f$$p2, $f$$p3, $f$$p4) {
  while (true) {
    let $f$well = $f$$p0;
    let $f$px = $f$$p1;
    let $f$py = $f$$p2;
    let $f$c = $f$$p3;
    let $f$spots = $f$$p4;
    let $f$$v = $f$spots;
    switch ($f$$v.tag) {
      case "VNil": { return $f$well; }
      default: { let $f$s = $f$$v.head; let $f$rest = $f$$v.tail; let $f$$v1 = $f$s; switch ($f$$v1.tag) {
  default: { let $f$x = $f$$v1.x; let $f$y = $f$$v1.y; $f$$p0 = $f$paintCell($f$well, $f$px + $f$x, $f$py + $f$y, $f$c); $f$$p1 = $f$px; $f$$p2 = $f$py; $f$$p3 = $f$c; $f$$p4 = $f$rest; continue; }
} }
    }
  }
}

function $f$merge($f$well, $f$p) {
  {
    const $f$$sw = $f$p;
    let $f$k = $f$$sw.kind;
    let $f$t = $f$$sw.turn;
    let $f$x = $f$$sw.x;
    let $f$y = $f$$sw.y;
    return $f$stamp($f$well, $f$x, $f$y, $f$Filled($f$k), $f$turned($f$k, $f$t));
  }
}

function $f$kindOf($f$n) {
  return $f$n === 0n ? $f$Bar : $f$n === 1n ? $f$Square : $f$n === 2n ? $f$Tee : $f$n === 3n ? $f$Ess : $f$n === 4n ? $f$Zed : $f$n === 5n ? $f$Jay : $f$Ell;
}

function $f$supply($f$s) {
  return $f$$fix(($f$$self) => ($f$s) => $f$Supply$mk($f$kindOf(((($f$$a, $f$$b) => $f$$b === 0n ? 0n : $f$$a % $f$$b))(((($f$$a, $f$$b) => $f$$b === 0n ? 0n : $f$$a / $f$$b))($f$s, 65536n), 7n)), $f$s, $f$$lap($f$$self, $f$$now(() => ((($f$$a, $f$$b) => $f$$b === 0n ? 0n : $f$$a % $f$$b))($f$s * 1103515245n + 12345n, 2147483648n)))))($f$s);
}

function $f$preview($f$$p0, $f$$p1) {
  let $f$$h = undefined;
  let $f$$t = undefined;
  while (true) {
    let $f$n = $f$$p0;
    let $f$s = $f$$p1;
    let $f$$v = $f$n;
    switch ($f$$v.tag) {
      case "Z": { let $f$$b = $f$VNil; if ($f$$t === undefined) {
  return $f$$b;
} else {
  $f$$t.tail = $f$$b;
  return $f$$h;
} }
      default: { let $f$k = $f$$v.pred; let $f$$n = $f$VCons($f$s.kind, undefined); if ($f$$t === undefined) {
  $f$$h = $f$$n;
} else {
  $f$$t.tail = $f$$n;
} $f$$t = $f$$n; $f$$p0 = $f$k; $f$$p1 = $f$s.rest; continue; }
    }
  }
}

function $f$spawn($f$k) {
  return $f$MkPiece($f$k, $f$North, 4n, 1n);
}

function $f$shifted($f$p, $f$dx, $f$dy) {
  {
    const $f$$sw = $f$p;
    let $f$k = $f$$sw.kind;
    let $f$t = $f$$sw.turn;
    let $f$x = $f$$sw.x;
    let $f$y = $f$$sw.y;
    return $f$MkPiece($f$k, $f$t, $f$x + $f$dx, $f$y + $f$dy);
  }
}

function $f$spun($f$p) {
  {
    const $f$$sw = $f$p;
    let $f$k = $f$$sw.kind;
    let $f$t = $f$$sw.turn;
    let $f$x = $f$$sw.x;
    let $f$y = $f$$sw.y;
    return $f$MkPiece($f$k, $f$clockwise($f$t), $f$x, $f$y);
  }
}

function $f$attempt($f$well, $f$here, $f$there) {
  return $f$fits($f$well, $f$there) ? $f$there : $f$here;
}

function $f$fall($f$$p0, $f$$p1, $f$$p2) {
  while (true) {
    let $f$well = $f$$p0;
    let $f$p = $f$$p1;
    let $f$steps = $f$$p2;
    let $f$$v = $f$steps;
    switch ($f$$v.tag) {
      case "Z": { return $f$p; }
      default: { let $f$k = $f$$v.pred; if ($f$fits($f$well, $f$shifted($f$p, 0n, 1n))) {
  $f$$p0 = $f$well;
  $f$$p1 = $f$shifted($f$p, 0n, 1n);
  $f$$p2 = $f$k;
  continue;
} else {
  return $f$p;
} }
    }
  }
}

function $f$quietly($f$g) {
  return $f$MkOutcome($f$g, 0n, false);
}

function $f$land($f$well, $f$p, $f$s) {
  const $f$full = $f$merge($f$well, $f$p);
  const $f$after = $f$clearLines($f$width, $f$full);
  const $f$coming = $f$supply($f$s);
  const $f$fresh = $f$spawn($f$coming.kind);
  const $f$$sh7_next = $f$MkGame($f$after, $f$fresh, $f$coming.rest.seed);
  return $f$MkOutcome($f$$sh7_next, $f$countFull($f$full), !$f$fits($f$after, $f$fresh));
}

function $f$decide($f$g, $f$c) {
  {
    const $f$$sw = $f$g;
    let $f$well = $f$$sw.well;
    let $f$p = $f$$sw.piece;
    let $f$s = $f$$sw.upcoming;
    {
      const $f$$sw = $f$c;
      switch ($f$$sw.tag) {
        case "Left": { return $f$quietly($f$MkGame($f$well, $f$attempt($f$well, $f$p, $f$shifted($f$p, -1n, 0n)), $f$s)); }
        case "Right": { return $f$quietly($f$MkGame($f$well, $f$attempt($f$well, $f$p, $f$shifted($f$p, 1n, 0n)), $f$s)); }
        case "Rotate": { return $f$quietly($f$MkGame($f$well, $f$attempt($f$well, $f$p, $f$spun($f$p)), $f$s)); }
        case "Down": { return $f$fits($f$well, $f$shifted($f$p, 0n, 1n)) ? $f$quietly($f$MkGame($f$well, $f$shifted($f$p, 0n, 1n), $f$s)) : $f$land($f$well, $f$p, $f$s); }
        default: return $f$land($f$well, $f$fall($f$well, $f$p, $f$height), $f$s);
      }
    }
  }
}

function $f$step($f$g, $f$c) {
  {
    const $f$$sw = $f$decide($f$g, $f$c);
    let $f$after = $f$$sw.game;
    let $f$lines = $f$$sw.lines;
    let $f$over = $f$$sw.over;
    return $f$$freeBind($f$$freeOp("cleared", $f$lines), ($f$_) => $f$$freeBind($f$$freeOp("finished", $f$over), ($f$_) => $f$$freePure($f$after)));
  }
}

function $f$withLines($f$o, $f$n) {
  {
    const $f$$sw = $f$o;
    let $f$g = $f$$sw.game;
    let $f$lines = $f$$sw.lines;
    let $f$over = $f$$sw.over;
    return $f$MkOutcome($f$g, $f$lines + $f$n, $f$over);
  }
}

function $f$withOver($f$o, $f$over) {
  {
    const $f$$sw = $f$o;
    let $f$g = $f$$sw.game;
    let $f$lines = $f$$sw.lines;
    return $f$MkOutcome($f$g, $f$lines, $f$over);
  }
}

function $f$gameOf($f$o) {
  {
    const $f$$sw = $f$o;
    return $f$$sw.game;
  }
}

function $f$played($f$g, $f$c) {
  return $f$$freeHandle($f$step($f$g, $f$c), ($f$after) => $f$quietly($f$after), { cleared: ($f$n, $f$resume) => $f$withLines($f$resume({}), $f$n), finished: ($f$over, $f$resume) => $f$withOver($f$resume({}), $f$over) });
}

function $f$rehearse($f$g) {
  return $f$$freeHandle($f$step($f$g, $f$Drop), ($f$after) => $f$Some($f$after), { cleared: ($f$n, $f$resume) => $f$resume({}), finished: ($f$over, $f$resume) => $f$over ? $f$None : $f$resume({}) });
}

function $f$dropClears($f$g) {
  return $f$$freeHandle($f$step($f$g, $f$Drop), ($f$after) => 0n, { cleared: ($f$n, $f$resume) => $f$n, finished: ($f$over, $f$resume) => $f$resume({}) });
}

function $f$grow($f$cell, $f$c) {
  {
    const $f$$sw = $f$c;
    let $f$depth = $f$$sw.depth;
    let $f$tall = $f$$sw.tall;
    let $f$holes = $f$$sw.holes;
    {
      const $f$$sw = $f$cell;
      switch ($f$$sw.tag) {
        case "Empty": { return $f$MkColumn($f$depth + 1n, $f$tall, $f$holes); }
        default: return $f$MkColumn($f$depth + 1n, $f$depth + 1n, $f$holes + ($f$depth - $f$tall));
      }
    }
  }
}

function $f$stack($f$$p0, $f$$p1) {
  let $f$$h = undefined;
  let $f$$t = undefined;
  while (true) {
    let $f$line = $f$$p0;
    let $f$below = $f$$p1;
    let $f$$v = $f$line;
    switch ($f$$v.tag) {
      case "VNil": { let $f$$b = $f$VNil; if ($f$$t === undefined) {
  return $f$$b;
} else {
  $f$$t.tail = $f$$b;
  return $f$$h;
} }
      default: { let $f$cell = $f$$v.head; let $f$cells = $f$$v.tail; let $f$$v1 = $f$below; switch ($f$$v1.tag) {
  default: { let $f$c = $f$$v1.head; let $f$rest = $f$$v1.tail; let $f$$n = $f$VCons($f$grow($f$cell, $f$c), undefined); if ($f$$t === undefined) {
  $f$$h = $f$$n;
} else {
  $f$$t.tail = $f$$n;
} $f$$t = $f$$n; $f$$p0 = $f$cells; $f$$p1 = $f$rest; continue; }
} }
    }
  }
}

function $f$ground($f$$p0) {
  let $f$$h = undefined;
  let $f$$t = undefined;
  while (true) {
    let $f$w = $f$$p0;
    let $f$$v = $f$w;
    switch ($f$$v.tag) {
      case "Z": { let $f$$b = $f$VNil; if ($f$$t === undefined) {
  return $f$$b;
} else {
  $f$$t.tail = $f$$b;
  return $f$$h;
} }
      default: { let $f$k = $f$$v.pred; let $f$$n = $f$VCons($f$MkColumn(0n, 0n, 0n), undefined); if ($f$$t === undefined) {
  $f$$h = $f$$n;
} else {
  $f$$t.tail = $f$$n;
} $f$$t = $f$$n; $f$$p0 = $f$k; continue; }
    }
  }
}

function $f$columns($f$w, $f$well) {
  {
    const $f$$sw = $f$well;
    switch ($f$$sw.tag) {
      case "VNil": { return $f$ground($f$w); }
      default: { let $f$line = $f$$sw.head; let $f$rest = $f$$sw.tail; return $f$stack($f$line, $f$columns($f$w, $f$rest)); }
    }
  }
}

function $f$rate($f$cols, $f$previous) {
  {
    const $f$$sw = $f$cols;
    switch ($f$$sw.tag) {
      case "VNil": { return 0n; }
      default: { let $f$c = $f$$sw.head; let $f$rest = $f$$sw.tail; {
  const $f$$sw = $f$c;
  let $f$tall = $f$$sw.tall;
  let $f$holes = $f$$sw.holes;
  return 51n * $f$tall + 36n * $f$holes + 18n * $f$bump($f$previous, $f$tall) + $f$rate($f$rest, $f$Some($f$tall));
} }
    }
  }
}

function $f$bump($f$previous, $f$tall) {
  {
    const $f$$sw = $f$previous;
    switch ($f$$sw.tag) {
      case "None": { return 0n; }
      default: { let $f$p = $f$$sw.value; return $f$p > $f$tall ? $f$p - $f$tall : $f$tall - $f$p; }
    }
  }
}

function $f$cost($f$well) {
  return $f$rate($f$columns($f$width, $f$well), $f$None);
}

function $f$wellOf($f$g) {
  {
    const $f$$sw = $f$g;
    return $f$$sw.well;
  }
}

function $f$judge($f$g) {
  {
    const $f$$sw = $f$rehearse($f$g);
    switch ($f$$sw.tag) {
      case "None": { return $f$None; }
      default: { let $f$after = $f$$sw.value; return $f$Some($f$cost($f$wellOf($f$after)) - 76n * $f$dropClears($f$g)); }
    }
  }
}

function $f$offset($f$i) {
  return ((($f$$a, $f$$b) => $f$$b === 0n ? 0n : $f$$a % $f$$b))($f$i, 2n) === 0n ? ((($f$$a, $f$$b) => $f$$b === 0n ? 0n : $f$$a / $f$$b))($f$i, 2n) : 0n - ((($f$$a, $f$$b) => $f$$b === 0n ? 0n : $f$$a / $f$$b))($f$i + 1n, 2n);
}

function $f$shiftBy($f$g, $f$dx) {
  let $f$now = $f$g;
  {
    let $f$i = 0n;
    let $f$$forfirst = true;
    while (true) {
      if (!$f$$forfirst) {
        $f$i = $f$i + 1n;
      } else {
}
      $f$$forfirst = false;
      if (!(($f$i < $f$dx))) {
        break;
      } else {
}
      $f$now = $f$gameOf($f$played($f$now, $f$Right));
    }
  }
  {
    let $f$i = 0n;
    let $f$$forfirst = true;
    while (true) {
      if (!$f$$forfirst) {
        $f$i = $f$i - 1n;
      } else {
}
      $f$$forfirst = false;
      if (!(($f$i > $f$dx))) {
        break;
      } else {
}
      $f$now = $f$gameOf($f$played($f$now, $f$Left));
    }
  }
  return $f$now;
}

function $f$suggest($f$g) {
  let $f$best = { cost: 1000000n, move: $f$Drop };
  let $f$turnedGame = $f$g;
  {
    let $f$t = 0n;
    let $f$$forfirst = true;
    while (true) {
      if (!$f$$forfirst) {
        $f$t = $f$t + 1n;
      } else {
}
      $f$$forfirst = false;
      if (!(($f$t < 4n))) {
        break;
      } else {
}
      {
        let $f$i = 0n;
        let $f$$forfirst = true;
        while (true) {
          if (!$f$$forfirst) {
            $f$i = $f$i + 1n;
          } else {
}
          $f$$forfirst = false;
          if (!(($f$i < 11n))) {
            break;
          } else {
}
          const $f$dx = $f$offset($f$i);
          {
            const $f$$s = $f$judge($f$shiftBy($f$turnedGame, $f$dx));
            if ($f$$s.tag === "None") {
} else {
              {
                const $f$c = $f$$s.value;
                if ($f$c < $f$best.cost) {
                  const $f$move = $f$t > 0n ? $f$Rotate : $f$dx < 0n ? $f$Left : $f$dx > 0n ? $f$Right : $f$Drop;
                  $f$best = { cost: $f$c, move: $f$move };
                } else {
}
              }
            }
          }
        }
      }
      $f$turnedGame = $f$gameOf($f$played($f$turnedGame, $f$Rotate));
    }
  }
  return $f$best.move;
}

const $f$kindSlot = 200n;

const $f$turnSlot = 201n;

const $f$xSlot = 202n;

const $f$ySlot = 203n;

const $f$seedSlot = 204n;

const $f$linesSlot = 205n;

const $f$scoreSlot = 206n;

const $f$overSlot = 207n;

const $f$wide = 10n;

const $f$levelSlot = 200n;

const $f$hintSlot = 201n;

function $f$code($f$k) {
  {
    const $f$$sw = $f$k;
    switch ($f$$sw.tag) {
      case "Bar": { return 0n; }
      case "Square": { return 1n; }
      case "Tee": { return 2n; }
      case "Ess": { return 3n; }
      case "Zed": { return 4n; }
      case "Jay": { return 5n; }
      default: return 6n;
    }
  }
}

function $f$cellCode($f$c) {
  {
    const $f$$sw = $f$c;
    switch ($f$$sw.tag) {
      case "Empty": { return 0n; }
      default: { let $f$k = $f$$sw.kind; return $f$code($f$k) + 1n; }
    }
  }
}

function $f$cellOf($f$n) {
  return $f$n === 0n ? $f$Empty : $f$Filled($f$kindOf($f$n - 1n));
}

function $f$turnCode($f$t) {
  {
    const $f$$sw = $f$t;
    switch ($f$$sw.tag) {
      case "North": { return 0n; }
      case "East": { return 1n; }
      case "South": { return 2n; }
      default: return 3n;
    }
  }
}

function $f$turnOf($f$n) {
  return $f$n === 1n ? $f$East : $f$n === 2n ? $f$South : $f$n === 3n ? $f$West : $f$North;
}

function $f$commandCode($f$c) {
  {
    const $f$$sw = $f$c;
    switch ($f$$sw.tag) {
      case "Left": { return 0n; }
      case "Right": { return 1n; }
      case "Rotate": { return 2n; }
      case "Down": { return 3n; }
      default: return 4n;
    }
  }
}

function $f$commandOf($f$n) {
  return $f$n === 0n ? $f$Some($f$Left) : $f$n === 1n ? $f$Some($f$Right) : $f$n === 2n ? $f$Some($f$Rotate) : $f$n === 3n ? $f$Some($f$Down) : $f$n === 4n ? $f$Some($f$Drop) : $f$None;
}

function $f$read($f$state, $f$i) {
  return $f$arrayGetOr($f$state, $f$i, 0n);
}

function $f$write($f$state, $f$i, $f$v) {
  $f$arraySet($f$state, $f$i, $f$v);
}

function $f$readLine($f$state, $f$from, $f$n) {
  {
    const $f$$s = $f$n;
    if ($f$$s.tag === "Z") {
      return $f$VNil;
    } else {
      {
        const $f$k = $f$$s.pred;
        const $f$c = $f$cellOf($f$read($f$state, $f$from));
        const $f$rest = $f$readLine($f$state, $f$from + 1n, $f$k);
        return $f$VCons($f$c, $f$rest);
      }
    }
  }
}

function $f$readWell($f$state, $f$from, $f$h) {
  {
    const $f$$s = $f$h;
    if ($f$$s.tag === "Z") {
      return $f$VNil;
    } else {
      {
        const $f$k = $f$$s.pred;
        const $f$line = $f$readLine($f$state, $f$from, $f$width);
        const $f$rest = $f$readWell($f$state, $f$from + $f$wide, $f$k);
        return $f$VCons($f$line, $f$rest);
      }
    }
  }
}

function $f$writeLine($f$out, $f$from, $f$line) {
  {
    const $f$$s = $f$line;
    if ($f$$s.tag === "VNil") {
      return {};
    } else {
      {
        const $f$c = $f$$s.head;
        const $f$rest = $f$$s.tail;
        $f$write($f$out, $f$from, $f$cellCode($f$c));
        return $f$writeLine($f$out, $f$from + 1n, $f$rest);
      }
    }
  }
}

function $f$writeWell($f$out, $f$from, $f$well) {
  {
    const $f$$s = $f$well;
    if ($f$$s.tag === "VNil") {
      return {};
    } else {
      {
        const $f$line = $f$$s.head;
        const $f$rest = $f$$s.tail;
        $f$writeLine($f$out, $f$from, $f$line);
        return $f$writeWell($f$out, $f$from + $f$wide, $f$rest);
      }
    }
  }
}

function $f$load($f$state) {
  const $f$well = $f$readWell($f$state, 0n, $f$height);
  const $f$k = $f$kindOf($f$read($f$state, $f$kindSlot));
  const $f$t = $f$turnOf($f$read($f$state, $f$turnSlot));
  const $f$x = $f$read($f$state, $f$xSlot);
  const $f$y = $f$read($f$state, $f$ySlot);
  return $f$MkGame($f$well, $f$MkPiece($f$k, $f$t, $f$x, $f$y), $f$read($f$state, $f$seedSlot));
}

function $f$save($f$state, $f$g) {
  {
    const $f$$s = $f$g;
    {
      const $f$well = $f$$s.well;
      const $f$p = $f$$s.piece;
      const $f$s = $f$$s.upcoming;
      $f$writeWell($f$state, 0n, $f$well);
      $f$write($f$state, $f$seedSlot, $f$s);
      {
        const $f$$s = $f$p;
        {
          const $f$k = $f$$s.kind;
          const $f$t = $f$$s.turn;
          const $f$x = $f$$s.x;
          const $f$y = $f$$s.y;
          $f$write($f$state, $f$kindSlot, $f$code($f$k));
          $f$write($f$state, $f$turnSlot, $f$turnCode($f$t));
          $f$write($f$state, $f$xSlot, $f$x);
          return $f$write($f$state, $f$ySlot, $f$y);
        }
      }
    }
  }
}

function $f$points($f$lines) {
  return $f$lines === 1n ? 100n : $f$lines === 2n ? 300n : $f$lines === 3n ? 500n : $f$lines === 4n ? 800n : 0n;
}

function $f$reward($f$t, $f$n) {
  return { lines: $f$t.lines + $f$n, score: $f$t.score + $f$points($f$n) };
}

function $f$level($f$t) {
  return ((($f$$a, $f$$b) => $f$$b === 0n ? 0n : $f$$a / $f$$b))($f$t.lines, 10n) + 1n;
}

function $f$score($f$state, $f$n) {
  if ($f$n === 0n) {
    return {};
  } else {
}
  const $f$lines = $f$read($f$state, $f$linesSlot);
  const $f$total = $f$read($f$state, $f$scoreSlot);
  const $f$now = $f$reward({ lines: $f$lines, score: $f$total }, $f$n);
  $f$write($f$state, $f$linesSlot, $f$now.lines);
  $f$write($f$state, $f$scoreSlot, $f$now.score);
  return $f$announce($f$n === 4n ? "Four lines at once!" : "Level " + (String($f$level($f$now)) + (", lines cleared: " + String($f$n))));
}

function $f$finish($f$state) {
  $f$write($f$state, $f$overSlot, 1n);
  return $f$announce("Game over");
}

function $f$run($f$state, $f$g, $f$c) {
  {
    const $f$$s = $f$played($f$g, $f$c);
    {
      const $f$after = $f$$s.game;
      const $f$lines = $f$$s.lines;
      const $f$over = $f$$s.over;
      $f$score($f$state, $f$lines);
      if ($f$over) {
        $f$finish($f$state);
        return $f$after;
      } else {
}
      return $f$after;
    }
  }
}

function $f$newGame($f$state, $f$seed) {
  const $f$first = $f$supply($f$seed).rest;
  {
    let $f$i = 0n;
    let $f$$forfirst = true;
    while (true) {
      if (!$f$$forfirst) {
        $f$i = $f$i + 1n;
      } else {
}
      $f$$forfirst = false;
      if (!(($f$i <= $f$overSlot))) {
        break;
      } else {
}
      $f$write($f$state, $f$i, 0n);
    }
  }
  $f$save($f$state, $f$MkGame($f$readWell($f$state, 0n, $f$height), $f$spawn($f$first.kind), $f$first.rest.seed));
  return $f$announce("Go!");
}

function $f$advance($f$state, $f$c) {
  const $f$g = $f$load($f$state);
  const $f$after = $f$run($f$state, $f$g, $f$c);
  return $f$save($f$state, $f$after);
}

function $f$play($f$state, $f$command) {
  if ($f$read($f$state, $f$overSlot) === 1n) {
    return {};
  } else {
}
  {
    const $f$$s = $f$commandOf($f$command);
    if ($f$$s.tag === "None") {
      return {};
    } else {
      {
        const $f$c = $f$$s.value;
        return $f$advance($f$state, $f$c);
      }
    }
  }
}

function $f$hint($f$state, $f$screen) {
  return $f$write($f$screen, $f$hintSlot, $f$commandCode($f$suggest($f$load($f$state))));
}

function $f$names($f$kinds) {
  {
    const $f$$sw = $f$kinds;
    switch ($f$$sw.tag) {
      case "VNil": { return ""; }
      default: { let $f$k = $f$$sw.head; let $f$rest = $f$$sw.tail; return $f$Kind$whas$wShow.show($f$k) + (" " + $f$names($f$rest)); }
    }
  }
}

function $f$paint($f$state, $f$screen) {
  const $f$g = $f$load($f$state);
  const $f$over = $f$read($f$state, $f$overSlot);
  {
    const $f$$s = $f$g;
    {
      const $f$well = $f$$s.well;
      const $f$p = $f$$s.piece;
      const $f$s = $f$$s.upcoming;
      $f$writeWell($f$screen, 0n, $f$over === 1n ? $f$well : $f$merge($f$well, $f$p));
      $f$write($f$screen, $f$levelSlot, $f$level({ lines: $f$read($f$state, $f$linesSlot) }));
      return $f$names($f$preview($f$three, $f$supply($f$s)));
    }
  }
}

const $f$$xd$newGame$0 = $f$Int$whas$wForeign;

const $f$$xd$newGame$1 = $f$Int$whas$wForeign;

const $f$$xd$play$0 = $f$Int$whas$wForeign;

const $f$$xd$play$1 = $f$Int$whas$wForeign;

const $f$$xd$paint$0 = $f$Int$whas$wForeign;

const $f$$xd$paint$1 = $f$Int$whas$wForeign;

const $f$$xd$hint$0 = $f$Int$whas$wForeign;

const $f$$xd$hint$1 = $f$Int$whas$wForeign;

var BlameError = $f$$xBlame;

const $f$$xct = [["None"], ["Some", "value", ""], ["Refl"], ["Z"], ["S", "pred", ""], ["FZ"], ["FS", "pred", ""], ["VNil"], ["VCons", "head", "", "tail", ""], ["Bar"], ["Square"], ["Tee"], ["Ess"], ["Zed"], ["Jay"], ["Ell"], ["Empty"], ["Filled", "kind", ""], ["At", "x", "", "y", ""], ["North"], ["East"], ["South"], ["West"], ["MkPiece", "kind", "", "turn", "", "x", "", "y", ""], ["Supply$mk", "kind", "", "seed", "", "rest", ""], ["Left"], ["Right"], ["Rotate"], ["Down"], ["Drop"], ["MkGame", "well", "", "piece", "", "upcoming", ""], ["MkOutcome", "game", "", "lines", "", "over", ""], ["MkColumn", "depth", "", "tall", "", "holes", ""], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["Report"], ["Report"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["Report"], ["Report"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"], ["IO"]];

function newGame($f$$a0, $f$$a1) {
  return $f$$xCall("newGame", "tetris.fab", ["state", "seed"], ["af0.n", "f1.n"], "u", $f$newGame, [$f$$a0, $f$$a1], $f$$xvRt, [[$f$$xd$newGame$0, "Int"], [$f$$xd$newGame$1, "Int"]], $f$hostIn, $f$hostOut, $f$$xct);
}

function play($f$$a0, $f$$a1) {
  return $f$$xCall("play", "tetris.fab", ["state", "command"], ["af0.n", "f1.n"], "u", $f$play, [$f$$a0, $f$$a1], $f$$xvRt, [[$f$$xd$play$0, "Int"], [$f$$xd$play$1, "Int"]], $f$hostIn, $f$hostOut, $f$$xct);
}

function paint($f$$a0, $f$$a1) {
  return $f$$xCall("paint", "tetris.fab", ["state", "screen"], ["af0.n", "af1.n"], "s", $f$paint, [$f$$a0, $f$$a1], $f$$xvRt, [[$f$$xd$paint$0, "Int"], [$f$$xd$paint$1, "Int"]], $f$hostIn, $f$hostOut, $f$$xct);
}

function hint($f$$a0, $f$$a1) {
  return $f$$xCall("hint", "tetris.fab", ["state", "screen"], ["af0.n", "af1.n"], "u", $f$hint, [$f$$a0, $f$$a1], $f$$xvRt, [[$f$$xd$hint$0, "Int"], [$f$$xd$hint$1, "Int"]], $f$hostIn, $f$hostOut, $f$$xct);
}