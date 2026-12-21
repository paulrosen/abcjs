describe("Timing", function() {
	var abcRepeatedSections = 'X:1\n' +
		'L:1/4\n' +
		'M:3/4\n' +
		'Q:1/4=60\n' +
		'K:Bb\n' +
		'CDE|:FG[Ab]|1 Bcd:|2 efg|]\n';

	var expectedRepeatedSections = [
		{ ms: 0, pitches: [60] },
		{ ms: 1000, pitches: [62] },
		{ ms: 2000, pitches: [63] },
		{ bar: true },
		{ ms: [3000,9000], pitches: [65] },
		{ ms: [4000,10000], pitches: [67] },
		{ ms: [5000,11000], pitches: [69, 82] },
		{ bar: true },
		{ ms: 6000, pitches: [70] },
		{ ms: 7000, pitches: [72] },
		{ ms: 8000, pitches: [74] },
		{ bar: true },
		{ ms: 12000, pitches: [75] },
		{ ms: 13000, pitches: [77] },
		{ ms: 14000, pitches: [79] },
		{ bar: true },
	];

	var abcElevenEight = 'X:1\n' +
		'%%score { 1 | 2 }\n' +
		'L:1/8\n' +
		'Q:1/4=140\n' +
		'M:11/8\n' +
		'K:C\n' +
		'V:1 treble nm=\"Piano\"\n' +
		'V:2 bass\n' +
		'V:1\n' +
		'A,B,CD EFD E2 E2 |\n' +
		'V:2\n' +
		'A,,2 .[E,C,]2 E,,2 .[E,C,] A,,2 .[E,C,]2 |\n';

	var expectedElevenEight = [
		{ ms: 0, pitches: [57] },
		{ ms: 214.28571428571428, pitches: [59] },
		{ ms: 428.57142857142856, pitches: [60] },
		{ ms: 642.8571428571429, pitches: [62] },
		{ ms: 857.1428571428571, pitches: [64] },
		{ ms: 1071.4285714285713, pitches: [65] },
		{ ms: 1285.7142857142858, pitches: [62] },
		{ ms: 1500, pitches: [64] },
		{ ms: 1928.5714285714284, pitches: [64] },
		{ bar: true },
	];

	var abcTempoChange = 'X:1\n' +
		'L:1/4\n' +
		'M:4/4\n' +
		'K:F\n' +
		'[Q:1/4=129.0476605]CDEF |[Q:1/4=127]GABc | [Q:1/4=131] CDEF |[Q:1/4=130] GABc |[Q:1/4=127]CDEF |\n' ;

	var abcWarp = 'X:1\n' +
		'L:1/4\n' +
		'Q:1/4=60\n' +
		'M:4/4\n' +
		'K:F\n' +
		'CD E>F | (3GAB Ac :|\n' ;

	var warpTests = [
		{ bpm: 30, measuresOfDelay: 0 },
		{ bpm: 30, measuresOfDelay: 1 },
		{ bpm: 60, measuresOfDelay: 0 },
		{ bpm: 60, measuresOfDelay: 1 },
		{ bpm: 90, measuresOfDelay: 0 },
		{ bpm: 90, measuresOfDelay: 2 },
	];

	var warpMs = [
		{ millisecondsPerMeasure: 8000, ms: [0,2000,4000,7000,8000,9333,10667,12000,14000,16000,18000,20000,23000,24000,25333,26667,28000,30000,32000]},
		{ millisecondsPerMeasure: 8000, ms: [8000,10000,12000,15000,16000,17333,18667,20000,22000,24000,26000,28000,31000,32000,33333,34667,36000,38000,40000]},
		{ millisecondsPerMeasure: 4000, ms: [0,1000,2000,3500,4000,4667,5333,6000,7000,8000,9000,10000,11500,12000,12667,13333,14000,15000,16000]},
		{ millisecondsPerMeasure: 4000, ms: [4000,5000,6000,7500,8000,8667,9333,10000,11000,12000,13000,14000,15500,16000,16667,17333,18000,19000,20000]},
		{ millisecondsPerMeasure: 2666.666666666667, ms: [0,667,1333,2333,2667,3111,3556,4000,4667,5333,6000,6667,7667,8000,8444,8889,9333,10000,10667]},
		{ millisecondsPerMeasure: 2666.666666666667, ms: [5333,6000,6667,7667,8000,8444,8889,9333,10000,10667,11333,12000,13000,13333,13778,14222,14667,15333,16000]},
	];

	var abcWarpNoQ = 'X:1\n' +
		'L:1/4\n' +
		'M:4/4\n' +
		'K:F\n' +
		'CD E>F | (3GAB Ac :|\n' ;

	var warpTestsNoQ = [
		{ bpm: 30, measuresOfDelay: 0 },
		{ bpm: 30, measuresOfDelay: 1 },
		{ bpm: 60, measuresOfDelay: 0 },
		{ bpm: 60, measuresOfDelay: 1 },
		{ bpm: 90, measuresOfDelay: 0 },
		{ bpm: 90, measuresOfDelay: 2 },
	];

	var warpMsNoQ = [
		{ millisecondsPerMeasure: 8000, ms: [0,2000,4000,7000,8000,9333,10667,12000,14000,16000,18000,20000,23000,24000,25333,26667,28000,30000,32000]},
		{ millisecondsPerMeasure: 8000, ms: [8000,10000,12000,15000,16000,17333,18667,20000,22000,24000,26000,28000,31000,32000,33333,34667,36000,38000,40000]},
		{ millisecondsPerMeasure: 4000, ms: [0,1000,2000,3500,4000,4667,5333,6000,7000,8000,9000,10000,11500,12000,12667,13333,14000,15000,16000]},
		{ millisecondsPerMeasure: 4000, ms: [4000,5000,6000,7500,8000,8667,9333,10000,11000,12000,13000,14000,15500,16000,16667,17333,18000,19000,20000]},
		{ millisecondsPerMeasure: 2666.666666666667, ms: [0,667,1333,2333,2667,3111,3556,4000,4667,5333,6000,6667,7667,8000,8444,8889,9333,10000,10667]},
		{ millisecondsPerMeasure: 2666.666666666667, ms: [5333,6000,6667,7667,8000,8444,8889,9333,10000,10667,11333,12000,13000,13333,13778,14222,14667,15333,16000]},
	];

	var abcSubTitleCrash = 'X:1\n' +
		'T:subtitle-crash\n' +
		'L:1/4\n' +
		'K:C\n' +
		'cdef|\n' +
		'T:subtitle\n' +
		'fabg|\n';

	var abcRepeatAtStartCrash = 'X:1\n' +
		'T:repeat-at-start-of-line-crash\n' +
		'K:C\n' +
		'E8|\n' +
		'|1 D8 :|2 C8\n';

	var abcSkipTiesCrash = 'X:1 \n' +
		'T:skip-ties-crash\n' +
		'M:4/4\n' +
		'K:C\n' +
		'E8- | E8 |]\n';

	var abcTieRepeatCrash = 'X:1\n' +
		'T:tie-repeat-crash\n' +
		'L:1/8\n' +
		'Q:1/4=100\n' +
		'M:4/4\n' +
		'K:G\n' +
		'G3 F- F4 :|\n';

	var abcBeatCallback = "X:1\n" +
		"M:2/4\n" +
		"L:1/16\n" +
		"K:C clef=bass\n" +
		"!f!C,2D,2 E,4|G,6 A,2|G,4 E,4|]\n"

	var expectedBeatCallback = [
		{beat: 0, left: 'NONE' },
		{beat: 1, left: 'NONE' },
		{beat: 2, left: 'NONE' },
		{beat: 3, left: 'NONE' },
		{beat: 4, left: 70 },
		{beat: 5, left: 165 },
		{beat: 6, left: 240 },
		{beat: 4, left: 135 },
		{beat: 5, left: 165 },
		{beat: 6, left: 240 },
		{beat: 7, left: 290 },
		{beat: 8, left: 375 },
		{beat: 9, left: 440 },
		{beat: 10, left: 'NONE'},
	]

	var abcTieOverLineBreak = 'X:1\n' +
	'%%stretchlast 1\n' +
	'M:4/4\n' +
	'K:C\n' +
	'C4 D4-|\n' +
	'D4 F2-F2 |\n';

	var expectedTieOverLineBreak = [
		{beat: 0, top: 23, left: 70 },
		{beat: 0.5, top: 23, left: 105 },
		{beat: 1, top: 23, left: 150 },
		{beat: 1.5, top: 23, left: 195 },
		{beat: 2, top: 23, left: 240 },
		{beat: 2.5, top: 23, left: 275 },
		{beat: 3, top: 23, left: 325 },
		{beat: 3.5, top: 23, left: 370 },
		{beat: 4, top: 115, left: 50 },
		{beat: 4.5, top: 115, left: 85 },
		{beat: 5, top: 115, left: 135 },
		{beat: 5.5, top: 115, left: 185 },
		{beat: 6, top: 115, left: 230 },
		{beat: 6.5, top: 115, left: 270 },
		{beat: 7, top: 115, left: 315 },
		{beat: 7.5, top: 115, left: 365 },
		{beat: 8, top: 'NONE', left: 'NONE' },
	]

	var abc2_3_8 = 'X:1\n' +
		'%%stretchlast 1\n' +
		'M:2+3/8\n' +
		'K:C\n' +
		'C4 D6-| D4 z2 F2 F2 |\n';

	var expected2_3_8 = [{"b":0,"ts":0},{"b":1,"ts":1000},{"b":2,"ts":2500},{"b":3,"ts":3500},{"b":4,"ts":5000},{"b":5,"ts":6000},{"b":6,"ts":7500},{"b":7,"ts":8500},{"b":8,"ts":10000}]

	var expected2_3_8_2 = [{"b":0,"ts":0},{"b":0.5,"ts":500},{"b":1,"ts":1000},{"b":1.33,"ts":1500},{"b":1.67,"ts":2000},{"b":2,"ts":2500},{"b":2.5,"ts":3000},{"b":3,"ts":3500},{"b":3.33,"ts":4000},{"b":3.67,"ts":4500},{"b":4,"ts":5000},{"b":4.5,"ts":5500},{"b":5,"ts":6000},{"b":5.33,"ts":6500},{"b":5.67,"ts":7000},{"b":6,"ts":7500},{"b":6.5,"ts":8000},{"b":7,"ts":8500},{"b":7.33,"ts":9000},{"b":7.67,"ts":9500},{"b":8,"ts":10000}]

	//[{"b":0,"ts":0},{"b":0.33,"ts":333},{"b":0.67,"ts":667},
	// {"b":1,"ts":1000},{"b":1.22,"ts":1333},{"b":1.44,"ts":1667},{"b":1.67,"ts":2000},
	// {"b":2,"ts":2500},{"b":2.33,"ts":2833},{"b":2.67,"ts":3167},
	// {"b":3,"ts":3500},{"b":3.22,"ts":3833},{"b":3.44,"ts":4167},{"b":3.67,"ts":4500},
	// {"b":4,"ts":5000}]
	var expected2_3_8_3 = [
		{"b":0,"ts":0},{"b":0.33,"ts":333},{"b":0.67,"ts":667},
		{"b":1,"ts":1000},{"b":1.22,"ts":1375},{"b":1.44,"ts":1750},{"b":1.67,"ts":2125},
		{"b":2,"ts":2500},{"b":2.33,"ts":2833},{"b":2.67,"ts":3167},
		{"b":3,"ts":3500},{"b":3.22,"ts":3667},{"b":3.44,"ts":4000},{"b":3.67,"ts":4333},
		{"b":4,"ts":5000}]

	var expectedBeatIrregularCallback = [
		{beat: 0, left: 'NONE' },
		{beat: 1, left: 'NONE' },
		{beat: 2, left: 'NONE' },
		{beat: 3, left: 'NONE' },
		{beat: 4, left: 85 },
		{beat: 5, left: 165 },
		{beat: 3, left: 'NONE' },
		{beat: 4, left: 85 },
		{beat: 5, left: 165 },
		{beat: 6, left: 270 },
		{beat: 7, left: 350 },
		{beat: 8, left: 'NONE' },
	]

	var abc4_4 = 'X:1\n' +
		'%%stretchlast 1\n' +
		'M:4/4\n' +
		'K:C\n' +
		'C4 D4-| D4 z2 F2 |\n';

	var expected4_4 = [{"b":0,"ts":0},{"b":1,"ts":1000},{"b":2,"ts":2000},{"b":3,"ts":3000},{"b":4,"ts":4000},{"b":5,"ts":5000},{"b":6,"ts":6000},{"b":7,"ts":7000},{"b":8,"ts":8000},{"b":9,"ts":9000},{"b":10,"ts":10000},{"b":11,"ts":11000},{"b":12,"ts":12000},{"b":13,"ts":13000},{"b":14,"ts":14000},{"b":15,"ts":15000},{"b":16,"ts":16000}]
	var expected4_4_2 = [{"b":0,"ts":0},{"b":0.5,"ts":500},{"b":1,"ts":1000},{"b":1.5,"ts":1500},{"b":2,"ts":2000},{"b":2.5,"ts":2500},{"b":3,"ts":3000},{"b":3.5,"ts":3500},{"b":4,"ts":4000},{"b":4.5,"ts":4500},{"b":5,"ts":5000},{"b":5.5,"ts":5500},{"b":6,"ts":6000},{"b":6.5,"ts":6500},{"b":7,"ts":7000},{"b":7.5,"ts":7500},{"b":8,"ts":8000},{"b":8.5,"ts":8500},{"b":9,"ts":9000},{"b":9.5,"ts":9500},{"b":10,"ts":10000},{"b":10.5,"ts":10500},{"b":11,"ts":11000},{"b":11.5,"ts":11500},{"b":12,"ts":12000},{"b":12.5,"ts":12500},{"b":13,"ts":13000},{"b":13.5,"ts":13500},{"b":14,"ts":14000},{"b":14.5,"ts":14500},{"b":15,"ts":15000},{"b":15.5,"ts":15500},{"b":16,"ts":16000}]
	var expected4_4_3 = [{"b":0,"ts":0},{"b":0.33,"ts":333},{"b":0.67,"ts":667},{"b":1,"ts":1000},{"b":1.33,"ts":1333},{"b":1.67,"ts":1667},{"b":2,"ts":2000},{"b":2.33,"ts":2333},{"b":2.67,"ts":2667},{"b":3,"ts":3000},{"b":3.33,"ts":3333},{"b":3.67,"ts":3667},{"b":4,"ts":4000},{"b":4.33,"ts":4333},{"b":4.67,"ts":4667},{"b":5,"ts":5000},{"b":5.33,"ts":5333},{"b":5.67,"ts":5667},{"b":6,"ts":6000},{"b":6.33,"ts":6333},{"b":6.67,"ts":6667},{"b":7,"ts":7000},{"b":7.33,"ts":7333},{"b":7.67,"ts":7667},{"b":8,"ts":8000}]

	var abcSwitchTunes = "X:1\n" +
		"K: D\n" +
		"M: 4/4\n" +
		"Q: 100\n" +
		"a b c d e f g\n"

	var expectedSwitchTunes = [
		0, 300, 600, 900, 1200, 1500, 1800, 2100
	]
	var abcSwitchTunes2 = "X:1\n" +
		"K: D\n" +
		"M: 4/4\n" +
		"Q: 200\n" +
		"a b c d e f g\n"
	var expectedSwitchTunes2 = [
		0, 150, 300, 450, 600, 750, 900, 1050
	]

//////////////////////////////////////////////////////////

	it("of repeated sections", function() {
		doTimingTest(abcRepeatedSections, expectedRepeatedSections);
	});

	it("repeated sections callback", function() {
		doClickTest2(abcRepeatedSections, expectedRepeatedSections);
	});

	it("of 11/8", function() {
		doTimingTest(abcElevenEight, expectedElevenEight);
	});

	it("tempo change2 animation", function() {
		doAnimationTest(abcTempoChange);
	});

	it("subtitle crash", function() {
		doCreationTest(abcSubTitleCrash);
	});

	it("repeat at start crash", function() {
		doCreationTest(abcRepeatAtStartCrash);
	});

	it("skip ties crash", function() {
		doCreationTest(abcSkipTiesCrash);
	});

	it("tie repeat crash", function() {
		doCreationTest(abcTieRepeatCrash);
	});

	it("warp", function() {
		for (var i = 0; i < warpTests.length; i++) {
			doWarpTest(abcWarp, warpTests[i], warpMs[i]);
		}
	});

	it("warp no q", function() {
		for (var i = 0; i < warpTestsNoQ.length; i++) {
			doWarpTest(abcWarpNoQ, warpTestsNoQ[i], warpMsNoQ[i]);
		}
	});

	it("beat-callback", function() {
		this.timeout(3000);
		return doBeatCallbackTest(abcBeatCallback, expectedBeatCallback)
	});

	it("beat-irregular-callback", function() {
		this.timeout(3000);
		return doBeatCallbackTest(abc2_3_8, expectedBeatIrregularCallback)
	});

	it("tieOverLineBreak", function() {
		return doBeatCallbackTestTies(abcTieOverLineBreak, expectedTieOverLineBreak)
	});

	it("2+3/8", function() {
		return doBeatCallbackTest2(abc2_3_8, expected2_3_8, expected2_3_8_2, expected2_3_8_3)
	});

	it("4/4", function() {
		return doBeatCallbackTest2(abc4_4, expected4_4, expected4_4_2, expected4_4_3)
	});
	it("switch-tunes", function() {
		return doSwitchTunesTest(abcSwitchTunes, abcSwitchTunes2, expectedSwitchTunes, expectedSwitchTunes2)
	});

	it("multi-number volta noteTimings", function() {
		var cases = [
			{
				name: "[1,2 / [3",
				abc: "X:1\nT:t\nM:4/4\nL:1/4\nQ:1/4=60\nK:C\n|: C4 | [1,2 D4 :| [3 E4 |]\n",
				expected: [
					{ ms: 0, pitch: 60 },
					{ ms: 4000, pitch: 62 },
					{ ms: 8000, pitch: 60 },
					{ ms: 12000, pitch: 62 },
					{ ms: 16000, pitch: 60 },
					{ ms: 20000, pitch: 64 },
					{ end: true, ms: 24000 },
				],
			},
			{
				name: "[1,2,3 / [4",
				abc: "X:1\nT:t\nM:4/4\nL:1/4\nQ:1/4=60\nK:C\n|: C4 | [1,2,3 D4 :| [4 E4 |]\n",
				expected: [
					{ ms: 0, pitch: 60 },
					{ ms: 4000, pitch: 62 },
					{ ms: 8000, pitch: 60 },
					{ ms: 12000, pitch: 62 },
					{ ms: 16000, pitch: 60 },
					{ ms: 20000, pitch: 62 },
					{ ms: 24000, pitch: 60 },
					{ ms: 28000, pitch: 64 },
					{ end: true, ms: 32000 },
				],
			},
			{
				name: "[1-3 / [4",
				abc: "X:1\nT:t\nM:4/4\nL:1/4\nQ:1/4=60\nK:C\n|: C4 | [1-3 D4 :| [4 E4 |]\n",
				expected: [
					{ ms: 0, pitch: 60 },
					{ ms: 4000, pitch: 62 },
					{ ms: 8000, pitch: 60 },
					{ ms: 12000, pitch: 62 },
					{ ms: 16000, pitch: 60 },
					{ ms: 20000, pitch: 62 },
					{ ms: 24000, pitch: 60 },
					{ ms: 28000, pitch: 64 },
					{ end: true, ms: 32000 },
				],
			},
			{
				name: "|1,3 / :|2,4 :|",
				abc: "X:1\nT:t\nM:4/4\nL:1/4\nQ:1/4=60\nK:C\n|: C4 |1,3 D4 :|2,4 E4 :|\n",
				expected: [
					{ ms: 0, pitch: 60 },
					{ ms: 4000, pitch: 62 },
					{ ms: 8000, pitch: 60 },
					{ ms: 12000, pitch: 64 },
					{ ms: 16000, pitch: 60 },
					{ ms: 20000, pitch: 62 },
					{ ms: 24000, pitch: 60 },
					{ ms: 28000, pitch: 64 },
					{ end: true, ms: 32000 },
				],
			},
			{
				name: "plain |: :|",
				abc: "X:1\nT:t\nM:4/4\nL:1/4\nQ:1/4=60\nK:C\n|: C4 | D4 :| E4 |]\n",
				expected: [
					{ ms: 0, pitch: 60 },
					{ ms: 4000, pitch: 62 },
					{ ms: 8000, pitch: 60 },
					{ ms: 12000, pitch: 62 },
					{ ms: 16000, pitch: 64 },
					{ end: true, ms: 20000 },
				],
			},
			{
				name: "no opening repeat [1,2 / [3",
				abc: "X:1\nT:t\nM:4/4\nL:1/4\nQ:1/4=60\nK:C\nC4 | [1,2 D4 :| [3 E4 |]\n",
				expected: [
					{ ms: 0, pitch: 60 },
					{ ms: 4000, pitch: 62 },
					{ ms: 8000, pitch: 60 },
					{ ms: 12000, pitch: 62 },
					{ ms: 16000, pitch: 60 },
					{ ms: 20000, pitch: 64 },
					{ end: true, ms: 24000 },
				],
			},
			{
				name: "single [1 / [2",
				abc: "X:1\nT:t\nM:4/4\nL:1/4\nQ:1/4=60\nK:C\n|: C4 | [1 D4 :| [2 E4 |]\n",
				expected: [
					{ ms: 0, pitch: 60 },
					{ ms: 4000, pitch: 62 },
					{ ms: 8000, pitch: 60 },
					{ ms: 12000, pitch: 64 },
					{ end: true, ms: 16000 },
				],
			},
		];

		for (var i = 0; i < cases.length; i++) {
			var c = cases[i];
			var visualObj = abcjs.renderAbc("paper", c.abc);
			visualObj[0].setUpAudio();
			new abcjs.TimingCallbacks(visualObj[0], {});
			var actual = visualObj[0].noteTimings.map(function(ev) {
				if (ev.type === "end")
					return { end: true, ms: ev.milliseconds };
				return { ms: ev.milliseconds, pitch: ev.midiPitches[0].pitch };
			});
			chai.assert.deepStrictEqual(actual, c.expected, c.name);
			var lastMs = c.expected[c.expected.length - 1].ms;
			chai.assert.equal(visualObj[0].getTotalTime(), lastMs / 1000, c.name + " totalTime");
			chai.assert.equal(visualObj[0].getTotalBeats(), lastMs / 1000, c.name + " totalBeats");

			// When skipping an earlier ending, the preceding note's endX must stop before the skipped note.
			if (c.name === "[1,2 / [3") {
				var skippedLeft = visualObj[0].noteTimings[1].left;
				var beforeJump = visualObj[0].noteTimings[4];
				var beforeRepeat = visualObj[0].noteTimings[1];
				var afterSkipLeft = visualObj[0].noteTimings[5].left;
				chai.assert.isBelow(beforeJump.endX, skippedLeft, c.name + " endX before skipped ending");
				chai.assert.isAbove(beforeRepeat.endX, beforeRepeat.left, c.name + " endX before repeat jump");
				chai.assert.isBelow(beforeRepeat.endX, afterSkipLeft, c.name + " endX stays before next ending");
			}
		}
	});
});

