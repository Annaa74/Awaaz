package com.awaaz.assistant.platform

import android.content.Context
import android.content.Intent
import android.os.Build
import android.speech.RecognitionListener
import android.speech.RecognizerIntent
import android.speech.SpeechRecognizer

/** One explicit, foreground recognition request. The platform service may process audio remotely. */
class AndroidSpeechRecognitionClient(
    context: Context,
    private val onListening: () -> Unit,
    private val onTranscript: (String) -> Unit,
    private val onFailure: (String) -> Unit,
) {
    private val appContext = context.applicationContext
    private var recognizer: SpeechRecognizer? = null
    private var terminal = false

    fun start(): Boolean {
        if (!SpeechRecognizer.isRecognitionAvailable(appContext)) {
            onFailure("Android speech recognition is unavailable. You can enter the request below.")
            return false
        }
        return try {
            val instance = if (
                Build.VERSION.SDK_INT >= Build.VERSION_CODES.S &&
                SpeechRecognizer.isOnDeviceRecognitionAvailable(appContext)
            ) {
                SpeechRecognizer.createOnDeviceSpeechRecognizer(appContext)
            } else {
                SpeechRecognizer.createSpeechRecognizer(appContext)
            }
            recognizer = instance
            instance.setRecognitionListener(listener())
            val request = Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH).apply {
                putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL, RecognizerIntent.LANGUAGE_MODEL_FREE_FORM)
                putExtra(RecognizerIntent.EXTRA_LANGUAGE, "hi-IN")
                putExtra(RecognizerIntent.EXTRA_LANGUAGE_PREFERENCE, "hi-IN")
                putExtra(RecognizerIntent.EXTRA_MAX_RESULTS, 3)
                putExtra(RecognizerIntent.EXTRA_PARTIAL_RESULTS, false)
            }
            instance.startListening(request)
            true
        } catch (_: SecurityException) {
            onFailure("Microphone permission is required. You can enter the request below.")
            destroy()
            false
        } catch (_: Exception) {
            onFailure("Could not start Android speech recognition. You can enter the request below.")
            destroy()
            false
        }
    }

    fun cancel() {
        if (!terminal) {
            terminal = true
            runCatching { recognizer?.cancel() }
        }
        destroy()
    }

    private fun listener() = object : RecognitionListener {
        override fun onReadyForSpeech(params: android.os.Bundle?) = onListening()
        override fun onBeginningOfSpeech() = Unit
        override fun onRmsChanged(rmsdB: Float) = Unit
        override fun onBufferReceived(buffer: ByteArray?) = Unit
        override fun onEndOfSpeech() = Unit
        override fun onError(error: Int) {
            if (terminal) return
            terminal = true
            onFailure(errorMessage(error))
            destroy()
        }

        override fun onResults(results: android.os.Bundle?) {
            if (terminal) return
            terminal = true
            val transcript = results?.getStringArrayList(SpeechRecognizer.RESULTS_RECOGNITION)
                ?.firstOrNull()
                ?.trim()
            if (transcript.isNullOrBlank()) {
                onFailure("No speech was recognized. You can enter the request below.")
            } else {
                onTranscript(transcript)
            }
            destroy()
        }

        override fun onPartialResults(partialResults: android.os.Bundle?) = Unit
        override fun onEvent(eventType: Int, params: android.os.Bundle?) = Unit
    }

    private fun errorMessage(code: Int): String = when (code) {
        SpeechRecognizer.ERROR_NO_MATCH -> "No speech was recognized. You can retry or enter the request below."
        SpeechRecognizer.ERROR_SPEECH_TIMEOUT -> "No speech was heard. You can retry or enter the request below."
        SpeechRecognizer.ERROR_NETWORK,
        SpeechRecognizer.ERROR_NETWORK_TIMEOUT -> "Speech recognition could not reach its service. You can enter the request below."
        SpeechRecognizer.ERROR_INSUFFICIENT_PERMISSIONS -> "Microphone permission is required. You can enter the request below."
        else -> "Speech recognition failed. You can retry or enter the request below."
    }

    private fun destroy() {
        val old = recognizer
        recognizer = null
        runCatching { old?.destroy() }
    }
}
