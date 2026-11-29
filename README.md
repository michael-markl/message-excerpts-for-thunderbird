# Message Excerpts for Thunderbird

An extension for Thunderbird that displays message excerpts directly in the message list after the subject line, or optionally in the third row for cards view with 3 rows.

|                2-rows Cards View                |
| :---------------------------------------------: |
| ![Cards View](screenshot-card-view-2-cropped.png) |

|                3-rows Cards View                |
| :---------------------------------------------: |
| ![Cards View](screenshot-card-view-3-cropped.png) |

|                    Table View                    |
| :----------------------------------------------: |
| ![Table View](screenshot-table-view-cropped.png) |

## Features

- Shows a snippet of the email body directly next to the subject in the message list view.
- Helps to quickly grasp the content of an email without opening it.
- Works both with Cards View and Table View.
- Optionally places excerpts in the third row of three-row cards (enabled by default, toggleable in extension preferences).
- Configurable excerpt font size (any CSS font size) and contrast (low, medium, high, maximal), or custom font colors for light and dark themes.


## Installing

Currently, this add-on can only manually installed:

1.  Download the `addon.xpi` attached to the latest GitHub release
2.  In Thunderbird, go to `Add-ons and Themes`, `Extensions`
3.  Click on the gear icon button next to `Manage your extensions` and select `Install Add-on from file...`.
4.  Select the downloaded `addon.xpi`.

The Thunderbird Addons Team [disallows](https://thunderbird.topicbox.com/groups/addons/T6ff545fb6d479da5/temporary-pause-on-new-experiment-api-add-on-reviews) new submissions of add-ons that use Experiment APIs.
Since this extension heavily relies on Experiment APIs, it is not expected to be listed on the official Thunderbird extension gallery in the near future.

## Compatibility

- Thunderbird 128 - 155+

Tested versions:

- 153, 154, 155, 156, 157, 158, 159, 160, 161

## Building

To build the extension, simply run the build script:

```bash
./build.sh
```

This will generate the icons as png and create an `addon.xpi` file which can be loaded as a temporary add-on or installed in Thunderbird.

## Related

These 21 and 19 years old Thunderbird bugs correspond roughly to the implemented features:
* [Bug 307070: Request for Outlook-style AutoPreview feature to see first few lines of messages](https://bugzilla.mozilla.org/show_bug.cgi?id=307070)
* [Bug 364090: smart subjects in the thread pane (like zimbra,gmail)](https://bugzilla.mozilla.org/show_bug.cgi?id=364090)

There were similar attempts to add message excerpts as extensions:
* [MessagePreview](https://reviewers.addons.thunderbird.net/En-US/thunderbird/addon/messagepreview/): Adds a column to the table view that displays an excerpt on hover; no longer supported.

## License

This work is licensed under the MPL 2.0. A copy of this license is included in the [LICENSE](LICENSE) file.

## AI Disclosure

This add-on was created with the assistance of AI tools (Gemini 3.1 Pro).

All code was thoroughly reviewed, and significantly polished by me before publishing.