//////////////////////////////////////////////////////////

function doWarpTest(abc, warps, warpMs) {
	var visualObj = abcjs.renderAbc("paper", abc);
	//visualObj[0].setUpAudio();
	visualObj[0].setTiming(warps.bpm, warps.measuresOfDelay);
	var ms = [];
	for (var i = 0; i < visualObj[0].noteTimings.length; i++)
		ms.push(visualObj[0].noteTimings[i].milliseconds);
	// console.log(visualObj[0].noteTimings[0].millisecondsPerMeasure)
	// console.log(JSON.stringify(ms))
	chai.assert.equal(visualObj[0].noteTimings[0].millisecondsPerMeasure, warpMs.millisecondsPerMeasure, 'millisecondsPerMeasure for test { bpm:' + warps.bpm +', measuresOfDelay:' + warps.measuresOfDelay + ' }');
	var msg = 'millisecs for  test { bpm:' + warps.bpm +', measuresOfDelay:' + warps.measuresOfDelay + ' }\n';
	msg += "rcv: " + JSON.stringify(ms) + "\nexp: " + JSON.stringify(warpMs.ms);
	chai.assert.deepStrictEqual(ms, warpMs.ms, msg);
}

//////////////////////////////////////////////////////////

function doAnimationTest(abc) {
	var visualObj = abcjs.renderAbc("paper", abc);
	visualObj[0].setUpAudio();
	visualObj[0].setTiming();
	var ms = visualObj[0].millisecondsPerMeasure();
	//console.log(JSON.stringify(visualObj[0].noteTimings))
	for (var i = 0; i < visualObj[0].noteTimings.length; i++) {
		var ev = visualObj[0].noteTimings[i];

		if (ev.midiPitches) {
			var start = Math.round(ev.midiPitches[0].start  * ms);
			chai.assert.equal(ev.milliseconds, start, 'timing for element ' + i);
		}
	}
}
var trans = function(nt, i, ms) { console.log(nt[i].milliseconds, nt[i].midiPitches[0].start, ms, nt[i].midiPitches[0].start* ms) }

