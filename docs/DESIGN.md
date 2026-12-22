# LNM MUN ’27 Website
## Design notes · Working draft

The visual direction is an elegant conference programme. Give the event identity space on Home, then use a quieter layout for reading agendas, completing the form, and checking session times. Colours, typefaces, and a component library can be selected once the event artwork and development stack are available.

### 1. Navigation

The following grouping keeps the site manageable for a small team. Sections can share a page.

| Destination | What belongs together |
| --- | --- |
| Home | Event introduction, Register Now, and quick links to Committees, Team, and Schedule. Keep a Dashboard link available for returning delegates. |
| About | DebSoc, the conference’s mission, previous editions, and gallery. Link each edition to the corresponding photos. |
| Committees | A short index leading to a shared detail layout for each committee. |
| Team | Secretariat first, then Executive Boards grouped by committee. |
| Schedule | Day 1 and Day 2, their dress codes, and dated announcements. Make announcements directly reachable from Home. |
| Contact | Contact details, institutional address, and venue directions. A footer link makes these reachable from the form as well. |

### 2. Page layouts

**Home.** Start with the logo, event name, and theme. Place dates and venue together above the registration button so a visitor can decide whether to attend. Follow with the short introduction and quick links. Use a real conference photograph when one is available. Put any optional countdown beside the confirmed dates.

**Committee detail.** Lead with the committee name and full agenda, followed by a short description. Place the committee’s own country/portfolio matrix beside its background guide and label the matrix with the committee name, then list the Executive Board. Use one layout for all committees. Let long agendas wrap naturally. A wide matrix can scroll within its own area on a phone. For an unpublished guide, display “Background guide coming soon” in place of a download link.

**Registration.** Start with personal details and the Delegate or International Press choice. For delegates, label each preference group with its rank and selected committee. Use the selected committee’s country/portfolio matrix for all three ranked choices and link it beside them. When a committee changes, refresh that group’s choices and clear any entries absent from its new matrix. Follow the preference groups with the experience section for an optional Google Drive CV link and typed experience. Label the field “Google Drive link to CV” and remind applicants to give the Secretariat viewing access. For Press, show the role choice and proceed directly to the shared accommodation and queries section. Keep one column on mobile. A successful submission acknowledges receipt of the application.

**Dashboard.** Keep registration, payment, and allocation visible together. For example, after an organizer issues a provisional allotment, the screen might read:

| Registration | Payment | Committee and portfolio |
| --- | --- | --- |
| Submitted | Pending confirmation | [Committee] · [Portfolio] (provisional) |

On a narrow screen, stack these as three labelled rows. Link to the assigned committee’s page once the allocation is available so the delegate can open the guide directly.

**Schedule and notices.** Use a heading for each day with its date and dress code directly below it. List sessions in time order, with time, session name, and venue on the same entry. A change notice should make sense on its own. For example, “Day 2 · [Committee] resumes at [new time] in [room].” Keep the revised time in the itinerary too.

### 3. Visual and implementation choices

- Use the event branding for the palette and one accent for primary actions. Pair a distinctive heading style with a readable body face. Keep long agendas and form labels in normal sentence case.
- Proposed styling tool: Tailwind CSS. Define shared colours, type styles, and spacing once and reuse them across pages.
- Choose one straightforward component library for buttons, navigation, fields, and tables. Establish spacing, typography, and button styles on Home and one committee page before splitting the remaining pages among developers.
- Keep committee names, agendas, and EB details in one shared list so the committee index, Team page, and form offer consistent information. Public content can be maintained in project files. Delegate records need private storage and restricted organizer access.
- When reviewing a page, try its main action with a keyboard and on a phone. Check that a long agenda wraps, status labels make sense without colour, and a form error identifies the field that needs attention.

The [SRS](SRS.md) defines the required content and the tasks used to review each increment.
