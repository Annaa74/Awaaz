package com.awaaz.assistant.domain

/** Only final status/error states are eligible; prompts and personal contact data remain visual. */
fun speechAnnouncementFor(state: AssistantSessionState): String? =
    (state as? AssistantSessionState.Message)?.announcement

fun shouldSpeakAnnouncement(text: String?, hasOfflineEnglishVoice: Boolean): Boolean =
    hasOfflineEnglishVoice && !text.isNullOrBlank()