//////////////////////////////////////////////////////////

function doClickTest2(abc, expected) {
	var visualObj = abcjs.renderAbc("paper", abc);
	visualObj[0].setUpAudio();
	var selectables = visualObj[0].engraver.selectables;
	//console.log(selectables)
	var index = 0;
	for (var i = 0; i < expected.length; i++) {
		if (!expected[i].bar) {
			listener(selectables[index].absEl.abcelem, expected[i]);
			index++;
		}
	}
}

//////////////////////////////////////////////////////////

function doCreationTest(abc) {
	var visualObj = abcjs.renderAbc("paper", abc);
	visualObj[0].setUpAudio();
	visualObj[0].setTiming();
}

//////////////////////////////////////////////////////////

function doTimingTest(abc, expected) {
	var visualObj = abcjs.renderAbc("paper", abc);
	visualObj[0].setUpAudio();
	var voice = visualObj[0].lines[0].staff[0].voices[0];
	//console.log(voice)
	chai.assert.equal(voice.length,expected.length, 'num items');
	for (var i = 0; i < voice.length; i++) {
		if (voice[i].el_type === 'bar' && expected[i].bar)
			continue;

		chai.assert.deepStrictEqual(voice[i].currentTrackMilliseconds, expected[i].ms, "millisecs for " + i);
		chai.assert.equal(voice[i].midiPitches.length,expected[i].pitches.length, 'num pitches for ' + i);
		for (var j = 0; j < voice[i].midiPitches.length; j++) {
			chai.assert.equal(voice[i].midiPitches[j].pitch,expected[i].pitches[j], 'pitch for ' + i + ' ' + j);
		}
	}
}

