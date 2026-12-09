# Blog Post Queue (posts 2-12, pre-written June 2026)

Companion to docs/PHASE5_EDITORIAL_CALENDAR.md. Approval status for every post lives in the status board below and nowhere else.

## How this works

- Claude drafts each post here as `02-<slug>.md` through `12-<slug>.md` with frontmatter date set to the placeholder `SET AT PUBLISH`.
- Dave reviews each draft in chat. When he approves it, its status below changes to **approved**.
- Every other Wednesday at 9am the scheduled task `biweekly-blog-draft-transform` stages the lowest-numbered **approved** post: sets the real date (format like "July 8, 2026"), moves the file to `src/content/blog/<slug>.md` with the number prefix dropped, marks it published here and in the calendar doc, and notifies Dave which post is waiting. It does not commit, push or publish anything. Dave's Grok Bot publishes whatever post is staged in src/content/blog/ every other Wednesday (changed Nov 10, 2026; Google Antigravity is no longer used for publishing).
- The task skips its run if fewer than 12 days have passed since the most recent published date below. It never stages a post that is not approved, and it never stages a post whose image file is missing from `public/images/blog/`.
- Images: every post gets a NEW image. Dave generates each one in Nano Banana from a prompt Claude provides with the draft; Claude converts it to webp under 150KB and saves it to `public/images/blog/`.

## Confirmed schedule (Dave, Sept 29, 2026)

Every other Wednesday. These are planned dates only; the Published column below is filled in only when a post actually ships, and a post still has to be approved on the status board before the task will stage it.

- Wed Sept 30, 2026: post 6, Do Online Weight Loss Coaches Work?
- Wed Oct 14, 2026: post 16, How Much Does Online Personal Training Cost?
- Wed Oct 28, 2026: post 17, What Happens in Your Free First Personal Training Session (Chicago)
- Wed Nov 11, 2026: post 7, How Long Does It Take to See Results With a Personal Trainer?
- Wed Nov 25, 2026: post 18, In-Home Personal Trainer vs Private Studio in Chicago: Which Fits You? (approved by Dave Nov 10, 2026, image done. Must NOT ship before Wed Nov 25, 2026.)
- Wed Dec 9, 2026: post 19, Training With a Partner in Chicago: 1-on-1 vs Semi-Private Sessions (approved by David Nov 24, 2026, image done. Must NOT ship before Wed Dec 9, 2026.)

This replaces an earlier plan that put post 17 on Oct 7. These dates are the earliest each post may ship: the task must not stage post 16 before Wed Oct 14 or post 17 before Wed Oct 28, even though both are already approved. If a run happens early (a manual run, or the 12-day gap from the previous post allowing it), skip it and wait for the scheduled date.

## Status board

Statuses: not started / drafted / approved / published. Image: needed / done.

| # | File | Working title | Status | Image | Published |
|---|------|---------------|--------|-------|-----------|
| 1 | (already live) how-much-does-a-personal-trainer-cost-in-chicago.md | How Much Does a Personal Trainer Cost in Chicago? (2026 Guide) | published | done | June 10, 2026 |
| 2 | 02-best-low-impact-workouts-for-weight-loss.md | The Best Low Impact Workouts for Weight Loss, From a Chicago Personal Trainer | published | done | June 24, 2026 |
| 3 | 03-how-to-choose-a-personal-trainer-for-weight-loss-in-chicago.md | How to Choose a Personal Trainer for Weight Loss in Chicago | published | done | July 8, 2026 |
| 4 | 04-30-minute-vs-60-minute-personal-training.md | 30-Minute vs 60-Minute Personal Training: Which Actually Gets Results? | published | done | September 2, 2026 |
| 5 | 05-personal-training-for-busy-professionals.md | Personal Training for Busy Professionals: Month-to-Month, In-Person or Virtual | published | done | September 16, 2026 |
| 6 | 06-do-online-weight-loss-coaches-work.md | Do Online Weight Loss Coaches Work? An Honest Look | published | done | September 30, 2026 |
| 7 | 07-how-long-does-it-take-to-see-results-with-a-personal-trainer.md | How Long Does It Take to See Results With a Personal Trainer? | published | done | November 11, 2026 |
| 8 | 08-best-personal-training-in-chicago.md | Best Personal Training in Chicago: How to Compare Your Options | not started | needed | |
| 9 | 09-what-a-12-week-transformation-actually-looks-like.md | What a 12-Week Transformation Actually Looks Like | not started | needed | |
| 10 | 10-personal-training-over-40.md | Personal Training Over 40: Why Joint-Friendly Beats No-Pain-No-Gain | not started | needed | |
| 11 | 11-how-to-stay-fit-through-a-chicago-winter.md | How to Stay Fit Through a Chicago Winter | not started | needed | |
| 12 | 12-how-to-get-through-the-holidays-without-losing-your-progress.md | How to Get Through the Holidays Without Losing Your Progress | not started | needed | |
| 13 | 13-is-personal-training-worth-it-in-chicago.md | Is Personal Training Worth It in Chicago? A Private Studio Reality Check | published | done | September 9, 2026 |
| 14 | 14-online-vs-in-person-personal-training.md | Online vs In-Person Personal Training: How to Pick | not started | needed | |
| 15 | 15-what-daily-check-ins-actually-mean.md | What Daily Check-Ins With a Coach Actually Mean | not started | needed | |
| 16 | 16-how-much-does-online-personal-training-cost.md | How Much Does Online Personal Training Cost? (2026 Guide) | published | done | October 14, 2026 |
| 17 | 17-what-happens-in-your-free-first-personal-training-session.md | What Happens in Your Free First Personal Training Session (Chicago) | published | done | October 28, 2026 |
| 18 | 18-in-home-personal-trainer-vs-private-studio-chicago.md | In-Home Personal Trainer vs Private Studio in Chicago: Which Fits You? | published | done | November 25, 2026 |
| 19 | 19-training-with-a-partner-in-chicago-1on1-vs-semi-private.md | Training With a Partner in Chicago: 1-on-1 vs Semi-Private Sessions | published | done | December 9, 2026 |

