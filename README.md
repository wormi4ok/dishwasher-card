# Ultimate Dishwasher Card

A custom Lovelace card for Home Assistant that provides full dishwasher control with status display, progress tracking, program selection, and action buttons. Designed for Home Connect (Bosch/Siemens) but works with any dishwasher integration.

## Features

- **Status display** — shows current state with color-coded icon (Running, Finished, Error, Idle, etc.)
- **Running animation** — wobble icon effect with ripple rings while the dishwasher is active
- **Progress bar** — animated shimmer progress bar with percentage and estimated completion time
- **Program selector** — dropdown populated from the select entity's options, with auto-formatting of program names
- **Start/Stop buttons** — one-tap control for starting and stopping the dishwasher
- **Optional door sensor** — toggle in editor to show door/flap open/closed status
- **Optional smart toggle** — toggle in editor to show a "Slim" button for smart scheduling
- **Glass morphism style** — frosted glass design consistent with the Ultimate Card series
- **Accent color** — #026FA1 themed throughout (progress bar, running state, smart button)

## Installation

### HACS (recommended)

1. Open HACS in Home Assistant
2. Go to **Frontend** → click the **⋮** menu → **Custom repositories**
3. Add `https://github.com/Sven2410/ultimate-dishwasher-card` with category **Dashboard**
4. Click **Install**
5. Refresh your browser (hard refresh: Ctrl+Shift+R)

### Manual

1. Download `ultimate-dishwasher-card.js` from the [latest release](https://github.com/Sven2410/ultimate-dishwasher-card/releases/latest)
2. Copy it to `/config/www/ultimate-dishwasher-card.js`
3. Add the resource in **Settings → Dashboards → ⋮ → Resources**:
   - URL: `/local/ultimate-dishwasher-card.js`
   - Type: JavaScript Module

## Configuration

### Visual Editor

1. Add a card to your dashboard
2. Search for **Ultimate Dishwasher Card**
3. Fill in the required sensor and button entities
4. Optionally enable door sensor and/or smart toggle

### YAML

```yaml
type: custom:ultimate-dishwasher-card
name: Vaatwasser
status_entity: sensor.dishwasher_status
progress_entity: sensor.dishwasher_progress
remaining_time_entity: sensor.dishwasher_remaining_time
program_entity: select.dishwasher_program
start_entity: button.dishwasher_start
stop_entity: button.dishwasher_stop
show_door: true
door_entity: sensor.dishwasher_door
show_smart: true
smart_entity: input_boolean.dishwasher_smart
```

| Option                  | Type    | Required | Default     | Description                                |
|-------------------------|---------|----------|-------------|--------------------------------------------|
| `name`                  | string  | No       | Vaatwasser  | Card title                                 |
| `status_entity`         | string  | **Yes**  |             | Sensor for dishwasher status               |
| `progress_entity`       | string  | **Yes**  |             | Sensor for program progress (0-100)        |
| `remaining_time_entity` | string  | **Yes**  |             | Sensor for remaining time / end time       |
| `program_entity`        | string  | **Yes**  |             | Select entity for program choice           |
| `start_entity`          | string  | **Yes**  |             | Button entity for start/pause              |
| `stop_entity`           | string  | **Yes**  |             | Button entity for stop                     |
| `show_door`             | boolean | No       | `false`     | Show door/flap status                      |
| `door_entity`           | string  | No       |             | Sensor for door state                      |
| `show_smart`            | boolean | No       | `false`     | Show smart scheduling button               |
| `smart_entity`          | string  | No       |             | Input boolean for smart toggle             |

## Status Colors

| Status          | Color   | Label             |
|-----------------|---------|-------------------|
| `run`           | #026FA1 | Bezig             |
| `finished`      | Green   | Gereed            |
| `error`         | Red     | Fout              |
| `actionrequired`| Red     | Actie vereist     |
| `ready` + smart | Orange  | Klaar om te starten |
| Other           | Grey    | Various           |

## Screenshots

_Coming soon_

## License

MIT
