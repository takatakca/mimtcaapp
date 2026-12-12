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
    fun getStoredToken(promise: Promise) {
        promise.resolve(context.getSharedPreferences(MimtHmsMessageService.PREFS, android.content.Context.MODE_PRIVATE)
            .getString(MimtHmsMessageService.KEY_TOKEN, null))
    }

    @ReactMethod
    fun drainMessages(promise: Promise) {
        try {
            val prefs = context.getSharedPreferences(MimtHmsMessageService.PREFS, android.content.Context.MODE_PRIVATE)
            val raw = prefs.getString(MimtHmsMessageService.KEY_QUEUE, "{}") ?: "{}"
            prefs.edit().remove(MimtHmsMessageService.KEY_QUEUE).apply()
            promise.resolve(raw)
        } catch (_: Exception) {
            promise.resolve("{}")
        }
    }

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
