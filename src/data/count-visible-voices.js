// Counting voices carry text and timing but don't need opposing stems, rests or slurs.
function countVisibleVoices(voices) {
	if (voices.length < 2) return voices.length;
	return voices.filter(function (voice) {
		return voice.some(function (elem) {
			if (elem.el_type !== "note") return false;
			return !elem.rest || (elem.rest.type !== "invisible" && elem.rest.type !== "spacer" && elem.rest.type !== "invisible-multimeasure");
		});
	}).length;
}

module.exports = countVisibleVoices;
