package com.awaaz.assistant.domain

import org.junit.Assert.assertEquals
import org.junit.Assert.assertTrue
import org.junit.Test

class AssistantSessionStateTest {
    @Test fun captureStartsAndStopsOnlyInForegroundSession() {
        val listening = reduceSessionState(AssistantSessionState.Idle, AssistantSessionEvent.CaptureStarted)
        assertEquals(AssistantSessionState.Listening, listening)
        assertEquals(AssistantSessionState.Idle, reduceSessionState(listening, AssistantSessionEvent.CaptureStopped))
        assertEquals(AssistantSessionState.Processing, reduceSessionState(AssistantSessionState.Processing, AssistantSessionEvent.CaptureStopped))
    }

    @Test fun contactResultsRequireChoiceOrConfirmation() {
        val one = ContactMatch("Betu", "+911234567890")
        val two = ContactMatch("Betu Sharma", "+911234567891")
        assertEquals(
            AssistantSessionState.Message(
                text = "No matching contact with a phone number was found. Nothing was dialed.",
                isError = true,
                announcement = "No matching contact was found. Nothing was dialed.",
            ),
            reduceSessionState(AssistantSessionState.Processing, AssistantSessionEvent.ContactsFound(emptyList())),
        )
        assertEquals(
            AssistantSessionState.Confirmation(one),
            reduceSessionState(AssistantSessionState.Processing, AssistantSessionEvent.ContactsFound(listOf(one))),
        )
        val ambiguous = reduceSessionState(AssistantSessionState.Processing, AssistantSessionEvent.ContactsFound(listOf(one, two)))
        assertTrue(ambiguous is AssistantSessionState.ChoosingContact)
        assertEquals(listOf(one, two), (ambiguous as AssistantSessionState.ChoosingContact).matches)
        assertEquals(
            AssistantSessionState.Confirmation(two),
            reduceSessionState(ambiguous, AssistantSessionEvent.ContactSelected(two)),
        )
    }

    @Test fun cancellationAndDialerHandoffNeverClaimCallCompletion() {
        val contact = ContactMatch("Betu", "+911234567890")
        assertEquals(AssistantSessionState.Idle, reduceSessionState(AssistantSessionState.Confirmation(contact), AssistantSessionEvent.Cancelled))
        val result = reduceSessionState(AssistantSessionState.Confirmation(contact), AssistantSessionEvent.DialerOpened(contact))
        assertTrue(result is AssistantSessionState.Message)
        assertTrue((result as AssistantSessionState.Message).text.contains("call has not been placed"))
        assertEquals(
            AssistantSessionState.Message(
                text = "Speech recognized. Review transcript.",
                announcement = "Speech recognized. Review the transcript before continuing.",
            ),
            reduceSessionState(AssistantSessionState.Processing, AssistantSessionEvent.Notice("Speech recognized. Review transcript.")),
        )
    }

    @Test fun speechPolicySpeaksOnlySafeAnnouncementsWithSupportedOfflineVoice() {
        val contact = ContactMatch("Private Contact", "+15551234567")
        val confirmation = AssistantSessionState.Confirmation(contact)
        assertEquals(null, speechAnnouncementFor(confirmation))

        val handoff = reduceSessionState(confirmation, AssistantSessionEvent.DialerOpened(contact))
        val announcement = speechAnnouncementFor(handoff)
        assertTrue(announcement?.contains("Private Contact") == false)
        assertTrue(announcement?.contains("+15551234567") == false)
        assertEquals(true, shouldSpeakAnnouncement(announcement, hasOfflineEnglishVoice = true))
        assertEquals(false, shouldSpeakAnnouncement(announcement, hasOfflineEnglishVoice = false))
        assertEquals(false, shouldSpeakAnnouncement(null, hasOfflineEnglishVoice = true))

        val error = reduceSessionState(AssistantSessionState.Idle, AssistantSessionEvent.Failed("Private Contact could not be resolved"))
        assertEquals("There was a problem. See the message on screen.", speechAnnouncementFor(error))
    }
}
