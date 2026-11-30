# 7. Schedule the internal prep meeting

<div class="timebox">15 minutes · Lab clock 90–105 · Source Module 10</div>

Give the **Interview Agent** limited Work IQ access. Prepare questions, find available times, then confirm **one real internal test meeting**. We skip the independent calendar probe, attendee-mailbox inspection, and saved evaluations.

::: warning Real calendar side effect
Use your **controlled workshop account** and a consenting **internal test colleague with a provisioned mailbox**. Work IQ/People/Calendar access and any organizational approvals must already be available. Never invite the fictional candidate or use personal/production accounts for this exercise. If the prerequisites are missing, observe the facilitator and mark scheduling incomplete; do not invent availability or claim a booking.
:::

## Add only the required Work IQ sources {#configure-work-iq}

1. Open **Interview Agent → Build → Tools → Add tool**.

    ![Agent Academy: Interview Agent Tools](../public/images/m10-10-1-1-interview-agent-build-ready.png)

1. Select the **MCP** filter.

    ![Agent Academy: MCP tool catalog](../public/images/m10-10-1-2-work-iq-catalog.png)

1. Select **Work IQ** and review its **Sources**.

    ![Agent Academy: Work IQ Sources](../public/images/m10-10-1-3-user-connection.png)

1. Remove **SharePoint, OneDrive, Outlook mail, and Teams**. Under **Configure People**, set **Access level** to **Read-only**.

    ![Agent Academy: People Read-only](../public/images/m10-10-1-4-user-only-connected.png)

1. Select **Back to Sources → Configure Calendar** and set **Access level** to **Read-write**.

    ![Agent Academy: Calendar Read-write](../public/images/m10-10-1-5-calendar-connection.png)

1. Return to **Sources**, confirm only **People: Read-only** and **Calendar: Read-write**, then select **Add**. Complete your authorized connection setup if prompted.

    ![Agent Academy: Work IQ installed beside Dataverse](../public/images/m10-10-1-6-calendar-connected.png)

## Keep booking supervised {#supervised-booking}

1. Open the Interview Agent's **Instructions**.

    ![Agent Academy: Interview Agent Instructions](../public/images/m10-10-3-1-interview-agent-build.png)

1. Append the following to the existing workshop instructions. The Dataverse tool stays **Maker + three read-only actions**; Calendar write access does not permit hiring-data writes.

    <<< @/public/downloads/scheduling-instructions.txt

    ![Agent Academy: scheduling instructions; append the workshop text above](../public/images/m10-10-1-8-safety-scheduling-instructions.png)

1. Select **Save → Publish → Publish agent**, then wait for publication to succeed. This updates the existing specialist rather than creating another agent.

    ![Agent Academy: save and publish the scheduling configuration](../public/images/m10-10-1-9-save-safety-scheduling-instructions.png)

## Prepare, find, and confirm once {#prepare-find-confirm}

Use the **Interview Agent's own Preview**, not a delegated calendar call, so any Work IQ consent card can be reviewed directly.

1. Open **Interview Agent → Preview → New chat**. Replace `A#####` with your saved application number and send:

    ```text
    Prepare five concise interview questions for the candidate and role linked
    to application A#####. Group them by evaluation criterion. Do not book a
    meeting yet.
    ```

    The specialist should prepare questions and offer a 30-minute internal prep meeting, without booking it. We use the application number directly—no return to Hiring Hub is needed.

    ![Agent Academy: meeting offered without booking; use your actual application rather than the screenshot's J1004 example](../public/images/m10-10-3-4-scheduling-offer-preview.png)

1. In the **same conversation**, replace the placeholder with your consenting internal test colleague's email and send:

    ```text
    Find 3 mutually free times for a 30-minute interview-prep meeting with
    <internal test colleague email> in the next five business days. Resolve
    the attendee with People and use Calendar FindMeetingTimes to verify both
    organizer and attendee availability. If availability cannot be verified,
    stop without proposing times. Reply with the attendee's name and three
    options in UTC. Do not create an event yet.
    ```

    Review any **Permission Required** cards and allow only the relevant people/calendar operations.

    ![Agent Academy: Work IQ permission requests in Preview](../public/images/m10-10-2-1-consent-cards.png)

1. Review the returned **verified** times and choose one. No second diagnostic chat is necessary. If mutual availability was not verified, stop before booking.

    ![Agent Academy: three mutually free UTC options](../public/images/m10-10-2-2-availability-options.png)

1. Replace every placeholder in the following block with your chosen option and actual test identities. Send it as one message in the same conversation **only if you intend to send the test invitation**.

    ```text
    I confirm this exact slot: <start ISO 8601 UTC timestamp ending Z> to
    <end ISO 8601 UTC timestamp ending Z>.
    Organizer: <your controlled workshop email>.
    Only attendee: <internal test colleague email>.
    Exact title: Interview prep - Power Platform Developer - ESPC26 test.

    Recheck availability for that exact slot; if it is no longer free, stop.
    Check for an existing event with this exact title, start, end, organizer,
    and attendee before creating one. Reuse an exact match; do not create a
    duplicate or substitute another time. Otherwise create the event and send
    the invitation. Read the created or reused event back with
    ListCalendarView, checking id, subject, start, end, attendees, organizer,
    and isCancelled. Confirm the title, attendees, date, time, and UTC zone
    concisely. Do not include join links, meeting IDs, or passcodes.
    ```

    ![Agent Academy: booked meeting confirmation; your title and times will differ](../public/images/m10-10-2-3-booking-confirmed.png)

**Minimum checkpoint:** an actual calendar result/readback matches your confirmed test meeting. A proposed time, a request to confirm, or an unsupported success claim is not a booking. Do not retry a timed-out create blindly; an invitation may already have been sent.

## Mission complete {#mission-complete}

You imported the foundation, connected a specialist, processed Avery's resume, generated a Word pack, and scheduled an internal prep meeting. This is the **fast-track slice of Modules 1, 2, 3, 5, 6, and 10**, not the complete Agent Academy curriculum or its badge.

After the session, cancel the **specific ESPC26 test meeting** through your normal calendar process so attendees receive the cancellation. Retain the environment if continuing the course; otherwise follow the [optional cleanup guidance](./05-verify#cleanup).

Continue with [Agent Academy and optional exercises](../extensions) for the builder-agent experience, full evaluations, safety configuration, workflows, and monitoring.
