var us = Object.defineProperty;
var mn = (e) => {
  throw TypeError(e);
};
var os = (e, t, r) => t in e ? us(e, t, { enumerable: !0, configurable: !0, writable: !0, value: r }) : e[t] = r;
var S = (e, t, r) => os(e, typeof t != "symbol" ? t + "" : t, r), Tr = (e, t, r) => t.has(e) || mn("Cannot " + r);
var c = (e, t, r) => (Tr(e, t, "read from private field"), r ? r.call(e) : t.get(e)), C = (e, t, r) => t.has(e) ? mn("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, r), L = (e, t, r, n) => (Tr(e, t, "write to private field"), n ? n.call(e, r) : t.set(e, r), r), T = (e, t, r) => (Tr(e, t, "access private method"), r);
const zt = Symbol("$state"), Kn = Symbol("component"), as = Symbol("legacy props"), Kt = Symbol("attributes"), $r = Symbol("class"), cs = Symbol("style"), Dt = Symbol("text"), At = Symbol("form reset"), Of = Symbol("hmr anchor");
var Un;
const ds = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  !!((Un = globalThis.document) != null && Un.contentType) && /* @__PURE__ */ globalThis.document.contentType.includes("xml")
), rn = 3, Pt = 8, vs = 1, hs = 2, _s = 16, jn = "[", Wn = "[!", Ir = "[?", nn = "]", Be = {}, z = Symbol("uninitialized"), Es = "http://www.w3.org/1999/xhtml", Jn = !1;
function ps() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function hr(e) {
  console.warn("https://svelte.dev/e/hydration_mismatch");
}
function gs() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
let $ = !1;
function Ee(e) {
  $ = e;
}
let x;
function we(e) {
  if (e === null)
    throw hr(), Be;
  return x = e;
}
function _r() {
  return we(/* @__PURE__ */ Ae(x));
}
function ut(e) {
  if ($) {
    if (/* @__PURE__ */ Ae(x) !== null)
      throw hr(), Be;
    x = e;
  }
}
function ws(e = 1) {
  if ($) {
    for (var t = e, r = x; t--; )
      r = /** @type {TemplateNode} */
      /* @__PURE__ */ Ae(r);
    x = r;
  }
}
function kr(e = !0) {
  for (var t = 0, r = x; ; ) {
    if (Ge(r) === Pt) {
      var n = wt(r) ?? "";
      if (n === nn) {
        if (t === 0) return r;
        t -= 1;
      } else (n === jn || n === Wn || // "[?" followed by the serialized error, for failed boundaries
      n.startsWith(Ir) || // "[1", "[2", etc. for if blocks
      n[0] === "[" && !isNaN(Number(n.slice(1)))) && (t += 1);
    }
    var i = (
      /** @type {TemplateNode} */
      /* @__PURE__ */ Ae(r)
    );
    e && wn(r), r = i;
  }
}
function sn(e) {
  if (!e || Ge(e) !== Pt)
    throw hr(), Be;
  return wt(e) ?? "";
}
var Xn = Array.isArray, Ts = Array.prototype.indexOf, pt = Array.prototype.includes, Er = Array.from, tr = Object.keys, bt = Object.defineProperty, ke = Object.getOwnPropertyDescriptor, Rs = Object.getOwnPropertyDescriptors, ms = Object.prototype, Cs = Array.prototype, Zn = Object.getPrototypeOf, Cn = Object.isExtensible;
const Fs = () => {
};
function Ds(e) {
  for (var t = 0; t < e.length; t++)
    e[t]();
}
function ys() {
  var e, t, r = new Promise((n, i) => {
    e = n, t = i;
  });
  return { promise: r, resolve: e, reject: t };
}
function Ns(e) {
  var t = O;
  if (t === null)
    return e;
  if ((t.f & 32768) === 0 && (t.f & 4) === 0)
    throw e;
  pr(e, t);
}
function pr(e, t) {
  if (e === Be)
    throw e;
  if (!(t !== null && (t.f & 16384) !== 0)) {
    for (; t !== null; ) {
      if ((t.f & 128) !== 0 && (t.f & 33570816) === 0) {
        if ((t.f & 32768) === 0)
          throw e;
        try {
          t.b.error(e);
          return;
        } catch (r) {
          e = r;
        }
      }
      t = t.parent;
    }
    throw e;
  }
}
function As(e, t, r) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function Os(e) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function Ss() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function bs(e) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function $s() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function Is() {
  throw new Error("https://svelte.dev/e/hydration_failed");
}
function Qn() {
  throw new Error("https://svelte.dev/e/invalid_bundler_config");
}
function ks() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function xs() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function Ys() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function Ms() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
let rt = !1, Ls = !1, ei = !1, J = null;
function rr(e) {
  J = e;
}
function ti(e, t = !1, r) {
  J = {
    p: J,
    i: !1,
    c: null,
    e: null,
    s: e,
    x: null,
    r: (
      /** @type {Effect} */
      O
    ),
    l: null
  };
}
function ri(e) {
  var t = (
    /** @type {ComponentContext} */
    J
  ), r = t.e;
  if (r !== null) {
    t.e = null;
    for (var n of r)
      wi(n);
  }
  return e !== void 0 && (t.x = e), t.i = !0, J = t.p, ln(e);
}
function ln(e = {}) {
  return bt(e, Kn, { value: !0 }), e;
}
function ni() {
  return !0;
}
let We = [];
function ii() {
  var e = We;
  We = [], Ds(e);
}
function fn(e) {
  if (We.length === 0 && !Ot) {
    var t = We;
    queueMicrotask(() => {
      t === We && ii();
    });
  }
  We.push(e);
}
function Vs() {
  for (; We.length > 0; )
    ii();
}
function si(e) {
  return e === this.v;
}
function Ps(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function li(e) {
  return !Ps(e, this.v);
}
let fi = null;
function Bs(e, t, r, n) {
  var i = t.map(un);
  {
    n(i);
    return;
  }
}
function Hs(e) {
  for (; e.merged !== null; ) e = e.merged;
  return e;
}
const Gs = -7169;
function W(e, t) {
  e.f = e.f & Gs | t;
}
function Bt(e) {
  (e.f & 512) !== 0 || e.edges === null ? W(e, 1024) : W(e, 4096);
}
// @__NO_SIDE_EFFECTS__
function un(e) {
  var t = 2050;
  return O !== null && (O.f |= 524288), {
    ctx: J,
    deps: null,
    dv: null,
    edges: null,
    effects: null,
    equals: si,
    f: t,
    fn: e,
    reactions: null,
    rv: 0,
    v: (
      /** @type {V} */
      z
    ),
    wv: 0,
    parent: O,
    ac: null
  };
}
// @__NO_SIDE_EFFECTS__
function Us(e) {
  const t = /* @__PURE__ */ un(e);
  return t.equals = li, t;
}
function qs(e) {
  var t = e.effects;
  if (t !== null) {
    e.effects = null;
    for (var r = 0; r < t.length; r += 1)
      ie(
        /** @type {Effect} */
        t[r]
      );
  }
}
function on(e) {
  var t = O, r = e.parent;
  if (!Ne && r !== null && e.v !== z && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (r.f & 24576) !== 0)
    return ps(), Bt(e), e.v;
  He(r);
  try {
    return qs(e), xi(e);
  } finally {
    He(t);
  }
}
function nr(e) {
  var t = (
    /** @type {Derived} */
    e
  );
  if (hn(t)) {
    var r = Y == null ? void 0 : Y.records, n = r == null ? void 0 : r.get(t), i = n === void 0 ? null : Ii(t);
    if (n !== void 0 && Gr(n.deps, n.dv, i)) {
      if (it(i)) return;
      r.delete(t), Li(t, n);
    } else
      on(t);
  }
}
function zs(e) {
  var t;
  if (e.effects !== null)
    for (const r of e.effects)
      (r.teardown || (r.f & 134217728) !== 0) && ((t = r.teardown) == null || t.call(r), r.fn !== null && (r.teardown = Fs), _n(r), dn(r));
}
function ui(e) {
  if (e.effects !== null)
    for (const t of e.effects)
      t.teardown && t.fn !== null && It(t);
}
function ir(e, t) {
  var r = {
    f: 0,
    v: e,
    reactions: null,
    equals: si,
    rv: 0,
    wv: 0
  };
  return r;
}
// @__NO_SIDE_EFFECTS__
function ae(e, t) {
  const r = ir(e);
  return El(r), r;
}
// @__NO_SIDE_EFFECTS__
function oi(e, t = !1, r = !0) {
  const n = ir(e);
  return t || (n.equals = li), n;
}
function jt(e) {
  A !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!ce || (A.f & 131072) !== 0) && ni() && (A.f & 4325394) !== 0 && (pe === null || !pe.has(e)) && Ys();
}
function se(e, t, r = !1) {
  return jt(e), $e(e, t, r);
}
function $e(e, t, r = !1) {
  let n = r ? je(t) : t;
  return xr(e, n, Wt);
}
function xr(e, t, r = null) {
  var n = e.equals(t) && (e.f & 8388608) === 0, i = m == null ? void 0 : m.get(e);
  if (!n || i !== void 0 && (i.e || !e.equals.call(i, t))) {
    var s = Te.ensure();
    (e.f & 67110914) === 2050 && on(
      /** @type {Derived} */
      e
    ), s.capture(e, t, n, !1, r), O !== null && (O.f & 1024) !== 0 && (O.f & 96) === 0 && (te === null ? pl([e]) : te.push(e));
  } else Ne && ai(e);
  return t;
}
function Fn(e) {
  $e(e, e.v + 1);
}
let nt = null, lt = null, b = null, Ht = null, N = null;
function Yr(e) {
  N = e;
}
function sr(e) {
  var t = N = {
    reverted_values: new Map(N == null ? void 0 : N.reverted_values),
    derived_cache: /* @__PURE__ */ new Map(),
    parent: N
  };
  for (const [r, n] of e ?? []) t.reverted_values.set(r, n);
  return t;
}
function ai(e) {
  for (var t = N; t !== null; t = t.parent)
    t.reverted_values.delete(e), t.derived_cache.clear();
}
let m = null, K = null, Y = null, Mr = null;
var Ks = /* @__PURE__ */ new Set();
let Ot = !1, St = null, Wt = null;
var Dn = 0, ze = null, Rr = 0;
let js = 1, mr = null, Ws = 0;
const Lr = [], lr = [];
function Js(e) {
  for (let t = lr.length - 1; t >= 0; t--)
    e.wv >= lr[t] && Lr[t].push(e);
}
var xt, Yt, Ze, de, at, fe, j, Ye, Ce, Qr, en, E, ci, Jt, di, vi, hi, Xs, _i, Ei, pi, Vr, Xt, me, Zs, Pr, Zt, Br, Qs, yt;
const cr = class cr {
  constructor() {
    C(this, E);
    S(this, "id", js++);
    /** True as soon as `#process` was called */
    S(this, "started", !1);
    S(this, "linked", !0);
    /** @type {Batch | null} */
    S(this, "prev", null);
    /** @type {Batch | null} */
    S(this, "next", null);
    /** @type {Map<Effect, ReturnType<typeof deferred<any>>>} */
    S(this, "async_deriveds", /* @__PURE__ */ new Map());
    /**
     * The current values (and their versions) of any sources that are updated in this batch,
     * including deriveds that were overridden via assignment — until it commits them (see `#commit`).
     * Its keys are those of `this.previous`, plus the sources this batch gave their first value. `e` says whether
     * the value is an error
     * @type {Map<Value, BatchValue>}
     */
    S(this, "current", /* @__PURE__ */ new Map());
    /**
     * The values (and their versions) of any sources that are updated in this batch _before_ those updates took place.
     * For a derived, `assigned` says whether its value before was assigned, too (otherwise it was computed).
     * A source that this batch gave its first value (e.g. an async expression that resolved for the first time) has
     * no entry: there's no value from before it, so other views can't undo the write, and teardowns don't revert it.
     * @type {Map<Value, BatchValue>}
     */
    S(this, "previous", /* @__PURE__ */ new Map());
    /**
     * Results of reactions that belong to this batch rather than to the real world:
     * deriveds evaluated in this batch's view of the world with values that are not the
     * latest ones, and block/async effects that ran while this batch was processed.
     * Effect records become global state when the batch commits (see `promote_record`)
     * @type {Map<Reaction, BatchRecord> | null}
     */
    S(this, "records", null);
    /**
     * Earlier batches whose changes are part of this batch's view of the world, because
     * they intersect with it (this batch will be merged into them, see `#merge`)
     * @type {Batch[]}
     */
    S(this, "folded", []);
    /**
     * When the batch is committed (and the DOM is updated), we need to remove old branches
     * and append new ones by calling the functions added inside (if/each/key/etc) blocks.
     * Each callback maps to the writes that apply in the teardowns it causes, if it was added
     * while block effects re-ran eagerly (see `eager_block_writes`)
     * @type {Map<(batch: Batch) => void, Map<Value, BatchValue> | null> | null}
     */
    C(this, xt, null);
    /**
     * If a fork is discarded, we need to destroy any effects that are no longer needed
     * (see `#commit_callbacks`)
     * @type {Map<(batch: Batch) => void, Map<Value, BatchValue> | null> | null}
     */
    C(this, Yt, null);
    /**
     * Async effects that are currently in flight
     * @type {Map<Effect, number>}
     */
    C(this, Ze, /* @__PURE__ */ new Map());
    /**
     * Effects whose async work settled, waiting to be removed from `#pending`
     * when this batch starts processing (so another batch flushing first doesn't
     * treat this batch's boundary work as rendered before it flushes)
     * @type {Effect[]}
     */
    C(this, de, []);
    /**
     * A deferred that resolves when the batch is committed, used with `settled()`
     * TODO replace with Promise.withResolvers once supported widely enough
     * @type {{ promise: Promise<void>, resolve: (value?: any) => void, reject: (reason: unknown) => void } | null}
     */
    C(this, at, null);
    /**
     * Effects to (re-)validate when this batch is processed next, and their status (DIRTY or MAYBE_DIRTY):
     * those that were scheduled while it wasn't being processed (see {@link schedule}), and those whose run
     * was deferred because it has pending work (see `#defer_effects`)
     * @type {Map<Effect, number>}
     */
    C(this, fe, /* @__PURE__ */ new Map());
    /**
     * Effects that were scheduled in this batch but not yet 'resolved' into the
     * root effects that need to be flushed. Resolving — the upwards traversal that
     * stamps ancestor branches/roots with the pass's `traversal_version` (see `#resolve`) —
     * is deferred until the batch is processed.
     * May contain duplicates — deduplication happens during resolving
     * @type {Effect[]}
     */
    C(this, j, []);
    /**
     * Branches that still exist, but will be destroyed when this batch
     * is committed — we skip over these during `#process`
     * @type {Set<Effect>}
     */
    C(this, Ye, /* @__PURE__ */ new Set());
    /**
     * Branches that this batch selected (see `unskip_effect`). A branch that is offscreen until
     * it is committed (see `EFFECT_OFFSCREEN`) only exists in the views of the batches that selected it
     * @type {Set<Effect>}
     */
    C(this, Ce, /* @__PURE__ */ new Set());
    S(this, "is_fork", !1);
    /**
     * The batch that this one was merged into, if any (see `#merge`). Its async work that is still in flight
     * continues as part of that one
     * @type {Batch | null}
     */
    S(this, "merged", null);
    /**
     * Batches whose runs this batch aborted. Merge into them before waiting for pending work.
     * Requests belong to this batch because a synchronous derived can abort outside traversal,
     * before an unrelated batch is processed (e.g. a fork being committed).
     * @type {Set<Batch>}
     */
    S(this, "merge_requests", /* @__PURE__ */ new Set());
    C(this, Qr, !1);
    C(this, en, !1);
    lt === null ? nt = lt = this : (lt.next = this, this.prev = lt), lt = this;
  }
  /**
   * Whether `effect` is inside a branch that this batch skips, i.e. doesn't exist in its view of the world
   * @param {Effect} effect
   */
  is_skipped(t) {
    for (var r = (
      /** @type {Effect | null} */
      t
    ); r !== null; r = r.parent)
      if (T(this, E, Jt).call(this, r)) return !0;
    return !1;
  }
  /**
   * Whether async work in `effect` holds up this batch — or, with `root`, the boundary whose content `root` is.
   * It doesn't if the effect is inside a branch that this batch skips (the branch is going to be destroyed),
   * or inside a boundary that is pending (which shows its pending snippet in the meantime).
   * Unlike a skipped branch, the content of a pending boundary does exist in the view of the batch: its
   * effects are still re-validated (see `#revalidate`), they just don't keep the batch from committing
   * @param {Effect} effect
   * @param {Effect | null} [root]
   */
  is_blocked_by(t, r = null) {
    return !1;
  }
  /**
   * Whether `root` (a boundary's `#main_effect`) exists and has no blocking pending async work in this batch's view
   * @param {Effect} root
   */
  is_boundary_ready(t) {
    return !0;
  }
  /**
   * @param {Effect} effect
   */
  skip_effect(t) {
    c(this, Ye).add(t), c(this, Ce).delete(t);
  }
  /**
   * @param {Effect} effect
   */
  unskip_effect(t) {
    (c(this, Ye).delete(t) || !c(this, Ce).has(t) && ((t.f & 33554432) !== 0 || rt)) && this.revalidate_branch(t), c(this, Ce).add(t);
  }
  /**
   * Sync mode only (remove once non-async mode is removed)
   */
  get has_skipped_branches() {
    return c(this, Ye).size > 0;
  }
  /**
   * Like `unskip_effect`, for a branch that was just created offscreen while this batch is processed.
   * Its effects ran in this batch's view of the world when they were created, so there's nothing to re-validate
   * TODO can we skip revalidation in `unskip_effect` in more cases, by detecting whether things changed
   * inside a branch while it was skipped?
   * @param {Effect} effect
   */
  unskip_new_effect(t) {
    c(this, Ce).add(t);
  }
  /**
   * @param {Effect} effect
   */
  revalidate_branch(t) {
    for (var r = t.first; r !== null; r = r.next) {
      var n = r.f;
      (n & 24576) === 0 && !T(this, E, Jt).call(this, r) && ((n & 131168) === 0 && r.fn !== null && this.schedule(r, 4096), this.revalidate_branch(r));
    }
  }
  /**
   * Associate a change to a given source with the current
   * batch, noting its previous and current values (and versions).
   * The source itself is only updated if this is its latest value, i.e. unless this
   * is a fork (whose writes only exist in its own view of the world) or a later batch
   * already wrote to it (e.g. because an async expression resolved in an earlier batch).
   * @param {Value} source
   * @param {any} value
   * @param {boolean} same whether the value equals the real one (it can, if this batch sees another one, see
   * `internal_set`) — in which case the source isn't updated, and the value gets the same version
   * @param {boolean} [error] whether the value is an error (thrown when read, see `runtime.js#get`)
   * @param {Effect[] | null} [updated_during_traversal]
   */
  capture(t, r, n, i = !1, s = null) {
    var l = this.previous.get(t), f = il(this, t);
    l === void 0 && (l = f == null ? void 0 : f.previous.get(t), l === void 0 && (t.v !== z || (t.f & 4194306) === 0) && (l = {
      v: t.v,
      wv: t.wv,
      e: (t.f & 8388608) !== 0,
      assigned: (t.f & 67108864) !== 0
    }), l !== void 0 && this.previous.set(t, l)), Ne ? ai(t) : l !== void 0 && (N == null || N.reverted_values.set(t, l), N == null || N.derived_cache.clear());
    var u = {
      v: r,
      wv: n ? t.wv : Oi(),
      e: i,
      // a write to a derived is an assignment
      assigned: (t.f & 2) !== 0,
      async: (t.f & 4194304) !== 0
    };
    this.current.set(t, u), Gt && (xe ?? (xe = /* @__PURE__ */ new Set())).add(t), m == null || m.set(t, u), n && vn(), K == null || K.delete(
      /** @type {Derived} */
      t
    ), !this.is_fork && f !== null && f.previous.set(t, u), !this.is_fork && !n && f === null && sl(t, u), n || (ze = null, Rr = 0, this.mark(t, 2048, s), ze = null);
  }
  deactivate() {
    b = Ht = m = K = Y = null;
  }
  flush() {
    var t = sr(this.previous);
    try {
      T(this, E, vi).call(this), rt && Ks.size > 0;
    } finally {
      Dn = 0, Mr = null, St = null, Wt = null, N = t.parent, this.deactivate();
    }
  }
  discard() {
    var t;
    T(this, E, Pr).call(this, c(this, Yt)), T(this, E, yt).call(this), (t = c(this, at)) == null || t.resolve();
  }
  /**
   * Make this batch's writes the real world, part of every other batch's view (see `#commit`).
   * If it has pending work it stays linked, coming first from now on (see `#move_to_front`)
   */
  commit_writes() {
  }
  /**
   * @param {Effect} effect
   */
  increment(t) {
  }
  /**
   * @param {Effect} effect
   */
  decrement(t) {
  }
  /** @param {(batch: Batch) => void} fn */
  oncommit(t) {
    (c(this, xt) ?? L(this, xt, /* @__PURE__ */ new Map())).set(
      t,
      ne != null && ne.size ? ne : null
    );
  }
  /** @param {(batch: Batch) => void} fn */
  ondiscard(t) {
    (c(this, Yt) ?? L(this, Yt, /* @__PURE__ */ new Map())).set(
      t,
      ne != null && ne.size ? ne : null
    );
  }
  settled() {
    return (c(this, at) ?? L(this, at, ys())).promise;
  }
  static ensure() {
    if (b === null) {
      const t = b = new cr();
      Ht === null && !Ot && fn(() => {
        t.started || t.flush();
      });
    }
    return b;
  }
  /**
   * Make this the current batch, and its view of the world the active one
   */
  activate() {
    b = this, Y = this, mr !== this.id && (mr = null);
    {
      m = K = null;
      return;
    }
  }
  /**
   * Run in this batch's view without changing the caller's read context.
   * The current batch is left intact, just as with `ensure()` — writes and newly
   * created effects still need to be flushed after returning to the caller.
   * @template T
   * @param {() => T} fn
   * @returns {T}
   */
  with_view(t) {
    return Y === this ? t() : ll(() => (this.activate(), t()));
  }
  /**
   * The record of `reaction` in this batch's view of the world, i.e. that of this batch
   * or of the (earlier) batches whose changes it includes, if any
   * @param {Reaction} reaction
   * @returns {BatchRecord | undefined}
   */
  get_record(t) {
    var n;
    var r = (n = this.records) == null ? void 0 : n.get(t);
    return r;
  }
  /**
   * @param {Value} signal
   * @param {number} status should be DIRTY or MAYBE_DIRTY
   * @param {Effect[] | null} [updated_during_traversal]
   * @returns {void}
   */
  mark(t, r, n = null) {
    var i = t.reactions;
    if (i !== null) {
      var s = i.length;
      if (Rr += s, Rr > 1e5 && ze === null && (ze = /* @__PURE__ */ new Set()), ze !== null) {
        if (ze.has(t)) return;
        ze.add(t);
      }
      for (var l = 0; l < s; l++) {
        var f = i[l], u = f.f, o = (u & 2048) === 0;
        if ((u & 2) !== 0) {
          o && W(f, r);
          var a = (
            /** @type {Derived} */
            f
          );
          K == null || K.delete(a), this.mark(a, 4096, n);
        } else if (o) {
          var d = (
            /** @type {Effect} */
            f
          );
          (u & 16) !== 0 && X !== null && (W(d, r), X.add(d)), n !== null ? (W(d, r), n.push(d)) : this.schedule(d, r);
        }
      }
    }
  }
  /**
   * Schedule `effect` to be (re-)validated when this batch is processed.
   * @param {Effect} effect
   * @param {number} status DIRTY or MAYBE_DIRTY
   */
  schedule(t, r) {
    if (Mr = t, Ht === this || !this.started && !this.is_fork && t === A) {
      T(this, E, Zt).call(this, t, r);
      return;
    }
    if (!this.started && !this.is_fork && this.prev === null && this.next === null && Y === null) {
      T(this, E, Zt).call(this, t, r);
      return;
    }
    (t.f & 2097152) === 0 && (r = 4096), T(this, E, Xt).call(this, t, r);
  }
};
xt = new WeakMap(), Yt = new WeakMap(), Ze = new WeakMap(), de = new WeakMap(), at = new WeakMap(), fe = new WeakMap(), j = new WeakMap(), Ye = new WeakMap(), Ce = new WeakMap(), Qr = new WeakMap(), en = new WeakMap(), E = new WeakSet(), ci = function() {
  return !1;
}, /**
 * Whether `effect` is a branch that this batch skips, that only exists offscreen for other batches,
 * or that a batch whose writes are part of this batch's view skips (unless this batch selected it)
 * @param {Effect} effect
 */
