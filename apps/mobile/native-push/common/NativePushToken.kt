package ca.mimt.app.nativepush

/**
 * SDK-independent token contract for ADM/HMS adapters.
 * Never persist or log tokens here. The provider adapter owns acquisition.
 * Not registered in the application until the real SDK is integrated.
 */
internal object NativePushToken {
    fun validated(value: String?): String? {
        if (value == null || value.length !in 8..4096) return null
        return value.takeIf { token -> token.all { it.code in 0x21..0x7e } }
    }
}
