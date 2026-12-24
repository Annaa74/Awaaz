package com.awaaz.assistant.ui.theme

import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.ui.graphics.Color

private val AwaazColors = lightColorScheme(
    primary = Color(0xFF42657B),
    onPrimary = Color(0xFFFFFFFF),
    secondary = Color(0xFF8DB6D9),
    onSecondary = Color(0xFF18394D),
    tertiary = Color(0xFFF28B45),
    onTertiary = Color(0xFF40200A),
    background = Color(0xFFFFF9F1),
    onBackground = Color(0xFF242B30),
    surface = Color(0xFFFFF9F1),
    onSurface = Color(0xFF242B30),
    surfaceVariant = Color(0xFFEAF2F7),
    onSurfaceVariant = Color(0xFF3B515F),
    error = Color(0xFFB3261E),
    onError = Color(0xFFFFFFFF),
)

@Composable
fun AwaazTheme(content: @Composable () -> Unit) {
    MaterialTheme(
        colorScheme = AwaazColors,
        content = content,
    )
}