Jt = function(t) {
  if (c(this, Ye).has(t)) return !0;
  if (c(this, Ce).has(t)) return !1;
  if ((t.f & 33554432) !== 0) return !0;
  for (var r = this.folded.length - 1; r >= 0; r--) {
    var n = this.folded[r];
    if (c(n, Ye).has(t)) return !0;
    if (c(n, Ce).has(t)) return !1;
  }
  return !1;
}, /**
 * Convert the effects that were scheduled in this batch into the root effects
 * that need to be traversed, stamping the path to each effect with `version`
 * (in `wv` on ancestor branches/roots) so that the traversal can find them.
 * Because stamps are scoped to a single traversal pass, skipped, detached,
 * inert, or erroring branches can never leak markers to later passes.
 * @param {number} version
 * @returns {Effect[]}
 */
di = function(t) {
  var r = [];
  for (const l of c(this, j))
    if (!((l.f & 24576) !== 0 || (l.f & 6144) === 0)) {
      for (var n = l, i = !1; n.parent !== null; ) {
        n = n.parent;
        var s = n.f;
        if ((s & 96) !== 0) {
          if (n.wv === t) {
            i = !0;
            break;
          }
          n.wv = t;
        }
      }
      i || r.push(n);
    }
  return L(this, j, []), r;
}, vi = function() {
  var r;
  for (var t = this; t !== null; )
    t = T(r = t, E, hi).call(r);
}, /**
 * Processes this batch and returns the batch that needs to be processed next, if any
 * @returns {Batch | null}
 */
hi = function() {
  var _, p, I, P;
  if (b = Ht = this, c(this, de).length > 0) {
    for (const R of c(this, de)) {
      var t = c(this, Ze).get(R) ?? 0;
      t <= 1 ? c(this, Ze).delete(R) : c(this, Ze).set(R, t - 1);
    }
    c(this, de).length = 0;
  }
  if (N == null || N.derived_cache.clear(), this.started = !0, mr = this.id, c(this, fe).size > 0) {
    for (const [R, k] of c(this, fe)) T(this, E, Zt).call(this, R, k);
    c(this, fe).clear();
  }
  this.activate();
  for (var r = St = [], n = [], i = Wt = []; c(this, j).length > 0; ) {
    Dn++ > 1e3 && (T(this, E, yt).call(this), rl());
    var s = ++Ws, l = T(this, E, di).call(this, s);
    Lr.push(l), lr.push(s);
    try {
      for (let R = 0; R < l.length; R++) {
        var f = l[R];
        (f.f & 16384) === 0 && T(this, E, _i).call(this, f, r, n, s);
      }
    } catch (R) {
      const k = T(this, E, ci).call(this);
      if (k)
        T(this, E, me).call(this, n), T(this, E, me).call(this, r), T(this, E, me).call(this, c(this, j)), T(this, E, me).call(this, i);
      else {
        for (const D of c(this, j))
          W(D, 1024);
        for (const D of i)
          W(D, 1024);
      }
      L(this, j, []);
      for (const D of l)
        gi(D);
      throw k || this.discard(), R;
    } finally {
      Lr.pop(), lr.pop();
    }
    if (c(this, j).length > 0) {
      for (const R of n) c(this, j).push(R);
      for (const R of r) c(this, j).push(R);
      n.length = 0, r.length = 0;
    }
  }
  if (b = null, i.length > 0) {
    var u = cr.ensure();
    for (const R of i)
      (R.f & 1024) === 0 && u.schedule(R, 4096);
  }
  if (St = null, Wt = null, this.merge_requests.size > 0) {
    const R = Array.from(this.merge_requests, Hs).filter((k) => k !== this && k.linked && !k.is_fork).sort((k, D) => k.id - D.id);
    if (this.merge_requests.clear(), R.length > 0) {
      T(this, E, me).call(this, n), T(this, E, me).call(this, r);
      for (var o = this, a = R.length; a--; ) {
        var d = R[a];
        d !== o && (T(_ = d, E, Vr).call(_, o), o = d);
      }
      return o;
    }
  }
  const h = T(this, E, Ei).call(this);
  if (h)
    return T(this, E, me).call(this, n), T(this, E, me).call(this, r), T(p = h, E, Vr).call(p, this), h;
  T(this, E, Br).call(this, !0), T(this, E, Pr).call(this, c(this, xt));
  var g = Gt, v = xe;
  try {
    Gt = !0;
    var F = yn(n);
    yn(r, F);
  } finally {
    Gt = g, xe = v;
  }
  (I = c(this, at)) == null || I.resolve();
  var w = (
    /** @type {Batch | null} */
    /** @type {unknown} */
    b
  );
  if (c(this, Ze).size === 0 && (c(this, j).length === 0 || w !== null) && T(this, E, yt).call(this), w !== null && N !== null)
    for (const [R, k] of N.reverted_values)
      ((P = w.previous.get(R)) == null ? void 0 : P.wv) !== k.wv && N.reverted_values.delete(R);
  return w;
}, /**
 * Schedule the reactions that (transitively) depend on `sources` for re-validation in this batch.
 * They are marked MAYBE_DIRTY, which means that they are only re-run if the exact versions
 * of their dependencies differ from the ones they last saw (in this batch's view of the world)
 * @param {Iterable<Source>} sources
 */
Xs = function(t) {
}, /**
 * Traverse the effect tree, executing effects or stashing
 * them for later execution as appropriate
 * @param {Effect} root
 * @param {Effect[]} effects
 * @param {Effect[]} render_effects
 * @param {number} version
 */
_i = function(t, r, n, i) {
  t.wv = i - 1;
  for (var s = t.first; s !== null; ) {
    var l = s.f, f = (l & 96) !== 0, u = f && s.wv < i, o = u || (l & 139264) !== 0 || T(this, E, Jt).call(this, s);
    if (!o && s.fn !== null) {
      f ? (l & 64) !== 0 && (s.wv = i - 1) : (l & 4) !== 0 ? r.push(s) : (l & 1048576) !== 0 ? n.push(s) : hn(s) && It(s);
      var a = s.first;
      if (a !== null) {
        s = a;
        continue;
      }
    }
    for (; s !== null; ) {
      var d = s.next;
      if (d !== null) {
        s = d;
        break;
      }
      s = s.parent;
    }
  }
}, Ei = function() {
  for (var t = this.prev; t !== null; t = t.prev)
    if (!t.is_fork && T(this, E, pi).call(this, t)) return t;
  return null;
}, /** @param {Batch} batch */
pi = function(t) {
  for (const r of this.current.keys())
    if (t.current.has(r)) return !0;
  return !1;
}, /**
 * Take over the writes of a later batch that depends on this one, because it finished first
 * or aborted one of this batch's runs.
 * Values it produced (async results, deriveds) remain valid; block effects select their
 * branches again for this batch, if needed (their selections are keyed by batch)
 * @param {Batch} batch
 */
Vr = function(t) {
  var n, i, s;
  for (const l of t.merge_requests) this.merge_requests.add(l);
  t.merge_requests.clear();
  for (const [l, f] of t.current) {
    if (!this.previous.has(l)) {
      const u = t.previous.get(l);
      u && this.previous.set(l, u);
    }
    this.current.set(l, f);
  }
  for (const [l, f] of t.records ?? [])
    (l.f & 16) === 0 && ((n = this.records) == null || n.get(l), (this.records ?? (this.records = /* @__PURE__ */ new Map())).set(l, f), (i = t.records) == null || i.delete(l));
  if (c(t, de).length > 0) {
    for (const l of c(t, de))
      c(this, de).push(l);
    c(t, de).length = 0;
  }
  if (c(t, fe).size > 0) {
    for (const [l, f] of c(t, fe))
      T(this, E, Xt).call(this, l, f);
    c(t, fe).clear();
  }
  const r = () => t.discard();
  this.oncommit(r), this.ondiscard(r), t.merged = this, T(s = t, E, yt).call(s);
}, /**
 * Note that `effect` needs to be (re-)validated, without downgrading a DIRTY effect to MAYBE_DIRTY
 * @param {Effect} effect
 * @param {number} status DIRTY or MAYBE_DIRTY
 */
