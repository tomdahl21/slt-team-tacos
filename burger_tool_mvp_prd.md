# Burger Interview Synthesis Tool – MVP PRD

**Version:** 1.0  
**Status:** MVP Definition  
**Last updated:** May 2026

---

## 1. Overview

### Product Statement
A lightweight web application that helps local burger restaurants synthesize insights from customer interviews without requiring AI extraction. Users manually tag interview data (toppings, locations, eating times, context) and the system aggregates findings into ranked insights.

### Why This Approach
- **No LLM extraction layer**: eliminates API costs (~$0.01–0.10 per interview), hallucination risk, and extraction prompt complexity
- **Manual tagging is faster for small datasets**: 5–20 interviews; users tag in 10–15 minutes per interview vs. building and debugging extraction logic
- **Full data ownership**: the team directly inputs what they heard; nothing is inferred or lost in translation
- **Immediate actionability**: generates ranked insights (top toppings, locations, times) in seconds with zero post-processing

### Target Users
- **Primary**: Restaurant owner or marketing manager running burger customer interviews
- **Secondary**: Interview team members (2–5 people) entering and reviewing interview data
- **Use frequency**: Weekly or bi-weekly during customer research phase (not ongoing)

### Success Metrics
- Time to insights: < 5 minutes from last interview tagged to dashboard ready
- Data quality: 100% accuracy (manual input, no hallucination)
- User effort: 10–15 minutes per interview (read raw text + tag structured fields)
- Iteration speed: change a topping name globally in < 30 seconds

---

## 2. Core Features (In Scope)

### 2.1 Interview Input & Storage
**What users do:**
- Paste raw interview transcript or notes (text only—no audio processing)
- System stores raw text exactly as entered, no modification

**Technical requirements:**
- Textarea input field with no character limit
- Store in database with auto-generated interview ID and timestamp
- Allow users to return and edit raw text anytime

### 2.2 Data Entry Form (Per Interview)
**What users do:**
- Read through raw interview text
- Manually tag structured fields via form:
  - **Toppings**: type name, press Enter to add tag (e.g., "bacon," "cheese," "pickles")
  - **Locations**: type location, press Enter (e.g., "McDonald's," "home," "local diner")
  - **Meal times**: checkboxes for breakfast, lunch, dinner, snack (multi-select allowed)
  - **Occasion/context**: checkboxes for solo, date, family, weekend, work, late-night, etc.
  - **Notes** (optional): free-text field for qualitative observations

**Technical requirements:**
- Tag-based UI for toppings and locations (add/remove dynamically)
- Checkboxes for categorical fields (meal times, occasions)
- Optional textarea for user notes
- Form validation: at least one topping or location required to save
- Save button persists all tags to database under that interview's ID

### 2.3 Summary Dashboard
**What users see:**
After tagging 2+ interviews, a summary page shows:
- **Top toppings** (ranked by count): "Bacon (8 mentions, 40%)", "Cheese (7, 35%)", etc.
- **Top locations** (ranked by count): "Home (12), McDonald's (8), Diner (6)"
- **Meal times breakdown**: Bar or pie chart showing Breakfast (3), Lunch (8), Dinner (9)
- **Occasions breakdown**: Solo (10), Date (5), Family (7), Weekend (12)

**Technical requirements:**
- Aggregation function counts all mentions across all interviews
- Percentage calculated as (mentions / total interviews) × 100
- Sorted descending by count
- Show top 10 for toppings/locations (no pagination needed)
- Real-time update (dashboard refreshes when new interview is saved)

### 2.4 Interview List & Management
**What users do:**
- View list of all uploaded interviews
- Click an interview to see:
  - Raw text (read-only or editable)
  - All tagged data side-by-side for review
  - Quick edit buttons to correct tags if needed
- Delete interviews if needed

**Technical requirements:**
- Table with columns: Date, Interview ID, Topping count, Location count, Status
- Click row to open detail view
- Detail view shows raw text + extracted tags in a split layout
- Edit button per field to modify tags post-hoc
- Delete button with confirmation dialog

### 2.5 Data Persistence
**What the system does:**
- Store all interviews in a database
- Preserve raw text, tags, and user notes
- Allow users to return later and view/edit interviews
- Export capability (see 3.4 below, lower priority)

**Technical requirements:**
- Database schema: `interviews` table with fields: id, createdAt, updatedAt, rawText, tags (JSON), notes, qualityFlag
- Tags stored as JSON: `{ toppings: [{ name, addedAt }], locations: [...], mealTimes: [...], occasions: [...] }`
- Auto-increment on save, no manual ID entry

---

## 3. Features (Out of Scope for MVP)

### 3.1 Audio Transcription
Requires infrastructure (speech-to-text API, file upload, storage). Users paste transcripts instead.

