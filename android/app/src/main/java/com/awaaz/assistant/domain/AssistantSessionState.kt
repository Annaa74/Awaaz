package com.awaaz.assistant.domain

sealed interface AssistantSessionState {
    data object Idle : AssistantSessionState
    data object Listening : AssistantSessionState
    data object Processing : AssistantSessionState
    data object AwaitingContactPermission : AssistantSessionState
    data class ChoosingContact(val matches: List<ContactMatch>) : AssistantSessionState
    data class Confirmation(val contact: ContactMatch) : AssistantSessionState
    data class Message(
        val text: String,
        val isError: Boolean = false,
        val announcement: String? = null,
    ) : AssistantSessionState
}

sealed interface AssistantSessionEvent {
    data object CaptureStarted : AssistantSessionEvent
    data object CaptureStopped : AssistantSessionEvent
    data object ProcessingStarted : AssistantSessionEvent
    data object ContactsPermissionRequired : AssistantSessionEvent
    data class ContactsFound(val matches: List<ContactMatch>) : AssistantSessionEvent
    data class ContactSelected(val contact: ContactMatch) : AssistantSessionEvent
    data class DialerOpened(val contact: ContactMatch) : AssistantSessionEvent
    data class Notice(val message: String) : AssistantSessionEvent
    data object Cancelled : AssistantSessionEvent
    data class Failed(val message: String) : AssistantSessionEvent
}

/** Pure, deterministic transitions for the visible foreground interaction. */
fun reduceSessionState(
    current: AssistantSessionState,
    event: AssistantSessionEvent,
): AssistantSessionState = when (event) {
    AssistantSessionEvent.CaptureStarted -> AssistantSessionState.Listening
    AssistantSessionEvent.CaptureStopped -> if (current == AssistantSessionState.Listening) AssistantSessionState.Idle else current
    AssistantSessionEvent.ProcessingStarted -> AssistantSessionState.Processing
    AssistantSessionEvent.ContactsPermissionRequired -> AssistantSessionState.AwaitingContactPermission
    is AssistantSessionEvent.ContactsFound -> when (event.matches.size) {
        0 -> AssistantSessionState.Message(
            text = "No matching contact with a phone number was found. Nothing was dialed.",
            isError = true,
            announcement = "No matching contact was found. Nothing was dialed.",
        )
        1 -> AssistantSessionState.Confirmation(event.matches.single())
        else -> AssistantSessionState.ChoosingContact(event.matches)
    }
    is AssistantSessionEvent.ContactSelected -> AssistantSessionState.Confirmation(event.contact)
    is AssistantSessionEvent.DialerOpened -> AssistantSessionState.Message(
        text = "Dialer opened for ${event.contact.displayName}. The call has not been placed; confirm it in the dialer.",
        announcement = "Dialer opened. The call has not been placed; confirm it in the dialer.",
    )
    is AssistantSessionEvent.Notice -> AssistantSessionState.Message(
        text = event.message,
        announcement = "Speech recognized. Review the transcript before continuing.",
    )
    AssistantSessionEvent.Cancelled -> AssistantSessionState.Idle
    is AssistantSessionEvent.Failed -> AssistantSessionState.Message(
        text = event.message,
        isError = true,
        announcement = "There was a problem. See the message on screen.",
    )
}