Xt = function(t, r) {
  (r === 2048 || c(this, fe).get(t) !== 2048) && c(this, fe).set(t, r);
}, /**
 * @param {Effect[]} effects
 */
me = function(t) {
  for (var r = 0; r < t.length; r += 1) {
    var n = t[r], i = n.f & 6144;
    i !== 0 && (T(this, E, Xt).call(this, n, n.dv === null ? 4096 : i), W(n, 1024));
  }
}, Zs = function() {
}, /**
 * Runs the commit/discard callbacks.
 * A callback that was added while block effects re-ran eagerly detaches the branches that such a run
 * deselected (see `flush_queued_effects`). The teardowns it causes see the writes that applied in the
 * run's view, like they would have during the run: of the values that the current teardown context
 * reverts, the writes of the effects that ran before the one whose writes caused the run are restored.
 * Callbacks run untracked, because a batch can commit while an effect runs (e.g. one that calls `flushSync`)
 * @param {Map<(batch: Batch) => void, Map<Value, BatchValue> | null> | null} callbacks
 */
Pr = function(t) {
  t === null || t.size === 0 || (En(() => {
    for (const [n, i] of t) {
      if (i === null) {
        n(this);
        continue;
      }
      var r = sr();
      for (const [s, l] of i)
        r.reverted_values.has(s) && r.reverted_values.set(s, l);
      try {
        n(this);
      } finally {
        N = r.parent;
      }
    }
  }), t.clear());
}, /**
 * @param {Effect} effect
 * @param {number} status
 */
Zt = function(t, r) {
  (t.f & 2048) === 0 && W(t, r), c(this, j).push(t);
}, /** @param {boolean} commit whether the effects' runs become global state */
Br = function(t = !1) {
  var r = this.records;
  if (r !== null) {
    this.records = null;
    for (const [i, s] of r)
      if ((i.f & 16386) === 0) {
        var n = !1;
        t && !n && Li(i, s), Cl(i);
      }
  }
}, /**
 * A batch that committed while work inside a pending boundary was in flight stays linked, so that the results
 * arrive in it. Its writes are the real world now, part of every other batch's view, so it comes first from now
 * on: This ensures logic about who sees what values in intersects/merge/etc work correctly.
 */
