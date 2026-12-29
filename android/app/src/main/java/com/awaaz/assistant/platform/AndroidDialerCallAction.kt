package com.awaaz.assistant.platform

import android.content.Context
import android.content.Intent
import android.net.Uri
import com.awaaz.assistant.domain.CallAction
import com.awaaz.assistant.domain.ContactMatch

class AndroidDialerCallAction(private val context: Context) : CallAction {
    override fun openDialer(contact: ContactMatch) {
        val intent = Intent(Intent.ACTION_DIAL, Uri.fromParts("tel", contact.phoneNumber, null))
            .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
        context.startActivity(intent)
    }
}
