---
**Document:** Driver Login, Duty Start & End
**Type:** Analytics Requirement Document
**Version:** v1
**Date:** 2026-12-03
**Status:** Draft
**Author:** Tejas Bhalerao
---

| Version | Date | Changes |
|---|---|---|
| v1 | 2026-12-03 | First draft |

# [ARD] Driver Login, Duty Start & End

**Source PRD:** Driver Login, Duty Start & End, PRD v9 (archives/in-house-dms/prds/m1-03-driver-login-and-duty-v9.md) · **Tool:** Mixpanel · **Systems:** Rider app (new, no Context), Driver Management, Communications (the OTP message) · **Verticals:** Hyperlocal Forward, Hyperlocal Reverse

**Contents**

- [1. Summary](#1-summary)
- [2. Scope](#2-scope)
- [3. Conventions and identity](#3-conventions-and-identity)
- [4. Event catalogue](#4-event-catalogue)
- [5. Property dictionary](#5-property-dictionary)
- [6. Metrics from the PRD](#6-metrics-from-the-prd)
- [7. Expected events by use case](#7-expected-events-by-use-case)
- [8. Funnels, boards and alerts](#8-funnels-boards-and-alerts)
- [9. QA and data quality](#9-qa-and-data-quality)
- [10. Privacy](#10-privacy)
- [11. Open questions and assumptions](#11-open-questions-and-assumptions)

## 1. Summary

This document lists the Mixpanel events and properties the rider app and the System must send so that every metric, check and kill criterion in the PRD can be read from Mixpanel, and so that the first cutover location can be watched from its first login.

It covers the whole PRD, not only duty. Login and log out are in because one of the PRD's two success metrics, all three of its lead metrics and three of its five kill criteria are about them, and a driver cannot go on duty without them. Part of the catalogue is marked Duty so it can be built first.

The catalogue has 34 events: 23 sent by the app and 11 sent by the System. The System sends the ones that record a fact (an OTP sent, a login, a duty start), because the PRD says the System holds the status and the app can be offline. The app sends the ones that record what the driver saw and did.

Two keys tie app events to System events: `login_attempt_id` for one run through login, and `swipe_id` for one duty swipe. Without them the PRD's two ratio metrics, "First-attempt login success" and "Duty swipes recorded", cannot be computed.

**Decisions needed from the PM**

- **Mixpanel project.** Use a new Mixpanel project for the rider app, not the customer app's. Drivers are not customers, and names such as `app_opened` and `home_viewed` may already exist in the customer project. If the customer project is used, every event name gets the prefix `rider_`. (Q1)
- **Events sent by the System.** The System sends 11 events itself. Without them the PRD's check metrics (logins outside the rules, two phones, duty records out of order) cannot be measured, because the app cannot see them. (Q3)
- **SMS delivery receipts.** The PRD has none. Without them, "the driver never got the SMS" cannot be told apart from "we never sent it", and the resend rate cannot be read as a delivery problem. Add them to the PRD, or accept the gap. (Q5)
- **Two PRD gaps the events expose.** What the home shows when the duty status request fails while the phone thinks it is online (Use Case 2.1 Step 1), and whether the app sends a code with fewer than 4 digits to the System (Use Case 1.3). Both change which event fires. (Q6, Q7)

## 2. Scope

**In scope**

- Every screen and action in PRD v9 Use Cases 1.1 to 1.8 and 2.1 to 2.5, and the Mid mile side effect.
- The metrics, checks and kill criteria in PRD sections 4 and 5, each mapped to events in section 6.
- Boards and alerts for Stage 1 of the rollout (a few drivers at the first cutover location), so they exist before the first driver logs in.

**Out of scope**

- Orders, order assignment and the rest of the home screen: not in the PRD.
- The portal and Driver Management screens: they have their own PRD. Only `driver_id` and `hub_id` are read from Driver Management.
- App crashes and slow screens: use the crash tool. Not Mixpanel.
- A forgotten-duty rule: still an open point in the PRD. This document only makes the problem measurable (`duty_ended.duration_seconds` and `home_viewed.open_duty_age_hours`).

## 3. Conventions and identity

| Topic | Rule |
|---|---|
| Event names | Lower snake_case, object first, past tense: `duty_started`, `otp_sent`. This follows the events already in use (`order_summary_viewed`, `app_order_placed`). Mixpanel is case sensitive, so no other casing is used. |
| Property names | Lower snake_case. Booleans are `true` or `false`. Numbers are numbers, not strings. A fixed list of values is lower snake_case and is listed in section 5; the app and the System use the same spelling. |
| Time | Every event carries Mixpanel's own `time`. The app sends the time the thing happened, so an event kept while the phone is offline keeps its real time. A time inside a property (`started_at`) is ISO 8601 with the +05:30 offset. System events use the System clock, as the PRD does for duty times. |
| Source | Every event carries `event_source`: `app` or `system`. Times between two events are only read between events from the same source, because a phone's clock can be wrong. The PRD's "Time to log in" is therefore measured between two app events. |
| Identity | Before login the app is anonymous and carries the phone's `$device_id`. When the login succeeds the app identifies the driver by `driver_id` (the Driver Management ID), and Mixpanel joins the two. System events carry `$user_id` = `driver_id` once the System knows the driver (after the number check), and `$device_id` as the app sends it with the request. This is Mixpanel's Simplified ID Merge; Engineering confirms it (Q2). |
| Always present | `event_source`, `connection` (app events only), `app_version` (app events only) and, once the driver is known, `driver_id` and `hub_id`. The app sets `driver_id` and `hub_id` as super properties at login and clears them at log out. |
| De-duplication | Every System event sets `$insert_id` from its own key, for example `duty_started:<duty_id>`, so a retry never counts twice. |
| Offline | An app event raised while the phone cannot reach the System is kept on the phone and sent when it can. How long the phone keeps it is Engineering's to state (Q10). |
| Never sent | The mobile number, the OTP code, the driver's name, the vehicle number and the phone's location. See section 10. |

## 4. Event catalogue

34 events: 23 from the app, 11 from the System. A property name in the list is defined in section 5. "PRD" is the use case or step the event comes from.

### Login

| ID | Event | Sent by | Fires when | Properties | PRD |
|---|---|---|---|---|---|
| E01 | `app_opened` | App | The app is opened from closed. | `logged_in`, `connection` | 1.1 Step 1; 2.1 Step 1; 2.3 Step 5 |
| E02 | `welcome_screen_viewed` | App | The welcome screen is shown: on a logged-out open, after a log out, after another phone logged in, after the mobile number was changed, or after the type changed to Mid mile. The welcome screen is the same in all of them; this property is how the cases are told apart. | `arrived_from` | 1.1 Step 2; 1.6; 1.7; 1.8; Side effects |
| E03 | `login_started` | App | "Log in" is selected on the welcome screen. Creates `login_attempt_id`, which every login event then carries. | `login_attempt_id` | 1.1 Step 3 |
| E04 | `number_screen_viewed` | App | The number screen is shown: after "Log in", or after the back arrow on the OTP screen. | `login_attempt_id`, `arrived_from` | 1.1 Step 3; 1.4 |
| E05 | `number_submitted` | App | "Next" is selected on the number screen. One per selection. | `login_attempt_id`, `digits_entered`, `submit_number` | 1.1 Step 4 |
| E06 | `number_invalid` | App | The app refuses the number itself and shows "Enter a valid 10-digit mobile number." Nothing is sent to the System. | `login_attempt_id`, `digits_entered`, `reason` | 1.2 |
| E07 | `number_rejected` | System | The System refuses a number at "Next": no driver has it, the driver is Mid mile, or the OTP request limit is reached. No OTP is sent. | `login_attempt_id`, `reason`, `detail`, `retry_after_minutes`, `driver_id` | 1.2 |
| E08 | `otp_generated` | System | The System creates a new OTP: on the first request, or on a request after the earlier OTP expired. | `login_attempt_id`, `otp_id`, `driver_id`, `hub_id`, `trigger`, `validity_seconds` | 1.1 Step 6; 1.4 Step 5 |
| E09 | `otp_sent` | System | One OTP message is handed to the SMS provider. Counts towards the OTP request limit. A resend of a valid OTP fires this event and not `otp_generated`. | `login_attempt_id`, `otp_id`, `driver_id`, `send_type`, `same_otp`, `messages_in_window` | 1.1 Step 6; 1.4 Step 5; Terms |
| E10 | `otp_send_failed` | System | The System fails to send an OTP message. Does not count towards the limit. | `login_attempt_id`, `otp_id`, `driver_id`, `send_type`, `failure_reason` | 1.5; Decision 6 |
| E11 | `otp_screen_viewed` | App | The OTP screen is shown: after an OTP was sent, or after "Next" for a number whose OTP is still valid (nothing is sent then). | `login_attempt_id`, `otp_id`, `arrived_from`, `resend_available_in_seconds` | 1.1 Step 6 |
| E12 | `otp_submitted` | App | "Next" is selected on the OTP screen. One per selection. | `login_attempt_id`, `otp_id`, `code_length`, `attempt_number` | 1.1 Step 7 |
| E13 | `otp_rejected` | System | The System refuses the code at "Next" on the OTP screen: it does not match or was used, it expired, or the number or type changed after the OTP was sent. | `login_attempt_id`, `otp_id`, `driver_id`, `reason`, `attempt_number`, `otp_age_seconds`, `code_length` | 1.3 |
| E14 | `resend_otp_tapped` | App | "Resend OTP" is selected. It can only be selected 10 seconds after the last send. | `login_attempt_id`, `otp_id`, `seconds_since_last_send` | 1.4 Step 3 |
| E15 | `resend_rejected` | System | The System refuses a resend: the number or type changed, or the OTP request limit is reached. The message shows under the OTP field. | `login_attempt_id`, `otp_id`, `driver_id`, `reason`, `retry_after_minutes` | 1.4 Step 6 |
| E16 | `back_tapped` | App | The back arrow is selected on the number screen or the OTP screen. After the OTP screen it is the way to correct a wrong number. | `login_attempt_id`, `from_screen` | Use Case 1 intro |
| E17 | `login_completed` | System | The System logs the driver in. Carries the facts it used to decide, so a login that broke a rule can be found afterwards. | `login_attempt_id`, `otp_id`, `driver_id`, `hub_id`, `driver_type`, `otp_age_seconds`, `otp_already_used`, `code_matched`, `otp_attempt_number`, `otp_messages_this_attempt`, `other_phones_logged_out`, `active_sessions_after_login` | 1.1 Steps 8 and 9; 1.7 |
| E18 | `login_succeeded` | App | The app shows the home screen after a login. Ends the login funnel on the app side. | `login_attempt_id`, `otp_id`, `duty_status` | 1.1 Step 9 |

### Session

| ID | Event | Sent by | Fires when | Properties | PRD |
|---|---|---|---|---|---|
| E20 | `logout_tapped` | App | "Log out" is selected in the header of the home screen. | `duty_status` | 1.6 Step 1 |
| E21 | `logout_sheet_dismissed` | App | The log out sheet is closed without logging out: "Stay logged in", the close icon, or the space outside the sheet. | `how`, `duty_status` | 1.6 Step 4 |
| E22 | `logout_confirmed` | App | "Log out" is selected in the sheet. | `duty_status` | 1.6 Step 3 |
| E23 | `session_ended` | System | A login ends, for any reason. The System sends it, so it is recorded even when the phone is offline. | `driver_id`, `hub_id`, `reason`, `session_age_seconds`, `duty_status_at_end`, `ended_after_new_login_ms` | 1.6; 1.7 Step 2; 1.8 Step 2; Side effects |
| E24 | `session_end_noticed` | App | A phone shows the welcome screen because its login was ended by something other than this driver's own log out. Measures how long the phone took to find out; the PRD asks for immediately. | `reason`, `noticed_via`, `seconds_since_session_ended` | 1.7 Step 3; 1.8 Step 3; Side effects |

### Duty

| ID | Event | Sent by | Fires when | Properties | PRD |
|---|---|---|---|---|---|
| E25 | `home_viewed` | App | The home screen shows the duty status: after "Checking your duty…" ends, or at once when the phone cannot reach the System (last status received). Not fired again after a swipe; `duty_swipe_confirmed` covers that. | `duty_status`, `status_source`, `load_time_ms`, `open_duty_age_hours` | 2.1 Step 1; 2.2 Step 1; 2.3 Step 5; 2.5 Step 2 |
| E26 | `offline_notice_shown` | App | The notice "You are offline. Connect to update your duty." appears. | `duty_status` | 2.3 Step 6 |
| E27 | `offline_notice_cleared` | App | The offline notice goes because the phone can reach the System again. | `duty_status`, `duration_seconds` | 2.3 Step 6 |
| E28 | `duty_swipe_started` | App | The driver starts moving the swipe control. Creates `swipe_id`. | `swipe_id`, `requested_status` | 2.3 Step 1 |
| E29 | `duty_swipe_abandoned` | App | The swipe is let go before its end. The control returns and no message shows. | `swipe_id`, `requested_status`, `progress_pct` | 2.3 Step 2 |
| E30 | `duty_swipe_completed` | App | The swipe reaches its end and the app sends it to the System. | `swipe_id`, `requested_status` | 2.1 Step 2; 2.2 Step 2 |
| E31 | `duty_swipe_received` | System | Every duty swipe that reaches the System, whatever the outcome. This is the "received" in "Duty starts on an open duty". | `swipe_id`, `driver_id`, `hub_id`, `requested_status`, `status_before`, `outcome` | 2.1 Step 3; 2.2 Step 3; 2.4; 1.7 Step 3 |
| E32 | `duty_started` | System | The System records a duty start. | `duty_id`, `swipe_id`, `driver_id`, `hub_id`, `started_at`, `open_duties_before` | 2.1 Step 3 |
| E33 | `duty_ended` | System | The System records a duty end: by a swipe, or because the driver's type changed to Mid mile. | `duty_id`, `swipe_id`, `driver_id`, `hub_id`, `ended_at`, `ended_by`, `duration_seconds`, `crossed_midnight`, `open_duties_before` | 2.2 Step 3; Side effects |
| E34 | `duty_swipe_confirmed` | App | The app shows the result of a swipe after the System answered: the new status, or "You are already on duty." / "You are already off duty.". | `swipe_id`, `requested_status`, `result`, `round_trip_ms` | 2.1 Step 4; 2.2 Step 4; 2.4 |

### Request failures (any flow)

| ID | Event | Sent by | Fires when | Properties | PRD |
|---|---|---|---|---|---|
| E19 | `request_failed` | App | The app shows a failure message because the phone cannot reach the System or the System fails: "We couldn't send the OTP. Try again.", "This action could not be completed. Please try again." or "We couldn't update your duty. Check your internet and try again." | `action`, `failure`, `message_shown`, `login_attempt_id`, `swipe_id` | 1.5; 1.6 Step 5; 2.3 Step 3 |

## 5. Property dictionary

**On most events**

| Property | Type | Values or format | On | Notes |
|---|---|---|---|---|
| event_source | string | `app` or `system` | all | Set by the sender. |
| driver_id | string | Driver Management ID | all once known | Absent before the System has found the driver. Super property in the app after login. |
| hub_id | string | Driver's hub in Driver Management | all once `driver_id` is known | The rollout is by cutover location, so every board is cut by this. Q4. |
| connection | string | `online` or `offline` | all app events | Whether the phone could reach the System when the event happened. |
| app_version | string | App build | all app events | Mixpanel's default app version field can carry it. |
| login_attempt_id | string | UUID made by the app at `login_started` | login events, `request_failed` | One run through login. The app sends it to the System with each request, so System events carry it too. |
| otp_id | string | Opaque ID made by the System | OTP events, `login_completed`, `login_succeeded` | Never the code. The System returns it to the app with each send. |
| swipe_id | string | UUID made by the app at `duty_swipe_started` | swipe events, `duty_started`, `duty_ended` | One swipe. Sent with the request so the System can echo it. |
| duty_id | string | ID made by the System | `duty_started`, `duty_ended` | One duty, from start to end. |

**On specific events**

| Property | Type | Values or format | On events | Notes |
|---|---|---|---|---|
| arrived_from | string | `welcome_screen_viewed`: `app_open`, `log_out`, `other_phone`, `number_changed`, `driver_type_changed`. `number_screen_viewed`: `welcome`, `otp_back`. `otp_screen_viewed`: `new_otp_sent`, `existing_otp_valid` | `welcome_screen_viewed`, `number_screen_viewed`, `otp_screen_viewed` | Where the screen was reached from. Lets the same welcome screen be counted by cause. |
| logged_in | boolean | `true`, `false` | `app_opened` | Whether the phone held a login when the app opened. |
| digits_entered | number | 0 to 10 | `number_submitted`, `number_invalid` | How many digits were in the field. Never the digits. |
| submit_number | number | 1, 2, 3 … | `number_submitted` | The nth "Next" on the number screen in this attempt. |
| reason | string | `number_invalid`: `empty`, `too_short`, `first_digit`. `number_rejected` and `resend_rejected`: `not_registered`, `otp_limit_reached`. `otp_rejected`: `incorrect`, `expired`, `not_registered`. `session_ended`, `session_end_noticed`: `driver_logged_out`, `other_phone_login`, `mobile_number_changed`, `driver_type_changed` (`session_end_noticed` never has `driver_logged_out`) | `number_invalid`, `number_rejected`, `resend_rejected`, `otp_rejected`, `session_ended`, `session_end_noticed` | `not_registered` covers both messages that read "This number is not registered…"; `detail` tells the causes apart. |
| detail | string | `no_driver`, `mid_mile`; empty for the limit | `number_rejected` | The user sees one message for both. The metric needs both. |
| retry_after_minutes | number | 1 to 60 | `number_rejected`, `resend_rejected` | The <x> in "Too many OTP requests. Please try again after <x> minutes." Only when `reason` is `otp_limit_reached`. |
| trigger | string | `first_request`, `request_after_expiry` | `otp_generated` | Why a new OTP was made. |
| validity_seconds | number | 3600 | `otp_generated` | The OTP's life, from the PRD. |
| send_type | string | `first`, `resend` | `otp_sent`, `otp_send_failed` | The first message of an OTP, or a later one. |
| same_otp | boolean | `true`, `false` | `otp_sent` | `true` when a resend repeats a still-valid OTP. |
| messages_in_window | number | 1 to 10 | `otp_sent` | OTP messages sent to this driver's number in the last 60 minutes, this one included. 10 is the limit. |
| failure_reason | string | To be listed with Communications | `otp_send_failed` | The SMS provider's or the System's reason. Q5. |
| code_length | number | 0 to 4 | `otp_submitted`, `otp_rejected` | Digits in the OTP field. Never the digits. |
| attempt_number | number | 1, 2, 3 … | `otp_submitted`, `otp_rejected` | The nth "Next" on the OTP screen for this OTP. |
| otp_age_seconds | number | 0 or more | `otp_rejected`, `login_completed` | Seconds since the OTP was generated, at the check. |
| resend_available_in_seconds | number | 0 to 10 | `otp_screen_viewed` | What the countdown showed when the screen opened. |
| seconds_since_last_send | number | 10 or more | `resend_otp_tapped` | Seconds from the last OTP message to the tap. |
| from_screen | string | `number`, `otp` | `back_tapped` | The screen the back arrow was selected on. |
| driver_type | string | `Last mile`, `Both`, `Mid mile` | `login_completed` | As held in Driver Management at login. `Mid mile` should never appear. |
| otp_already_used | boolean | `true`, `false` | `login_completed` | Whether the OTP had been used before this login. `true` is a rule break. |
| code_matched | boolean | `true`, `false` | `login_completed` | Whether the code matched the number's OTP. `false` is a rule break. |
| otp_attempt_number | number | 1, 2, 3 … | `login_completed` | Which "Next" on the OTP screen succeeded. 1 means first-attempt success. |
| otp_messages_this_attempt | number | 1 or more | `login_completed` | OTP messages sent in this login attempt. |
| other_phones_logged_out | number | 0 or 1 | `login_completed` | How many other phones this login logged out (PRD Use Case 1.7). |
| active_sessions_after_login | number | 1 | `login_completed` | Phones logged in for this driver once the login is done. Anything above 1 is a rule break. |
| duty_status | string | `on`, `off` | `login_succeeded`, `logout_tapped`, `logout_sheet_dismissed`, `logout_confirmed`, `home_viewed`, `offline_notice_shown`, `offline_notice_cleared` | The duty status the phone shows when the event happens. |
| status_source | string | `system`, `last_received` | `home_viewed` | `last_received` when the phone could not reach the System (PRD Use Case 2.3 Step 5). |
| load_time_ms | number | 0 or more; empty when not loaded | `home_viewed` | How long "Checking your duty…" showed. |
| open_duty_age_hours | number | 0 or more; empty when off duty | `home_viewed` | Age of the open duty when the home shows it. The home does not show it to the driver; this is for the forgotten-duty decision. |
| action | string | `send_otp`, `resend_otp`, `check_otp`, `log_out`, `duty_swipe`, `load_duty` | `request_failed` | What the driver tried. |
| failure | string | `no_connection`, `system_error`, `timeout` | `request_failed` | Why it failed, as far as the app can tell. |
| message_shown | string | `otp_not_sent`, `action_not_completed`, `duty_not_updated`, `none` | `request_failed` | Which of the PRD's three failure messages showed. |
| how | string | `stay_logged_in`, `close_icon`, `outside_tap` | `logout_sheet_dismissed` | How the sheet was closed. |
| session_age_seconds | number | 0 or more | `session_ended` | How long the login had lasted. |
| duty_status_at_end | string | `on`, `off` | `session_ended` | The duty status when the login ended. The PRD says logging out leaves it unchanged. |
| ended_after_new_login_ms | number | 0 or more; empty unless `reason` is `other_phone_login` | `session_ended` | System time between the new phone's login and this phone's end. The PRD says the same step. |
| noticed_via | string | `live_update`, `app_open`, `rejected_request` | `session_end_noticed` | How the phone found out. The values are the PRD's cases: at once, next time opened, next action. |
| seconds_since_session_ended | number | 0 or more | `session_end_noticed` | System time of the end to the time the phone noticed. Uses a time the System sends the phone. |
| requested_status | string | `on`, `off` | swipe events | What the swipe asked for. |
| status_before | string | `on`, `off` | `duty_swipe_received` | What the System held when the swipe arrived. |
| outcome | string | `recorded`, `already_on_duty`, `already_off_duty`, `refused_not_logged_in`, `refused_driver_type` | `duty_swipe_received` | `refused_not_logged_in` is a swipe from a phone whose login had ended (PRD Use Case 1.7 Step 3). |
| progress_pct | number | 0 to 99 | `duty_swipe_abandoned` | How far the thumb had gone when it was let go. |
| result | string | `recorded`, `already_on_duty`, `already_off_duty` | `duty_swipe_confirmed` | What the app was told. `already_*` is the PRD's "screen is out of date" case. |
| round_trip_ms | number | 0 or more | `duty_swipe_confirmed` | From the swipe reaching its end to the result showing. |
| started_at | string | ISO 8601, +05:30 | `duty_started` | The System's start time, as the PRD records it. |
| ended_at | string | ISO 8601, +05:30 | `duty_ended` | The System's end time. |
| ended_by | string | `driver_swipe`, `driver_type_changed` | `duty_ended` | Who ended the duty. The PRD allows no other ender in this release. |
| duration_seconds | number | 0 or more | `duty_ended`, `offline_notice_cleared` | For `duty_ended`: end minus start. |
| crossed_midnight | boolean | `true`, `false` | `duty_ended` | Whether the duty spanned midnight (IST). The PRD allows it. |
| open_duties_before | number | `duty_started`: 0. `duty_ended`: 1 | `duty_started`, `duty_ended` | Open duties the driver had just before this record. Any other value is an out-of-order record. |

## 6. Metrics from the PRD

Every metric in PRD section 4, as a Mixpanel report. A kill criterion in PRD section 5 is the same check read as an alert (section 8).

| PRD metric | Type | In Mixpanel | Joined on | Notes |
|---|---|---|---|---|
| First-attempt login success | Success | Insights, formula A ÷ B. A: unique `otp_id` on `login_completed` where `otp_attempt_number` = 1. B: unique `otp_id` on `otp_submitted`. | `otp_id` | Breakdown by `hub_id`. The target is to be set from the baseline this produces. |
| Duty swipes recorded | Success | Insights, formula A ÷ B. A: unique `swipe_id` on `duty_swipe_received` where `outcome` is `recorded`, `already_on_duty` or `already_off_duty`. B: unique `swipe_id` on `duty_swipe_completed`. | `swipe_id` | Read a day late, so swipes kept on an offline phone have arrived. The target is to be set from the baseline. |
| Time to log in | Lead | Funnel `number_submitted` → `login_succeeded` on `login_attempt_id`, median time to convert, window 1 hour. | `login_attempt_id` | Both events are from the app, so the phone's clock cancels out. Completed logins only, as the PRD says. |
| OTP messages sent per login | Lead | Insights, formula A ÷ B. A: total `otp_sent`. B: total `login_completed`. Also the spread of `otp_messages_this_attempt` on `login_completed`. | none | Shows resend pressure and SMS cost. |
| Numbers rejected on the number screen | Lead | Insights, formula A ÷ B. A: `number_rejected` where `reason` = `not_registered`. B: `number_submitted`. | none | The denominator is every "Next", including ones the app refused with `number_invalid`, as the PRD says. A rejection for `otp_limit_reached` is not in A. |
| Logins outside the rules | Check | Count of `login_completed` where `driver_id` is not set, or `driver_type` = `Mid mile`, or `otp_already_used` = `true`, or `otp_age_seconds` > 3600, or `code_matched` = `false`. | none | Should be zero. Kill criterion: any. |
| OTP messages that fail to send | Check | Insights, formula A ÷ (A + B). A: `otp_send_failed`. B: `otp_sent`. | none | Kill criterion: threshold not set in the PRD (Q8). |
| Drivers logged in on more than one phone | Check | Count of `login_completed` where `active_sessions_after_login` > 1. Support: `session_ended` where `reason` = `other_phone_login` and `ended_after_new_login_ms` is above the limit Engineering sets. | none | Should be zero. Kill criterion: any. |
| Duty starts on an open duty | Check | Insights, formula A ÷ B. A: `duty_swipe_received` where `requested_status` = `on` and `status_before` = `on`. B: `duty_swipe_received` where `requested_status` = `on`. | none | These are the out-of-date screens of PRD Use Case 2.4, not bugs. Kill criterion: threshold not set in the PRD (Q8). |
| Duty records out of order | Check | Count of `duty_ended` where `open_duties_before` is not 1, plus `duty_started` where `open_duties_before` is above 0. | none | Should be zero. Kill criterion: any. |

**Questions this also answers (not PRD metrics)**

- How often does a driver abandon the swipe, and how far does the thumb get? (`duty_swipe_abandoned.progress_pct`)
- How long do drivers spend offline with the app open, per hub? (`offline_notice_shown`, `offline_notice_cleared.duration_seconds`)
- How long does a phone take to find out another phone logged in? (`session_end_noticed.seconds_since_session_ended`)
- How many wrong codes before a success, and how often is the OTP expired by the time the code is entered? (`otp_rejected`, `login_completed.otp_attempt_number`)
- How long are duties, and how many are open far longer than a shift? This is the evidence for the forgotten-duty decision. (`duty_ended.duration_seconds`, `crossed_midnight`, `home_viewed.open_duty_age_hours`)

## 7. Expected events by use case

The order a tester should see in Mixpanel's live view. [app] is sent by the phone, [system] by the System.

| Use case | Case | Events in order |
|---|---|---|
| 1.1 | A registered driver logs in | [app] `app_opened`, `welcome_screen_viewed`, `login_started`, `number_screen_viewed`, `number_submitted` → [system] `otp_generated`, `otp_sent` → [app] `otp_screen_viewed`, `otp_submitted` → [system] `login_completed` (and `session_ended` with `other_phone_login` if another phone was logged in) → [app] `login_succeeded`, `home_viewed` |
| 1.2 | The number fails a check | [app] `number_submitted` → `number_invalid` (format), or [system] `number_rejected` (`not_registered` or `otp_limit_reached`). No `otp_generated` or `otp_sent` |
| 1.3 | The OTP is wrong or expired | [app] `otp_submitted` → [system] `otp_rejected` (`incorrect`, `expired` or `not_registered`). No `login_completed` |
| 1.4 | A resend | [app] `resend_otp_tapped` → [system] `otp_sent` (`send_type` = `resend`, `same_otp` = `true`); after expiry `otp_generated` first, then `otp_sent` with `same_otp` = `false`; or `resend_rejected` |
| 1.4 | Wrong number, back, same number with a valid OTP | [app] `back_tapped`, `number_screen_viewed` (`otp_back`), `number_submitted` → `otp_screen_viewed` (`existing_otp_valid`). No `otp_sent` |
| 1.5 | The OTP cannot be sent or checked | [app] `request_failed` (`send_otp`, `resend_otp` or `check_otp`). If the System failed to send: [system] `otp_send_failed` |
| 1.6 | A driver logs out | [app] `logout_tapped`, `logout_confirmed` → [system] `session_ended` (`driver_logged_out`) → [app] `welcome_screen_viewed` (`log_out`). Stay logged in: `logout_tapped`, `logout_sheet_dismissed`. No connection: `logout_confirmed`, `request_failed` (`log_out`) |
| 1.7 | The driver logs in on a second phone | Phone B as 1.1, with `login_completed.other_phones_logged_out` = 1 → [system] `session_ended` (`other_phone_login`, `ended_after_new_login_ms`) → phone A: `session_end_noticed`, `welcome_screen_viewed` (`other_phone`). A swipe by phone A after that: [system] `duty_swipe_received` (`refused_not_logged_in`) |
| 1.8 | The mobile number is changed while logged in | [system] `session_ended` (`mobile_number_changed`) → [app] `session_end_noticed`, `welcome_screen_viewed` (`number_changed`) |
| 2.1 | A driver goes on duty | [app] `app_opened`, `home_viewed` (`off`) → `duty_swipe_started`, `duty_swipe_completed` → [system] `duty_swipe_received` (`recorded`), `duty_started` → [app] `duty_swipe_confirmed` (`recorded`) |
| 2.2 | A driver goes off duty | As 2.1 with `home_viewed` (`on`), [system] `duty_ended` (`driver_swipe`) and `duty_swipe_confirmed` |
| 2.3 | The swipe does not complete | Let go early: [app] `duty_swipe_started`, `duty_swipe_abandoned`. No connection: `duty_swipe_completed`, `request_failed` (`duty_swipe`, `duty_not_updated`). Offline notice: `offline_notice_shown`, later `offline_notice_cleared` |
| 2.3 | The app is opened with no connection | [app] `app_opened` (`connection` = `offline`), `offline_notice_shown`, `home_viewed` (`status_source` = `last_received`) |
| 2.4 | The screen is out of date | [app] `duty_swipe_completed` → [system] `duty_swipe_received` (`already_on_duty` or `already_off_duty`), no `duty_started` or `duty_ended` → [app] `duty_swipe_confirmed` (`already_*`) |
| 2.5 | The driver never ends the duty | Next open: [app] `home_viewed` (`on`, `open_duty_age_hours` above a shift). At the swipe: [system] `duty_ended` (`crossed_midnight` = `true`, long `duration_seconds`) |
| Side effect | The type changes to Mid mile while on duty | [system] `duty_ended` (`driver_type_changed`), `session_ended` (`driver_type_changed`) → on the phone's next action: [app] `session_end_noticed` (`rejected_request` or `app_open`), `welcome_screen_viewed` (`driver_type_changed`) |

## 8. Funnels, boards and alerts

**Funnels**

| Funnel | Steps | Grouped by | Window | Answers |
|---|---|---|---|---|
| Login | `welcome_screen_viewed` → `login_started` → `number_screen_viewed` → `number_submitted` → `otp_screen_viewed` → `otp_submitted` → `login_succeeded` | `login_attempt_id` | 1 hour (an OTP lives 60 minutes) | Where drivers drop out of login, by `hub_id` and `app_version`. |
| OTP | `otp_generated` → `otp_sent` → `otp_submitted` → `login_completed` | `otp_id` | 1 hour | How many OTPs are used, and how many messages they cost. |
| Duty swipe | `home_viewed` → `duty_swipe_started` → `duty_swipe_completed` → `duty_swipe_confirmed` | `swipe_id`, then driver | 10 minutes (proposed) | Whether drivers who open the home go on or off duty, and where swipes are lost. |

**Boards**

| Board | Contains |
|---|---|
| Login | Login funnel, first-attempt login success, time to log in, numbers rejected, rejections by reason. |
| OTP and SMS | OTP messages per login, resend rate, send failures, `messages_in_window` near 10, OTPs expired before use. |
| Duty | Duty swipes recorded, swipes abandoned, round trip time, duty starts on an open duty, duty lengths, offline time. |
| Session integrity | Logins outside the rules, two phones, time to end the other phone, time for a phone to notice. |
| Rollout by hub | Every board above, cut by `hub_id`, for the first cutover location and then each one that follows. |

**Alerts (the PRD's kill criteria)**

| Alert | Condition | Source | Threshold |
|---|---|---|---|
| Login outside the rules | Any `login_completed` that matches the check in section 6. | Kill criterion, Stage 1 | Any |
| Two phones logged in | Any `login_completed` with `active_sessions_after_login` above 1. | Kill criterion, Stage 1 | Any |
| Duty record out of order | Any `duty_ended` or `duty_started` that matches the check in section 6. | Kill criterion, Stage 1 | Any |
| OTP messages failing to send | `otp_send_failed` share above a threshold. | Kill criterion, Stage 1 | Not set in the PRD (Q8) |
| Duty starts on an open duty | `duty_swipe_received` share above a threshold. | Kill criterion, Stage 1 | Not set in the PRD (Q8) |

## 9. QA and data quality

| Check | How |
|---|---|
| Every event fires | In a test build, run each row of section 7. Mixpanel's live view shows the events in the listed order, from the listed source, with every listed property present and of the right type. |
| Properties use the listed values | No value outside section 5. A new value goes into this document first. |
| No duplicates | No two System events share a `$insert_id`. Repeating a request does not repeat its event. |
| The two keys join | Every `login_completed` has a `login_succeeded` with the same `login_attempt_id`, except when the app was closed first. Every `duty_started` and `duty_ended` by a swipe has a `duty_swipe_received` with the same `swipe_id` and `outcome` = `recorded`. |
| Offline events arrive with their real time | Do a swipe with the phone offline, then reconnect. The app events show the time of the swipe, not the time of the reconnect. |
| Rule breaks are visible | In a test build, force each rule break once (an expired OTP accepted, a second phone left logged in, a duty end with no start). The matching alert fires. |
| Boards before the first driver | Every board and alert in section 8 exists and shows test data before Stage 1 starts. |
| Test traffic is separable | Test drivers carry a property or a driver list that keeps them out of the Stage 1 boards. |

## 10. Privacy

- No mobile number, in any form. A device's `$device_id` and the driver's `driver_id` are enough to follow an attempt; a hash of the number is not used in v1.
- No OTP code, and no part of it. `code_length` is the number of digits typed, nothing more.
- No driver name, vehicle number or phone location. None are needed for any metric in the PRD.
- `driver_id` and `hub_id` are the only identifiers on driver events. Who in the company can open driver-level events and for how long they are kept is for Analytics to decide (Q9).

## 11. Open questions and assumptions

| # | Question | Why it matters | Owner |
|---|---|---|---|
| Q1 | Which Mixpanel project does the rider app use? Recommended: a new one. If it shares the customer app's, every event name gets the prefix `rider_`. | Names such as `app_opened` and `home_viewed` may already exist in the customer project, and driver data should not mix with customer funnels. This draft was written without access to Mixpanel, so existing names were not checked. | Analytics |
| Q2 | Is Simplified ID Merge on, with `driver_id` as the user ID and `$device_id` before login? | Section 3 depends on it. It decides whether pre-login events join the driver's later events. | Engineering, Analytics |
| Q3 | How does the System send its 11 events: straight to Mixpanel, or through the data pipeline that feeds Redshift? | It decides `$insert_id` handling, delay, and whether a retry can double-count. | Engineering |
| Q4 | Which Driver Management field is the driver's hub, and is it stable? Is there a field for the cutover location? | Every board is cut by hub or location, and the PRD's stages are by location. | Engineering |
| Q5 | Will the SMS provider's delivery receipt be recorded, and what are the reasons for `failure_reason`? | The PRD has no delivery receipt. Without it a missing SMS cannot be separated from an unsent one. The failure reasons come from Communications. | PM, Engineering |
| Q6 | PRD gap: what does the home show if the duty status request fails while the phone thinks it is online? | Use Case 2.1 Step 1 shows "Checking your duty…" and says nothing for a failure. This document logs `request_failed` with `action` = `load_duty`, and the screen needs a rule. | PM |
| Q7 | PRD gap: does the app send a code with fewer than 4 digits to the System? | If it does, the System fires `otp_rejected`. If it does not, the app needs its own event. The PRD says only that the code does not match. | PM, Engineering |
| Q8 | What are the thresholds for OTP send failures and for duty starts on an open duty? | PRD section 5 says "threshold not yet set" for both, so the two alerts cannot be set. A baseline from Stage 1 can set them. | PM |
| Q9 | Who can see driver-level events, and for how long are they kept? | Driver events identify a person by `driver_id`. | Analytics |
| Q10 | How long does the app keep an event while the phone is offline, and how many? | Events past that limit are lost, which lowers the numerators of "Duty swipes recorded" and the counts of offline time. | Engineering |

**Assumed in this draft**

- The funnel windows (1 hour, 10 minutes) are proposals. The 1 hour follows the OTP's 60-minute life.
- `swipe_id` and `login_attempt_id` are made by the app and sent with each request. The System echoes them on its events. If the System cannot receive them, the two ratio metrics in section 6 cannot be built.
- The System sends the phone the time a session ended and the time a duty started, so that `seconds_since_session_ended` and `open_duty_age_hours` can be filled. The home screen never shows them to the driver.
- The thumb's completion point is a design value, so `duty_swipe_abandoned.progress_pct` is read against whatever the design sets.

**Considered, not included**

- SMS delivery receipts: not in the PRD (Q5).
- Keystrokes, screen time and scroll: no metric needs them.
- A hash of the mobile number to follow abuse of the OTP request limit: a privacy cost for a case `messages_in_window` and `$device_id` already cover.
- An experiment property: there is no experiment in this PRD.
