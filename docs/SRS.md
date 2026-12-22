# LNM MUN ’27 Website
## Software Requirements Specification · Working draft

LNM MUN ’27 is the flagship Model United Nations conference of the LNMIIT Debate Society (DebSoc). Before registration, a student needs enough information to choose a committee and apply. After applying, they need to know whether their registration and payment have been confirmed and which portfolio to prepare for. During the conference, the same site should help them find the next session, the dress code, and any changes.

### 1. Who uses the site?

| Person | What they can do |
| --- | --- |
| Visitor | Browse conference information, compare committees, download published guides, and register. Public information is available without signing in. |
| Delegate | Return to a private dashboard to view their own registration, payment status, and allocation. |
| Organizer | Review registrations, record the result of manual payment checks, assign portfolios, and keep public information current. A restricted backend admin view is sufficient for updating records. |

### 2. Public conference information

**Home.** Display the LNM MUN ’27 name and logo, conference dates, venue, tagline or theme, and a short introduction. A prominent **Register Now** button opens the registration form. Provide direct links to Committees, Team, and Schedule. The countdown is optional and depends on a confirmed start time.

**About DebSoc.** Introduce the organizing society and its relationship to LNMIIT. Explain the conference’s vision and mission in terms a first-time delegate can understand. Include what distinguishes this edition and a short account of previous editions using details supplied by DebSoc. Link past editions to their photographs where available.

**Committees.** Let visitors compare committee names and agendas before selecting their preferences. Each committee needs a description of its work, the agenda for this edition, Executive Board names and designations, a downloadable background guide, and its own country/portfolio matrix. The matrix lists the countries a delegate can represent or the named portfolios they can hold in that committee. Clearly identify resources awaiting publication. The matrix is a reference for applicants. Each delegate’s actual assignment appears in their dashboard.

**Executive Board and Secretariat.** List Secretariat members by name and designation. Group Executive Board members by committee and use the same names and designations on the committee detail page.

**Two-day itinerary.** Publish the schedule and dress code for each day. Each session should show its time, name, and venue when confirmed. If committees meet in different rooms or at different times, identify the committee on the relevant entry.

**Announcements.** Show dated notices for deadlines and schedule changes, newest first. A change notice should identify the affected session or deadline and its new details. When a session changes, the organizer also updates the itinerary so someone who goes straight to Schedule sees the current information.

**Gallery.** Publish photographs from previous MUN editions and DebSoc events. Identify the event or edition for each group so applicants can tell what they are viewing.

**Contact Us.** Publish the organizing team’s contact email, phone number, Instagram, and the institution’s postal address. Include a Google Maps link to the conference venue so a delegate can open directions on arrival.

### 3. Individual registration

One application covers one participant. **Register as** determines which questions appear. Both paths end with accommodation and queries.

| Who answers | Fields | Required |
| --- | --- | --- |
| Everyone | Full name, school or institution, grade or year for the current academic session, contact number, and email for allotment correspondence. Collect the email once. | All |
| Everyone | Register as **Delegate** or **International Press**. | Choose one |
| Delegate | First-choice committee and three ranked portfolio preferences for that committee. Then second-choice committee and three ranked portfolio preferences for that committee. Show each selected committee’s agenda and link its country/portfolio matrix beside its three preferences. Each preference must come from that committee’s matrix. | Both committees and all six portfolio choices |
| Delegate | Provide a Google Drive link to a CV, type previous MUN experience, or do both. Store the link with the private application. Ask the applicant to give the Secretariat viewing access. Explain that the Secretariat considers the CV when allocating portfolios and may assign one at its discretion if the applicant omits it. First-time applicants can leave both fields blank. | Optional |
| International Press | Select one role from Photographer or Caricaturist, the roles offered last year. Skip the committee, portfolio, and MUN experience questions. | Optional in last year’s form |
| Everyone | “Do you want accommodation?” with Yes and No options. | Choose one |
| Everyone | “Is there anything you would like us to know?” followed by current organizer contact details for further queries. | Optional response |

Use the ’27 committee list, matrices, academic session, deadline, and contacts supplied by DebSoc. Confirm this edition’s Press roles before publishing.

Show the submission deadline on the form. Once it passes, display “Applications closed” and decline new submissions, including from a form opened earlier. While applications are open, identify invalid or missing answers beside the relevant field and preserve entered answers for correction. Validate and save only the selected registration path. Show confirmation after the application is saved. If saving fails, allow a retry. A repeated click on Submit should produce one application.

#### Payment form

### 4. Delegate dashboard and organizer updates

The dashboard answers three separate questions. The labels below are proposed wording for the first version.

| Delegate’s question | Immediately after submission | What updates it |
| --- | --- | --- |
| Has my registration been received? | **Submitted** | An organizer reviews the application and marks it **Confirmed** when DebSoc accepts it. |
| Has my payment been checked? | **Pending confirmation** | An organizer matches the payment to the registration and marks it **Confirmed**. |
| Which portfolio should I prepare for? | **Awaiting allocation** | The Secretariat emails the provisional allotment and payment instructions after reviewing the application. Show the allotted committee and portfolio as provisional until the organizer verifies payment. For Press, show the assigned role. |

Each update belongs to one delegate’s record. An allotment can be shown as confirmed only once the organizer has verified payment and recorded the assignment. Application submission alone confirms receipt. The delegate can return later and see the latest saved values. Access to private records must be checked before the site returns any delegate information. Only authorized organizers can edit statuses and allocations.

### 5. Delivery and acceptance

Build in two increments. At each review, ask a DebSoc member to try the following tasks with sample data on a phone.

| Increment | Demonstration |
| --- | --- |
| **1 · Open registrations** | Starting on Home, find the dates and venue, compare two committee agendas, find a contact, and apply as a first-time delegate. Correct an invalid email without retyping the form. Choose two committees and check that each preference group offers countries or portfolios from its own matrix. Submit three choices per committee and leave experience blank. Then submit a Press application with an accommodation request. Check that it saves without committee preferences. Verify that a submission after the deadline is declined. |
| **2 · Support delegates** | Record a provisional portfolio for one of two sample delegates. Verify that it can be confirmed after manual payment verification. Check that each sees only their own record. Then open a published guide, find the Secretariat, browse a previous edition, and locate a rescheduled Day 2 session and its dress code from the public site. |

Before the dashboard opens, the team needs to choose how returning delegates verify their identity. Conference dates, committee details, fees, and other event copy should come from the organizers as they are confirmed.

See the [design notes](DESIGN.md) for page layout and interaction details.