Qs = function() {
}, yt = function() {
  if (this.linked) {
    var t = this.prev, r = this.next;
    t === null ? nt = r : t.next = r, r === null ? lt = t : r.prev = t, this.linked = !1, T(this, E, Br).call(this);
  }
};
let Te = cr, el = null;
function fr(e) {
  return tl(e);
}
function tl(e) {
  var t = Ot, r = Y !== b ? Y : null;
  Ot = !0;
  try {
    for (var n; ; ) {
      if (Vs(), b === null)
        return (
          /** @type {T} */
          n
        );
      b.flush();
    }
  } finally {
    Ot = t, Y = r;
  }
}
function rl() {
  try {
    $s();
  } catch (e) {
    pr(e, Mr);
  }
}
var Gt = !1, xe = null;
let X = null, ne = null;
function nl(e) {
  if ((e.f & 32772) !== 4) return !1;
  for (var t = e.b; t !== null; t = t.parent)
    if (t.is_pending)
      return t.defer_effect(e), !0;
  return !1;
}
function yn(e, t = null) {
  var r = e.length;
  if (r === 0) return t;
  for (var n = 0; n < r; ) {
    var i = e[n++];
    if ((i.f & 24576) === 0 && // don't run if already marked for destruction in the next batch
    // (this can happen if an effect writes a value which e.g. makes an if block falsy)
    !(b != null && b.is_skipped(i)) && !nl(i) && hn(i)) {
      X = /* @__PURE__ */ new Set();
      var s = $t;
      if (It(i), i.edges === null && i.first === null && i.nodes === null && i.teardown === null && i.ac === null && gr(i), (X == null ? void 0 : X.size) > 0) {
        var l = N;
        t !== null && sr(t);
        var f = ne;
        ne = new Map(t);
        try {
          for (const o of X) {
            if ((o.f & 24576) !== 0 || b != null && b.is_skipped(o)) continue;
            const a = [o];
            let d = o.parent;
            for (; d !== null; )
              X.has(d) && (X.delete(d), a.push(d)), d = d.parent;
            for (let h = a.length - 1; h >= 0; h--) {
              const g = a[h];
              (g.f & 24576) !== 0 || b != null && b.is_skipped(g) || It(g);
            }
          }
        } finally {
          ne = f, X == null || X.clear(), N = l;
        }
      }
      if ($t !== s && b !== null && xe !== null)
        for (const o of xe) {
          var u = b.current.get(o);
          u !== void 0 && u.wv > s && (t ?? (t = /* @__PURE__ */ new Map())).set(o, u);
        }
    }
    xe == null || xe.clear();
  }
  return X = null, t;
}
function il(e, t) {
  for (var r = e.next; r !== null && (r.is_fork || !r.current.has(t)); )
    r = r.next;
  return r;
}
function sl(e, t) {
  vn(), e.v = t.v, e.wv = t.wv, e.f = t.e ? e.f | 8388608 : e.f & -8388609, (e.f & 2) !== 0 && (e.f |= 67108864, Bt(
    /** @type {Derived} */
    e
  ));
}
function ll(e) {
  var t = m, r = K, n = Y;
  m = K = Y = null;
  try {
    return e();
  } finally {
    m = t, K = r, Y = n;
  }
}
function gi(e, t) {
  W(e, 1024);
  for (var r = e.first; r !== null; )
    gi(r), r = r.next;
}
function fl(e) {
  O === null && (A === null && bs(), Ss()), Ne && Os();
}
function ul(e, t) {
  var r = t.last;
  r === null ? t.last = t.first = e : (r.next = e, e.prev = r, t.last = e);
}
function ye(e, t) {
  var r = O;
  r !== null && (r.f & 8192) !== 0 && (e |= 8192);
  var n = {
    ctx: J,
    deps: null,
    dv: null,
    edges: null,
    nodes: null,
    f: e | 2048 | 512,
    first: null,
    fn: t,
    last: null,
    next: null,
    parent: r,
    b: r && r.b,
    prev: null,
    teardown: null,
    wv: 0,
    ac: null,
    r: fi
  }, i = n;
  if ((e & 4) !== 0)
    St !== null ? St.push(n) : Te.ensure().schedule(n, 2048);
  else if (t !== null) {
    try {
      It(n);
    } catch (l) {
      throw ie(n), l;
    }
    i.edges === null && i.teardown === null && i.nodes === null && i.first === i.last && // either `null`, or a singular child
    (i.f & 524288) === 0 && (i = i.first, (e & 16) !== 0 && (e & 65536) !== 0 && i !== null && (i.f |= 65536));
  }
  if (i !== null && (i.parent = r, r !== null && ul(i, r), A !== null && (A.f & 2) !== 0 && (e & 64) === 0)) {
    var s = (
      /** @type {Derived} */
      A
    );
    (s.effects ?? (s.effects = [])).push(i);
  }
  return n;
}
function ol() {
  return A !== null && !ce;
}
function al(e) {
  const t = ye(8, null);
  return W(t, 1024), t.teardown = e, t;
}
function Nn(e) {
  fl();
  var t = (
    /** @type {Effect} */
    O.f
  ), r = !A && (t & 32) !== 0 && J !== null && !J.i;
  if (r) {
    var n = (
      /** @type {ComponentContext} */
      J
    );
    (n.e ?? (n.e = [])).push(e);
  } else
    return wi(e);
}
function wi(e) {
  return ye(4, e);
}
function cl(e) {
  Te.ensure();
  const t = ye(524352, e);
  return () => {
    ie(t);
  };
}
function dl(e) {
  Te.ensure();
  const t = ye(524352, e);
  return (r = {}) => new Promise((n) => {
    r.outro ? Et(t, () => {
      ie(t), n(void 0);
    }) : (ie(t), n(void 0));
  });
}
function Ti(e) {
  return ye(4, e);
}
function an(e, t = 0) {
  return ye(8 | t, e);
}
function Ut(e, t = [], r = [], n = []) {
  Bs(n, t, r, (i) => {
    ye(8, () => {
      e(...i.map(y));
    });
  });
}
function cn(e, t = 0) {
  var r = ye(16 | t, e);
  return r;
}
function Le(e) {
  return ye(524320, e);
}
function Ri(e) {
  var t = e.teardown;
  if (t !== null) {
    e.teardown = null;
    const r = Ne, n = wr, i = N, s = A;
    On(!0), Re(null);
    try {
      t.call(null);
    } catch (l) {
      pr(l, e.parent);
    } finally {
      On(r, n), Yr(i), Re(s);
    }
  }
}
function dn(e, t = !1, r = null) {
  var n = r === null ? e.first : r.next;
  for (r === null && (e.first = e.last = null); n !== null; ) {
    var i = n.next;
    (n.f & 64) !== 0 ? (r !== null && gr(n), mi(n)) : ie(n, t), n = i;
  }
}
function vl(e) {
  for (var t = e.first; t !== null; ) {
    var r = t.next;
    (t.f & 64) !== 0 ? (gr(t), mi(t)) : (t.f & 32) === 0 && ie(t), t = r;
  }
}
function mi(e) {
  e.parent = e.prev = e.next = null, Js(e);
}
function ie(e, t = !0) {
  var r = !1;
  try {
    (t || (e.f & 262144) !== 0) && e.nodes !== null && e.nodes.end !== null && (hl(
      e.nodes.start,
      /** @type {TemplateNode} */
      e.nodes.end
    ), r = !0), e.f |= 33554432, dn(e, t && !r), _n(e);
    var n = e.nodes && e.nodes.t;
    if (n !== null)
      for (const s of n)
        s.stop();
    Ri(e);
  } finally {
  }
  e.f ^= 33554432, e.f |= 16384;
  var i = e.parent;
  i !== null && i.first !== null && gr(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.dv = e.edges = e.fn = e.nodes = e.ac = e.b = e.r = null;
}
function hl(e, t) {
  for (; e !== null; ) {
    var r = e === t ? null : /* @__PURE__ */ Ae(e);
    wn(
      /** @type {ChildNode} */
      e
    ), e = r;
  }
}
function gr(e) {
  var t = e.parent, r = e.prev, n = e.next;
  r !== null && (r.next = n), n !== null && (n.prev = r), t !== null && (t.first === e && (t.first = n), t.last === e && (t.last = r));
}
function Et(e, t, r = !0) {
  var n = [];
  e.f |= 256, Ci(e, n, !0);
  var i = () => {
    r && ie(e), t && t();
  }, s = n.length;
  if (s > 0) {
    var l = N, f = () => {
      if (!--s) {
        var o = N;
        try {
          l && (l.derived_cache.clear(), Yr(l)), i();
        } finally {
          l && Yr(o);
        }
      }
    };
    for (var u of n)
      u.out(f);
  } else
    i();
}
function Ci(e, t, r) {
  if ((e.f & 8192) === 0) {
    e.f ^= 8192;
    var n = e.nodes && e.nodes.t;
    if (n !== null)
      for (const f of n)
        (f.is_global || r) && t.push(f);
    for (var i = e.first; i !== null; ) {
      var s = i.next;
      if ((i.f & 33554496) === 0) {
        var l = (i.f & 65536) !== 0 || // If this is a branch effect without a block effect parent,
        // it means the parent block effect was pruned. In that case,
        // transparency information was transferred to the branch effect.
        (i.f & 32) !== 0 && (e.f & 16) !== 0;
        Ci(i, t, l ? r : !1);
      }
      i = s;
    }
  }
}
function Ve(e) {
  if ((e.f & 8448) !== 0) {
    var t = (e.f & 33554432) === 0;
    t && (e.f &= -257), Fi(e, !0, t);
  }
}
function Fi(e, t, r) {
  e.f &= -8193;
  var n = rt;
  ((e.f & 1024) === 0 || n) && Te.ensure().schedule(e, 4096);
  for (var i = e.first; i !== null; ) {
    var s = i.next, l = (i.f & 65536) !== 0 || (i.f & 32) !== 0;
    (i.f & 33554752) === 0 && Fi(i, l ? t : !1, r), i = s;
  }
  var f = e.nodes && e.nodes.t;
  if (r && f !== null)
    for (const u of f)
      (u.is_global || t) && u.in();
}
function Di(e, t) {
  if (e.nodes)
    try {
      for (var r = e.nodes.start, n = e.nodes.end; r !== null; ) {
        var i = r === n ? null : /* @__PURE__ */ Ae(r);
        st(t, r), r = i;
      }
    } finally {
    }
}
let An = !1;
function yi() {
  An || (An = !0, Xi(
    document,
    "reset",
    (e) => {
      Promise.resolve().then(() => {
        var t;
        if (!e.defaultPrevented)
          for (
            const r of
            /**@type {HTMLFormElement} */
            e.target.elements
          )
            (t = r[At]) == null || t.call(r);
      });
    },
    // In the capture phase to guarantee we get noticed of it (no possibility of stopPropagation)
    { capture: !0 }
  ));
}
function Ni(e) {
  var t = A, r = O;
  Re(null), He(null);
  try {
    return e();
  } finally {
    Re(t), He(r);
  }
}
function _l(e, t, r, n = r) {
  e.addEventListener(t, () => Ni(r));
  const i = (
    /** @type {any} */
    e[At]
  );
  i ? e[At] = () => {
    i(), n(!0);
  } : e[At] = () => n(!0), yi();
}
let Ne = !1, wr = 0;
function On(e, t = $t) {
  Ne = e, wr = t;
}
let Ai = { v: void 0, wv: 0, e: !1, assigned: !1 }, A = null, Cr = null, ce = !1;
function Re(e) {
  A = e;
}
let O = null;
function He(e) {
  O = e;
}
let pe = null;
function El(e) {
  A !== null && ((A.f & 2097152) !== 0 || (A.f & 2) !== 0) && (pe ?? (pe = /* @__PURE__ */ new Set())).add(e);
}
let V = null, Z = 0, Pe = null, te = null;
function pl(e) {
  te = e;
}
let $t = 1, Je = 0, tt = Je;
function Sn(e) {
  tt = e;
}
let ge = 0, _e = null, Hr = 0;
function vn() {
  ge !== 0 && (_e == null || _e.clear(), Hr++);
}
function gl() {
  ge = 0, _e = null;
}
function Oi(e = !1) {
  return e || vn(), ++$t;
}
function Si(e) {
  return m === null ? (nr(e), e.wv) : (e.f & 2) !== 0 ? /** @type {Derived} */ e.wv : (m.get(e) ?? e).wv;
}
function Gr(e, t, r = null) {
  if (e !== null) {
    ge !== 0 && m !== null && (ge += t.length, ge > 1e5 && (_e ?? (_e = /* @__PURE__ */ new Map())));
    for (var n = 0; n < t.length; n++) {
      var i = Si(e[n]);
      if (it(r)) return !0;
      if (i !== t[n]) return !1;
    }
  }
  return !0;
}
function bi(e, t, r = null, n = null) {
  if (e !== null)
    for (var i = 0; i < e.length; i++) {
      if (it(r)) return !1;
      var s = e[i];
      if ((s.f & 2) === 0) {
        if (Si(s) > t) return !0;
        continue;
      }
      var l = (
        /** @type {Derived} */
        s
      );
      if (m === null ? nr(
        /** @type {Derived} */
        s
      ) : l = /** @type {Derived} */
      s, it(r)) return !1;
      if (l.wv > t) {
        var f = l === s ? (s.f & 67108864) !== 0 : !("dv" in l);
        if (f) return !0;
        if (n === null)
          n = /* @__PURE__ */ new Set();
        else if (n.has(l))
          continue;
        if (bi(
          /** @type {DerivedRecord} */
          l.deps,
          t,
          r,
          n
        ))
          return !0;
        n.add(l);
      }
    }
  return !1;
}
function $i(e) {
  return (e.f & 4194320) !== 0 && (Y == null ? void 0 : Y.get_record(e)) || e;
}
function Ii(e) {
  var t = (e.f & 2) !== 0 ? (
    /** @type {Derived} */
    e.parent
  ) : (
    /** @type {Effect} */
    e
  );
  return it(t) ? null : t;
}
function it(e) {
  return e !== null && (e.f & 16384) !== 0;
}
function hn(e) {
  var t = e.f;
  if ((t & 6144) === 0)
    return !1;
  if ((t & 67110912) === 2048) return !0;
  var r = Ii(e);
  if ((t & 67108864) !== 0) {
    if (bi(e.deps, e.wv, r)) return !0;
  } else {
    var n = $i(e), i = n.deps, s = n.dv;
    if (s === null) return !0;
    if (m === null) {
      var l = ge !== 0, f = Hr;
      if (l && (ge += s.length, ge > 1e5 && (_e ?? (_e = /* @__PURE__ */ new Map()), (t & 512) === 0 && _e.get(
        /** @type {Derived} */
        e
      ) === null)))
        return !1;
      if (!Gr(i, s, r)) return !0;
      l && (t & 514) === 2 && f === Hr && !it(r) && (_e == null || _e.set(
        /** @type {Derived} */
        e,
        null
      ));
    } else if (!Gr(i, s, r))
      return !0;
  }
  return it(r) || (t & 512) !== 0 && W(e, 1024), !1;
}
function ki(e, t, r) {
  var n = e.reactions;
  if (n !== null && !(pe !== null && pe.has(e)))
    for (var i = r === void 0 ? 2048 : 4096, s = 0; s < n.length; s++) {
      var l = n[s];
      if ((l.f & 2) !== 0) {
        var f = (
          /** @type {Derived} */
          l
        );
        if (r ?? (r = /* @__PURE__ */ new Set()), r.has(f)) continue;
        r.add(f), ki(f, t, r);
      } else t === l && Te.ensure().schedule(t, i);
    }
}
let Ie = null;
function wl(e) {
  return (e & 4194304) === 0 && (e & 32784) !== 32784 ? !1 : Y !== null && Y === b;
}
function xi(e) {
  var t = V, r = Z, n = Pe, i = te, s = A, l = Cr, f = pe, u = J, o = ce, a = tt, d = e.f;
  V = /** @type {null | Value[]} */
  null, Z = 0, Pe = null, te = null, A = (d & 96) === 0 ? e : null, pe = null, Cr = e, rr(e.ctx), ce = !1, tt = ++Je;
  var h = Ie;
  Ie = null;
  try {
    e.f |= 2097152;
    var g = (
      /** @type {Function} */
      e.fn
    ), v = g();
    if (e.f |= 32768, bn(e, d, v, !1), ni() && te !== null && !ce && // bail out if the effect didn't read anything
    (V !== null || Z > 0) && (e.f & 6146) === 0)
      for (var F = 0; F < /** @type {Source[]} */
      te.length; F++)
        ki(
          te[F],
          /** @type {Effect} */
          e
        );
    return s !== null && s !== e && te !== null && (i === null ? i = te : i.push(.../** @type {Source[]} */
    te)), v;
  } catch (_) {
    var w = _;
    try {
      w = Ns(_);
    } finally {
      bn(e, d, w, w === _);
    }
    return w;
  } finally {
    if (Ie == null || Ie.signal, l !== null && l !== e) {
      if (Je++, l.deps !== null)
        for (let _ = 0; _ < r; _ += 1)
          l.deps[_].rv = Je;
      if (t !== null)
        for (const _ of t)
          _.rv = Je;
    }
    e.f ^= 2097152, V = t, Z = r, Pe = n, te = i, A = s, Cr = l, pe = f, rr(u), ce = o, tt = a, Ie = h;
  }
}
function bn(e, t, r, n) {
  var i = e.deps, s = Z + (V === null ? 0 : V.length), l = e.dv;
  if ((e.f & 16384) === 0) {
    if ((t & 2) !== 0 && Ne) {
      for (var f = 0, u = 0; u < s; u++) {
        var o = u < Z ? (
          /** @type {Value[]} */
          i[u]
        ) : (
          /** @type {Value[]} */
          V[u - Z]
        );
        f = Math.max(f, Gi(o));
      }
      Ai = {
        v: r,
        wv: f,
        e: n,
        assigned: (t & 67108864) !== 0
      };
      return;
    }
    if ((t & 2) !== 0 && m === null && nt !== null && nt.next !== null && Mi(
      /** @type {Derived} */
      e,
      t
    ), V === null && m === null && l !== null && s === (i == null ? void 0 : i.length) && e.edges === i && (t & 4194320) === 0) {
      for (var a = 0; a < s; a++) l[a] = i[a].wv;
      l.length !== s && (l.length = s), (t & 2) !== 0 && Yi(
        /** @type {Derived} */
        e,
        r,
        n
      );
      return;
    }
    Tl(e, t, s, r, n);
  }
}
function Yi(e, t, r) {
  var n = e.f & -67108865;
  (r || (n & 8388608) !== 0 || !e.equals(t)) && (e.v = t, e.wv = Oi(!0), n = r ? n | 8388608 : n & -8388609), e.f = n, Bt(e);
}
function Tl(e, t, r, n, i) {
  var I, P, R;
  var s = wl(t);
  if (m !== null && (t & 2) !== 0) {
    var l = m.get(
      /** @type {Derived} */
      e
    );
    l !== void 0 && l.wv !== /** @type {Derived} */
    e.wv && (s = !0);
  }
  var f = e.deps, u = f;
  (V !== null || Z !== (f == null ? void 0 : f.length)) && (u = Z === 0 ? V : (
    /** @type {Value[]} */
    f.slice(0, Z).concat(V ?? [])
  ));
  for (var o = !s && m === null && e.dv !== null ? e.dv : [], a = 0; a < r; a++) {
    var d = (
      /** @type {Value[]} */
      u[a]
    );
    o[a] = Rl(d), m !== null && (t & 2) !== 0 && (o[a] !== d.wv || (d.f & 1026) === 2) && (s = !0);
  }
  o.length !== r && (o.length = r), !s && m !== null && (t & 2) !== 0 && Mi(
    /** @type {Derived} */
    e,
    t
  );
  var h = s || Vi(e), g = ol() && (e.f & 512) !== 0, v = e.edges;
  if (s && v !== null) {
    if (V !== null) {
      e.edges = v = v.slice();
      for (d of V)
        pt.call(v, d) || (v.push(d), g && (d.reactions ?? (d.reactions = [])).push(e));
    }
  } else if (!h && v === f) {
    if (v !== null)
      for (a = Z; a < v.length; a++) ur(e, v[a]);
    if (g && V !== null)
      for (d of V) (d.reactions ?? (d.reactions = [])).push(e);
    e.edges = u;
  } else {
    var F = new Set(u);
    if (h)
      for (var w = nt; w !== null; w = w.next)
        for (d of ((P = (I = w.records) == null ? void 0 : I.get(e)) == null ? void 0 : P.deps) ?? []) F.add(d);
    var _ = h ? Array.from(F) : u;
    for (d of v ?? [])
      F.delete(d) || ur(e, d);
    if (g)
      for (d of F) (d.reactions ?? (d.reactions = [])).push(e);
    e.edges = _;
  }
  if (s) {
    var p = (
      /** @type {Batch} */
      Y
    );
    (p.records ?? (p.records = /* @__PURE__ */ new Map())).set(
      e,
      (t & 2) !== 0 ? {
        deps: u,
        dv: o,
        v: n,
        e: i,
        wv: ml(
          /** @type {Derived} */
          e
        ),
        ac: Ie
      } : { deps: u, dv: o, ac: Ie }
    );
  } else
    e.deps = u, e.dv = o, (t & 2) !== 0 && (Yi(
      /** @type {Derived} */
      e,
      n,
      i
    ), (R = Y == null ? void 0 : Y.records) == null || R.delete(e));
}
function Mi(e, t) {
  var s;
  var r = e.dv;
  if (
    // no valid run, or one that doesn't depend on anything — which is only run again if it was invalidated
    !(r === null || r.length === 0 || // an assigned value isn't a run, see `get_view`
    (t & 67108864) !== 0)
  )
    for (var n, i = nt; i !== null; i = i.next)
      i !== Y && !((s = i.records) != null && s.has(e)) && (n ?? (n = {
        deps: e.deps,
        dv: r.slice(),
        v: e.v,
        wv: e.wv,
        e: (t & 8388608) !== 0
      }), (i.records ?? (i.records = /* @__PURE__ */ new Map())).set(e, n));
}
function Rl(e) {
  if (m === null) return e.wv;
  if ((e.f & 2) !== 0) {
    var t = (
      /** @type {Map<Derived, Derived | DerivedRecord | BatchValue>} */
      K
    ), r = t.get(
      /** @type {Derived} */
      e
    );
    return r !== void 0 ? r.wv : (Pe == null ? void 0 : Pe.get(
      /** @type {Derived} */
      e
    )) ?? -1;
  }
  return (m.get(e) ?? e).wv;
}
function ml(e, t, r, n) {
  return e.wv;
}
function Li(e, t) {
  if (e.deps = t.deps, e.dv = (e.f & 2) !== 0 ? t.dv.slice() : t.dv, (e.f & 2) !== 0) {
    var r = (
      /** @type {Derived} */
      e
    );
    r.v = t.v, r.wv = /** @type {number} */
    t.wv, r.f = (t.e ? r.f | 8388608 : r.f & -8388609) & -67108865, Bt(r);
  }
  e.ac = t.ac ?? null, t.ac = null;
}
function Vi(e) {
  var r;
  for (var t = nt; t !== null; t = t.next)
    if ((r = t.records) != null && r.has(e)) return !0;
  return !1;
}
function Cl(e) {
  var t = e.edges, r = e.deps;
  if (!(t === r || Vi(e))) {
    for (
      var n of
      /** @type {Value[]} */
      t
    )
      (r === null || !pt.call(r, n)) && ur(e, n);
    e.edges = r;
  }
}
function Pi(e, t) {
  var r = e.reactions ?? (e.reactions = []);
  pt.call(r, t) || r.push(t);
}
function ur(e, t) {
  let r = t.reactions;
  if (r !== null) {
    var n = Ts.call(r, e);
    if (n !== -1) {
      var i = r.length - 1;
      i === 0 ? r = t.reactions = null : (r[n] = r[i], r.pop());
    }
  }
  if (r === null && (t.f & 2) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (V === null || !pt.call(V, t))) {
    var s = (
      /** @type {Derived} */
      t
    );
    (s.f & 512) !== 0 && (s.f ^= 512, K == null || K.delete(s)), s.v !== z && Bt(s), zs(s), _n(s);
  }
}
function _n(e) {
  var t = e.edges;
  if (t !== null)
    for (var r = 0; r < t.length; r++)
      ur(e, t[r]);
}
function It(e) {
  var t = e.f;
  if ((t & 16384) === 0) {
    W(e, 1024);
    var r = O;
    O = e;
    try {
      if ((t & 16777232) !== 0 ? vl(e) : dn(e), Ri(e), (e.f & 16384) !== 0) return;
      var n = xi(e);
      e.teardown = typeof n == "function" ? n : null, (t & 96) === 0 && (e.wv = $t);
      var i;
      Jn && Ls && (e.f & 2048) !== 0 && e.edges;
    } finally {
      O = r;
    }
  }
}
async function Fl() {
  await Promise.resolve(), fr();
}
function y(e) {
  var t = e.f, r = (t & 2) !== 0, n = !1, i = null;
  if (A !== null && !ce) {
    var s = O !== null && (O.f & 16384) !== 0;
    if (!s && (pe === null || !pe.has(e))) {
      n = r && (e.f & 512) === 0 && (A.f & 512) !== 0;
      var l = A.deps;
      if ((A.f & 2097152) !== 0)
        e.rv < Je && (e.rv = Je, V === null && l !== null && l[Z] === e ? Z++ : V === null ? V = [e] : V.push(e));
      else {
        i = A;
        var f = A.edges;
        (f === null || !pt.call(f, e)) && (A.edges = f === null ? [e] : [...f, e]), Pi(e, A);
      }
    }
  }
  if (Ne) {
    var u = Hi(e);
    if (u !== void 0) {
      if (u.e) throw u.v;
      return u.v;
    }
  }
  var o;
  if (r) {
    var a = (
      /** @type {Derived} */
      e
    ), d = (a.f & 32768) === 0;
    if (n && (a.f |= 512), (t & 512) === 0 && !d && ge === 0) {
      ge = 1;
      try {
        m === null ? nr(a) : o = a;
      } finally {
        gl();
      }
    } else m === null ? nr(a) : o = a;
    if (o !== void 0 && (a.f & 512) === 0 && A !== null && !ce && (A.f & 2097152) !== 0) {
      var h = (Pe ?? (Pe = /* @__PURE__ */ new Map())).get(a);
      Pe.set(a, h === void 0 || h === o.wv ? o.wv : -1);
    }
    n && !d && (ui(a), Bi(a));
  } else m !== null && (o = m.get(e));
  if (i !== null && Dl(i, e, o === void 0 ? e.wv : o.wv), o !== void 0 && o !== e) {
    if (o.e) throw o.v;
    return o.v;
  }
  if ((e.f & 8388608) !== 0)
    throw e.v;
  return e.v;
}
function Dl(e, t, r) {
  var n = $i(e), i = n.deps;
  n.dv !== null && (i === null || !pt.call(i, t)) && (n.deps = i === null ? [t] : [...i, t], n.dv.push(r));
}
function Bi(e) {
  if (e.f |= 512, e.edges !== null)
    for (const t of e.edges)
      Pi(t, e), (t.f & 2) !== 0 && (t.f & 512) === 0 && (ui(
        /** @type {Derived} */
        t
      ), Bi(
        /** @type {Derived} */
        t
      ));
}
function Hi(e) {
  var t = e.wv > wr || N == null ? void 0 : N.reverted_values.get(e);
  if ((e.f & 2) === 0) return t;
  var r = (
    /** @type {Derived} */
    e
  ), n = (N ?? sr()).derived_cache, i = n.get(r);
  if (i !== void 0) return i;
  var s = t ?? (m == null ? void 0 : m.get(r)), l = s === void 0 ? (r.f & 67108864) !== 0 : s.assigned, f = s === void 0 && !l ? r.dv : null, u = r.deps ?? [], o = l || f !== null, a = (f == null ? void 0 : f.length) ?? u.length;
  s ?? (s = {
    v: r.v,
    wv: r.wv,
    e: (r.f & 8388608) !== 0,
    assigned: (r.f & 67108864) !== 0
  });
  for (var d = 0; o && d < a; d++) {
    var h = Gi(u[d]);
    o = f === null ? h <= s.wv : h === f[d];
  }
  return o ? i = s : (on(r), i = Ai, s.wv < i.wv && !s.e && !i.e && r.equals.call(s, i.v) && (i.wv = s.wv)), n.set(r, i), i;
}
function Gi(e) {
  return (Hi(e) ?? (m == null ? void 0 : m.get(e)) ?? e).wv;
}
function En(e) {
  var t = ce;
  try {
    return ce = !0, e();
  } finally {
    ce = t;
  }
}
function Fr(e) {
  return ((m == null ? void 0 : m.get(e)) ?? e).v;
}
function $n(e) {
  var t = Ne && e.wv <= wr ? N == null ? void 0 : N.reverted_values.get(e) : void 0;
  return (t ?? (m == null ? void 0 : m.get(e)) ?? e).v;
}
function je(e) {
  if (typeof e != "object" || e === null || zt in e || Kn in e)
    return e;
  const t = Zn(e);
  if (t !== ms && t !== Cs)
    return e;
  var r = /* @__PURE__ */ new Map(), n = Xn(e), i = /* @__PURE__ */ ae(0), s = tt, l = (u) => {
    if (tt === s)
      return u();
    var o = A, a = tt;
    Re(null), Sn(s);
    var d = u();
    return Re(o), Sn(a), d;
  };
  n && r.set("length", /* @__PURE__ */ ae(
    /** @type {any[]} */
    e.length
  ));
  var f = (u, o) => l(() => {
    var a = o != null && o.writable ? o.value : z, d = /* @__PURE__ */ ae(a);
    try {
      d.v = je(a);
    } catch {
    }
    return d;
  });
  return new Proxy(
    /** @type {any} */
    e,
    {
      defineProperty(u, o, a) {
        (!("value" in a) || a.configurable === !1 || a.enumerable === !1 || a.writable === !1) && ks(), jt(i);
        var d = r.get(o);
        return d === void 0 ? l(() => {
          var h = /* @__PURE__ */ ae(a.value);
          return r.set(o, h), h;
        }) : $e(d, a.value, !0), !0;
      },
      deleteProperty(u, o) {
        jt(i);
        var a = r.get(o);
        return a === void 0 && o in u && (a = f(o, ke(u, o)), r.set(o, a)), a !== void 0 && ($e(a, z), Fn(i)), !0;
      },
      get(u, o, a) {
        var v;
        if (o === zt)
          return e;
        var d = r.get(o), h = o in u;
        if (d === void 0 && (!h || (v = ke(u, o)) != null && v.writable) && (d = l(() => {
          var F = je(h ? u[o] : z), w = /* @__PURE__ */ ae(F);
          return w;
        }), r.set(o, d)), d !== void 0) {
          var g = y(d);
          return g === z ? void 0 : g;
        }
        return Reflect.get(u, o, a);
      },
      getOwnPropertyDescriptor(u, o) {
        var g;
        (g = this.has) == null || g.call(this, u, o);
        var a = Reflect.getOwnPropertyDescriptor(u, o), d = r.get(o);
        if (d !== void 0) {
          var h = y(d);
          if (h === z)
            return;
          if (a && "value" in a)
            a.value = h;
          else
            return {
              enumerable: !0,
              configurable: !0,
              value: h,
              writable: !0
            };
        }
        return a;
      },
      has(u, o) {
        var g;
        if (o === zt)
          return !0;
        var a = r.get(o), d = a === void 0 && Reflect.has(u, o);
        if (a !== void 0 || (O !== null || A !== null) && (!d || (g = ke(u, o)) != null && g.writable)) {
          a === void 0 && (a = l(() => {
            var v = d ? je(u[o]) : z, F = /* @__PURE__ */ ae(v);
            return F;
          }), r.set(o, a));
          var h = y(a);
          return h !== z;
        }
        return d;
      },
      set(u, o, a, d) {
        jt(i);
        var h = r.get(o), g = o in u;
        if (n && o === "length")
          for (var v = a; v < Fr(
            /** @type {Source<number>} */
            h
          ); v += 1) {
            var F = r.get(v + "");
            F === void 0 && v in u && (F = f(v + "", ke(u, v)), r.set(v + "", F)), F !== void 0 && $e(F, z);
          }
        var w = ke(u, o);
        if (h === void 0)
          (!g || w != null && w.writable) && (h = f(o, w), $e(h, je(a)), r.set(o, h));
        else {
          g = Fr(h) !== z;
          var _ = l(() => je(a));
          $e(h, _);
        }
        if (w != null && w.set && w.set.call(d, a), !g) {
          if (n && typeof o == "string") {
            var p = (
              /** @type {Source<number>} */
              r.get("length")
            ), I = Number(o);
            Number.isInteger(I) && I >= Fr(p) && $e(p, I + 1);
          }
          Fn(i);
        }
        return !0;
      },
      ownKeys(u) {
        y(i);
        var o = Reflect.ownKeys(u).filter((h) => {
          var g = r.get(h);
          return g === void 0 || $n(g) !== z;
        });
        for (var [a, d] of r)
          $n(d) !== z && !(a in u) && o.push(a);
        return o;
      },
      setPrototypeOf() {
        xs();
      }
    }
  );
}
var In, Ui = Qn, qi = Qn;
function yl() {
  if (In === void 0) {
    In = window;
    var e = Element.prototype, t = Node.prototype, r = Text.prototype;
    Ui = ke(t, "firstChild").get, qi = ke(t, "nextSibling").get, Cn(e) && (e[$r] = void 0, e[Kt] = null, e[cs] = void 0, e.__e = void 0), Cn(r) && (r[Dt] = void 0);
  }
}
function Ur() {
  return document.createTextNode("");
}
function or() {
  return document.createTextNode("");
}
// @__NO_SIDE_EFFECTS__
function kt(e) {
  return (
    /** @type {TemplateNode | null} */
    Ui.call(e)
  );
}
// @__NO_SIDE_EFFECTS__
function Ae(e) {
  return (
    /** @type {TemplateNode | null} */
    qi.call(e)
  );
}
function ot(e, t) {
  if (!$)
    return /* @__PURE__ */ kt(e);
  var r = /* @__PURE__ */ kt(x);
  if (r === null)
    r = /** @type {TemplateNode} */
    st(x, Ur());
  else if (t && Ge(r) !== rn) {
    var n = Ur();
    return gt(r, n), we(n), n;
  }
  return t && ji(
    /** @type {Text} */
    r
  ), we(r), r;
}
function mt(e, t = !1) {
  if (!$)
    return /* @__PURE__ */ kt(e);
  var r = ot(e, t);
  return ut(e), r;
}
function ft(e, t = 1, r = !1) {
  let n = $ ? x : e;
  for (var i; t--; )
    i = n, n = /** @type {TemplateNode} */
    /* @__PURE__ */ Ae(n);
  if (!$)
    return n;
  if (r) {
    if (Ge(n) !== rn) {
      var s = Ur();
      return n === null ? i && Ol(i, s) : gt(n, s), we(s), s;
    }
    ji(
      /** @type {Text} */
      n
    );
  }
  return we(n), n;
}
function zi(e) {
  e.textContent = "";
}
function Ki() {
  if (ne === null) return !1;
  var e = (
    /** @type {Effect} */
    O.f
  );
  return (e & 32768) !== 0;
}
function pn(e, t, r) {
  return (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    document.createElement(e)
  );
}
function qr() {
  return document.createDocumentFragment();
}
function Nl(e, t, r = "") {
  if (t.startsWith("xlink:")) {
    e.setAttributeNS("http://www.w3.org/1999/xlink", t, r);
    return;
  }
  return e.setAttribute(t, r);
}
function ji(e) {
  if (
    /** @type {string} */
    e.nodeValue.length < 65536
  )
    return;
  let t = e.nextSibling;
  for (; t !== null && Ge(t) === rn; )
    t.remove(), e.nodeValue += /** @type {string} */
    t.nodeValue, t = e.nextSibling;
}
function Ge(e) {
  if (e != null)
    return e.nodeType;
}
function gn(e) {
  return e.nodeName;
}
function Al(e) {
  return (
    /** @type {TemplateNode | null} */
    e.lastChild
  );
}
function Wi(e) {
  return (
    /** @type {TemplateNode | null} */
    e.parentNode
  );
}
function st(e, t) {
  return e.appendChild(t);
}
function gt(e, t) {
  e.before(t);
}
function Ol(e, t) {
  e.after(t);
}
function wn(e) {
  e.remove();
}
function Sl(e, t) {
  return (
    /** @type {ChildNode} */
    e.removeChild(t)
  );
}
function bl(e, t) {
  e.textContent = t;
}
function $l(e, t) {
  e.nodeValue = t;
}
function wt(e) {
  return e.nodeValue;
}
function Tn(e, t) {
  return e.getAttribute(t);
}
function Ji(e, t) {
  e.removeAttribute(t);
}
function kn(e, t) {
  return e.hasAttribute(t);
}
function Il(e, t) {
  e.innerHTML = t;
}
function kl(e, t) {
  return document.importNode(e, t);
}
function Xi(e, t, r, n) {
  e.addEventListener(t, r, n);
}
function xl(e, t, r, n) {
  e.removeEventListener(t, r, n);
}
function Yl(e, t, r) {
  e.classList.toggle(t, r);
}
yl();
const Ml = "5";
var qn;
typeof window < "u" && ((qn = globalThis.__svelte ?? (globalThis.__svelte = {})).v ?? (qn.v = /* @__PURE__ */ new Set())).add(Ml);
const Ll = ["touchstart", "touchmove"];
function Vl(e) {
  return Ll.includes(e);
}
const Xe = Symbol("events"), Qt = Symbol("propagation stopped at"), Zi = /* @__PURE__ */ new Set(), zr = /* @__PURE__ */ new Set();
function Pl(e, t, r, n = {}) {
  function i(...s) {
    var l = (
      /** @type {Event} */
      s[0]
    );
    if (n.capture || Kr.call(t, l), n.capture || l[Qt] !== t)
      return Ni(() => r == null ? void 0 : r.call(this, l));
  }
  return Xi(t, e, i, n), i;
}
function Bl(e, t, r, n, i) {
  var s = { capture: n, passive: i }, l = Pl(e, t, r, s);
  // if there's a renderer we will never add to body, window or document.
  (t === document.body || // @ts-ignore
  t === window || // @ts-ignore
  t === document || // Firefox has quirky behavior, it can happen that we still get "canplay" events when the element is already removed
  t instanceof HTMLMediaElement) && al(() => {
    xl(t, e, l, s);
  });
}
function xn(e, t, r) {
  (t[Xe] ?? (t[Xe] = {}))[e] = r;
}
function Hl(e) {
  for (var t = 0; t < e.length; t++)
    Zi.add(e[t]);
  for (var r of zr)
    r(e);
}
const qt = /* @__PURE__ */ new Map();
function Gl(e) {
  var t = /* @__PURE__ */ new Set(), r = (n) => {
    for (var i = 0; i < n.length; i++) {
      var s = n[i];
      if (!t.has(s)) {
        t.add(s);
        var l = Vl(s);
        for (const o of [e, document]) {
          var f = qt.get(o);
          f === void 0 && (f = /* @__PURE__ */ new Map(), qt.set(o, f));
          var u = f.get(s);
          u === void 0 ? (o.addEventListener(s, Kr, { passive: l }), f.set(s, 1)) : f.set(s, u + 1);
        }
      }
    }
  };
  return r(Er(Zi)), zr.add(r), () => {
    for (var n of t)
      for (const l of [e, document]) {
        var i = (
          /** @type {Map<string, number>} */
          qt.get(l)
        ), s = (
          /** @type {number} */
          i.get(n)
        );
        --s == 0 ? (l.removeEventListener(n, Kr), i.delete(n), i.size === 0 && qt.delete(l)) : i.set(n, s);
      }
    zr.delete(r);
  };
}
let Dr = null, yr = !1;
function Kr(e) {
  var w, _;
  var t = this, r = e.cancelBubble;
  if (!(r && e[Qt] === t)) {
    r || delete e[Qt];
    var n = (
      /** @type {Node} */
      t.ownerDocument
    ), i = e.type, s = ((w = e.composedPath) == null ? void 0 : w.call(e)) || [], l = (
      /** @type {null | Element} */
      s[0] || e.target
    );
    Dr = e, yr || (yr = !0, setTimeout(() => {
      yr = !1, Dr = null;
    }));
    var f = 0, u = Dr === e && e[Xe];
    if (u) {
      var o = s.indexOf(u);
      if (o !== -1 && (t === document || t === /** @type {any} */
      window)) {
        e[Xe] = t;
        return;
      }
      var a = s.indexOf(t);
      if (a === -1)
        return;
      o <= a && (f = o);
    }
    if (l = /** @type {Element} */
    s[f] || e.target, l !== t) {
      bt(e, "currentTarget", {
        configurable: !0,
        get() {
          return l || n;
        }
      });
      var d = A, h = O;
      Re(null), He(null);
      try {
        for (var g, v = []; l !== null && l !== t; ) {
          try {
            var F = (_ = l[Xe]) == null ? void 0 : _[i];
            F != null && (!/** @type {any} */
            l.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
            // -> the target could not have been disabled because it emits the event in the first place
            e.target === l) && F.call(l, e);
          } catch (p) {
            g ? v.push(p) : g = p;
          }
          if (e.cancelBubble) {
            r || (e[Qt] = t);
            break;
          }
          f++, l = f < s.length ? (
            /** @type {Element} */
            s[f]
          ) : null;
        }
        if (g) {
          for (let p of v)
            queueMicrotask(() => {
              throw p;
            });
          throw g;
        }
      } finally {
        l = null, e[Xe] = t, delete e.currentTarget, Re(d), He(h);
      }
    }
  }
}
var zn;
const Nr = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  ((zn = globalThis == null ? void 0 : globalThis.window) == null ? void 0 : zn.trustedTypes) && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
    /** @param {string} html */
    createHTML: (e) => e
  })
);
function Ul(e) {
  return (
    /** @type {string} */
    (Nr == null ? void 0 : Nr.createHTML(e)) ?? e
  );
}
function ql(e) {
  var t = pn("template");
  return Il(t, Ul(e.replaceAll("<!>", "<!---->"))), t.content;
}
function jr(e, t) {
  var r = (
    /** @type {Effect} */
    O
  );
  r.nodes === null && (r.nodes = { start: e, end: t, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function Tt(e, t) {
  var r, n = !e.startsWith("<!>");
  return () => {
    if ($)
      return jr(x, null), x;
    r === void 0 && (r = ql(n ? e : "<!>" + e), r = /** @type {TemplateNode} */
    /* @__PURE__ */ kt(r));
    var i = (
      /** @type {TemplateNode} */
      kl(r, !0)
    );
    return jr(i, i), i;
  };
}
function Ke(e, t) {
  if ($) {
    var r = (
      /** @type {Effect & { nodes: EffectNodes }} */
      O
    );
    ((r.f & 32768) === 0 || r.nodes.end === null) && (r.nodes.end = x), _r();
    return;
  }
  e !== null && gt(
    e,
    /** @type {Node} */
    t
  );
}
var zl = 589824, Fe, dr, Me, ct, ve, dt, vt, Qe, ht, tn, _t, U, Qi, es, ts, Wr, jl, Jr, rs, Wl;
class Kl {
  /**
   * @param {TemplateNode} node
   * @param {BoundaryProps} props
   * @param {((anchor: Node) => void)} children
   * @param {((error: unknown) => unknown) | undefined} [transform_error]
   */
  constructor(t, r, n, i) {
    C(this, U);
    /** @type {Boundary | null} */
    S(this, "parent");
    S(this, "is_pending", !1);
    /**
     * API-level transformError transform function. Transforms errors before they reach the `failed` snippet.
     * Inherited from parent boundary, or defaults to identity.
     * @type {(error: unknown) => unknown}
     */
    S(this, "transform_error");
    /** @type {TemplateNode} */
    C(this, Fe);
    /** @type {TemplateNode | null} */
    C(this, dr, $ ? x : null);
    /** @type {BoundaryProps} */
    C(this, Me);
    /** @type {((anchor: Node) => void)} */
    C(this, ct);
    /** @type {Effect} */
    C(this, ve);
    /** @type {Effect | null} */
    C(this, dt, null);
    /** @type {Effect | null} */
    C(this, vt, null);
    /** @type {Effect | null} */
    C(this, Qe, null);
    /** @type {DocumentFragment | null} */
    C(this, ht, null);
    /**
     * The number of pending async deriveds/expressions. Public so that `pending()` can
     * create the `effect_pending` source with the current count
     */
    S(this, "local_pending_count", 0);
    C(this, tn, !1);
    /**
     * User effects created inside this boundary. They will run when the boundary is revealed
     * @type {Effect[]}
     */
    C(this, _t, []);
    /**
     * A source containing the number of pending async deriveds/expressions.
     * Only created if `$effect.pending()` is used inside the boundary,
     * otherwise updating the source results in needless `Batch.ensure()`
     * calls followed by no-op flushes. Created and cleared by `pending()` (outside the class, so
     * that `createSubscriber` is tree-shaken when `$effect.pending()` is unused)
     * @type {Source<number> | null}
     */
    S(this, "effect_pending", null);
    /**
     * Subscribes the current reaction to `effect_pending`. Created by `pending()` on first use
     * @type {(() => void) | null}
     */
    S(this, "effect_pending_subscriber", null);
    var s;
    L(this, Fe, t), L(this, Me, r), L(this, ct, (l) => {
      var f = (
        /** @type {Effect} */
        O
      );
      f.b = this, f.f |= 128, n(l);
    }), this.parent = /** @type {Effect} */
    O.b, this.transform_error = i ?? ((s = this.parent) == null ? void 0 : s.transform_error) ?? ((l) => l), L(this, ve, cn(() => {
      if ($) {
        const l = sn(
          /** @type {TemplateNode} */
          c(this, dr)
        );
        if (_r(), l.startsWith(Ir)) {
          const u = JSON.parse(l.slice(Ir.length));
          T(this, U, es).call(this, u);
        } else
          T(this, U, Qi).call(this);
      } else
        T(this, U, Jr).call(this);
    }, zl)), $ && L(this, Fe, x);
  }
  /**
   * Defer an effect inside a pending boundary until the boundary resolves
   * @param {Effect} effect
   */
  defer_effect(t) {
    c(this, _t).push(t);
  }
  /**
   * @param {Batch} batch
   */
  is_ready(t) {
    return t.is_boundary_ready(
      /** @type {Effect} */
      c(this, dt)
    );
  }
  reveal() {
    if (this.is_pending = !1, c(this, vt) && Et(c(this, vt), () => {
      L(this, vt, null);
    }), c(this, ht))
      try {
        gt(c(this, Fe), c(this, ht)), L(this, ht, null);
      } finally {
      }
  }
  /**
   * @param {Effect[]} queue
   */
  queue_effects(t) {
    for (const r of c(this, _t))
      W(r, 2048), t.push(r);
    c(this, _t).length = 0;
  }
  /**
   * Update the source that powers `$effect.pending()` inside this boundary.
   * Do not call from inside the class
   * @param {1 | -1} d
   */
  update_effect_pending(t) {
  }
  /** @param {unknown} error */
  error(t) {
    throw t;
  }
}
Fe = new WeakMap(), dr = new WeakMap(), Me = new WeakMap(), ct = new WeakMap(), ve = new WeakMap(), dt = new WeakMap(), vt = new WeakMap(), Qe = new WeakMap(), ht = new WeakMap(), tn = new WeakMap(), _t = new WeakMap(), U = new WeakSet(), Qi = function() {
  var t = $;
  try {
    L(this, dt, Le(() => c(this, ct).call(this, c(this, Fe))));
  } catch (r) {
    t && Ee(!0), this.error(r);
  }
}, /**
 * @param {unknown} error The deserialized error from the server's hydration comment
 */
es = function(t) {
  const r = c(this, Me).failed, { reset: n, invoke_onerror: i } = T(this, U, ts).call(this, t);
  fn(i), r && L(this, Qe, Le(() => {
    r(
      c(this, Fe),
      () => t,
      () => n
    );
  }));
}, /**
 * Creates the `reset` function for a failed boundary, along with a function
 * that invokes `onerror` with it (if provided)
 * @param {unknown} error
 * @returns {{ reset: () => void, invoke_onerror: () => void }}
 */
ts = function(t) {
  var r = !1, n = !1;
  const i = () => {
    if (!T(this, U, Wr).call(this)) {
      if (r) {
        gs();
        return;
      }
      r = !0, n && Ms(), c(this, Qe) !== null && Et(c(this, Qe), () => {
        L(this, Qe, null);
      }), T(this, U, rs).call(this, () => {
        T(this, U, Jr).call(this);
      });
    }
  };
  return { reset: i, invoke_onerror: () => {
    var l, f;
    if (!T(this, U, Wr).call(this))
      try {
        n = !0, (f = (l = c(this, Me)).onerror) == null || f.call(l, t, i), n = !1;
      } catch (u) {
        pr(u, c(this, ve) && c(this, ve).parent);
      }
  } };
}, Wr = function() {
  return (c(this, ve).f & 33570816) !== 0;
}, jl = function() {
  c(this, Me).pending;
}, Jr = function() {
  try {
    this.local_pending_count = 0, L(this, dt, Le(() => {
      c(this, ct).call(this, c(this, Fe));
    }));
    const n = rt ? c(this, Me).pending : void 0;
    var t = Te.ensure(), r;
    n && this.is_ready(t);
  } catch (n) {
    this.error(n);
  }
}, /**
 * @template T
 * @param {() => T} fn
 */
rs = function(t) {
  var r = O, n = A, i = J;
  He(c(this, ve)), Re(c(this, ve)), rr(c(this, ve).ctx);
  try {
    return Te.ensure().with_view(t);
  } finally {
    He(r), Re(n), rr(i);
  }
}, /**
 * @param {unknown} error
 */
Wl = function(t) {
};
function Ct(e, t) {
  var r = t == null ? "" : typeof t == "object" ? `${t}` : t;
  r !== /** @type {any} */
  (e[Dt] ?? (e[Dt] = wt(e))) && (e[Dt] = r, $l(e, `${r}`));
}
function ns(e, t) {
  return is(e, t);
}
function Jl(e, t) {
  t.intro = t.intro ?? !1;
  const r = t.target, n = $, i = x;
  try {
    for (var s = /* @__PURE__ */ kt(r); s && (Ge(s) !== Pt || wt(s) !== jn); )
      s = /* @__PURE__ */ Ae(s);
    if (!s)
      throw Be;
    Ee(!0), we(
      /** @type {Comment} */
      s
    );
    const l = is(e, { ...t, anchor: s });
    return Ee(!1), /**  @type {Exports} */
    l;
  } catch (l) {
    if (l instanceof Error && l.message.split(`
`).some((f) => f.startsWith("https://svelte.dev/e/")))
      throw l;
    return l !== Be && console.warn("Failed to hydrate: ", l), t.recover === !1 && Is(), zi(r), Ee(!1), ns(e, t);
  } finally {
    Ee(n), we(i);
  }
}
function is(e, t) {
  return Xl(e, t);
}
function Xl(e, { target: t, anchor: r, props: n = {}, events: i, context: s, intro: l = !0, transformError: f, renderer: u }) {
  var o = void 0, a = dl(() => {
    var d = r ?? /** @type {Text} */
    st(
      /** @type {Node} */
      t,
      or()
    );
    new Kl(
      /** @type {TemplateNode} */
      d,
      {
        pending: () => {
        }
      },
      (g) => {
        ti({});
        var v = (
          /** @type {ComponentContext} */
          J
        );
        if (s && (v.c = s), i && (n.$$events = i), $ && jr(
          /** @type {TemplateNode} */
          g,
          null
        ), o = e(g, n) || ln(), $ && (O.nodes.end = x, x === null || Ge(x) !== Pt || wt(x) !== nn))
          throw hr(), Be;
        ri();
      },
      f
    );
    var h = u ? null : Gl(
      /** @type {EventTarget} */
      t
    );
    return () => {
      if (h == null || h(), d !== r) {
        var g = Wi(
          /** @type {Node} */
          d
        );
        g && Sl(
          g,
          /** @type {ChildNode} */
          d
        );
      }
    };
  });
  return Xr.set(o, a), o;
}
let Xr = /* @__PURE__ */ new WeakMap();
function Zl(e, t) {
  const r = Xr.get(e);
  return r ? (Xr.delete(e), r(t)) : Promise.resolve();
}
var he, ue, oe, et, Mt, vr, Lt, Vt;
class Ql {
  /**
   * @param {TemplateNode} anchor
   * @param {boolean} transition
   */
  constructor(t, r = !0) {
    /** @type {TemplateNode} */
    S(this, "anchor");
    /** @type {Map<Batch, Key>} */
    C(this, he, /* @__PURE__ */ new Map());
    /**
     * Map of keys to effects that are currently rendered in the DOM.
     * These effects are visible and actively part of the document tree.
     * Example:
     * ```
     * {#if condition}
     * 	foo
     * {:else}
     * 	bar
     * {/if}
     * ```
     * Can result in the entries `true->Effect` and `false->Effect`
     * @type {Map<Key, Effect>}
     */
    C(this, ue, /* @__PURE__ */ new Map());
    /**
     * Similar to #onscreen with respect to the keys, but contains branches that are not yet
     * in the DOM, because their insertion is deferred.
     * @type {Map<Key, Branch>}
     */
    C(this, oe, /* @__PURE__ */ new Map());
    /**
     * Keys of effects that are currently outroing
     * @type {Set<Key>}
     */
    C(this, et, /* @__PURE__ */ new Set());
    /**
     * Whether to pause (i.e. outro) on change, or destroy immediately.
     * This is necessary for `<svelte:element>`
     */
    C(this, Mt, !0);
    /**
     * The renderer that was active when this BranchManager was created.
     * Needed so that #commit can push the correct renderer when doing DOM operations
     * outside of an effect context (e.g. as a batch commit callback).
     * @type {Renderer | null}
     */
    C(this, vr, null);
    /**
     * @param {Batch} batch
     */
    C(this, Lt, (t) => {
      if (c(this, he).has(t))
        try {
          var r = (
            /** @type {Key} */
            c(this, he).get(t)
          ), n = c(this, ue).get(r);
          if (n)
            Ve(n), c(this, et).delete(r);
          else {
            var i = c(this, oe).get(r);
            i && (c(this, ue).set(r, i.effect), c(this, oe).delete(r), wn(
              /** @type {ChildNode} */
              Al(i.fragment)
            ), gt(this.anchor, i.fragment), n = i.effect, n.f &= -33554433, Ve(n));
          }
          c(this, Vt).call(this, t);
          for (const [s, l] of c(this, ue)) {
            if (s === r || c(this, et).has(s)) continue;
            const f = () => {
              if (Array.from(c(this, he).values()).includes(s)) {
                var o = qr();
                Di(l, o), l.f |= 33554432, Ve(l), st(o, or()), c(this, oe).set(s, { effect: l, fragment: o });
              } else
                ie(l);
              c(this, et).delete(s), c(this, ue).delete(s);
            };
            c(this, Mt) || !n ? (c(this, et).add(s), Et(l, f, !1)) : f();
          }
        } finally {
        }
    });
    /**
     * @param {Batch} batch
     */
    C(this, Vt, (t) => {
      for (const n of c(this, he).keys())
        (n === t || !n.linked) && c(this, he).delete(n);
      const r = Array.from(c(this, he).values());
      for (const [n, i] of c(this, oe))
        r.includes(n) || (ie(i.effect), c(this, oe).delete(n));
    });
    this.anchor = t, L(this, Mt, r), L(this, vr, fi);
  }
  /**
   *
   * @param {any} key
   * @param {null | ((target: TemplateNode) => void)} fn
   */
  ensure(t, r) {
    var n = (
      /** @type {Batch} */
      b
    ), i = Ki();
    if (r && !c(this, ue).has(t) && !c(this, oe).has(t))
      if (i) {
        var s = qr(), l = or();
        st(s, l);
        var f = Le(() => r(l));
        f.f |= 33554432, n.unskip_new_effect(f), c(this, oe).set(t, { effect: f, fragment: s });
      } else
        c(this, ue).set(
          t,
          Le(() => r(this.anchor))
        );
    if (c(this, he).set(n, t), $ && (this.anchor = x), i || rt) {
      for (const [o, a] of c(this, ue))
        o === t ? n.unskip_effect(a) : n.skip_effect(a);
      for (const [o, a] of c(this, oe))
        o === t ? n.unskip_effect(a.effect) : n.skip_effect(a.effect);
      n.oncommit(c(this, Lt)), n.ondiscard(c(this, Vt));
    } else if (c(this, Lt).call(this, n), n !== null && n.has_skipped_branches) {
      var u = c(this, ue).get(t);
      u !== void 0 && n.unskip_effect(u);
    }
  }
}
he = new WeakMap(), ue = new WeakMap(), oe = new WeakMap(), et = new WeakMap(), Mt = new WeakMap(), vr = new WeakMap(), Lt = new WeakMap(), Vt = new WeakMap();
function Ar(e, t, r = !1) {
  var n;
  $ && (n = x, _r());
  var i = new Ql(e), s = r ? 65536 : 0;
  function l(f, u) {
    if ($) {
      var o = sn(
        /** @type {TemplateNode} */
        n
      );
      if (f !== parseInt(o.substring(1))) {
        var a = kr();
        we(a), i.anchor = a, Ee(!1), i.ensure(f, u), Ee(!0);
        return;
      }
    }
    i.ensure(f, u);
  }
  cn(() => {
    var f = !1;
    t((u, o = 0) => {
      f = !0, l(o, u);
    }), f || l(-1, null);
  }, s);
}
const Yn = [...` 	
\r\f \v\uFEFF`];
function ef(e, t, r) {
  var n = e == null ? "" : "" + e;
  if (r) {
    for (var i of Object.keys(r))
      if (r[i])
        n = n ? n + " " + i : i;
      else if (n.length)
        for (var s = i.length, l = 0; (l = n.indexOf(i, l)) >= 0; ) {
          var f = l + s;
          (l === 0 || Yn.includes(n[l - 1])) && (f === n.length || Yn.includes(n[f])) ? n = (l === 0 ? "" : n.substring(0, l)) + n.substring(f + 1) : l = f;
        }
  }
  return n === "" ? null : n;
}
function tf(e, t) {
  return t;
}
function rf(e, t, r) {
  for (var n = [], i = t.length, s, l = 0; l < i; l++) {
    let a = t[l];
    Et(
      a,
      () => {
        if (s) {
          if (s.pending.delete(a), s.done.add(a), s.pending.size === 0) {
            var d = (
              /** @type {Set<EachOutroGroup>} */
              e.outrogroups
            );
            Zr(e, Er(s.done)), d.delete(s), d.size === 0 && (e.outrogroups = null);
          }
        } else
          n.push(a);
      },
      !1
    );
  }
  if (n.length === i) {
    var f = r !== null && e.pending.size === 0;
    if (f) {
      var u = (
        /** @type {Element} */
        r
      ), o = (
        /** @type {Element} */
        Wi(u)
      );
      zi(o), st(o, u), e.items.clear();
    }
    Zr(e, t, !f);
  } else {
    s = {
      pending: new Set(t),
      done: new Set(n)
    };
    for (const a of n)
      s.pending.delete(a);
    (e.outrogroups ?? (e.outrogroups = /* @__PURE__ */ new Set())).add(s);
  }
}
function ss(e) {
  var t = /* @__PURE__ */ new Set();
  for (const r of e.pending.values())
    for (const n of r)
      t.add(
        /** @type {EachItem} */
        e.items.get(n).e
      );
  return t;
}
function Zr(e, t, r = !0) {
  for (var n = e.pending.size > 0 ? ss(e) : void 0, i = 0; i < t.length; i++) {
    var s = t[i];
    if (n != null && n.has(s)) {
      s.f |= 33554432;
      const l = qr();
      Di(s, l), Ve(s), s !== e.effect.last && (le(e, s.prev, s.next), le(e, e.effect.last, s), le(e, s, null));
    } else
      ie(t[i], r);
  }
}
function nf(e, t) {
  if (e.outrogroups !== null) {
    for (const r of e.outrogroups)
      if (r.pending.has(t) || r.done.has(t)) return !0;
  }
  return !1;
}
var Mn = /* @__PURE__ */ new WeakMap(), Ln = {};
function Vn() {
  var e = Mn.get(Ln);
  if (e) return e;
  var t = or();
  return Mn.set(Ln, t), t;
}
function sf(e, t, r, n, i, s = null) {
  var l = e, f = /* @__PURE__ */ new Map();
  $ && _r();
  var u = null, o = /* @__PURE__ */ Us(() => {
    var _ = r();
    return (
      /** @type {V[]} */
      Xn(_) ? _ : _ == null ? [] : Er(_)
    );
  }), a = /* @__PURE__ */ new Map(), d = 0;
  function h(_) {
    if ((w.effect.f & 16384) === 0) {
      try {
        if (w.pending.delete(_), d === 1) return;
        var p = y(o);
        w.fallback = u, lf(w, p, l, t, n), u !== null && (p.length === 0 ? (u.f & 33554432) === 0 ? Ve(u) : (u.f ^= 33554432, Nt(u, null, l)) : Et(u, () => {
          u = null;
        }));
      } finally {
      }
      v();
    }
  }
  function g(_) {
    w.pending.delete(_), (w.effect.f & 16384) === 0 && v();
  }
  function v() {
    for (var _, p = w.effect.last; p !== null; ) {
      var I = p.prev;
      if ((p.f & 32) !== 0 && p !== u) {
        if ((p.f & 33554432) === 0) break;
        _ ?? (_ = ss(w)), !_.has(p) && !nf(w, p) && ie(p);
      }
      p = I;
    }
  }
  var F = cn(() => {
    var _ = ++d === 1, p = (
      /** @type {V[]} */
      y(o)
    ), I = p.length;
    let P = !1;
    if ($) {
      var R = sn(l) === Wn;
      R !== (I === 0) && (l = kr(), we(l), Ee(!1), P = !0);
    }
    for (var k = /* @__PURE__ */ new Set(), D = (
      /** @type {Batch} */
      b
    ), M = Ki() || rt, G = 0; G < I; G += 1) {
      $ && Ge(x) === Pt && wt(x) === nn && (l = /** @type {Comment} */
      x, P = !0, Ee(!1));
      var Ue = p[G], q = n(Ue, G), B = _ ? null : f.get(q);
      B ? (B.v && xr(B.v, Ue), B.i && xr(B.i, G), M && D.unskip_effect(B.e)) : (B = ff(
        f,
        _ ? l : Vn(),
        Ue,
        q,
        G,
        i,
        t,
        r
      ), _ || (B.e.f |= 33554432), M && D.unskip_new_effect(B.e), f.set(q, B)), k.add(q);
    }
    if (I === 0 && s && !u && (_ ? u = Le(() => s(l)) : (u = Le(() => s(Vn())), u.f |= 33554432, M && D.unskip_new_effect(u))), M && u !== null && (I === 0 ? D.unskip_effect(u) : D.skip_effect(u)), I > k.size && As(), $ && I > 0 && we(kr()), !_ || M) {
      if (a.set(D, k), M) {
        if (f.size !== k.size)
          for (const [Se, Q] of f)
            k.has(Se) || D.skip_effect(Q.e);
        D.oncommit(h), D.ondiscard(g);
      } else if (h(D), D !== null && D.has_skipped_branches) {
        for (const Se of k) {
          var Oe = f.get(Se);
          Oe !== void 0 && D.unskip_effect(Oe.e);
        }
        I === 0 && u !== null && D.unskip_effect(u);
      }
    }
    P && Ee(!0), y(o);
  }), w = { effect: F, flags: t, items: f, pending: a, outrogroups: null, fallback: u };
  $ && (l = x);
}
function Ft(e) {
  for (; e !== null && (e.f & 32) === 0; )
    e = e.next;
  return e;
}
function lf(e, t, r, n, i) {
  var M;
  var s = t.length, l = e.items, f = Ft(e.effect.first), u, o = null, a = [], d = [], h, g, v, F;
  for (F = 0; F < s; F += 1) {
    if (h = t[F], g = i(h, F), v = /** @type {EachItem} */
    l.get(g).e, e.outrogroups !== null)
      for (const G of e.outrogroups)
        G.pending.delete(v), G.done.delete(v);
    if ((v.f & 8192) !== 0 && Ve(v), (v.f & 33554432) !== 0)
      if (v.f ^= 33554432, v === f)
        Nt(v, null, r), Ve(v);
      else {
        var w = o ? o.next : f;
        v === e.effect.last && (e.effect.last = v.prev), v.prev && (v.prev.next = v.next), v.next && (v.next.prev = v.prev), le(e, o, v), le(e, v, w), Nt(v, w, r), Ve(v), o = v, a = [], d = [], f = Ft(o.next);
        continue;
      }
    if (v !== f) {
      if (u !== void 0 && u.has(v)) {
        if (a.length < d.length) {
          var _ = d[0], p;
          o = _.prev;
          var I = a[0], P = a[a.length - 1];
          for (p = 0; p < a.length; p += 1)
            Nt(a[p], _, r);
          for (p = 0; p < d.length; p += 1)
            u.delete(d[p]);
          le(e, I.prev, P.next), le(e, o, I), le(e, P, _), f = _, o = P, F -= 1, a = [], d = [];
        } else
          u.delete(v), Nt(v, f, r), le(e, v.prev, v.next), le(e, v, o === null ? e.effect.first : o.next), le(e, o, v), o = v;
        continue;
      }
      for (a = [], d = []; f !== null && f !== v; )
        (u ?? (u = /* @__PURE__ */ new Set())).add(f), d.push(f), f = Ft(f.next);
      if (f === null)
        continue;
    }
    (v.f & 33554432) === 0 && a.push(v), o = v, f = Ft(v.next);
  }
  if (e.outrogroups !== null) {
    for (const G of e.outrogroups)
      G.pending.size === 0 && (Zr(e, Er(G.done)), (M = e.outrogroups) == null || M.delete(G));
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (f !== null || u !== void 0) {
    var R = [];
    if (u !== void 0)
      for (v of u)
        (v.f & 8192) === 0 && R.push(v);
    for (; f !== null; )
      (f.f & 33562624) === 0 && f !== e.fallback && R.push(f), f = Ft(f.next);
    var k = R.length;
    if (k > 0) {
      var D = null;
      rf(e, R, D);
    }
  }
}
function ff(e, t, r, n, i, s, l, f) {
  var u = (l & vs) !== 0 ? (l & _s) === 0 ? /* @__PURE__ */ oi(r, !1, !1) : ir(r) : null, o = (l & hs) !== 0 ? ir(i) : null;
  return {
    v: u,
    i: o,
    e: Le(() => (s(t, u ?? r, o ?? i, f), () => {
      e.delete(n);
    }))
  };
}
function Nt(e, t, r) {
  if (e.nodes)
    for (var n = e.nodes.start, i = e.nodes.end, s = t && (t.f & 33554432) === 0 ? (
      /** @type {EffectNodes} */
      t.nodes.start
    ) : r; n !== null; ) {
      var l = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ Ae(n)
      );
      if (gt(s, n), n === i)
        return;
      n = l;
    }
}
function le(e, t, r) {
  t === null ? e.effect.first = r : t.next = r, r === null ? e.effect.last = t : r.prev = t;
}
function uf(e, t) {
  Ti(() => {
    var i, s;
    e = ((s = (i = O == null ? void 0 : O.parent) == null ? void 0 : i.nodes) == null ? void 0 : s.start) ?? e;
    var r = e.getRootNode(), n = (
      /** @type {ShadowRoot} */
      r.host ? (
        /** @type {ShadowRoot} */
        r
      ) : (
        /** @type {Document} */
        r.head ?? /** @type {Document} */
        r.ownerDocument.head
      )
    );
    if (!/** @type {Element} */
    n.querySelector("#" + t.hash)) {
      const l = pn("style");
      l.id = t.hash, bl(l, t.code), st(n, l);
    }
  });
}
function Pn(e, t, r, n, i, s) {
  var l = (
    /** @type {any} */
    e[$r]
  );
  if ($ || l !== r || l === void 0 || // for edge case of `class={undefined}`
  // custom renderers only deal in attributes, so rather than toggling individual classes
  // (which would mean editing the `class` attribute), always set the whole thing
  ei) {
    var f = ef(r, n, s);
    (!$ || f !== Tn(e, "class")) && (f == null ? Ji(e, "class") : e.className = f), e[$r] = r;
  } else if (s && i !== s)
    for (var u in s) {
      var o = !!s[u];
      (i == null || o !== !!i[u]) && Yl(
        /** @type {HTMLElement} */
        e,
        u,
        o
      );
    }
  return s;
}
const of = Symbol("is custom element"), af = Symbol("is html"), cf = ds ? "link" : "LINK";
function df(e) {
  if ($) {
    var t = !1, r = () => {
      if (!t) {
        if (t = !0, kn(e, "value")) {
          var n = e.value;
          ar(e, "value", null), e.value = n;
        }
        if (kn(e, "checked")) {
          var i = e.checked;
          ar(e, "checked", null), e.checked = i;
        }
      }
    };
    e[At] = r, fn(r), yi();
  }
}
function ar(e, t, r, n) {
  var i = vf(e);
  if (!($ && (i[t] = Tn(e, t), t === "src" || t === "srcset" || t === "href" && gn(e) === cf))) {
    var s = i[t];
    s !== (i[t] = r) && (r == null ? Ji(e, t) : typeof r != "string" && hf(e).has(t) ? e[t] = r : $ && (typeof r == "number" || typeof r == "boolean") && s === String(r) || Nl(e, t, r));
  }
}
function vf(e) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    e[Kt] ?? (e[Kt] = {
      [of]: gn(e).includes("-"),
      [af]: e.namespaceURI === Es
    })
  );
}
var Bn = /* @__PURE__ */ new Map();
function hf(e) {
  var t = Tn(e, "is"), r = t || gn(e), n = Bn.get(r);
  if (n) return n;
  n = /* @__PURE__ */ new Set(), (!customElements || !(t || r.includes("-")) || customElements.get(t || r.toLowerCase())) && Bn.set(r, n);
  for (var i, s = e, l = Element.prototype; l !== s; ) {
    i = Rs(s);
    for (var f in i)
      i[f].set && // better safe than sorry, we don't want spread attributes to mess with HTML content
      f !== "innerHTML" && f !== "textContent" && f !== "innerText" && n.add(f);
    s = Zn(s);
  }
  return n;
}
function _f(e, t, r = t) {
  var n = /* @__PURE__ */ new WeakSet();
  _l(e, "input", async (i) => {
    var s = i ? e.defaultValue : e.value;
    if (s = Or(e) ? Sr(s) : s, r(s), b !== null && n.add(b), await Fl(), s !== (s = t())) {
      var l = e.selectionStart, f = e.selectionEnd, u = e.value.length;
      if (e.value = s ?? "", f !== null) {
        var o = e.value.length;
        l === f && f === u && o > u ? (e.selectionStart = o, e.selectionEnd = o) : (e.selectionStart = l, e.selectionEnd = Math.min(f, o));
      }
    }
  }), // If we are hydrating and the value has since changed,
  // then use the updated value from the input instead.
  ($ && e.defaultValue !== e.value || // If defaultValue is set, then value == defaultValue
  // TODO Svelte 6: remove input.value check and set to empty string?
  En(t) == null && e.value) && (r(Or(e) ? Sr(e.value) : e.value), b !== null && n.add(b)), an(() => {
    var i = t();
    e === document.activeElement && n.has(
      /** @type {Batch} */
      Y
    ) || Or(e) && i === Sr(e.value) || e.type === "date" && !i && !e.value || i !== e.value && (e.value = i ?? "");
  });
}
function Or(e) {
  var t = e.type;
  return t === "number" || t === "range";
}
function Sr(e) {
  return e === "" ? null : +e;
}
function br(e, t) {
  return e === t || (e == null ? void 0 : e[zt]) === t;
}
function Hn(e = ln(), t, r, n) {
  var i = (
    /** @type {ComponentContext} */
    J.r
  ), s = (
    /** @type {Effect} */
    O
  );
  return Ti(() => {
    var l, f;
    return an(() => {
      l = f, f = [], En(() => {
        br(r(...f), e) || (t(e, ...f), l && br(r(...l), e) && t(null, ...l));
      });
    }), () => {
      let u = s;
      for (; u !== i && u.parent !== null && u.parent.f & 33554432; )
        u = u.parent;
      const o = () => {
        f && br(r(...f), e) && t(null, ...f);
      }, a = u.teardown;
      u.teardown = () => {
        o(), a == null || a();
      };
    };
  }), e;
}
function Gn(e, t, r, n) {
  var i = (
    /** @type {V} */
    n
  ), s = !0, l = () => (s && (s = !1, i = /** @type {V} */
  n), i), f;
  f = /** @type {V} */
  e[t], f === void 0 && n !== void 0 && (f = l());
  var u;
  u = () => {
    var d = (
      /** @type {V} */
      e[t]
    );
    return d === void 0 ? l() : (s = !0, d);
  };
  var o = /* @__PURE__ */ un(u), a = (
    /** @type {Effect} */
    O
  );
  return (
    /** @type {() => V} */
    (function(d, h) {
      if (arguments.length > 0) {
        const g = h ? y(o) : d;
        return se(o, g), i !== void 0 && (i = g), d;
      }
      return (a.f & 16384) !== 0 ? o.v : y(o);
    })
  );
}
function Ef(e) {
  return new pf(e);
}
var De, re;
class pf {
  /**
   * @param {ComponentConstructorOptions & {
   *  component: any;
   * }} options
   */
  constructor(t) {
    /** @type {any} */
    C(this, De);
    /** @type {Record<string, any>} */
    C(this, re);
    var l;
    var r = /* @__PURE__ */ new Map(), n = (f, u) => {
      var o = /* @__PURE__ */ oi(u, !1, !1);
      return r.set(f, o), o;
    };
    const i = new Proxy(
      { ...t.props || {}, $$events: {} },
      {
        get(f, u) {
          return y(r.get(u) ?? n(u, Reflect.get(f, u)));
        },
        has(f, u) {
          return u === as ? !0 : (y(r.get(u) ?? n(u, Reflect.get(f, u))), Reflect.has(f, u));
        },
        set(f, u, o) {
          return se(r.get(u) ?? n(u, o), o), Reflect.set(f, u, o);
        }
      }
    ), s = {
      target: t.target,
      anchor: t.anchor,
      props: i,
      context: t.context,
      intro: t.intro ?? !1,
      recover: t.recover,
      transformError: t.transformError
    };
    L(this, re, t.hydrate ? Jl(t.component, s) : ns(t.component, s)), (!((l = t == null ? void 0 : t.props) != null && l.$$host) || t.sync === !1) && fr(), L(this, De, i.$$events);
    for (const f of Object.keys(c(this, re)))
      f === "$set" || f === "$destroy" || f === "$on" || bt(this, f, {
        get() {
          return c(this, re)[f];
        },
        /** @param {any} value */
        set(u) {
          c(this, re)[f] = u;
        },
        enumerable: !0
      });
    c(this, re).$set = /** @param {Record<string, any>} next */
    (f) => {
      Object.assign(i, f);
    }, c(this, re).$destroy = () => {
      Zl(c(this, re));
    };
  }
  /** @param {Record<string, any>} props */
  $set(t) {
    c(this, re).$set(t);
  }
  /**
   * @param {string} event
   * @param {(...args: any[]) => any} callback
   * @returns {any}
   */
  $on(t, r) {
    c(this, De)[t] = c(this, De)[t] || [];
    const n = (...i) => r.call(this, ...i);
    return c(this, De)[t].push(n), () => {
      c(this, De)[t] = c(this, De)[t].filter(
        /** @param {any} fn */
        (i) => i !== n
      );
    };
  }
  $destroy() {
    c(this, re).$destroy();
  }
}
De = new WeakMap(), re = new WeakMap();
let ls;
typeof HTMLElement == "function" && (ls = class extends HTMLElement {
  /**
   * @param {*} $$componentCtor
   * @param {*} $$slots
   * @param {ShadowRootInit | undefined} shadow_root_init
   */
  constructor(t, r, n) {
    super();
    /** The Svelte component constructor */
    S(this, "$$ctor");
    /** Slots */
    S(this, "$$s");
    /** @type {any} The Svelte component instance */
    S(this, "$$c");
    /** Whether or not the custom element is connected */
    S(this, "$$cn", !1);
    /** @type {Record<string, any>} Component props data */
    S(this, "$$d", {});
    /** `true` if currently in the process of reflecting component props back to attributes */
    S(this, "$$r", !1);
    /** @type {Record<string, CustomElementPropDefinition>} Props definition (name, reflected, type etc) */
    S(this, "$$p_d", {});
    /** @type {Record<string, EventListenerOrEventListenerObject[]>} Event listeners */
    S(this, "$$l", {});
    /** @type {Map<EventListenerOrEventListenerObject, Function>} Event listener unsubscribe functions */
    S(this, "$$l_u", /* @__PURE__ */ new Map());
    /** @type {any} The managed render effect for reflecting attributes */
    S(this, "$$me");
    /** @type {ShadowRoot | null} The ShadowRoot of the custom element */
    S(this, "$$shadowRoot", null);
    this.$$ctor = t, this.$$s = r, n && (this.$$shadowRoot = this.attachShadow(n));
  }
  /**
   * @param {string} type
   * @param {EventListenerOrEventListenerObject} listener
   * @param {boolean | AddEventListenerOptions} [options]
   */
  addEventListener(t, r, n) {
    if (this.$$l[t] = this.$$l[t] || [], this.$$l[t].push(r), this.$$c) {
      const i = this.$$c.$on(t, r);
      this.$$l_u.set(r, i);
    }
    super.addEventListener(t, r, n);
  }
  /**
   * @param {string} type
   * @param {EventListenerOrEventListenerObject} listener
   * @param {boolean | AddEventListenerOptions} [options]
   */
  removeEventListener(t, r, n) {
    if (super.removeEventListener(t, r, n), this.$$c) {
      const i = this.$$l_u.get(r);
      i && (i(), this.$$l_u.delete(r));
    }
  }
  async connectedCallback() {
    if (this.$$cn = !0, !this.$$c) {
      let r = function(s) {
        return (l) => {
          const f = pn("slot");
          s !== "default" && (f.name = s), Ke(l, f);
        };
      };
      var t = r;
      if (await Promise.resolve(), !this.$$cn || this.$$c)
        return;
      const n = {}, i = gf(this);
      for (const s of this.$$s)
        s in i && (s === "default" && !this.$$d.children ? (this.$$d.children = r(s), n.default = !0) : n[s] = r(s));
      for (const s of this.attributes) {
        const l = this.$$g_p(s.name);
        l in this.$$d || (this.$$d[l] = er(l, s.value, this.$$p_d, "toProp"));
      }
      for (const s in this.$$p_d)
        !(s in this.$$d) && this[s] !== void 0 && (this.$$d[s] = this[s], delete this[s]);
      this.$$c = Ef({
        component: this.$$ctor,
        target: this.$$shadowRoot || this,
        props: {
          ...this.$$d,
          $$slots: n,
          $$host: this
        }
      }), this.$$me = cl(() => {
        an(() => {
          var s;
          this.$$r = !0;
          for (const l of tr(this.$$c)) {
            if (!((s = this.$$p_d[l]) != null && s.reflect)) continue;
            this.$$d[l] = this.$$c[l];
            const f = er(
              l,
              this.$$d[l],
              this.$$p_d,
              "toAttribute"
            );
            f == null ? this.removeAttribute(this.$$p_d[l].attribute || l) : this.setAttribute(this.$$p_d[l].attribute || l, f);
          }
          this.$$r = !1;
        });
      });
      for (const s in this.$$l)
        for (const l of this.$$l[s]) {
          const f = this.$$c.$on(s, l);
          this.$$l_u.set(l, f);
        }
      this.$$l = {};
    }
  }
  // We don't need this when working within Svelte code, but for compatibility of people using this outside of Svelte
  // and setting attributes through setAttribute etc, this is helpful
  /**
   * @param {string} attr
   * @param {string} _oldValue
   * @param {string} newValue
   */
  attributeChangedCallback(t, r, n) {
    var i;
    this.$$r || (t = this.$$g_p(t), this.$$d[t] = er(t, n, this.$$p_d, "toProp"), (i = this.$$c) == null || i.$set({ [t]: this.$$d[t] }));
  }
  disconnectedCallback() {
    this.$$cn = !1, Promise.resolve().then(() => {
      !this.$$cn && this.$$c && (this.$$c.$destroy(), this.$$me(), this.$$c = void 0);
    });
  }
  /**
   * @param {string} attribute_name
   */
  $$g_p(t) {
    return tr(this.$$p_d).find(
      (r) => this.$$p_d[r].attribute === t || !this.$$p_d[r].attribute && r.toLowerCase() === t
    ) || t;
  }
});
function er(e, t, r, n) {
  var s;
  const i = (s = r[e]) == null ? void 0 : s.type;
  if (t = i === "Boolean" && typeof t != "boolean" ? t != null : t, !n || !r[e])
    return t;
  if (n === "toAttribute")
    switch (i) {
      case "Object":
      case "Array":
        return t == null ? null : JSON.stringify(t);
      case "Boolean":
        return t ? "" : null;
      case "Number":
        return t ?? null;
      default:
        return t;
    }
  else
    switch (i) {
      case "Object":
      case "Array":
        return t && JSON.parse(t);
      case "Boolean":
        return t;
      // conversion already handled above
      case "Number":
        return t != null ? +t : t;
      default:
        return t;
    }
}
function gf(e) {
  const t = {};
  return e.childNodes.forEach((r) => {
    t[
      /** @type {Element} node */
      r.slot || "default"
    ] = !0;
  }), t;
}
function wf(e, t, r, n, i, s) {
  let l = class extends ls {
    constructor() {
      super(e, r, i), this.$$p_d = t;
    }
    static get observedAttributes() {
      return tr(t).map(
        (f) => (t[f].attribute || f).toLowerCase()
      );
    }
  };
  return tr(t).forEach((f) => {
    bt(l.prototype, f, {
      get() {
        return this.$$c && f in this.$$c ? this.$$c[f] : this.$$d[f];
      },
      set(u) {
        var d;
        u = er(f, u, t), this.$$d[f] = u;
        var o = this.$$c;
        if (o) {
          var a = (d = ke(o, f)) == null ? void 0 : d.get;
          a ? o[f] = u : o.$set({ [f]: u });
        }
      }
    });
  }), n.forEach((f) => {
    bt(l.prototype, f, {
      get() {
        var u;
        return (u = this.$$c) == null ? void 0 : u[f];
      }
    });
  }), e.element = /** @type {any} */
  l, l;
}
var Tf = /* @__PURE__ */ Tt('<button class="fab svelte-1c1uee7" type="button" aria-expanded="false">Ask Docs</button>'), Rf = /* @__PURE__ */ Tt('<button class="close svelte-1c1uee7" type="button" aria-label="Close chat">&times;</button>'), mf = /* @__PURE__ */ Tt('<p class="welcome svelte-1c1uee7"> </p>'), Cf = /* @__PURE__ */ Tt("<p> </p>"), Ff = /* @__PURE__ */ Tt('<section class="panel svelte-1c1uee7"><header class="head svelte-1c1uee7"><strong> </strong> <!></header> <div class="body svelte-1c1uee7" aria-live="polite" aria-relevant="additions text"><!> <!></div> <form class="foot svelte-1c1uee7"><label class="visually-hidden svelte-1c1uee7" for="chat-input"> </label> <input id="chat-input" maxlength="2000" autocomplete="off" class="svelte-1c1uee7"/> <button class="send svelte-1c1uee7" type="submit"> </button></form> <p class="notice svelte-1c1uee7">Public AI assistant — avoid sharing passwords, API keys, or confidential data.</p></section>'), Df = /* @__PURE__ */ Tt("<div><!></div>");
const yf = {
  hash: "svelte-1c1uee7",
  code: `:host {color:var(--text-main, #f4f7f6);display:block;font-family:Arial, sans-serif;}.wrap.svelte-1c1uee7 {width:100%;}.wrap.floating.svelte-1c1uee7 {position:fixed;right:1.25rem;bottom:1.25rem;z-index:9999;width:max-content;}.fab.svelte-1c1uee7,
  .send.svelte-1c1uee7 {background:var(--burnt-orange, #dd7011);border:1px solid var(--burnt-orange, #dd7011);border-radius:999px;color:#fff;cursor:pointer;font:inherit;font-weight:700;padding:0.7rem 1rem;}.fab.svelte-1c1uee7:hover,
  .send.svelte-1c1uee7:hover:not(:disabled) {background:var(--burnt-orange-hover, #c98509);}.panel.svelte-1c1uee7 {background:var(--navy-surface, #14202e);border:1px solid var(--electric-blue, #13a0ea);border-radius:0.65rem;box-shadow:0 1rem 2.25rem rgb(0 0 0 / 45%);display:flex;flex-direction:column;min-height:24rem;overflow:hidden;width:100%;}.floating.svelte-1c1uee7 .panel:where(.svelte-1c1uee7) {height:min(32rem, calc(100dvh - 2.5rem));width:min(23rem, calc(100vw - 2.5rem));}.head.svelte-1c1uee7 {align-items:center;background:var(--navy-bg, #0b131c);border-bottom:1px solid var(--electric-blue, #13a0ea);color:var(--cyan-bright, #38b6ff);display:flex;justify-content:space-between;padding:0.75rem 1rem;}.close.svelte-1c1uee7 {background:transparent;border:0;color:var(--text-main, #f4f7f6);cursor:pointer;font-size:1.5rem;line-height:1;}.body.svelte-1c1uee7 {display:flex;flex:1;flex-direction:column;gap:0.65rem;max-height:27rem;min-height:12rem;overflow-y:auto;padding:1rem;}.welcome.svelte-1c1uee7,
  .msg.svelte-1c1uee7 {border-radius:0.6rem;line-height:1.45;margin:0;overflow-wrap:anywhere;padding:0.6rem 0.75rem;white-space:pre-wrap;}.welcome.svelte-1c1uee7,
  .msg.svelte-1c1uee7:not(.user) {align-self:flex-start;background:var(--navy-bg, #0b131c);border:1px solid rgb(19 160 234 / 30%);color:var(--text-main, #f4f7f6);}.msg.user.svelte-1c1uee7 {align-self:flex-end;background:var(--burnt-orange, #dd7011);color:#fff;}.foot.svelte-1c1uee7 {background:var(--navy-bg, #0b131c);border-top:1px solid rgb(19 160 234 / 30%);display:flex;gap:0.5rem;padding:0.75rem;}.foot.svelte-1c1uee7 input:where(.svelte-1c1uee7) {background:var(--navy-surface, #14202e);border:1px solid var(--electric-blue, #13a0ea);border-radius:0.35rem;color:var(--text-main, #f4f7f6);flex:1;font:inherit;min-width:0;padding:0.55rem 0.65rem;}.foot.svelte-1c1uee7 input:where(.svelte-1c1uee7):focus-visible,
  button.svelte-1c1uee7:focus-visible {outline:3px solid var(--cyan-bright, #38b6ff);outline-offset:2px;}.send.svelte-1c1uee7 {border-radius:0.35rem;padding:0.55rem 0.8rem;}.send.svelte-1c1uee7:disabled {cursor:not-allowed;opacity:0.6;}.notice.svelte-1c1uee7 {background:var(--navy-bg, #0b131c);color:#9eb3c8;font-size:0.72rem;line-height:1.3;margin:0;padding:0 0.75rem 0.6rem;}.visually-hidden.svelte-1c1uee7 {clip:rect(0, 0, 0, 0);clip-path:inset(50%);height:1px;overflow:hidden;position:absolute;white-space:nowrap;width:1px;}

  @media (max-width: 575px) {.wrap.floating.svelte-1c1uee7 {bottom:0.75rem;right:0.75rem;}.floating.svelte-1c1uee7 .panel:where(.svelte-1c1uee7) {height:min(32rem, calc(100dvh - 1.5rem));width:calc(100vw - 1.5rem);}
  }`
};
function Nf(e, t) {
  ti(t, !0), uf(e, yf);
  let r = Gn(t, "mode", 7, "docs"), n = Gn(t, "floating", 7, "false"), i = /* @__PURE__ */ ae(!1), s = /* @__PURE__ */ ae(""), l = /* @__PURE__ */ ae(!1), f = /* @__PURE__ */ ae(je([])), u, o = /* @__PURE__ */ ae(void 0);
  Nn(() => {
    se(i, n() !== "true");
  }), Nn(() => {
    y(f).forEach((_) => _.content), y(o) && (y(o).scrollTop = y(o).scrollHeight);
  });
  async function a(_) {
    var k;
    _.preventDefault();
    const p = y(s).trim();
    if (!p || y(l)) return;
    se(s, ""), se(l, !0);
    const I = { role: "user", content: p }, P = [...y(f), I].slice(-14);
    se(f, [...P, { role: "assistant", content: "" }], !0);
    const R = y(f).length - 1;
    try {
      const D = (k = document.querySelector('meta[name="request-verification-token"]')) == null ? void 0 : k.content;
      if (!D) throw new Error("missing request token");
      const M = await fetch("/api/chat/stream", {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json", "X-CSRF-TOKEN": D },
        body: JSON.stringify({ mode: r(), messages: P })
      });
      if (M.status === 429)
        throw new Error("Too many requests — please wait a minute and try again.");
      if (!M.ok || !M.body)
        throw new Error("chat request failed");
      const G = M.body.getReader(), Ue = new TextDecoder();
      let q = "", B = !1;
      const Oe = (Q) => {
        const qe = Q.split(`
`).filter((H) => H.startsWith("data:")).map((H) => H.slice(5).trimStart()).join(`
`);
        if (!qe) return;
        const ee = JSON.parse(qe);
        if (ee.error) throw new Error(ee.error);
        ee.token && (y(f)[R].content += ee.token), ee.done && (B = !0);
      };
      for (; !B; ) {
        const { done: Q, value: qe } = await G.read();
        q += Ue.decode(qe, { stream: !Q }), q = q.replaceAll(`\r
`, `
`);
        let ee = q.indexOf(`

`);
        for (; ee >= 0 && (Oe(q.slice(0, ee)), q = q.slice(ee + 2), !B); )
          ee = q.indexOf(`

`);
        if (Q) break;
      }
      if (q.trim() && Oe(q), !B) throw new Error("chat stream ended early");
      const Se = y(f)[R].content;
      r() === "scoper" && Se.includes("### Project Brief") && u.dispatchEvent(new CustomEvent("zdd-brief-ready", { detail: { brief: Se }, bubbles: !0, composed: !0 }));
    } catch (D) {
      const M = D instanceof Error && (D.message.startsWith("Chat is busy") || D.message.startsWith("Too many requests")) ? D.message : null;
      y(f)[R].content = M ?? "Chat is temporarily unavailable. Please try again or use the Contact form.";
    } finally {
      se(l, !1);
    }
  }
  var d = {
    get mode() {
      return r();
    },
    set mode(_ = "docs") {
      r(_), fr();
    },
    get floating() {
      return n();
    },
    set floating(_ = "false") {
      n(_), fr();
    }
  }, h = Df();
  let g;
  var v = ot(h);
  {
    var F = (_) => {
      var p = Tf();
      xn("click", p, () => se(i, !0)), Ke(_, p);
    }, w = (_) => {
      var p = Ff(), I = ot(p), P = ot(I), R = mt(P, !0), k = ft(P, 2);
      {
        var D = (H) => {
          var be = Rf();
          xn("click", be, () => se(i, !1)), Ke(H, be);
        };
        Ar(k, (H) => {
          n() === "true" && H(D);
        });
      }
      ut(I);
      var M = ft(I, 2), G = ot(M);
      {
        var Ue = (H) => {
          var be = mf(), Rt = mt(be, !0);
          Ut(() => Ct(Rt, r() === "scoper" ? "Tell me about the project you have in mind." : "Ask about the documentation samples and SOPs.")), Ke(H, be);
        };
        Ar(G, (H) => {
          y(f).length === 0 && H(Ue);
        });
      }
      var q = ft(G, 2);
      sf(q, 17, () => y(f), tf, (H, be) => {
        var Rt = Cf();
        let Rn;
        var fs = mt(Rt, !0);
        Ut(() => {
          Rn = Pn(Rt, 1, "msg svelte-1c1uee7", null, Rn, { user: y(be).role === "user" }), Ct(fs, y(be).content || "Thinking…");
        }), Ke(H, Rt);
      }), ut(M), Hn(M, (H) => se(o, H), () => y(o));
      var B = ft(M, 2), Oe = ot(B), Se = mt(Oe, !0), Q = ft(Oe, 2);
      df(Q);
      var qe = ft(Q, 2), ee = mt(qe, !0);
      ut(B), ws(2), ut(p), Ut(
        (H) => {
          ar(p, "aria-label", r() === "scoper" ? "Project scoper" : "Docs and SOP concierge"), Ct(R, r() === "scoper" ? "Project Scoper" : "Docs & SOP Concierge"), Ct(Se, r() === "scoper" ? "Describe your project" : "Ask about documentation"), ar(Q, "placeholder", r() === "scoper" ? "Describe your project…" : "Ask about SOPs or docs…"), Q.disabled = y(l), qe.disabled = H, Ct(ee, y(l) ? "…" : "Send");
        },
        [() => y(l) || !y(s).trim()]
      ), Bl("submit", B, a), _f(Q, () => y(s), (H) => se(s, H)), Ke(_, p);
    };
    Ar(v, (_) => {
      n() === "true" && !y(i) ? _(F) : _(w, -1);
    });
  }
  return ut(h), Hn(h, (_) => u = _, () => u), Ut(() => g = Pn(h, 1, "wrap svelte-1c1uee7", null, g, { floating: n() === "true" })), Ke(e, h), ri(d);
}
Hl(["click"]);
customElements.define("zdd-chat", wf(Nf, { mode: {}, floating: {} }, [], [], { mode: "open" }));
