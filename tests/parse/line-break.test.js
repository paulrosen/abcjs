describe("Line Break", function () {
	var abcInlineStartOfLine =
		"X: 1\n" +
		"%%staffwidth 130\n" +
		"M: C\n" +
		"L: 1/4\n" +
		"K: C\n" +
		"CDEF|\n" +
		"[M:C|]Bc|\n"

	var expectedInlineStartOfLine = [
		{"line":0,"type":"meter common_time"},
		{"line":0,"type":"note"},
		{"line":0,"type":"note"},
		{"line":0,"type":"note"},
		{"line":0,"type":"note"},
		{"line":0,"type":"bar"},
		{"line":1,"type":"meter cut_time"},
		{"line":1,"type":"note"},
		{"line":1,"type":"note"},
		{"line":1,"type":"bar"}
	]

	it('inline-start-of-line', function() {
		doParseTest(abcInlineStartOfLine, expectedInlineStartOfLine)
	})

	function doParseTest(abc, expected) {
		var visualObj = abcjs.renderAbc("paper", abc, {});
		var actual = []
		for (var i = 0; i < visualObj[0].lines.length; i++) {
			var line = visualObj[0].lines[i]
			for (var j = 0; j < line.staff.length; j++) {
				var staff = line.staff[j]
				if (staff.meter)
					actual.push({line: i, type: 'meter ' + staff.meter.type})
				for (var k = 0; k < staff.voices.length; k++) {
					var voice = staff.voices[k]
					for (var ii = 0; ii < voice.length; ii++) {
						var elem = voice[ii]
						actual.push({line: i, type: elem.el_type})
					}
				}
			}
		}
		console.log(JSON.stringify(actual))
		chai.assert.deepStrictEqual(actual, expected);
	}
})
