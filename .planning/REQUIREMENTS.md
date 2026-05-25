# Requirements: SubTrack

**Defined:** 2026-05-24
**Core Value:** Users can see exactly what they're paying for every month and never get surprised by an unexpected renewal charge.

## v1 Requirements

### Authentication

- [ ] **AUTH-01**: User can sign up with email and password
- [ ] **AUTH-02**: User can log in with email and password and receive a JWT access token
- [ ] **AUTH-03**: User can log in with Google OAuth
- [ ] **AUTH-04**: User session persists across browser refresh via refresh token rotation
- [ ] **AUTH-05**: User can log out and have their session invalidated
- [ ] **AUTH-06**: User can reset password via an emailed link

### Subscriptions

- [ ] **SUB-01**: User can add a new subscription with name, price, billing cycle, next billing date, category, currency, and payment method
- [ ] **SUB-02**: User can edit any field of an existing subscription
- [ ] **SUB-03**: User can delete a subscription
- [ ] **SUB-04**: User can pause a subscription (status → PAUSED)
- [ ] **SUB-05**: User can cancel a subscription (status → CANCELED)
- [ ] **SUB-06**: User can view a list of all their subscriptions
- [ ] **SUB-07**: User can view a single subscription's details including payment history and analytics

### Dashboard

- [x] **DASH-01**: User can see total monthly subscription spend
- [x] **DASH-02**: User can see total yearly subscription projection
- [x] **DASH-03**: User can see count of active subscriptions
- [x] **DASH-04**: User can see upcoming renewals within the next 30 days as cards
- [x] **DASH-05**: User can see spending by category as a visual chart
- [x] **DASH-06**: User can see monthly spending trend over time as a line chart

### Notifications

- [ ] **NOTF-01**: User receives an email reminder 7 days before a subscription renewal
- [ ] **NOTF-02**: User receives an email reminder 3 days before a subscription renewal
- [ ] **NOTF-03**: User receives an email reminder on the same day of renewal
- [ ] **NOTF-04**: User can view all their notifications in an in-app notification center
- [ ] **NOTF-05**: User can mark a notification as read
- [ ] **NOTF-06**: User can configure notification preferences (email on/off, push on/off, reminder timing)

### Search & Filtering

- [ ] **SRCH-01**: User can search subscriptions by name or category
- [ ] **SRCH-02**: User can filter subscriptions by category
- [ ] **SRCH-03**: User can filter subscriptions by billing cycle (monthly/yearly/weekly/quarterly)
- [ ] **SRCH-04**: User can filter subscriptions by status (active/canceled/paused)
- [ ] **SRCH-05**: User can filter subscriptions by price range

### Analytics

- [ ] **ANLY-01**: User can view monthly spending trends as a line chart
- [ ] **ANLY-02**: User can view category spending breakdown as a pie chart
- [ ] **ANLY-03**: User can view yearly cost projections per subscription
- [ ] **ANLY-04**: User can view subscription growth trends over time

### User Settings

- [ ] **SETT-01**: User can update their display name and email
- [ ] **SETT-02**: User can change their password
- [ ] **SETT-03**: User can set their preferred currency (INR/USD/etc.)
- [ ] **SETT-04**: User can set their timezone
- [ ] **SETT-05**: User can toggle between light and dark mode

## v2 Requirements

### AI Insights

- **AI-01**: System generates natural-language financial insights (e.g., "You spent 18% more this month")
- **AI-02**: System detects potentially unused or overlapping subscriptions
- **AI-03**: System provides smart optimization recommendations (e.g., "Switch to yearly to save 12%")
- **AI-04**: System generates a financial health score (0–100)
- **AI-05**: System predicts renewal financial pressure for upcoming week

### Smart Detection

- **DET-01**: System can parse email receipts to auto-detect subscriptions
- **DET-02**: System can import bank transaction data to detect recurring payments

### Shared Plans

- **SHAR-01**: User can invite family members to share a subscription cost
- **SHAR-02**: User can split subscription costs between multiple users

## Out of Scope

| Feature | Reason |
|---------|--------|
| Mobile native apps | Web-first strategy; mobile deferred to V3 |
| Bank account direct integration | Requires regulated banking API access; V3 |
| SaaS team enterprise dashboard | Separate B2B product; V4 |
| Payment gateway integration | Not taking payments, only tracking them |
| Social sharing of subscriptions | Not relevant to core financial tracking value |
| Investment/asset tracking | Out of domain; SubTrack is subscription-specific |

## Traceability

| Requirement | Phase | Status |
|-------------|-------|--------|
| AUTH-01 | Phase 1 | Pending |
| AUTH-02 | Phase 1 | Pending |
| AUTH-03 | Phase 1 | Pending |
| AUTH-04 | Phase 1 | Pending |
| AUTH-05 | Phase 1 | Pending |
| AUTH-06 | Phase 1 | Pending |
| SUB-01 | Phase 2 | Pending |
| SUB-02 | Phase 2 | Pending |
| SUB-03 | Phase 2 | Pending |
| SUB-04 | Phase 2 | Pending |
| SUB-05 | Phase 2 | Pending |
| SUB-06 | Phase 2 | Pending |
| SUB-07 | Phase 2 | Pending |
| DASH-01 | Phase 3 | ✅ Completed |
| DASH-02 | Phase 3 | ✅ Completed |
| DASH-03 | Phase 3 | ✅ Completed |
| DASH-04 | Phase 3 | ✅ Completed |
| DASH-05 | Phase 3 | ✅ Completed |
| DASH-06 | Phase 3 | ✅ Completed |
| NOTF-01 | Phase 4 | Pending |
| NOTF-02 | Phase 4 | Pending |
| NOTF-03 | Phase 4 | Pending |
| NOTF-04 | Phase 4 | Pending |
| NOTF-05 | Phase 4 | Pending |
| NOTF-06 | Phase 4 | Pending |
| SRCH-01 | Phase 5 | Pending |
| SRCH-02 | Phase 5 | Pending |
| SRCH-03 | Phase 5 | Pending |
| SRCH-04 | Phase 5 | Pending |
| SRCH-05 | Phase 5 | Pending |
| ANLY-01 | Phase 5 | Pending |
| ANLY-02 | Phase 5 | Pending |
| ANLY-03 | Phase 5 | Pending |
| ANLY-04 | Phase 5 | Pending |
| SETT-01 | Phase 6 | Pending |
| SETT-02 | Phase 6 | Pending |
| SETT-03 | Phase 6 | Pending |
| SETT-04 | Phase 6 | Pending |
| SETT-05 | Phase 6 | Pending |

**Coverage:**
- v1 requirements: 37 total
- Mapped to phases: 37
- Unmapped: 0 ✓

---
*Requirements defined: 2026-05-24*
*Last updated: 2026-05-24 after initial definition from PRD*
