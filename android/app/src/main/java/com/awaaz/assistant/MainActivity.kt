package com.awaaz.assistant

import android.Manifest
import android.content.ActivityNotFoundException
import android.content.pm.PackageManager
import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.compose.setContent
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.Button
import androidx.compose.material3.Card
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberUpdatedState
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.unit.dp
import com.awaaz.assistant.domain.CallRequestParser
import com.awaaz.assistant.domain.AssistantSessionEvent
import com.awaaz.assistant.domain.AssistantSessionState
import com.awaaz.assistant.domain.reduceSessionState
import com.awaaz.assistant.domain.speechAnnouncementFor
import com.awaaz.assistant.platform.AndroidContactResolver
import com.awaaz.assistant.platform.AndroidDialerCallAction
import com.awaaz.assistant.platform.AndroidSpeechRecognitionClient
import com.awaaz.assistant.platform.AndroidTtsSpeaker
import com.awaaz.assistant.ui.theme.AwaazTheme

class MainActivity : ComponentActivity() {
    private var stopRecognition: (() -> Unit)? = null

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent { AwaazApp(onRecognitionStopBound = { stopRecognition = it }) }
    }

    override fun onStop() {
        stopRecognition?.invoke()
        stopRecognition = null
        super.onStop()
    }
}

@Composable
private fun AwaazApp(onRecognitionStopBound: ((() -> Unit) -> Unit)) {
    val context = LocalContext.current
    val parser = remember { CallRequestParser() }
    val contactResolver = remember(context) { AndroidContactResolver(context.applicationContext) }
    val callAction = remember(context) { AndroidDialerCallAction(context) }
    var state by remember { mutableStateOf<AssistantSessionState>(AssistantSessionState.Idle) }
    var command by remember { mutableStateOf("") }
    var pendingContactName by remember { mutableStateOf("") }
    var speechClient by remember { mutableStateOf<AndroidSpeechRecognitionClient?>(null) }
    var ttsAvailable by remember { mutableStateOf(false) }
    val ttsSpeaker = remember(context) { AndroidTtsSpeaker(context) { ttsAvailable = it } }
    val latestState by rememberUpdatedState(state)

    LaunchedEffect(state) {
        speechAnnouncementFor(state)?.let(ttsSpeaker::speakStatus)
    }

    fun resolveContacts() {
        state = reduceSessionState(state, AssistantSessionEvent.ProcessingStarted)
        state = try {
            reduceSessionState(state, AssistantSessionEvent.ContactsFound(contactResolver.findMatches(pendingContactName)))
        } catch (_: SecurityException) {
            reduceSessionState(state, AssistantSessionEvent.Failed("Contacts permission is unavailable. You can grant it in app settings and retry."))
        } catch (_: Exception) {
            reduceSessionState(state, AssistantSessionEvent.Failed("Contacts could not be read. Nothing was dialed."))
        }
    }

    val contactsPermission = rememberLauncherForActivityResult(ActivityResultContracts.RequestPermission()) { granted ->
        if (granted) resolveContacts()
        else state = reduceSessionState(state, AssistantSessionEvent.Failed("Contacts permission was denied. Nothing was dialed."))
    }
    val microphonePermission = rememberLauncherForActivityResult(ActivityResultContracts.RequestPermission()) { granted ->
        if (!granted) {
            state = reduceSessionState(state, AssistantSessionEvent.Failed("Microphone permission was denied. You can still enter a call request below."))
        } else {
            startVoiceRecognition(
                context = context,
                setClient = { speechClient = it },
                onStopBound = onRecognitionStopBound,
                onStopTts = ttsSpeaker::stop,
                onTranscript = { command = it },
                onState = { state = it },
            )
        }
    }

    DisposableEffect(Unit) {
        onRecognitionStopBound {
            speechClient?.cancel()
            ttsSpeaker.stop()
            state = reduceSessionState(latestState, AssistantSessionEvent.CaptureStopped)
        }
        onDispose {
            speechClient?.cancel()
            ttsSpeaker.close()
        }
    }

    AwaazTheme {
        Surface(modifier = Modifier.fillMaxSize(), color = MaterialTheme.colorScheme.background) {
            Column(
                modifier = Modifier.fillMaxSize().verticalScroll(rememberScrollState()).padding(24.dp),
                verticalArrangement = Arrangement.spacedBy(16.dp),
            ) {
                Text("Awaaz", style = MaterialTheme.typography.headlineLarge)
                Text("A foreground assistant foundation", style = MaterialTheme.typography.titleMedium)

                Card(Modifier.fillMaxWidth()) {
                    Column(Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
                        Text("Session", style = MaterialTheme.typography.titleMedium)
                        Text(stateLabel(state))
                        Text("Voice input requests Hindi (India). Language support varies by device and recognizer. On-device recognition is preferred when available; otherwise the Android provider may process audio remotely. Awaaz does not store recordings. Use typed input if you do not want to send audio to a provider.")
                        Text(if (ttsAvailable) "Optional spoken status is available through an offline English voice." else "Spoken status unavailable; status and error text remain visible on screen.")
                        if (state is AssistantSessionState.Listening) {
                            Text("Speech recognition is active. Review the transcript before processing it.")
                            OutlinedButton(onClick = {
                                speechClient?.cancel()
                                speechClient = null
                                onRecognitionStopBound {}
                                state = reduceSessionState(state, AssistantSessionEvent.CaptureStopped)
                            }) { Text("Cancel voice input") }
                        } else {
                            Button(onClick = {
                                if (context.checkSelfPermission(Manifest.permission.RECORD_AUDIO) == PackageManager.PERMISSION_GRANTED) {
                                    startVoiceRecognition(context, { speechClient = it }, onRecognitionStopBound, ttsSpeaker::stop, { command = it }, { state = it })
                                } else {
                                    microphonePermission.launch(Manifest.permission.RECORD_AUDIO)
                                }
                            }) { Text("Start voice input") }
                        }
                    }
                }

                Text("Call request", style = MaterialTheme.typography.titleMedium)
                Text("Review or edit the speech transcript here, or type a call request.")
                OutlinedTextField(
                    value = command,
                    onValueChange = { command = it.take(200) },
                    modifier = Modifier.fillMaxWidth(),
                    label = { Text("Example: Betu ko call kar do") },
                    singleLine = true,
                )
                Button(onClick = {
                    state = reduceSessionState(state, AssistantSessionEvent.ProcessingStarted)
                    val request = parser.parse(command)
                    if (request == null) {
                        state = reduceSessionState(state, AssistantSessionEvent.Failed("I couldn't identify a supported call request. Try “Betu ko call kar do”."))
                    } else {
                        pendingContactName = request.contactName
                        if (context.checkSelfPermission(Manifest.permission.READ_CONTACTS) == PackageManager.PERMISSION_GRANTED) {
                            resolveContacts()
                        } else {
                            state = reduceSessionState(state, AssistantSessionEvent.ContactsPermissionRequired)
                            contactsPermission.launch(Manifest.permission.READ_CONTACTS)
                        }
                    }
                }) { Text("Understand call request") }

                when (val current = state) {
                    is AssistantSessionState.ChoosingContact -> {
                        Text("Which contact did you mean?")
                        Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
                            current.matches.forEach { contact ->
                                OutlinedButton(onClick = { state = reduceSessionState(state, AssistantSessionEvent.ContactSelected(contact)) }) {
                                    Text("${contact.displayName} • ${contact.phoneNumber}")
                                }
                            }
                        }
                    }
                    is AssistantSessionState.Confirmation -> {
                        Card(Modifier.fillMaxWidth()) {
                            Column(Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
                                Text("Confirm call handoff", style = MaterialTheme.typography.titleMedium)
                                Text("Open the dialer for ${current.contact.displayName} at ${current.contact.phoneNumber}?")
                                Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                                    Button(onClick = {
                                        try {
                                            callAction.openDialer(current.contact)
                                            state = reduceSessionState(state, AssistantSessionEvent.DialerOpened(current.contact))
                                        } catch (_: ActivityNotFoundException) {
                                            state = reduceSessionState(state, AssistantSessionEvent.Failed("No dialer app is available. Nothing was called."))
                                        } catch (_: Exception) {
                                            state = reduceSessionState(state, AssistantSessionEvent.Failed("Could not open the dialer. Nothing was called."))
                                        }
                                    }) { Text("Open dialer") }
                                    OutlinedButton(onClick = { state = reduceSessionState(state, AssistantSessionEvent.Cancelled) }) { Text("Cancel") }
                                }
                            }
                        }
                    }
                    is AssistantSessionState.Message -> Text(current.text, color = if (current.isError) MaterialTheme.colorScheme.error else MaterialTheme.colorScheme.primary)
                    else -> Unit
                }
                Spacer(Modifier.height(4.dp))
                Text("No wake word is implemented. Voice input starts only when you tap this button while the app is open.", style = MaterialTheme.typography.bodySmall)
            }
        }
    }
}