### 3.2 LLM Extraction
No AI-powered parsing. Removes complexity, cost, and hallucination risk.

### 3.3 Advanced Filtering
"Show toppings only for solo eaters" or "by age group." Requires demographic data collection first. Users can filter manually via dashboard later.

### 3.4 PDF/Export Reports
Users take screenshots or copy tables for now. Automated reports (PDF, CSV) added post-MVP if users request.

### 3.5 Confidence Scores
"This finding is based on 5 interviews" – nice-to-have but not critical for first release. Count is sufficient.

### 3.6 Multi-Pass Refinement
Don't iterate extraction; let humans correct in the UI. One-pass, human-controlled.

### 3.7 Trend Analysis
"Topping preferences growing over time" – requires date-range filtering. Comes later if dataset grows.

### 3.8 Co-Occurrence Patterns
"Bacon always with cheese" – complex to present and low priority. Simple ranked lists suffice.

---

## 4. Data Model

### Interview Schema
```
{
  id: uuid,
  createdAt: ISO 8601 timestamp,
  updatedAt: ISO 8601 timestamp,
  rawText: string,
  tags: {
    toppings: [
      { name: "bacon", addedAt: timestamp },
      { name: "cheese", addedAt: timestamp }
    ],
    locations: [
      { name: "McDonald's", addedAt: timestamp }
    ],
    mealTimes: ["lunch", "dinner"],
    occasions: ["solo", "weekend"]
  },
  notes: string (optional),
  qualityFlag: "high" | "medium" | "low" | null
}
```

### Aggregation Schema (Computed, Not Stored)
```
{
  toppings: [
    { name: "bacon", count: 8, percentage: 40 },
    { name: "cheese", count: 7, percentage: 35 }
  ],
  locations: [
    { name: "home", count: 12, percentage: 60 },
    { name: "McDonald's", count: 8, percentage: 40 }
  ],
  mealTimes: [
    { time: "lunch", count: 8, percentage: 40 },
    { time: "dinner", count: 9, percentage: 45 }
  ],
  occasions: [
    { occasion: "solo", count: 10, percentage: 50 },
    { occasion: "weekend", count: 12, percentage: 60 }
  ],
  totalInterviews: 20
}
```

---

## 5. User Workflows

### Workflow 1: Enter a New Interview
1. User navigates to "New Interview" page
2. Pastes raw transcript/notes into textarea
3. Fills data entry form:
   - Reads through text, adds toppings (tag by tag)
   - Adds locations
   - Checks meal times (multi-select)
   - Checks occasions
   - (Optional) adds notes
4. Clicks "Save Interview"
5. System stores interview, returns to interview list
6. User sees new interview in list

**Time estimate:** 10–15 minutes per interview

### Workflow 2: Review Summary Dashboard
1. User navigates to dashboard
2. Sees ranked lists:
   - Top toppings
   - Top locations
   - Meal times breakdown
   - Occasions breakdown
3. Can click on a topping/location to see which interviews mention it (post-MVP enhancement)
4. Shares screenshot or exports (manual or automated post-MVP)

**Time estimate:** 2–3 minutes to skim

### Workflow 3: Correct Interview Data
1. User opens interview detail view
2. Notices a tag is wrong or missing
3. Clicks "Edit" button next to toppings/locations
4. Adds/removes tags
5. Clicks "Save changes"
6. Dashboard updates automatically

**Time estimate:** 1–2 minutes per correction

### Workflow 4: Delete an Interview
1. User opens interview list
2. Clicks delete button next to interview row
3. Confirms deletion in modal
4. Interview removed from system, dashboard recalculates

**Time estimate:** 30 seconds

---

## 6. UI / Pages

### 6.1 Home / Dashboard Page
**Layout:**
- Header: "Burger Interview Insights"
- Summary cards showing:
  - Total interviews tagged
  - Last updated timestamp
- Four ranked lists in a 2×2 grid:
  - Top 10 toppings (with counts, percentages)
  - Top 10 locations (with counts)
  - Meal times breakdown (table or simple chart)
  - Occasions breakdown (table or simple chart)
- "New Interview" button (top right)

**Interactions:**
- Click topping/location to filter interviews mentioning it (post-MVP)
- Refresh button to recalculate aggregations

### 6.2 New Interview Page
**Layout:**
- "New Interview" heading
- Two-column layout:
  - **Left:** Raw text textarea (60% width)
  - **Right:** Data entry form (40% width)
- Form sections:
  - Toppings tag input
  - Locations tag input
  - Meal times checkboxes
  - Occasions checkboxes
  - Notes textarea
- Save and Cancel buttons at bottom

**Interactions:**
- User types topping name, presses Enter to add tag
- Tag appears in tag list below input
- Click × on tag to remove
- Checkboxes toggle on click
- Save validates (at least one topping or location) and persists to DB