function listener(abcElem, expected) {
	var pitches = [];
	for (var i = 0; i < abcElem.midiPitches.length; i++)
		chai.assert.equal(abcElem.midiPitches[i].pitch,expected.pitches[i]);
	chai.assert.deepStrictEqual(abcElem.currentTrackMilliseconds,expected.ms);
}

//////////////////////////////////////////////////////////

function doBeatCallbackTestTies(abc, expected) {
	var visualObj = abcjs.renderAbc("paper", abc, { staffwidth: 400, stretchlast: true})
	var timing = new abcjs.TimingCallbacks(visualObj[0], {
		beatCallback: beatCallback,
		beatSubdivisions: 2,
		qpm: 480,
	})
	console.log(visualObj[0].noteTimings)
	console.log(timing)
	//timing.noteTimings[2].left = 40
	for (var k = 0; k < timing.noteTimings.length; k++) {
		var t = timing.noteTimings[k]
		console.log(k, t.milliseconds, t.line, t.left )
	}
	var actual = []
	function beatCallback(beat,total,totalTime,position) {
		var left = position.left === undefined ? 'NONE' : Math.round(position.left/5)*5
		var top = position.top === undefined ? 'NONE' : Math.round(position.top)
		actual.push({beat: beat, top: top, left: left})
	}

	var svg = document.querySelector('#paper svg')
	timing.start()
	return sleep(1950).then(function () {
		var msg = []
		for (var i = 0; i < Math.min(actual.length, expected.length); i++) {
			var err = JSON.stringify(actual[i]) !== JSON.stringify(expected[i]) ? 'XXXX' : ''
			msg.push(JSON.stringify(actual[i]) + ' = ' + JSON.stringify(expected[i]) + ' ' + err)
			if (actual[i].left !== 'NONE' && actual[i].top !== 'NONE')
				createLine(actual[i].left, actual[i].top, actual[i].left, actual[i].top+20, "stroke-width:2;stroke:blue", svg)
			console.log(actual[i])
		}
		msg = "\n" + msg.join("\n") + "\n"
		chai.assert.deepStrictEqual(actual,expected, msg);
		return Promise.resolve();
	})
}

