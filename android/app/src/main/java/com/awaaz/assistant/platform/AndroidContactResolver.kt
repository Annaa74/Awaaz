package com.awaaz.assistant.platform

import android.content.Context
import android.provider.ContactsContract
import com.awaaz.assistant.domain.ContactMatch
import com.awaaz.assistant.domain.ContactResolver
import java.util.Locale

class AndroidContactResolver(context: Context) : ContactResolver {
    private val resolver = context.contentResolver

    override fun findMatches(name: String): List<ContactMatch> {
        val needle = normalize(name)
        if (needle.isBlank()) return emptyList()

        val matches = linkedMapOf<String, ContactMatch>()
        val projection = arrayOf(
            ContactsContract.Contacts.DISPLAY_NAME,
            ContactsContract.CommonDataKinds.Phone.NUMBER,
        )
        resolver.query(
            ContactsContract.CommonDataKinds.Phone.CONTENT_URI,
            projection,
            null,
            null,
            "${ContactsContract.Contacts.DISPLAY_NAME} COLLATE NOCASE ASC",
        )?.use { cursor ->
            val nameIndex = cursor.getColumnIndex(ContactsContract.Contacts.DISPLAY_NAME)
            val numberIndex = cursor.getColumnIndex(ContactsContract.CommonDataKinds.Phone.NUMBER)
            if (nameIndex < 0 || numberIndex < 0) return emptyList()

            while (cursor.moveToNext()) {
                val displayName = cursor.getString(nameIndex)?.trim().orEmpty()
                val phoneNumber = cursor.getString(numberIndex)?.trim().orEmpty()
                if (displayName.isNotBlank() && phoneNumber.isNotBlank() && normalize(displayName).contains(needle)) {
                    matches.putIfAbsent("${normalize(displayName)}|$phoneNumber", ContactMatch(displayName, phoneNumber))
                }
            }
        }
        return matches.values.take(MAX_RESULTS)
    }

    private fun normalize(value: String): String = value
        .lowercase(Locale.ROOT)
        .replace(Regex("[^\\p{L}\\p{N}]+"), " ")
        .trim()

    private companion object {
        const val MAX_RESULTS = 10
    }
}