### 6.3 Interview List Page
**Layout:**
- "All Interviews" heading
- Table with columns:
  - Date (created)
  - ID (short UUID)
  - Toppings tagged (count)
  - Locations tagged (count)
  - Quality flag (dropdown)
  - Actions (view, edit, delete buttons)
- Sorting: most recent first (by default)
- Search/filter (post-MVP)

**Interactions:**
- Click row to view interview detail
- Click "View" button to open detail modal
- Click "Delete" to remove interview

### 6.4 Interview Detail Page / Modal
**Layout:**
- Split view (50/50):
  - **Left:** Raw text (read-only or editable on click)
  - **Right:** Tagged data in boxes:
    - Toppings: list of tags with edit/remove buttons
    - Locations: list of tags with edit/remove buttons
    - Meal times: checkboxes showing selected
    - Occasions: checkboxes showing selected
    - Notes: text (editable)
- "Save Changes" button (sticky footer)
- "Back to list" link

**Interactions:**
- Click edit icon next to tags to modify
- Click checkbox to toggle meal time/occasion
- Click "Save Changes" to persist
- Modal closes, list updates

---

## 7. Technical Stack (Recommended)

### Frontend
- **Framework:** React or Vue.js (lightweight, fast iteration)
- **Styling:** CSS custom properties (built-in theme support)
- **State:** React hooks or Vuex (minimal state needed: interviews[], currentInterview)
- **Deployment:** Vercel or Netlify (free tier sufficient)

### Backend
- **Runtime:** Node.js + Express.js or Python + FastAPI
- **Database:** Supabase (PostgreSQL + real-time, free tier) or SQLite (if local-only)
- **Hosting:** Railway, Render, or Heroku (free tier for MVP)

### API Endpoints (Minimal)
- `POST /interviews` – Create new interview
- `GET /interviews` – List all interviews
- `GET /interviews/:id` – Fetch one interview
- `PATCH /interviews/:id` – Update tags/notes
- `DELETE /interviews/:id` – Delete interview
- `GET /aggregations` – Fetch summary dashboard data (computed on-the-fly)

### Database Schema (SQL Example)
```sql
CREATE TABLE interviews (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  raw_text TEXT NOT NULL,
  tags JSONB DEFAULT '{}',
  notes TEXT,
  quality_flag VARCHAR(10),
  user_id UUID -- for multi-user support (post-MVP)
);

CREATE INDEX idx_interviews_created_at ON interviews(created_at DESC);
CREATE INDEX idx_interviews_user_id ON interviews(user_id);
```

---

## 8. Acceptance Criteria

### Must-Have (MVP Launch)
- [ ] User can paste interview text and save it
- [ ] User can add/remove toppings, locations, meal times, occasions via form
- [ ] Dashboard shows top 10 toppings and locations ranked by count
- [ ] Dashboard shows meal times and occasions breakdown
- [ ] User can view, edit, and delete interviews
- [ ] Interview list displays all saved interviews
- [ ] Data persists across sessions (database)
- [ ] Form validates (at least one topping or location required)
- [ ] Aggregations update instantly when new interview is saved

### Nice-to-Have (Post-MVP)
- [ ] Search/filter interviews by topping or location
- [ ] Click topping to see which interviews mention it
- [ ] Export to CSV or PDF
- [ ] Confidence scores (number of interviews per finding)
- [ ] Audio upload + transcription
- [ ] Multi-user support with authentication
- [ ] Trend detection over time
- [ ] Co-occurrence patterns (bacon + cheese frequency)

### Out-of-Scope (Not in MVP)
- [ ] LLM extraction
- [ ] Advanced filtering by demographics
- [ ] Sentiment analysis
- [ ] Competitor analysis
- [ ] ML clustering or recommendations

---

## 9. Success Metrics & KPIs

### Usability
- **Time to first insight:** < 5 minutes after tagging 2+ interviews
- **Time per interview:** 10–15 minutes (read + tag)
- **Task completion rate:** 100% (form submits cleanly, no errors)

### Data Quality
- **Accuracy:** 100% (no AI hallucinations, user-entered only)
- **Completeness:** ≥ 80% of interviews tagged (at least one topping/location)

### Adoption
- **Team buy-in:** ≥ 2 team members actively tagging interviews within first week
- **Interview throughput:** ≥ 10 interviews tagged in first month

### Business Impact
- **Decision speed:** Insights used to inform 1+ menu/marketing decision within 30 days
- **Cost:** $0 (no LLM API costs)

---

## 10. Timeline & Milestones

### Week 1: Foundation
- [ ] UI skeleton: home, new interview, interview list pages
- [ ] Database schema and API endpoints
- [ ] Deploy placeholder backend

