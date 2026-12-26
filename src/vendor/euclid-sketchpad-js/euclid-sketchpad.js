// src/parse.ts
var SUPPORTED_MAJOR = 3;
var APP_NAME = "EuclidSketchpad";
var DiagramError = class extends Error {
};
var COLORS = ["black", "brown", "green", "purple", "red", "yellow"];
var SIZES = ["small", "medium", "large"];
var STROKE_STYLES = ["solid", "dashed"];
var THICKNESSES = ["thin", "normal", "thick"];
function fail(message) {
  throw new DiagramError(message);
}
function isRec(v) {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}
function optNumber(r, key, where) {
  const v = r[key];
  if (v === void 0 || v === null) return void 0;
  if (typeof v !== "number" || !Number.isFinite(v)) fail(`${where}: "${key}" must be a number.`);
  return v;
}
function optBool(r, key, where, dflt) {
  const v = r[key];
  if (v === void 0 || v === null) return dflt;
  if (typeof v !== "boolean") fail(`${where}: "${key}" must be true or false.`);
  return v;
}
function oneOf(r, key, allowed, dflt, where) {
  const v = r[key];
  if (v === void 0 || v === null) return dflt;
  if (typeof v !== "string" || !allowed.includes(v)) {
    fail(`${where}: unknown ${key} ${JSON.stringify(v)}. Update the library.`);
  }
  return v;
}
function parseMeta(raw, type, id) {
  const where = `Metadata of object ${id}`;
  const r = raw === void 0 ? {} : isRec(raw) ? raw : fail(`${where} must be an object.`);
  const label = r.label;
  if (label !== void 0 && label !== null && typeof label !== "string") fail(`${where}: "label" must be text.`);
  return {
    visible: optBool(r, "visible", where, true),
    label: label ?? null,
    labelVisible: optBool(r, "labelVisible", where, false),
    labelOffsetX: optNumber(r, "labelOffsetX", where) ?? 10,
    labelOffsetY: optNumber(r, "labelOffsetY", where) ?? -10,
    labelAnchorAngle: optNumber(r, "labelAnchorAngle", where) ?? null,
    labelAnchorT: optNumber(r, "labelAnchorT", where) ?? null,
    isLocked: optBool(r, "isLocked", where, false),
    color: oneOf(r, "color", COLORS, type === "Angle" ? "green" : type === "Region" ? "yellow" : "black", where),
    size: oneOf(r, "size", SIZES, "medium", where),
    strokeStyle: oneOf(r, "strokeStyle", STROKE_STYLES, "solid", where),
    strokeThickness: oneOf(r, "strokeThickness", THICKNESSES, "normal", where)
  };
}
var TWO_PARENT = [
  "Midpoint",
  "ReflectionPoint",
  "Line",
  "Ray",
  "Segment",
  "ParallelLine",
  "PerpendicularLine",
  "Circle",
  "LinearLinearIntersection"
];
function parseObject(raw, metadata) {
  if (!isRec(raw)) fail('Each entry of "objects" must be an object.');
  const id = raw.id;
  if (typeof id !== "number" || !Number.isInteger(id)) fail('Every object needs an integer "id".');
  const type = raw.type;
  if (typeof type !== "string") fail(`Object ${id} has no "type".`);
  const where = `Object ${id} (${type})`;
  const meta = parseMeta(metadata[String(id)], type, id);
  const parentIds = raw.parentIds ?? [];
  if (!Array.isArray(parentIds) || parentIds.some((p) => typeof p !== "number" || !Number.isInteger(p))) {
    fail(`${where}: "parentIds" must be a list of integers.`);
  }
  const need = (n) => {
    if (parentIds.length < n) fail(`${where} needs ${n} parent${n > 1 ? "s" : ""}.`);
    return parentIds;
  };
  const base = { id, meta };
  switch (type) {
    case "FreePoint":
      return { ...base, type, x: optNumber(raw, "x", where) ?? 0, y: optNumber(raw, "y", where) ?? 0 };
    case "FreePointOnLine":
    case "FreePointOnRay":
    case "FreePointOnSegment":
      return {
        ...base,
        type,
        parent: need(1)[0],
        t: optNumber(raw, "t", where) ?? (type === "FreePointOnSegment" ? 0.5 : 0)
      };
    case "FreePointOnCircle":
      return { ...base, type, parent: need(1)[0], theta: optNumber(raw, "theta", where) ?? 0 };
    case "LinearCircleIntersection":
    case "CircleCircleIntersection": {
      const p = need(2);
      return { ...base, type, parents: [p[0], p[1]], sign: optNumber(raw, "sign", where) ?? 1 };
    }
    case "Angle": {
      const p = need(3);
      return { ...base, type, parents: [p[0], p[1], p[2]] };
    }
    case "Region": {
      const ids = raw.pointIds ?? [];
      if (!Array.isArray(ids) || ids.some((p) => typeof p !== "number" || !Number.isInteger(p))) {
        fail(`${where}: "pointIds" must be a list of integers.`);
      }
      return { ...base, type, pointIds: ids };
    }
    default:
      if (TWO_PARENT.includes(type)) {
        const p = need(2);
        return { ...base, type, parents: [p[0], p[1]] };
      }
      return fail(`${where}: unknown object type "${type}". Update the library.`);
  }
}
function parseMajor(v) {
  const m = typeof v === "string" ? /^\d+/.exec(v) : null;
  if (!m) fail(`The file's version ${JSON.stringify(v)} cannot be read.`);
  return Number(m[0]);
}
function parseDiagram(input) {
  let data = input;
  if (typeof input === "string") {
    try {
      data = JSON.parse(input);
    } catch (e) {
      throw new DiagramError(`The diagram is not valid JSON (${e.message}).`);
    }
  }
  if (!isRec(data)) fail("This file is not a Euclid Sketchpad file.");
  if (data.appName !== APP_NAME) fail("This file is not a Euclid Sketchpad file.");
  if (parseMajor(data.version) !== SUPPORTED_MAJOR) {
    fail(
      `This file was saved with version ${data.version}, but this library reads ${SUPPORTED_MAJOR}.x files.`
    );
  }
  if (!Array.isArray(data.objects)) fail('The file has no "objects" list.');
  const metadata = data.metadata === void 0 || data.metadata === null ? {} : data.metadata;
  if (!isRec(metadata)) fail('"metadata" must be an object.');
  const objects = data.objects.map((o) => parseObject(o, metadata)).sort((a, b) => a.id - b.id);
  for (let i = 1; i < objects.length; i++) {
    if (objects[i].id === objects[i - 1].id) fail(`Object id ${objects[i].id} appears twice.`);
  }
  return { objects };
}

