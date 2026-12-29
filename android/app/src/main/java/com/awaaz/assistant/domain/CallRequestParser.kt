package com.awaaz.assistant.domain

/** Deliberately narrow parser. This is not speech recognition or a general language model. */
class CallRequestParser {
    private val patterns = listOf(
        Regex("^\\s*(?:please\\s+)?call\\s+(.+?)\\s*$", RegexOption.IGNORE_CASE),
        Regex("^\\s*(.+?)\\s+ko\\s+call\\s+(?:kar\\s+do|lagao|karo)\\s*$", RegexOption.IGNORE_CASE),
        Regex("^\\s*(?:call\\s+)?(.+?)\\s+ko\\s+phone\\s+kar\\s+do\\s*$", RegexOption.IGNORE_CASE),
        Regex("^\\s*(.+?)\\s+को\\s+(?:कॉल|फोन)\\s+(?:कर\\s+दो|लगाओ|लगा\\s+दो|करो|मिला\\s+दो)\\s*$"),
    )

    fun parse(text: String): CallRequest? {
        val cleaned = text.trim().takeIf { it.isNotEmpty() && it.length <= MAX_INPUT_LENGTH } ?: return null
        val name = patterns.firstNotNullOfOrNull { it.matchEntire(cleaned)?.groupValues?.get(1) }
            ?.trim()
            ?.trim('.', ',', '!', '?')
            ?.takeIf { it.isNotBlank() && it.length <= MAX_CONTACT_NAME_LENGTH }
            ?: return null
        return CallRequest(contactName = name)
    }

    private companion object {
        const val MAX_INPUT_LENGTH = 200
        const val MAX_CONTACT_NAME_LENGTH = 80
    }
}

data class CallRequest(val contactName: String)

data class ContactMatch(val displayName: String, val phoneNumber: String)

interface ContactResolver {
    fun findMatches(name: String): List<ContactMatch>
}

interface CallAction {
    /** Handoffs to the system dialer; the app does not place a call directly. */
    fun openDialer(contact: ContactMatch)
}
