package ca.mimt.app.nativepush

fun main() {
    check(NativePushToken.validated(null) == null)
    check(NativePushToken.validated("1234567") == null)
    check(NativePushToken.validated("12345678") == "12345678")
    check(NativePushToken.validated("1234567 ") == null)
    check(NativePushToken.validated("1234567é") == null)
    check(NativePushToken.validated("a".repeat(4096)) != null)
    check(NativePushToken.validated("a".repeat(4097)) == null)
}