// src/clip.ts
var LINE_EXTENT = 1e5;
var ARROWHEAD_SIZE = 8;
var CLIP_MARGIN = 0.02;
function inset(b, fraction) {
  const mx = (b[2] - b[0]) * fraction;
  const my = (b[3] - b[1]) * fraction;
  return [b[0] + mx, b[1] + my, b[2] - mx, b[3] - my];
}
function clipLine(x1, y1, x2, y2, rect) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const p = [-dx, dx, -dy, dy];
  const q = [x1 - rect[0], rect[2] - x1, y1 - rect[1], rect[3] - y1];
  let t0 = 0;
  let t1 = 1;
  for (let i = 0; i < 4; i++) {
    if (p[i] === 0) {
      if (q[i] < 0) return null;
    } else {
      const t = q[i] / p[i];
      if (p[i] < 0) {
        if (t > t1) return null;
        if (t > t0) t0 = t;
      } else {
        if (t < t0) return null;
        if (t < t1) t1 = t;
      }
    }
  }
  return [x1 + t0 * dx, y1 + t0 * dy, x1 + t1 * dx, y1 + t1 * dy];
}
var TAU = 2 * Math.PI;
function normalize(a) {
  const r = a % TAU;
  return r < 0 ? r + TAU : r;
}
function clipCircle(cx, cy, r, rect) {
  const [xmin, ymin, xmax, ymax] = rect;
  if (r <= 0) return [];
  if (cx + r < xmin || cx - r > xmax || cy + r < ymin || cy - r > ymax) return [];
  if (cx - r >= xmin && cx + r <= xmax && cy - r >= ymin && cy + r <= ymax) return [[0, TAU]];
  const angles = [];
  for (const ex of [xmin, xmax]) {
    const dx = ex - cx;
    if (Math.abs(dx) > r) continue;
    const dy = Math.sqrt(r * r - dx * dx);
    if (cy + dy >= ymin && cy + dy <= ymax) angles.push(normalize(Math.atan2(dy, dx)));
    if (cy - dy >= ymin && cy - dy <= ymax && Math.abs(dy) > 1e-12) angles.push(normalize(Math.atan2(-dy, dx)));
  }
  for (const ey of [ymin, ymax]) {
    const dy = ey - cy;
    if (Math.abs(dy) > r) continue;
    const dx = Math.sqrt(r * r - dy * dy);
    if (cx + dx >= xmin && cx + dx <= xmax) angles.push(normalize(Math.atan2(dy, dx)));
    if (cx - dx >= xmin && cx - dx <= xmax && Math.abs(dx) > 1e-12) angles.push(normalize(Math.atan2(dy, -dx)));
  }
  if (angles.length === 0) {
    return cx + r >= xmin && cx + r <= xmax && cy >= ymin && cy <= ymax ? [[0, TAU]] : [];
  }
  angles.sort((a, b) => a - b);
  const unique = [angles[0]];
  for (const a of angles) if (a - unique[unique.length - 1] > 1e-9) unique.push(a);
  const arcs = [];
  const tol = 1e-9;
  unique.forEach((a1, i) => {
    const a2 = i + 1 < unique.length ? unique[i + 1] : unique[0] + TAU;
    const mid = (a1 + a2) / 2;
    const mx = cx + r * Math.cos(mid);
    const my = cy + r * Math.sin(mid);
    if (mx >= xmin - tol && mx <= xmax + tol && my >= ymin - tol && my <= ymax + tol) arcs.push([a1, a2 - a1]);
  });
  return arcs;
}
function arrowhead(tx, ty, ux, uy) {
  const bx = tx - ux * ARROWHEAD_SIZE;
  const by = ty - uy * ARROWHEAD_SIZE;
  const w = ARROWHEAD_SIZE * 0.4;
  return [[tx, ty], [bx - uy * w, by + ux * w], [bx + uy * w, by - ux * w]];
}
function gridSpacing(pixelsPerUnit) {
  const raw = 50 / pixelsPerUnit;
  const magnitude = 10 ** Math.floor(Math.log10(raw));
  const n = raw / magnitude;
  return n < 2 ? magnitude : n < 5 ? 2 * magnitude : 5 * magnitude;
}

