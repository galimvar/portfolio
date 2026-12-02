/**
 * The lute's sound, synthesized with the Web Audio API: no audio file to download.
 * Off by default; the visitor turns it on with a button.
 */

let context = null

/**
 * Creates the audio context. Browsers only let a page make sound after a gesture of the
 * visitor: call this from the click that turns the sound on.
 */
export function unlockSound() {
	const AudioContextClass = window.AudioContext ?? window.webkitAudioContext
	// No Web Audio (an old browser, or jsdom): the game is played without sound
	if (!AudioContextClass) return
	context ??= new AudioContextClass()
	if (context.state === 'suspended') context.resume()
}

/** Plucks a string: a short note that fades out, like a plucked string */
export function pluck(frequency) {
	if (!context) return
	const now = context.currentTime
	const oscillator = context.createOscillator()
	const gain = context.createGain()
	oscillator.type = 'triangle'
	oscillator.frequency.value = frequency
	// A fast attack, then a long fade: exponential ramps cannot reach 0, hence 0.0001
	gain.gain.setValueAtTime(0.0001, now)
	gain.gain.exponentialRampToValueAtTime(0.3, now + 0.01)
	gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.2)
	oscillator.connect(gain).connect(context.destination)
	oscillator.start(now)
	oscillator.stop(now + 1.25)
}