## Staging dates

The scheduled task stages the lowest-numbered approved post on its next run, subject to the 12-day gap rule. Beyond the confirmed schedule above, there is no fixed per-post calendar. Most recent published post: post 7 on November 11, 2026.

Cadence decision (Sept 17, 2026): one new post every other week. The off week goes to improving an existing page instead of publishing more.

## Intended order (approval controls what stages, not the file number)

Posts 14 and 15 come from the Querywright briefs pack and support the online training push. Posts 11 and 12 are seasonal and need their months.

1. Post 6, online weight loss coaches (approved) - Sept 30
2. Post 16, online training cost (approved by Dave Sept 29) - Oct 14 (added Sept 17; highest expected return, see below)
3. Post 17, free first session (approved by Dave Sept 29) - Oct 28
4. Post 7, how long results take - Nov 11
5. Post 11, Chicago winter (seasonal) - Nov 25
6. Post 12, holidays (seasonal) - Dec 9
7. Post 14, online vs in-person - Dec 23
8. Post 15, daily check-ins - Jan 6
9. Posts 8, 9, 10 after that

Updated Nov 24, 2026: David picked a new brief for the Wed Dec 9, 2026 slot and approved the draft the same day, with image done. That slot is post 19, Training With a Partner in Chicago: 1-on-1 vs Semi-Private Sessions. Approved by David Nov 24, 2026. Must NOT ship before Wed Dec 9, 2026. Posts 11 and 12 remain not started and seasonal.

Order updated Sept 29, 2026: post 17 added at Oct 28 (confirmed by Dave; this replaces an earlier Oct 7 plan), everything after it moved back one slot, and the Nov 11 double booking removed. Dates for posts 6, 16 and 17 are confirmed; dates from Nov 11 on are tentative. Posts 16 and 17 were approved by Dave Sept 29, 2026, so the not-before dates above (16 no earlier than Oct 14, 17 no earlier than Oct 28) are what hold them back. Because the task stages the lowest-numbered approved post, post 7 should not be approved until after post 17 is staged on Oct 28, or it would jump ahead of 16 and 17.

Briefs for the two new posts:
- Post 14: primary keyword "online personal training vs in person". A decision guide, not a sales pitch: the Lakeview studio for locals who want hands-on 30-minute sessions, online for distance, travel and schedule. Same coaches, different delivery. Dual CTA, free first session for locals and a free coaching call for everyone else. 1,400-1,800 words.
- Post 15: primary keywords "personal training with daily check-ins", "daily support". What a check-in actually is between workouts: logging, what the coach replies to, what happens on a missed day, nutrition notes. This is the wedge against template and AI programs. Link /online-training/. Do not promise response times beyond the published one (within 24 hours, usually faster). 1,200-1,600 words.
- Post 16: primary keywords "online personal training cost", "how much does online personal training cost", "average cost of online personal trainer". Added Sept 17 after reading Search Console. The Chicago cost post ranks position 1 to 3 nationally for dozens of "personal trainer cost" queries with almost no clicks, because the title says Chicago. Online coaching is a national product, so this post goes after that national cost intent directly. Tier table from 2026 industry pricing guides, Transform's $127/week stated plainly, plus a section answering "is $400 a month a lot for a personal trainer" (a real query in GSC). Do not let it cannibalize the Chicago post: this one is online-only and national, that one stays local and per-session.