// src/frame.ts
var AUTO_FIT_MARGIN = 0.08;
function autoFit(diagram, computed) {
  const byId = new Map(diagram.objects.map((o, i) => [o.id, computed[i]]));
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  const include = (x, y) => {
    minX = Math.min(minX, x);
    minY = Math.min(minY, y);
    maxX = Math.max(maxX, x);
    maxY = Math.max(maxY, y);
  };
  const includeParents = (ids) => {
    for (const id of ids) {
      const p = byId.get(id);
      if (p?.defined && p.kind === "point") include(p.x, p.y);
    }
  };
  diagram.objects.forEach((o, i) => {
    const c = computed[i];
    if (!o.meta.visible || o.meta.isLocked || !c.defined) return;
    if (c.kind === "point") include(c.x, c.y);
    else if (c.kind === "circle") {
      include(c.cx + c.r, c.cy);
      include(c.cx - c.r, c.cy);
      include(c.cx, c.cy + c.r);
      include(c.cx, c.cy - c.r);
    } else if (c.kind === "linear") {
      includeParents("parents" in o ? o.parents : []);
    } else if (c.kind === "region" && o.type === "Region") includeParents(o.pointIds);
  });
  if (minX > maxX) return [-100, -100, 100, 100];
  if (maxX - minX < 1e-9) {
    minX -= 50;
    maxX += 50;
  }
  if (maxY - minY < 1e-9) {
    minY -= 50;
    maxY += 50;
  }
  const mx = (maxX - minX) * AUTO_FIT_MARGIN;
  const my = (maxY - minY) * AUTO_FIT_MARGIN;
  return [minX - mx, minY - my, maxX + mx, maxY + my];
}
function parseBounds(text) {
  const n = text.split(",").map((s) => s.trim() === "" ? NaN : Number(s));
  return n.length === 4 && n.every(Number.isFinite) && n[2] > n[0] && n[3] > n[1] ? n : void 0;
}
function expandToAspect(b, aspect) {
  const w = b[2] - b[0];
  const h = b[3] - b[1];
  if (w / h < aspect) {
    const grow2 = (h * aspect - w) / 2;
    return [b[0] - grow2, b[1], b[2] + grow2, b[3]];
  }
  const grow = (w / aspect - h) / 2;
  return [b[0], b[1] - grow, b[2], b[3] + grow];
}
function layout(frame, opts, available) {
  const { width, height } = opts;
  let w;
  let h;
  if (width && height) {
    frame = expandToAspect(frame, width / height);
    w = width;
    h = height;
  } else {
    const aspect = (frame[2] - frame[0]) / (frame[3] - frame[1]);
    w = width ?? (height ? height * aspect : available || 300);
    h = height ?? w / aspect;
  }
  if (available && available < w) {
    h = h * available / w;
    w = available;
  }
  return { frame, width: w, height: h };
}
function makeView(frame, width, height) {
  const scale = Math.min(width / (frame[2] - frame[0]), height / (frame[3] - frame[1]));
  return {
    scale,
    tx: (x) => (x - frame[0]) * scale,
    ty: (y) => (frame[3] - y) * scale,
    fromPixel: (px, py) => [frame[0] + px / scale, frame[3] - py / scale],
    clip: inset(frame, CLIP_MARGIN),
    frame,
    width,
    height
  };
}

