package com.awaaz.assistant.domain

import org.junit.Assert.assertEquals
import org.junit.Assert.assertNull
import org.junit.Test

class CallRequestParserTest {
    private val parser = CallRequestParser()

    @Test fun parsesHindiHinglishCallRequest() {
        assertEquals(CallRequest("Betu"), parser.parse("Betu ko call kar do"))
    }

    @Test fun parsesDevanagariCallRequest() {
        assertEquals(CallRequest("बेटू"), parser.parse("बेटू को कॉल कर दो"))
        assertEquals(CallRequest("माँ"), parser.parse("माँ को फोन लगा दो"))
    }

    @Test fun parsesEnglishCallRequest() {
        assertEquals(CallRequest("Mom"), parser.parse("Please call Mom"))
    }

    @Test fun rejectsUnsupportedAndOversizedInput() {
        assertNull(parser.parse("send a message to Betu"))
        assertNull(parser.parse("x".repeat(201)))
    }
}