### Week 2: Core Features
- [ ] Data entry form with tag input, checkboxes
- [ ] Interview CRUD (create, read, update, delete)
- [ ] Dashboard aggregation logic
- [ ] Interview detail view with edit capability

### Week 3: Polish & Testing
- [ ] Form validation
- [ ] Real-time dashboard updates
- [ ] Manual testing with sample interviews
- [ ] Bug fixes, UX refinement
- [ ] Deploy to production

### Post-MVP
- [ ] User feedback collection
- [ ] Advanced filtering
- [ ] Export functionality
- [ ] Authentication / multi-user support

---

## 11. Assumptions & Dependencies

### Assumptions
- Team has ≤ 20 interviews to synthesize (manual tagging viable)
- Interviews follow a consistent structure (similar questions asked)
- Users have basic computer literacy (form filling, file handling)
- Raw interview text is available in text format (transcript or notes)

### Dependencies
- Database infrastructure (Supabase, Railway, etc.)
- Web hosting (Vercel, Netlify, etc.)
- User feedback for post-MVP roadmap

### Risks
- **Manual tagging fatigue:** If dataset grows to 50+ interviews, users may lose interest. Mitigation: add LLM extraction layer post-MVP.
- **Data consistency:** Different team members may tag the same topping differently (e.g., "bacon" vs. "bacons"). Mitigation: provide tag suggestions/autocomplete based on existing tags.
- **Scope creep:** Temptation to add advanced features (filtering, ML, export) before MVP launch. Mitigation: strict scope, document post-MVP roadmap.

---

## 12. Future Enhancements (Post-MVP Roadmap)

**Phase 2 (Month 2):**
- Multi-user support with authentication
- Tag autocomplete (suggest existing toppings as user types)
- CSV export
- Search/filter interviews

**Phase 3 (Month 3):**
- LLM extraction layer (if dataset > 50 interviews)
- Confidence scores
- Trend detection over time
- Co-occurrence analysis

**Phase 4 (Month 4+):**
- Demographic tagging (age group, group size, etc.)
- Competitive analysis (competitor mentions)
- Sentiment analysis (positive, neutral, negative)
- Advanced charting and reporting
- Mobile app

---

## 13. Glossary

| Term | Definition |
|------|-----------|
| **Interview** | A single customer conversation (transcript or notes) about burger preferences |
| **Tag** | A structured piece of data (topping name, location, meal time) added manually by user |
| **Aggregation** | The process of counting mentions across all interviews to produce ranked insights |
| **Dashboard** | Summary page showing top toppings, locations, meal times, occasions |
| **Quality flag** | User-assigned label (high, medium, low) to mark interview reliability |

---

## Appendix A: Sample Data

### Interview Example
**Raw Text:**
```
"I grab burgers pretty regularly, probably 2-3 times a month. Usually at McDonald's during my lunch 
break at work, but on weekends my girlfriend and I like to go to this local burger place downtown. 
I'm picky about toppings – I always want bacon and cheese, but pickles are a must. Can't stand 
mustard. The local place does this spicy mayo that's amazing. For a quick burger at home, I'll 
just use what I have, but if I'm going out, I want it to taste good."
```

**Tagged Data:**
```json
{
  "toppings": [
    { "name": "bacon", "addedAt": "2026-05-11T10:30:00Z" },
    { "name": "cheese", "addedAt": "2026-05-11T10:30:05Z" },
    { "name": "pickles", "addedAt": "2026-05-11T10:30:10Z" },
    { "name": "spicy mayo", "addedAt": "2026-05-11T10:30:15Z" }
  ],
  "locations": [
    { "name": "McDonald's", "addedAt": "2026-05-11T10:30:20Z" },
    { "name": "local burger place", "addedAt": "2026-05-11T10:30:25Z" },
    { "name": "home", "addedAt": "2026-05-11T10:30:30Z" }
  ],
  "mealTimes": ["lunch", "weekend"],
  "occasions": ["solo", "date", "work break"],
  "notes": "Prefers to try new toppings when going out, basic at home"
}
```

### Dashboard Output (After 5 Interviews)
```
Top toppings:
1. Bacon – 4 mentions (80%)
2. Cheese – 5 mentions (100%)
3. Pickles – 3 mentions (60%)
4. Lettuce – 2 mentions (40%)

Top locations:
1. Home – 5 mentions (100%)
2. McDonald's – 3 mentions (60%)
3. Local burger place – 2 mentions (40%)

Meal times:
- Lunch: 3 (60%)
- Dinner: 2 (40%)
- Weekend: 3 (60%)
- Snack: 1 (20%)

Occasions:
- Solo: 4 (80%)
- Date: 2 (40%)
- Work break: 2 (40%)
```

---

## Document History

| Version | Date | Author | Change |
|---------|------|--------|--------|
| 1.0 | May 11, 2026 | Design | Initial MVP PRD |