const svgNS = "http://www.w3.org/2000/svg";

function createLine(x, y, x2, y2, style, parent) {
	const line = document.createElementNS(svgNS, "line");
	line.setAttribute("x1", ''+x);
	line.setAttribute("y1", ''+y);
	line.setAttribute("x2", ''+x2);
	line.setAttribute("y2", ''+y2);
	if (style)
		line.setAttribute("style", style);
	parent.appendChild(line);
}

function doBeatCallbackTest(abc, expected) {
	var visualObj = abcjs.renderAbc("paper", abc, { staffwidth: 500, stretchlast: true})
	var timing = new abcjs.TimingCallbacks(visualObj[0], {
		beatCallback: beatCallback,
		beatSubdivisions: 1,
		extraMeasuresAtBeginning: 2,
		qpm: 400,
	})
	var actual = []
	function beatCallback(beat,total,totalTime,position) {
		var left = position.left === undefined ? 'NONE' : Math.round(position.left/5)*5
		actual.push({beat: beat, left: left})
	}

	timing.start()
	return sleep(900).then(function () {
		timing.setProgress(0.7, "seconds")
		return sleep(1300).then(function () {
			var msg = []
			for (var i = 0; i < Math.min(actual.length, expected.length); i++) {
				var err = JSON.stringify(actual[i]) !== JSON.stringify(expected[i]) ? 'XXXX' : ''
				msg.push(JSON.stringify(actual[i]) + ' = ' + JSON.stringify(expected[i]) + ' ' + err)
			}
			msg = "\n" + msg.join("\n") + "\n"
			chai.assert.deepStrictEqual(actual,expected, msg);
			return Promise.resolve();
		})
	})
}

