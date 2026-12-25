// apps/desktop/src-tauri/src/core/shared/models/error/app.rs
use serde::Serialize;
use specta::Type;

/// Generic application boundary error.
///
/// 通用应用边界错误。
#[derive(Serialize, Type)]
pub(in crate::core) struct AppError<C, D> {
    /// Machine readable application boundary error code.
    ///
    /// 机器可读的应用边界错误码。
    code: C,
    /// Safe fallback message for display or logging.
    ///
    /// 用于展示或日志记录的安全兜底消息。
    message: String,
    /// Structured application boundary error details.
    ///
    /// 结构化应用边界错误细节。
    details: D,
}

impl<C, D> AppError<C, D> {
    /// Creates an application boundary error with structured details.
    ///
    /// 创建带结构化细节的应用边界错误。
    pub(in crate::core) fn new(code: C, message: impl Into<String>, details: D) -> Self {
        Self {
            code,
            message: message.into(),
            details,
        }
    }
}
