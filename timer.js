#!/usr/bin/env node

import cliProgress from 'cli-progress';
import chalk from 'chalk';
import { exec } from 'child_process';

/**
 * Parse time argument like "20m", "1h", "30s"
 * @param {string} timeStr - Time string
 * @returns {number} - Time in milliseconds
 */
function parseTime(timeStr) {
	const match = timeStr.match(/^(\d+)([smh])$/);
	if (!match) {
		throw new Error('Invalid time format. Use: 20m, 1h, 30s');
	}

	const value = parseInt(match[1]);
	const unit = match[2];

	switch (unit) {
		case 's':
			return value * 1000;
		case 'm':
			return value * 60 * 1000;
		case 'h':
			return value * 60 * 60 * 1000;
		default:
			throw new Error('Invalid time unit');
	}
}

/**
 * Format milliseconds to human readable time
 * @param {number} ms - Milliseconds
 * @returns {string} - Formatted time string
 */
function formatTime(ms) {
	const totalSeconds = Math.ceil(ms / 1000);
	const hours = Math.floor(totalSeconds / 3600);
	const minutes = Math.floor((totalSeconds % 3600) / 60);
	const seconds = totalSeconds % 60;

	if (hours > 0) {
		return `${hours}h ${minutes}m ${seconds}s`;
	} else if (minutes > 0) {
		return `${minutes}m ${seconds}s`;
	} else {
		return `${seconds}s`;
	}
}

/**
 * Play system sound and speak message
 */
function notifyComplete() {
	// Bell sound in terminal
	process.stdout.write('\x07');

	// Use macOS say command
	exec('say "Time\'s up"', (error) => {
		if (error) {
			console.error('Could not play audio:', error);
		}
	});
}

async function startTimer(duration) {
	console.clear();
	console.log(chalk.bold.cyan('\n🍅 Pomodoro Timer Started!\n'));
	console.log(chalk.gray(`Duration: ${formatTime(duration)}\n`));

	const updateInterval = 100; // Update every 100ms for smooth animation
	const totalSteps = Math.floor(duration / updateInterval);
	let currentStep = 0;

	// Create custom progress bar with gradient colors
	const bar = new cliProgress.SingleBar({
		format: chalk.cyan('{bar}') + ' | {percentage}% | {timeLeft} remaining',
		barCompleteChar: '█',
		barIncompleteChar: '░',
		hideCursor: true,
		clearOnComplete: false,
		stopOnComplete: true,
		barsize: 40
	}, cliProgress.Presets.shades_classic);

	bar.start(totalSteps, 0, {
		timeLeft: formatTime(duration)
	});

	return new Promise((resolve) => {
		const interval = setInterval(() => {
			currentStep++;
			const remainingMs = duration - (currentStep * updateInterval);

			bar.update(currentStep, {
				timeLeft: formatTime(Math.max(0, remainingMs))
			});

			if (currentStep >= totalSteps) {
				clearInterval(interval);
				bar.stop();
				console.log(chalk.bold.green('\n\n✅ Time\'s up! Great work! 🎉\n'));
				notifyComplete();
				resolve();
			}
		}, updateInterval);
	});
}

// Main execution
const args = process.argv.slice(2);

if (args.length === 0) {
	console.log(chalk.yellow('\n🍅 Pomodoro Timer\n'));
	console.log('Usage: node timer.js <time>');
	console.log('\nExamples:');
	console.log('  node timer.js 25m  ' + chalk.gray('(25 minutes)'));
	console.log('  node timer.js 1h   ' + chalk.gray('(1 hour)'));
	console.log('  node timer.js 30s  ' + chalk.gray('(30 seconds)'));
	console.log('\n');
	process.exit(0);
}

const timeArg = args.find(arg => arg.match(/^\d+[smh]$/)) || args[0];

try {
	const duration = parseTime(timeArg);
	await startTimer(duration);
} catch (error) {
	console.error(chalk.red('\n❌ Error:'), error.message);
	console.log(chalk.gray('\nUse format: 25m, 1h, or 30s\n'));
	process.exit(1);
}