// src/geometry.ts
var EPS = 1e-5;
function kindOf(type) {
  switch (type) {
    case "Line":
    case "Ray":
    case "Segment":
    case "ParallelLine":
    case "PerpendicularLine":
      return "linear";
    case "Circle":
      return "circle";
    case "Angle":
      return "angle";
    case "Region":
      return "region";
    default:
      return "point";
  }
}
var point = (x, y) => ({ defined: true, kind: "point", x, y });
var linear = (x1, y1, x2, y2, linearType) => ({
  defined: true,
  kind: "linear",
  x1,
  y1,
  x2,
  y2,
  linearType
});
function closestParameter(px, py, l) {
  const dx = l.x2 - l.x1;
  const dy = l.y2 - l.y1;
  const lenSq = dx * dx + dy * dy;
  return lenSq === 0 ? 0 : ((px - l.x1) * dx + (py - l.y1) * dy) / lenSq;
}
function inRange(t, type) {
  if (type === "line") return true;
  return type === "ray" ? t >= -EPS : t >= -EPS && t <= 1 + EPS;
}
function lineCircle(l, c) {
  const dx = l.x2 - l.x1;
  const dy = l.y2 - l.y1;
  const fx = l.x1 - c.cx;
  const fy = l.y1 - c.cy;
  const a = dx * dx + dy * dy;
  if (a < EPS * EPS) return [];
  const b = 2 * (fx * dx + fy * dy);
  const disc = b * b - 4 * a * (fx * fx + fy * fy - c.r * c.r);
  if (disc < -EPS) return [];
  const root = Math.sqrt(Math.max(disc, 0));
  const t1 = (-b - root) / (2 * a);
  const t2 = (-b + root) / (2 * a);
  const out = [[l.x1 + t1 * dx, l.y1 + t1 * dy]];
  if (Math.abs(t1 - t2) > EPS) out.push([l.x1 + t2 * dx, l.y1 + t2 * dy]);
  return out;
}
function circleCircle(c1, c2) {
  const dx = c2.cx - c1.cx;
  const dy = c2.cy - c1.cy;
  const d = Math.sqrt(dx * dx + dy * dy);
  if (d < EPS || d > c1.r + c2.r + EPS || d < Math.abs(c1.r - c2.r) - EPS) return [];
  const a = (c1.r * c1.r - c2.r * c2.r + d * d) / (2 * d);
  const h = Math.sqrt(Math.max(c1.r * c1.r - a * a, 0));
  const mx = c1.cx + a * dx / d;
  const my = c1.cy + a * dy / d;
  if (h < EPS) return [[mx, my]];
  const px = -dy / d * h;
  const py = dx / d * h;
  return [[mx + px, my + py], [mx - px, my - py]];
}
function assignSign(ix, iy, refX, refY, dx, dy) {
  return (ix - refX) * dy - (iy - refY) * dx >= 0 ? 1 : -1;
}
function computeAll(objects, free) {
  const byId = /* @__PURE__ */ new Map();
  const result = [];
  const pt = (id) => {
    const c = byId.get(id);
    return c?.defined && c.kind === "point" ? c : void 0;
  };
  const lin = (id) => {
    const c = byId.get(id);
    return c?.defined && c.kind === "linear" ? c : void 0;
  };
  const circ = (id) => {
    const c = byId.get(id);
    return c?.defined && c.kind === "circle" ? c : void 0;
  };
  for (const o of objects) {
    const undef = { defined: false, kind: kindOf(o.type) };
    let c = undef;
    const v = free?.get(o.id);
    switch (o.type) {
      case "FreePoint":
        c = point(v?.[0] ?? o.x, v?.[1] ?? o.y);
        break;
      case "FreePointOnLine":
      case "FreePointOnRay":
      case "FreePointOnSegment": {
        const l = lin(o.parent);
        if (!l) break;
        let t = v?.[0] ?? o.t;
        if (o.type === "FreePointOnRay") t = Math.max(t, 0);
        if (o.type === "FreePointOnSegment") t = Math.min(Math.max(t, 0), 1);
        c = point(l.x1 + t * (l.x2 - l.x1), l.y1 + t * (l.y2 - l.y1));
        break;
      }
      case "FreePointOnCircle": {
        const k = circ(o.parent);
        if (!k) break;
        const theta = v?.[0] ?? o.theta;
        c = point(k.cx + k.r * Math.cos(theta), k.cy + k.r * Math.sin(theta));
        break;
      }
      case "Midpoint": {
        const a = pt(o.parents[0]);
        const b = pt(o.parents[1]);
        if (a && b) c = point((a.x + b.x) / 2, (a.y + b.y) / 2);
        break;
      }
      case "ReflectionPoint": {
        const p = pt(o.parents[0]);
        const l = lin(o.parents[1]);
        if (!p || !l) break;
        const dx = l.x2 - l.x1;
        const dy = l.y2 - l.y1;
        if (dx * dx + dy * dy === 0) break;
        const t = closestParameter(p.x, p.y, l);
        c = point(2 * (l.x1 + t * dx) - p.x, 2 * (l.y1 + t * dy) - p.y);
        break;
      }
      case "Line":
      case "Ray":
      case "Segment": {
        const a = pt(o.parents[0]);
        const b = pt(o.parents[1]);
        if (a && b) c = linear(a.x, a.y, b.x, b.y, o.type === "Line" ? "line" : o.type === "Ray" ? "ray" : "segment");
        break;
      }
      case "ParallelLine":
      case "PerpendicularLine": {
        const p = pt(o.parents[0]);
        const l = lin(o.parents[1]);
        if (!p || !l) break;
        const dx = l.x2 - l.x1;
        const dy = l.y2 - l.y1;
        if (dx === 0 && dy === 0) break;
        c = o.type === "ParallelLine" ? linear(p.x, p.y, p.x + dx, p.y + dy, "line") : linear(p.x, p.y, p.x - dy, p.y + dx, "line");
        break;
      }
      case "Circle": {
        const a = pt(o.parents[0]);
        const b = pt(o.parents[1]);
        if (a && b) c = { defined: true, kind: "circle", cx: a.x, cy: a.y, r: Math.hypot(b.x - a.x, b.y - a.y) };
        break;
      }
      case "Angle": {
        const a = pt(o.parents[0]);
        const vtx = pt(o.parents[1]);
        const e = pt(o.parents[2]);
        if (!a || !vtx || !e) break;
        const start = Math.atan2(a.y - vtx.y, a.x - vtx.x);
        let sweep = -(Math.atan2(e.y - vtx.y, e.x - vtx.x) - start);
        if (sweep <= 0) sweep += 2 * Math.PI;
        c = { defined: true, kind: "angle", vx: vtx.x, vy: vtx.y, start, sweep };
        break;
      }
      case "Region": {
        const points = [];
        for (const id of o.pointIds) {
          const p = pt(id);
          if (!p) break;
          points.push([p.x, p.y]);
        }
        if (points.length === o.pointIds.length) c = { defined: true, kind: "region", points };
        break;
      }
      case "LinearLinearIntersection": {
        const l1 = lin(o.parents[0]);
        const l2 = lin(o.parents[1]);
        if (!l1 || !l2) break;
        const dx1 = l1.x2 - l1.x1;
        const dy1 = l1.y2 - l1.y1;
        const dx2 = l2.x2 - l2.x1;
        const dy2 = l2.y2 - l2.y1;
        const denom = dx1 * dy2 - dy1 * dx2;
        if (Math.abs(denom) < EPS) break;
        const s = ((l2.x1 - l1.x1) * dy2 - (l2.y1 - l1.y1) * dx2) / denom;
        const x = l1.x1 + s * dx1;
        const y = l1.y1 + s * dy1;
        if (inRange(paramOnLinear(x, y, l1), l1.linearType) && inRange(paramOnLinear(x, y, l2), l2.linearType)) {
          c = point(x, y);
        }
        break;
      }
      case "LinearCircleIntersection": {
        const l = lin(o.parents[0]);
        const k = circ(o.parents[1]);
        if (!l || !k) break;
        const found = lineCircle(l, k).filter(([x, y]) => inRange(paramOnLinear(x, y, l), l.linearType));
        const pick = found.length === 1 ? found[0] : found.find(([x, y]) => assignSign(x, y, k.cx, k.cy, -(l.y2 - l.y1), l.x2 - l.x1) === o.sign);
        if (pick) c = point(pick[0], pick[1]);
        break;
      }
      case "CircleCircleIntersection": {
        const k1 = circ(o.parents[0]);
        const k2 = circ(o.parents[1]);
        if (!k1 || !k2) break;
        const found = circleCircle(k1, k2);
        const pick = found.length === 1 ? found[0] : found.find(([x, y]) => assignSign(x, y, k1.cx, k1.cy, k2.cx - k1.cx, k2.cy - k1.cy) === o.sign);
        if (pick) c = point(pick[0], pick[1]);
        break;
      }
    }
    byId.set(o.id, c);
    result.push(c);
  }
  return result;
}
function paramOnLinear(px, py, l) {
  const dx = l.x2 - l.x1;
  const dy = l.y2 - l.y1;
  const lenSq = dx * dx + dy * dy;
  return lenSq < EPS * EPS ? 0 : ((px - l.x1) * dx + (py - l.y1) * dy) / lenSq;
}
function labelAnchor(c, meta) {
  if (!c.defined) return null;
  switch (c.kind) {
    case "point":
      return [c.x, c.y];
    case "linear": {
      const t = meta.labelAnchorT ?? (c.linearType === "ray" ? 0 : 0.5);
      return [c.x1 + t * (c.x2 - c.x1), c.y1 + t * (c.y2 - c.y1)];
    }
    case "circle": {
      const a = meta.labelAnchorAngle ?? Math.PI / 2;
      return [c.cx + c.r * Math.cos(a), c.cy + c.r * Math.sin(a)];
    }
    case "angle":
      return [c.vx, c.vy];
    case "region": {
      if (c.points.length === 0) return null;
      let x = 0;
      let y = 0;
      for (const p of c.points) {
        x += p[0];
        y += p[1];
      }
      return [x / c.points.length, y / c.points.length];
    }
  }
}

