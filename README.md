# Lights Controller

A Web Bluetooth controller for the ESP32 light projects in this repository. The existing TV Light, Night Light, and Music Bar controllers remain available. Keyholder Light is an additional controller with independent color and brightness for each of its 20 WS2812B LEDs.

## Keyholder Light

The Keyholder Light firmware is in [`firmware/keyholder-light`](firmware/keyholder-light). It is configured for:

- ESP32-C3 DevKitM-1
- WS2812B data on GPIO 13
- 20 LEDs in GRB order
- BLE device name `Keyholder Light`
- Automatic restoration of a layout explicitly saved from the web controller

Open the firmware folder as a PlatformIO project, or run:

```bash
pio run -d firmware/keyholder-light -t upload
```

The controller app must be served over HTTPS (or localhost) and opened in a Web Bluetooth-capable browser. Press **Connect Device**, choose **Keyholder Light**, and its dedicated controller will open.

LED 1 is the pixel physically closest to the strip's `DATA IN` connection. The on-screen numbers follow the data direction through LED 20.

## Individual LED protocol

The web UI generates these compact commands. They are intentionally kept within the normal 20-byte BLE payload:

| Command | Meaning |
|---|---|
| `px 9 FFFFFF 100` | Set LED 9 to white at 100% |
| `rg 1 3 FF0000 100` | Set LEDs 1–3 to red at 100% |
| `br 4 6 0` | Turn LEDs 4–6 off without forgetting their colors |
| `all FFFFFF 100` | Set all 20 LEDs to white at 100% |
| `bri 128` | Set master strip brightness on the FastLED 0–255 scale |
| `save` | Save the current layout and master brightness in ESP32 flash |
| `on` / `off` | Turn the strip on or off while retaining the layout |
| `timer 2.5` | Turn the strip off after 2.5 hours; `timer 0` cancels |

For example, the requested layout starts with:

```text
rg 1 3 FF0000 100
rg 4 6 FFFFFF 0
rg 7 8 0000FF 80
px 9 FFFFFF 100
```

LEDs 10–20 remain as previously configured until they are edited.

