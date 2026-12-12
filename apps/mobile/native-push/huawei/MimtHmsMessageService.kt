package ca.mimt.app.nativepush

import com.huawei.hms.push.HmsMessageService
import com.huawei.hms.push.RemoteMessage
import org.json.JSONObject

/**
 * Native background entry point. Persists token and data messages while the JS runtime is stopped.
 * No notification content is logged; the application decides how to surface queued events.
 */
class MimtHmsMessageService : HmsMessageService() {
    override fun onNewToken(token: String) {
        getSharedPreferences(PREFS, MODE_PRIVATE).edit()
            .putString(KEY_TOKEN, NativePushToken.validated(token))
            .apply()
    }

    override fun onMessageReceived(message: RemoteMessage) {
        val data = JSONObject()
        message.dataOfMap.forEach { (key, value) -> data.put(key, value) }
        val prefs = getSharedPreferences(PREFS, MODE_PRIVATE)
        val queue = try { JSONObject(prefs.getString(KEY_QUEUE, "{}") ?: "{}") } catch (_: Exception) { JSONObject() }
        queue.put(System.currentTimeMillis().toString(), data)
        prefs.edit().putString(KEY_QUEUE, queue.toString()).apply()
    }

    companion object {
        const val PREFS = "mimt_hms_push"
        const val KEY_TOKEN = "token"
        const val KEY_QUEUE = "queue"
    }
}