function doBeatCallbackTest2(abc, expected, expected2, expected3) {
	var visualObj = abcjs.renderAbc("paper", abc, { staffwidth: 500, stretchlast: true})
	var timing = new abcjs.TimingCallbacks(visualObj[0], {
		beatSubdivisions: 1,
		extraMeasuresAtBeginning: 2,
		qpm: 60,
	})

	let bs = timing.beatStarts.map(b => {
		return {
			b: Math.round(b.b*100)/100,
			ts: Math.round(b.ts)
		}
	})
	let msg = "1/2\nact:" + JSON.stringify(bs) + "\nexp:" + JSON.stringify(expected) + "\n"
	chai.assert.deepStrictEqual(bs,expected, msg);

	timing = new abcjs.TimingCallbacks(visualObj[0], {
		beatSubdivisions: 2,
		extraMeasuresAtBeginning: 2,
		qpm: 60,
	})

	bs = timing.beatStarts.map(b => {
		return {
			b: Math.round(b.b*100)/100,
			ts: Math.round(b.ts)
		}
	})
	msg = "2/2\nact:" + JSON.stringify(bs) + "\nexp:" + JSON.stringify(expected2) + "\n"
	chai.assert.deepStrictEqual(bs,expected2, msg);

	timing = new abcjs.TimingCallbacks(visualObj[0], {
		beatSubdivisions: 3,
		extraMeasuresAtBeginning: 0,
		qpm: 60,
	})

	bs = timing.beatStarts.map(b => {
		return {
			b: Math.round(b.b*100)/100,
			ts: Math.round(b.ts)
		}
	})
	msg = "3/0\nact:" + JSON.stringify(bs) + "\nexp:" + JSON.stringify(expected3) + "\n"
	chai.assert.deepStrictEqual(bs,expected3, msg);
}

function doSwitchTunesTest(abc1, abc2, expected1, expected2) {
	var visualObj = abcjs.renderAbc("paper", abc1, {staffwidth: 500, stretchlast: true})
	var timing = new abcjs.TimingCallbacks(visualObj[0])
	var noteTimings = []
	for (var i = 0; i < timing.noteTimings.length; i++)
		noteTimings.push(timing.noteTimings[i].milliseconds)
	console.log(noteTimings)
	chai.assert.deepStrictEqual(noteTimings,expected1, "original timings");
	var visualObj2 = abcjs.renderAbc("paper2", abc2, {staffwidth: 500, stretchlast: true})
	timing.replaceTarget(visualObj2[0])
	var noteTimings2 = []
	for (i = 0; i < timing.noteTimings.length; i++)
		noteTimings2.push(timing.noteTimings[i].milliseconds)
	console.log(noteTimings2)
	chai.assert.deepStrictEqual(noteTimings2,expected2, "new timings");
}

function sleep(ms) {
	return new Promise(function (resolve) {
		setTimeout(resolve, ms);
	});
}
