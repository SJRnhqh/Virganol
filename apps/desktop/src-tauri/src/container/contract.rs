// apps/desktop/src-tauri/src/container/contract.rs
use specta_typescript::Typescript;
use tauri::Wry;
use tauri_specta::{Builder, ErrorHandlingMode};

use crate::contract_commands;

/// Exports the frontend-facing contract as TypeScript bindings.
///
/// 将面向前端的契约导出为前端类型绑定。
pub(super) fn export_contract() {
    Builder::<Wry>::new()
        .commands(contract_commands())
        .error_handling(ErrorHandlingMode::Result)
        .export(
            Typescript::default(),
            concat!(
                env!("CARGO_MANIFEST_DIR"),
                "/../../ui/src/features/shared/generated/bindings.ts"
            ),
        )
        .expect("Failed to export TypeScript bindings");
}
