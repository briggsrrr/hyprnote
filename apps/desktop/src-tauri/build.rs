fn main() {
    let target_os = std::env::var("CARGO_CFG_TARGET_OS").unwrap();
    let profile = std::env::var("PROFILE").unwrap_or_else(|_| "debug".to_string());

    if profile == "release" {
        match target_os.as_str() {
            "macos" => {
                println!("cargo:rustc-cfg=feature=\"macos-default\"");
            }
            "windows" => {
                println!("cargo:rustc-cfg=feature=\"windows-default\"");
            }
            _ => {}
        }
    }

    for key in [
        "VITE_BYOM_BASE_URL",
        "VITE_BYOM_MODEL",
        "VITE_BYOM_API_KEY",
        "VITE_DEEPGRAM_BASE_URL",
        "VITE_DEEPGRAM_API_KEY",
    ] {
        if let Ok(val) = std::env::var(key) {
            println!("cargo:rustc-env={}={}", key, val);
        }
    }

    tauri_build::build()
}
