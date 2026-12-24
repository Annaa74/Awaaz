package com.awaaz.assistant

import android.Manifest
import androidx.compose.ui.test.assertIsDisplayed
import androidx.compose.ui.test.junit4.createAndroidComposeRule
import androidx.compose.ui.test.onNodeWithText
import androidx.compose.ui.test.performClick
import androidx.compose.ui.test.performTextInput
import androidx.test.ext.junit.runners.AndroidJUnit4
import androidx.test.rule.GrantPermissionRule
import org.junit.Rule
import org.junit.Test
import org.junit.runner.RunWith

@RunWith(AndroidJUnit4::class)
class AwaazUiTest {
    @get:Rule(order = 0)
    val contactsPermission: GrantPermissionRule = GrantPermissionRule.grant(Manifest.permission.READ_CONTACTS)

    @get:Rule(order = 1)
    val compose = createAndroidComposeRule<MainActivity>()

    @Test fun initialScreenExplainsForegroundAndNotImplementedCapabilities() {
        compose.onNodeWithText("Awaaz").assertIsDisplayed()
        compose.onNodeWithText("Start voice input").assertIsDisplayed()
        compose.onNodeWithText("Voice input requests Hindi (India). Language support varies by device and recognizer.", substring = true)
            .assertIsDisplayed()
        compose.onNodeWithText("On-device recognition is preferred when available; otherwise the Android provider may process audio remotely.", substring = true)
            .assertIsDisplayed()
        compose.onNodeWithText("No wake word or spoken response is implemented. Voice input is started only by you in this foreground screen.")
            .assertExists()
    }

    @Test fun unsupportedTypedCommandShowsRecoveryMessage() {
        compose.onNodeWithText("Example: Betu ko call kar do").performTextInput("send a message to Betu")
        compose.onNodeWithText("Understand call request").performClick()
        compose.onNodeWithText("I couldn't identify a supported call request. Try “Betu ko call kar do”.").assertIsDisplayed()
    }

    @Test fun supportedTypedCommandWithNoMatchDoesNotClaimAction() {
        compose.onNodeWithText("Example: Betu ko call kar do").performTextInput("AwaazNoSuchContactXYZ ko call kar do")
        compose.onNodeWithText("Understand call request").performClick()
        compose.onNodeWithText("No matching contact with a phone number was found. Nothing was dialed.").assertIsDisplayed()
    }
}
