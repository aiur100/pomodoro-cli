# 🍅 Pomo Timer

A simple, beautiful command-line Pomodoro timer with animated progress bars and audio notifications.

## Features

- Clean, animated progress bar
- Visual time remaining display
- Terminal bell notification
- macOS voice notification ("Time's up")
- Support for seconds, minutes, and hours

## Installation

```bash
npm install
```

## Usage

```bash
node timer.js <time>
```

### Examples

```bash
# 25-minute Pomodoro session
node timer.js 25m

# 5-minute break
node timer.js 5m

# 1-hour focus session
node timer.js 1h

# 30-second test
node timer.js 30s
```

## Time Format

- `s` - seconds (e.g., `30s`)
- `m` - minutes (e.g., `25m`)
- `h` - hours (e.g., `1h`)

## Optional: Global Installation

To use `pomo` command globally:

```bash
npm link
```

Then run:

```bash
pomo 25m
```

## How It Works

1. Parses time argument (e.g., `25m`)
2. Shows animated progress bar with remaining time
3. Updates smoothly every 100ms
4. Plays terminal bell and speaks "Time's up" when complete

Enjoy your focused work sessions! 🎯