// src/drag.ts
var inside = (x, y, r) => x >= r[0] && x <= r[2] && y >= r[1] && y <= r[3];
var clamp = (v, lo, hi) => Math.min(Math.max(v, lo), hi);
function dragValues(o, parent, mx, my, clip) {
  switch (o.type) {
    case "FreePoint":
      return [clamp(mx, clip[0], clip[2]), clamp(my, clip[1], clip[3])];
    case "FreePointOnLine":
    case "FreePointOnRay":
    case "FreePointOnSegment": {
      const l = parent(o.parent);
      if (!l?.defined || l.kind !== "linear") return null;
      let t = closestParameter(mx, my, l);
      if (o.type === "FreePointOnRay") t = Math.max(t, 0);
      if (o.type === "FreePointOnSegment") t = clamp(t, 0, 1);
      return inside(l.x1 + t * (l.x2 - l.x1), l.y1 + t * (l.y2 - l.y1), clip) ? [t] : null;
    }
    case "FreePointOnCircle": {
      const c = parent(o.parent);
      if (!c?.defined || c.kind !== "circle") return null;
      const theta = Math.atan2(my - c.cy, mx - c.cx);
      return inside(c.cx + c.r * Math.cos(theta), c.cy + c.r * Math.sin(theta), clip) ? [theta] : null;
    }
    default:
      return null;
  }
}

