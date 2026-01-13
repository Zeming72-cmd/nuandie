import { useState, useEffect } from 'react'

/**
 * Hook to detect if the device is likely a mobile device
 * Based on user agent and screen width
 */
export function useDeviceType() {
    const [isMobile, setIsMobile] = useState(false)

    useEffect(() => {
        const checkDevice = () => {
            const userAgent = navigator.userAgent || navigator.vendor || (window as any).opera
            const mobileRegex = /android|avantgo|blackberry|blazer|compal|elaine|fennec|hiptop|iemobile|ip(hone|od)|iris|kindle|lge |maemo|midp|mmp|mobile|o2|opera m(ob|in)i|palm( os)?|pda|plucker|pocket|psp|smartphone|symbian|treo|up\.(browser|link)|vodafone|wap|windows ce|xda|xiino/i

            // Check if mobile by UA or screen width
            const isMobileUA = mobileRegex.test(userAgent)
            const isSmallScreen = window.innerWidth < 768

            setIsMobile(isMobileUA || isSmallScreen)
        }

        checkDevice()
        window.addEventListener('resize', checkDevice)
        return () => window.removeEventListener('resize', checkDevice)
    }, [])

    return isMobile
}

/**
 * Hook to get keyboard height on mobile devices
 * Listens to Visual Viewport resize events
 */
export function useKeyboardHeight() {
    const [keyboardHeight, setKeyboardHeight] = useState(0)

    useEffect(() => {
        if (!window.visualViewport) return

        const handleResize = () => {
            const viewportHeight = window.visualViewport?.height || window.innerHeight
            const windowHeight = window.innerHeight

            // If viewport is significantly smaller than window, assume keyboard is open
            // We use a threshold of 150px to avoid false positives from browser bars
            const diff = windowHeight - viewportHeight
            setKeyboardHeight(diff > 150 ? diff : 0)
        }

        window.visualViewport.addEventListener('resize', handleResize)
        handleResize() // Initial check

        return () => {
            window.visualViewport?.removeEventListener('resize', handleResize)
        }
    }, [])

    return keyboardHeight
}

/**
 * Hook to get Safe Area Insets (Top/Bottom)
 * Uses CSS variables set by the SafeAreaProvider or browser env()
 * Returns numeric values in pixels
 */
export function useSafeArea() {
    // Default safe areas (e.g. for desktop or non-notch phones)
    const [insets, setInsets] = useState({ top: 0, bottom: 0 })

    useEffect(() => {
        // Function to read CSS variable or env()
        const updateInsets = () => {
            // Create a temporary element to read the env values if computed style fails on root directly
            // Or simply rely on the fact that we will set specific CSS vars in root

            // For now, we return 0 as defaults. 
            // In a real Capacitor app, we might use the SafeArea plugin to get exact numbers.
            // But for UI layout, usually `env(safe-area-inset-*)` in CSS is enough.
            // This hook is useful if we need Javascript numbers for calculations (like height).

            const root = document.documentElement
            const computedStyle = getComputedStyle(root)

            // Note: In pure browser, env() might return 0px unless simulated.
            // We can try to parse variables if we set them in global CSS.
        }

        // Listener for orientation change which might change safe area
        window.addEventListener('resize', updateInsets)
        return () => window.removeEventListener('resize', updateInsets)
    }, [])

    return insets
}
