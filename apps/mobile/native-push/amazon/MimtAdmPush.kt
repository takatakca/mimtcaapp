package ca.mimt.app.nativepush

import com.amazon.device.messaging.ADM
import com.facebook.react.bridge.Promise
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactContextBaseJavaModule
import com.facebook.react.bridge.ReactMethod

// Staged adapter. First registration is asynchronous; callback service remains required.
class MimtAdmPush(private val context: ReactApplicationContext) : ReactContextBaseJavaModule(context) {
    override fun getName() = "MimtAdmPush"
    @ReactMethod
    fun getToken(promise: Promise) {
        try {
            val adm = ADM(context)
            val token = NativePushToken.validated(adm.registrationId)
            if (token == null) adm.startRegister()
            promise.resolve(token)
        } catch (_: Exception) {
            promise.resolve(null)
        } catch (_: LinkageError) {
            promise.resolve(null)
        }
    }
}