// src/scene.ts
var SVG_NS = "http://www.w3.org/2000/svg";
var COLORS2 = {
  black: "#000000",
  brown: "#795548",
  green: "#4CAF50",
  purple: "#9C27B0",
  red: "#F44336",
  yellow: "#FFEB3B"
};
var POINT_RADIUS = { small: 3, medium: 4, large: 6 };
var ANGLE_RADIUS = { small: 20, medium: 25, large: 30 };
var STROKE_WIDTH = { thin: 1, normal: 2, thick: 3 };
var FONT_SIZE = 12;
var BASELINE_SHIFT = 9.07;
var HIT_RADIUS = 12;
var f = (n) => n.toFixed(2);
function el(tag, attrs = {}) {
  const node = document.createElementNS(SVG_NS, tag);
  for (const k in attrs) node.setAttribute(k, String(attrs[k]));
  return node;
}
var isDraggable = (o) => (o.type === "FreePoint" || o.type.startsWith("FreePointOn")) && o.meta.visible && !o.meta.isLocked;
function show(node, visible) {
  if (visible) node.removeAttribute("display");
  else node.setAttribute("display", "none");
}
function strokeAttrs(meta) {
  const a = {
    stroke: COLORS2[meta.color],
    "stroke-width": STROKE_WIDTH[meta.strokeThickness],
    fill: "none"
  };
  if (meta.strokeStyle === "dashed") a["stroke-dasharray"] = "6 4";
  return a;
}
function arcPath(cx, cy, r, start, sweep, move) {
  const end = start + sweep;
  const x1 = cx + r * Math.cos(start);
  const y1 = cy - r * Math.sin(start);
  const x2 = cx + r * Math.cos(end);
  const y2 = cy - r * Math.sin(end);
  const arc = `A ${f(r)} ${f(r)} 0 ${Math.abs(sweep) > Math.PI ? 1 : 0} ${sweep < 0 ? 1 : 0} ${f(x2)} ${f(y2)}`;
  return `${move ? `M ${f(x1)} ${f(y1)} ` : ""}${arc}`;
}
function buildGrid(view) {
  const g = el("g");
  const spacing = gridSpacing(view.scale);
  const [minX, minY, maxX, maxY] = view.frame;
  const add = (vertical, at, axis) => {
    const p = vertical ? view.tx(at) : view.ty(at);
    if (p < 0 || p > (vertical ? view.width : view.height)) return;
    g.append(el("line", {
      x1: vertical ? f(p) : 0,
      y1: vertical ? 0 : f(p),
      x2: vertical ? f(p) : view.width,
      y2: vertical ? view.height : f(p),
      stroke: axis ? "#808080" : "#d9d9d9",
      "stroke-width": axis ? 1 : 0.5
    }));
  };
  for (let k = Math.floor(minX / spacing); k * spacing <= maxX; k++) add(true, k * spacing, Math.abs(k) < 0.01);
  for (let k = Math.floor(minY / spacing); k * spacing <= maxY; k++) add(false, k * spacing, Math.abs(k) < 0.01);
  return g;
}
function regionNode(o, view) {
  const node = el("polygon", { fill: COLORS2[o.meta.color], "fill-opacity": 0.3, stroke: "none" });
  return [node, (c) => {
    const ok = c.defined && c.kind === "region" && c.points.length >= 3;
    show(node, ok);
    if (ok) node.setAttribute("points", c.points.map((p) => `${f(view.tx(p[0]))},${f(view.ty(p[1]))}`).join(" "));
  }];
}
function angleNode(o, view) {
  const color = COLORS2[o.meta.color];
  const r = ANGLE_RADIUS[o.meta.size];
  const node = el("path", {
    fill: color,
    "fill-opacity": 0.3,
    stroke: color,
    "stroke-opacity": 0.7,
    "stroke-width": 1
  });
  return [node, (c) => {
    show(node, c.defined);
    if (!c.defined || c.kind !== "angle") return;
    const cx = view.tx(c.vx);
    const cy = view.ty(c.vy);
    const half = -c.sweep / 2;
    const x1 = cx + r * Math.cos(c.start);
    const y1 = cy - r * Math.sin(c.start);
    node.setAttribute(
      "d",
      `M ${f(cx)} ${f(cy)} L ${f(x1)} ${f(y1)} ${arcPath(cx, cy, r, c.start, half, false)} ${arcPath(cx, cy, r, c.start + half, half, false)} Z`
    );
  }];
}
function linearNode(o, view) {
  const g = el("g");
  const color = COLORS2[o.meta.color];
  const line = el("line", strokeAttrs(o.meta));
  g.append(line);
  const arrows = o.type === "Segment" ? [] : [el("polygon", { fill: color }), el("polygon", { fill: color })];
  g.append(...arrows);
  return [g, (c) => {
    if (!c.defined || c.kind !== "linear") return show(g, false);
    const len = Math.hypot(c.x2 - c.x1, c.y2 - c.y1);
    const ux = (c.x2 - c.x1) / len;
    const uy = (c.y2 - c.y1) / len;
    const from = c.linearType === "line" ? -LINE_EXTENT : 0;
    const seg = len === 0 ? null : c.linearType === "segment" ? [c.x1, c.y1, c.x2, c.y2] : clipLine(c.x1 + ux * from, c.y1 + uy * from, c.x1 + ux * LINE_EXTENT, c.y1 + uy * LINE_EXTENT, view.clip);
    show(g, seg !== null);
    if (!seg) return;
    const [x1, y1, x2, y2] = [view.tx(seg[0]), view.ty(seg[1]), view.tx(seg[2]), view.ty(seg[3])];
    line.setAttribute("x1", f(x1));
    line.setAttribute("y1", f(y1));
    line.setAttribute("x2", f(x2));
    line.setAttribute("y2", f(y2));
    const d = Math.hypot(x2 - x1, y2 - y1);
    arrows.forEach((a, i) => {
      show(a, d > 0 && (i === 0 || c.linearType === "line"));
      if (d === 0) return;
      const s = i === 0 ? 1 : -1;
      const tip = i === 0 ? [x2, y2] : [x1, y1];
      a.setAttribute(
        "points",
        arrowhead(tip[0], tip[1], s * (x2 - x1) / d, s * (y2 - y1) / d).map((p) => `${f(p[0])},${f(p[1])}`).join(" ")
      );
    });
  }];
}
function circleNode(o, view) {
  const node = el("path", strokeAttrs(o.meta));
  return [node, (c) => {
    show(node, c.defined);
    if (!c.defined || c.kind !== "circle") return;
    const arcs = clipCircle(c.cx, c.cy, c.r, view.clip);
    show(node, arcs.length > 0);
    const cx = view.tx(c.cx);
    const cy = view.ty(c.cy);
    const r = c.r * view.scale;
    node.setAttribute("d", arcs.length === 1 && arcs[0][1] > 2 * Math.PI - 1e-4 ? `M ${f(cx + r)} ${f(cy)} A ${f(r)} ${f(r)} 0 0 0 ${f(cx - r)} ${f(cy)} A ${f(r)} ${f(r)} 0 0 0 ${f(cx + r)} ${f(cy)}` : arcs.map(([s, sw]) => arcPath(cx, cy, r, s, sw, true)).join(" "));
  }];
}
function buildScene(diagram, view, opts) {
  const svg = el("svg", {
    xmlns: SVG_NS,
    width: view.width,
    height: view.height,
    viewBox: `0 0 ${view.width} ${view.height}`,
    role: "img"
  });
  svg.style.display = "block";
  if (opts.alt) {
    const title = el("title");
    title.textContent = opts.alt;
    svg.append(title);
  }
  if (opts.background) svg.append(el("rect", { width: view.width, height: view.height, fill: opts.background }));
  if (opts.grid) svg.append(buildGrid(view));
  const shown = diagram.objects.map((o, i) => ({ o, i })).filter(({ o }) => o.meta.visible && !o.meta.isLocked);
  const updaters = [];
  const layer = (build, filter) => {
    const g = el("g");
    for (const { o, i } of shown) {
      if (!filter(o)) continue;
      const built = build(o);
      if (!built) continue;
      g.append(built[0]);
      updaters.push([i, built[1]]);
    }
    svg.append(g);
  };
  layer((o) => regionNode(o, view), (o) => o.type === "Region");
  layer((o) => angleNode(o, view), (o) => o.type === "Angle");
  layer(
    (o) => o.type === "Circle" ? circleNode(o, view) : linearNode(o, view),
    (o) => kindOf(o.type) === "linear" || o.type === "Circle"
  );
  layer((o) => {
    const node = el("circle", { r: POINT_RADIUS[o.meta.size], fill: COLORS2[o.meta.color] });
    return [node, (c) => {
      show(node, c.defined);
      if (c.defined && c.kind === "point") {
        node.setAttribute("cx", f(view.tx(c.x)));
        node.setAttribute("cy", f(view.ty(c.y)));
      }
    }];
  }, (o) => kindOf(o.type) === "point");
  layer((o) => {
    if (!o.meta.labelVisible || o.meta.label === null) return null;
    const node = el("text", { "font-size": FONT_SIZE, "font-family": "system-ui, sans-serif", fill: "black" });
    node.textContent = o.meta.label;
    return [node, (c) => {
      const a = labelAnchor(c, o.meta);
      show(node, a !== null);
      if (!a) return;
      node.setAttribute("x", f(view.tx(a[0]) + o.meta.labelOffsetX));
      node.setAttribute("y", f(view.ty(a[1]) - o.meta.labelOffsetY + BASELINE_SHIFT));
    }];
  }, () => true);
  const hits = /* @__PURE__ */ new Map();
  if (opts.interactive) {
    const g = el("g");
    for (const { o, i } of shown) {
      if (!isDraggable(o)) continue;
      const hit = el("circle", { r: HIT_RADIUS, fill: "transparent" });
      hit.style.cursor = "grab";
      hit.style.touchAction = "none";
      g.append(hit);
      hits.set(o.id, hit);
      updaters.push([i, (c) => {
        show(hit, c.defined);
        if (c.defined && c.kind === "point") {
          hit.setAttribute("cx", f(view.tx(c.x)));
          hit.setAttribute("cy", f(view.ty(c.y)));
        }
      }]);
    }
    svg.append(g);
  }
  return { svg, hits, update: (computed) => updaters.forEach(([i, u]) => u(computed[i])) };
}

