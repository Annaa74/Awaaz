package com.awaaz.assistant.platform

import android.content.Context
import android.os.Handler
import android.os.Looper
import android.speech.tts.TextToSpeech
import android.speech.tts.Voice
import com.awaaz.assistant.domain.shouldSpeakAnnouncement
import java.util.Locale

/** Speaks only supplied status text when an installed offline English voice is available. */
class AndroidTtsSpeaker(
    context: Context,
    private val onAvailabilityChanged: (Boolean) -> Unit,
) : AutoCloseable {
    private var engine: TextToSpeech? = null
    private var selectedVoice: Voice? = null
    private var closed = false
    private val mainHandler = Handler(Looper.getMainLooper())

    init {
        engine = TextToSpeech(context.applicationContext) { status ->
            mainHandler.post {
                if (closed) return@post
                val tts = engine
                val voice = if (status == TextToSpeech.SUCCESS) {
                    tts?.voices
                        ?.asSequence()
                        ?.filter { it.locale.language == Locale.ENGLISH.language && !it.isNetworkConnectionRequired }
                        ?.maxByOrNull { it.quality }
                } else {
                    null
                }
                selectedVoice = voice
                if (voice != null) tts?.voice = voice
                onAvailabilityChanged(voice != null)
            }
        }
    }

    fun speakStatus(text: String) {
        val tts = engine ?: return
        val voice = selectedVoice ?: return
        if (closed || !shouldSpeakAnnouncement(text, hasOfflineEnglishVoice = voice != null)) return
        tts.voice = voice
        val result = tts.speak(text, TextToSpeech.QUEUE_FLUSH, null, STATUS_UTTERANCE_ID)
        if (result == TextToSpeech.ERROR) {
            selectedVoice = null
            onAvailabilityChanged(false)
        }
    }

    fun stop() {
        runCatching { engine?.stop() }
    }

    override fun close() {
        if (closed) return
        closed = true
        stop()
        runCatching { engine?.shutdown() }
        engine = null
        selectedVoice = null
    }

    private companion object {
        const val STATUS_UTTERANCE_ID = "awaaz-status"
    }
}
