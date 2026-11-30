# WS-JS Core

This is the core of WS-JS. It runs `slint-interpreter` in the browser (wasm32), and loads `.slint` source from JS to show UI on a canvas.

## Setup (one time)

    rustup target add wasm32-unknown-unknown
    cargo install wasm-pack

## Build and run

    ./build.sh
    cd web && python3 -m http.server 8000

Open `http://localhost:8000` in the browser.

## What you should see

- "Button dabao" text and "Count: 0" on a dark background.
- On button click, count increases 1, 2, 3 ... and message updates.
- No error in the browser console.

## If it fails

Send these three things:
1. Full output of `./build.sh` (if build failed).
2. Browser console error (F12 > Console).
3. Which step failed: build, load, or button.

## Most likely failures on first build

- **Feature names:** Check exact `slint` features `backend-winit`, `renderer-femtovg`, `std` for 1.19 (docs.rs).
- **API names:** `CompilationResult::component_names`, `Diagnostic` `Display`, `Struct` `FromIterator`, `ComponentInstance::set_callback`. These were written from memory.
- **`run()` behaviour:** In the browser, `run_ui` should return. If it blocks or panics, that is a big signal.
- **Size:** The `.wasm` file can be quite large (compiler included). Measure it for RAM/size target.
- **getrandom:** If you get an error that `getrandom` wasm backend was not found, add `getrandom = { version = "0.3", features = ["wasm_js"] }` and set `RUSTFLAGS='--cfg getrandom_backend="wasm_js"'`.