// src/view.ts
var DiagramView = class {
  constructor(container, diagram, opts, onChange) {
    this.diagram = diagram;
    this.opts = opts;
    this.onChange = onChange;
    this.wrapper = document.createElement("div");
    this.free = /* @__PURE__ */ new Map();
    this.lastAvailable = -1;
    this.drags = 0;
    this.saved = this.computed = computeAll(diagram.objects);
    this.frame = opts.bounds ?? autoFit(diagram, this.saved);
    this.wrapper.style.cssText = "display:block;width:100%";
    container.append(this.wrapper);
    this.draw();
    if (typeof ResizeObserver !== "undefined") {
      this.observer = new ResizeObserver(() => {
        if (!this.drags && this.wrapper.clientWidth !== this.lastAvailable) this.draw();
      });
      this.observer.observe(this.wrapper);
    }
  }
  /** Puts every free point back where the file saved it. */
  reset() {
    this.free.clear();
    this.computed = this.saved;
    this.scene.update(this.computed);
  }
  destroy() {
    this.observer?.disconnect();
    this.wrapper.remove();
  }
  draw() {
    this.drags = 0;
    this.lastAvailable = this.wrapper.clientWidth;
    const { frame, width, height } = layout(this.frame, this.opts, this.lastAvailable);
    this.view = makeView(frame, width, height);
    this.scene = buildScene(this.diagram, this.view, this.opts);
    this.scene.update(this.computed);
    this.wrapper.replaceChildren(this.scene.svg);
    for (const [id, hit] of this.scene.hits) this.listen(id, hit);
  }
  listen(id, hit) {
    const index = this.diagram.objects.findIndex((o) => o.id === id);
    let pointer = null;
    const move = (e) => {
      if (e.pointerId !== pointer) return;
      const rect = this.scene.svg.getBoundingClientRect();
      const k = rect.width ? this.view.width / rect.width : 1;
      const [mx, my] = this.view.fromPixel((e.clientX - rect.left) * k, (e.clientY - rect.top) * k);
      const byId = new Map(this.diagram.objects.map((o, i) => [o.id, this.computed[i]]));
      const values = dragValues(this.diagram.objects[index], (pid) => byId.get(pid), mx, my, this.view.clip);
      if (!values) return;
      this.free.set(id, values);
      this.computed = computeAll(this.diagram.objects, this.free);
      this.scene.update(this.computed);
      const c = this.computed[index];
      if (c.defined && c.kind === "point") this.onChange?.({ id, x: c.x, y: c.y });
    };
    const end = (e) => {
      if (e.pointerId !== pointer) return;
      pointer = null;
      hit.style.cursor = "grab";
      if (--this.drags === 0 && this.wrapper.clientWidth !== this.lastAvailable) this.draw();
    };
    hit.addEventListener("pointerdown", (e) => {
      if (pointer !== null || e.button !== 0) return;
      e.preventDefault();
      hit.setPointerCapture(e.pointerId);
      pointer = e.pointerId;
      this.drags++;
      hit.style.cursor = "grabbing";
    });
    hit.addEventListener("pointermove", move);
    hit.addEventListener("pointerup", end);
    hit.addEventListener("pointercancel", end);
    hit.addEventListener("lostpointercapture", end);
  }
};

