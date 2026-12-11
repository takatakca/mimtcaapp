package ca.mimt.app.nativepush

import com.facebook.react.bridge.Promise
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactContextBaseJavaModule
import com.facebook.react.bridge.ReactMethod
import com.huawei.hms.aaid.HmsInstanceId
import com.huawei.agconnect.config.AGConnectServicesConfig

// Staged adapter; requires real SDK and package registration before use.
class MimtHmsPush(private val context: ReactApplicationContext) : ReactContextBaseJavaModule(context) {
    override fun getName() = "MimtHmsPush"
    @ReactMethod
    fun getToken(promise: Promise) {
        Thread {
            try {
                val appId = AGConnectServicesConfig.fromContext(context).getString("client/app_id")
                val token = if (appId.isNullOrBlank()) null else HmsInstanceId.getInstance(context).getToken(appId, "HCM")
                promise.resolve(NativePushToken.validated(token))
            } catch (_: Exception) {
                promise.resolve(null)
            }
        }.start()
    }
}