private fun startVoiceRecognition(
    context: android.content.Context,
    setClient: (AndroidSpeechRecognitionClient?) -> Unit,
    onStopBound: ((() -> Unit) -> Unit),
    onStopTts: () -> Unit,
    onTranscript: (String) -> Unit,
    onState: (AssistantSessionState) -> Unit,
) {
    val client = AndroidSpeechRecognitionClient(
        context = context,
        onListening = { onState(reduceSessionState(AssistantSessionState.Idle, AssistantSessionEvent.CaptureStarted)) },
        onTranscript = { transcript ->
            onTranscript(transcript)
            onState(reduceSessionState(AssistantSessionState.Processing, AssistantSessionEvent.Notice("Speech recognized. Review the text, then choose Understand call request.")))
            onStopBound {}
            setClient(null)
        },
        onFailure = { message ->
            onState(reduceSessionState(AssistantSessionState.Idle, AssistantSessionEvent.Failed(message)))
            onStopBound {}
            setClient(null)
        },
    )
    setClient(client)
    if (client.start()) {
        onState(reduceSessionState(AssistantSessionState.Idle, AssistantSessionEvent.CaptureStarted))
        onStopBound {
            client.cancel()
            onStopTts()
            onState(reduceSessionState(AssistantSessionState.Listening, AssistantSessionEvent.CaptureStopped))
            onStopBound {}
        }
    } else {
        setClient(null)
    }
}

private fun stateLabel(state: AssistantSessionState): String = when (state) {
    AssistantSessionState.Idle -> "Idle"
    AssistantSessionState.Listening -> "Listening (Android speech recognition)"
    AssistantSessionState.Processing -> "Processing"
    AssistantSessionState.AwaitingContactPermission -> "Waiting for contacts permission"
    is AssistantSessionState.ChoosingContact -> "Choose a matching contact"
    is AssistantSessionState.Confirmation -> "Confirmation required"
    is AssistantSessionState.Message -> if (state.isError) "Needs attention" else "Ready"
}