// src/element.ts
var ATTRIBUTES = ["src", "width", "height", "interactive", "bounds", "grid", "background", "alt"];
var STYLE = `
  :host { all: initial; display: block; }
  .error { font: 12px/1.4 system-ui, sans-serif; color: #b00020; border: 1px solid #b00020; padding: 4px 8px; }
`;
function defineElement() {
  if (typeof customElements === "undefined" || customElements.get("euclid-diagram")) return;
  class EuclidDiagram extends HTMLElement {
    constructor() {
      super(...arguments);
      this.loadToken = 0;
      this.queued = "none";
    }
    connectedCallback() {
      if (!this.root) {
        const shadow = this.attachShadow({ mode: "open" });
        const style = document.createElement("style");
        style.textContent = STYLE;
        this.root = document.createElement("div");
        shadow.append(style, this.root);
      }
      this.queue("load");
    }
    disconnectedCallback() {
      this.loadToken++;
      this.view?.destroy();
      this.view = void 0;
    }
    attributeChangedCallback(name, oldValue, newValue) {
      if (!this.isConnected || oldValue === newValue) return;
      this.queue(name === "src" ? "load" : "render");
    }
    /** Puts every free point back where the file saved it. */
    reset() {
      this.view?.reset();
    }
    // Several attributes usually change together; handle them once.
    queue(kind) {
      if (this.queued === "none") queueMicrotask(() => this.flush());
      if (this.queued !== "load") this.queued = kind;
    }
    flush() {
      const kind = this.queued;
      this.queued = "none";
      if (!this.isConnected) return;
      if (kind === "load") void this.load();
      else if (kind === "render" && this.diagram) this.show(this.diagram);
    }
    async load() {
      const token = ++this.loadToken;
      this.diagram = void 0;
      try {
        const src = this.getAttribute("src");
        let text;
        if (src !== null) {
          const res = await fetch(src);
          if (!res.ok) throw new DiagramError(`Could not load ${src} (HTTP ${res.status}).`);
          text = await res.text();
        } else {
          if (document.readyState === "loading") {
            await new Promise((r) => document.addEventListener("DOMContentLoaded", r, { once: true }));
          }
          const script = this.querySelector('script[type="application/json"]');
          if (!script) throw new DiagramError('Give the element a "src" attribute or an inline JSON script.');
          text = script.textContent ?? "";
        }
        if (token !== this.loadToken) return;
        this.diagram = parseDiagram(text);
        this.show(this.diagram);
      } catch (e) {
        if (token === this.loadToken) this.fail(e);
      }
    }
    show(diagram) {
      this.view?.destroy();
      this.view = void 0;
      this.root.replaceChildren();
      try {
        this.view = new DiagramView(this.root, diagram, this.options(), (detail) => this.dispatchEvent(new CustomEvent("change", { detail })));
        this.dispatchEvent(new Event("load"));
      } catch (e) {
        this.fail(e);
      }
    }
    options() {
      const num = (name) => {
        const v = Number(this.getAttribute(name));
        return v > 0 && Number.isFinite(v) ? v : void 0;
      };
      const boundsText = this.getAttribute("bounds");
      const bounds = boundsText === null ? void 0 : parseBounds(boundsText);
      if (boundsText !== null && !bounds) {
        throw new DiagramError('"bounds" must be four numbers "minX,minY,maxX,maxY" with max greater than min.');
      }
      return {
        width: num("width"),
        height: num("height"),
        interactive: this.hasAttribute("interactive"),
        bounds,
        grid: this.hasAttribute("grid"),
        background: this.getAttribute("background") ?? void 0,
        alt: this.getAttribute("alt") ?? void 0
      };
    }
    fail(e) {
      const message = e instanceof Error ? e.message : String(e);
      console.error("euclid-diagram:", e);
      this.view?.destroy();
      this.view = void 0;
      const box = document.createElement("div");
      box.className = "error";
      box.setAttribute("role", "alert");
      box.textContent = `Diagram could not be shown: ${message}`;
      this.root.replaceChildren(box);
      this.dispatchEvent(new CustomEvent("error", { detail: { message } }));
    }
  }
  EuclidDiagram.observedAttributes = ATTRIBUTES;
  customElements.define("euclid-diagram", EuclidDiagram);
}

// src/index.ts
function render(target, diagram, options = {}) {
  const view = new DiagramView(target, parseDiagram(diagram), options);
  return { reset: () => view.reset(), destroy: () => view.destroy() };
}
defineElement();
export {
  DiagramError,
  render
};
