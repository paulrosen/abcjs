var drawStaffGroup = require('./staff-group');
var setPaperSize = require('./set-paper-size');
var nonMusic = require('./non-music');
var spacing = require('../helpers/spacing');
var Selectables = require('./selectables');
var drawChordGrid = require('./chord-grid');

function draw(renderer, classes, abcTune, width, maxWidth, responsive, scale, selectTypes, tuneNumber, lineOffset, chordGrid) {
	var selectables = new Selectables(renderer.paper, selectTypes, tuneNumber);
	var groupClasses = {}
	if (classes.shouldAddClasses)
		groupClasses.klass = "abcjs-meta-top"
	renderer.paper.openGroup(groupClasses)
	renderer.moveY(renderer.padding.top);
	nonMusic(renderer, abcTune.topText, selectables);
	renderer.paper.closeGroup()
	renderer.moveY(renderer.spacing.music);

	let suppressMusic = false
	if (chordGrid && abcTune.chordGrid) {
		drawChordGrid(renderer, abcTune.chordGrid, renderer.padding.left, width, abcTune.formatting)
		if (chordGrid === 'noMusic')
			suppressMusic = true
	}

	var staffgroups = [];
	var nStaves = 0;
	var hasNonMusic = false;
	if (!suppressMusic) {
		for (var line = 0; line < abcTune.lines.length; line++) {
			classes.incrLine();
			var abcLine = abcTune.lines[line];
			if (abcLine.staff) {
				// MAE 26 May 2025 - for incipits staff count limiting
				nStaves++;
				if (abcTune.formatting.maxStaves) {
					if (nStaves > abcTune.formatting.maxStaves) {
						break;
					}
				}
				if (classes.shouldAddClasses)
					groupClasses.klass = "abcjs-staff-wrapper abcjs-l" + classes.lineNumber
				renderer.paper.openGroup(groupClasses)
				if (abcLine.vskip) {
					renderer.moveY(abcLine.vskip);
				}
				if (staffgroups.length >= 1)
					addStaffPadding(renderer, renderer.spacing.staffSeparation, staffgroups[staffgroups.length - 1], abcLine.staffGroup);
				else if (hasNonMusic) // This happens if there is non-music stuff before the first staff line
					renderer.moveY(renderer.spacing.staffSeparation)
				var staffgroup = engraveStaffLine(renderer, abcLine.staffGroup, selectables, line);
				staffgroup.line = lineOffset + line; // If there are non-music lines then the staffgroup array won't line up with the line array, so this keeps track.
				staffgroups.push(staffgroup);
				renderer.paper.closeGroup()
			} else if (abcLine.nonMusic) {
				hasNonMusic = true;
				if (classes.shouldAddClasses)
					groupClasses.klass = "abcjs-non-music"
				renderer.paper.openGroup(groupClasses)
				nonMusic(renderer, abcLine.nonMusic, selectables);
				renderer.paper.closeGroup()
			}
		}
	}

	classes.reset();
	if (!suppressMusic) {
		if (abcTune.bottomText && abcTune.bottomText.rows && abcTune.bottomText.rows.length > 0) {
			if (classes.shouldAddClasses)
				groupClasses.klass = "abcjs-meta-bottom"
			renderer.paper.openGroup(groupClasses)
			renderer.moveY(24); // TODO-PER: Empirically discovered. What variable should this be?
			nonMusic(renderer, abcTune.bottomText, selectables);
			renderer.paper.closeGroup()
		}
	}
	setPaperSize(renderer, maxWidth, scale, responsive);
	return { staffgroups: staffgroups, selectables: selectables.getElements() };
}

function engraveStaffLine(renderer, staffGroup, selectables, lineNumber) {
	drawStaffGroup(renderer, staffGroup, selectables, lineNumber);
	var height = staffGroup.height * spacing.STEP;
	renderer.moveY(height);
	return staffGroup;
}

function addStaffPadding(renderer, staffSeparation, lastStaffGroup, thisStaffGroup) {
	var lastStaff = lastStaffGroup.staffs[lastStaffGroup.staffs.length - 1];
	var lastBottomLine = -(lastStaff.bottom - 2); // The 2 is because the scale goes to 2 below the last line.
	var nextTopLine = thisStaffGroup.staffs[0].top - 10; // Because 10 represents the top line.
	var naturalSeparation = nextTopLine + lastBottomLine; // This is how far apart they'd be without extra spacing
	var separationInPixels = naturalSeparation * spacing.STEP;
	if (separationInPixels < staffSeparation)
		renderer.moveY(staffSeparation - separationInPixels);
}

module.exports = draw;
