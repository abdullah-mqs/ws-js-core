import init, * as core from "./pkg/ws_js_core.js";

export function infer(value) {
  if (Array.isArray(value)) return "array";
  switch (typeof value) {
    case "string": return "string";
    case "boolean": return "bool";
    case "number": return Number.isInteger(value) ? "int" : "float";
    case "object": return value === null ? "void" : "struct";
    default: throw new TypeError(`type ${typeof value} Slint value mein nahi badla ja sakta`);
  }
}

const wire = (tag, value) => JSON.stringify({ t: tag, v: value });
const unwrap = (raw) => JSON.parse(raw).v;

export class WsJs {
  static async boot() {
    await init();
    core.init_panic_hook();
    return new WsJs();
  }

  // Lifecycle
  load(source, path = "app.slint") { return core.load_slint(source, path); }
  run() { core.run_ui(); }
  quit() { core.quit_ui(); }

  // Window
  setWindowTitle(title) { core.window_set_title(title); }
  setWindowSize(width, height) { core.window_set_size(width, height); }

  // Root setters (typed)
  setString(c, n, v) { core.set_property(c, n, wire("string", v)); }
  setInt(c, n, v) { core.set_property(c, n, wire("int", v)); }
  setFloat(c, n, v) { core.set_property(c, n, wire("float", v)); }
  setBool(c, n, v) { core.set_property(c, n, wire("bool", v)); }
  setColor(c, n, v) { core.set_property(c, n, wire("color", v)); }
  setLength(c, n, v) { core.set_property(c, n, wire("length", v)); }
  setAngle(c, n, v) { core.set_property(c, n, wire("angle", v)); }
  setDuration(c, n, v) { core.set_property(c, n, wire("duration", v)); }
  setStruct(c, n, v) { core.set_property(c, n, wire("struct", v)); }
  setArray(c, n, v) { core.set_property(c, n, wire("array", v)); }
  setEnum(c, n, v) { core.set_property(c, n, wire("enum", v)); }

  get(c, n) { return unwrap(core.get_property(c, n)); }

  // Globals ("Global.property")
  setGlobal(name, value) { core.set_global_property(name, wire(infer(value), value)); }
  setGlobalEnum(name, value) { core.set_global_property(name, wire("enum", value)); }
  getGlobal(name) { return unwrap(core.get_global_property(name)); }

  on(c, n, handler) {
    core.on_callback(c, n, (argsJson) => handler(JSON.parse(argsJson)));
  }

  invoke(c, n, args = []) {
    const tagged = args.map((a) => ({ t: infer(a), v: a }));
    return unwrap(core.invoke_method(c, n, JSON.stringify(tagged)));
  }

  emit(event, value = null) { core.emit_event(event, wire(infer(value), value)); }

  // Models (lists)
  modelPush(m, item) { core.model_push(m, wire(infer(item), item)); }
  modelSet(m, index, item) { core.model_set(m, index, wire(infer(item), item)); }
  modelGet(m, index) { return unwrap(core.model_get(m, index)); }
  modelRemove(m, index) { core.model_remove(m, index); }
  modelClear(m) { core.model_clear(m); }
  modelLen(m) { return core.model_len(m); }

}
