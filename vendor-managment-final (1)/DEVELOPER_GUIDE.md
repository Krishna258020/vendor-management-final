
# Vendor Management Dashboard - Master Reference Manual

## 1. Introduction
This document is the definitive guide for the **Vendor Management Dashboard**. It is divided into four parts:
1.  **Operational Guide:** How to use the panel (for Admins).
2.  **Case Study:** A walkthrough using a real vendor example.
3.  **Interactive Elements Reference:** Detailed logic for every button and input.
4.  **Technical Reference:** Code architecture and logic (for Developers).

---

# PART I: OPERATIONAL GUIDE (How to Use)

## 1. The Dashboard (Home)
The landing page is the "Control Center" for the entire trekking ecosystem.

### 1.1 Health Indicators (Top Cards)
*   **Total Revenue:** Lifetime earnings of all vendors combined.
*   **Treks Managed:** Total count of all batches (Past + Present + Future).
*   **Avg. Quality Score:** The average "Health Score" of the entire platform.
*   **Total Vendors:** Number of onboarded partners.

### 1.2 Vendor Status Row
*   **Active (Green):** Vendors fully operational.
*   **Suspended (Amber):** Temporarily blocked (cannot receive bookings).
*   **Banned (Red):** Permanently blocked.
*   **Open Disputes:** Total pending complaints requiring admin intervention.

### 1.3 "Action Required" Alert
This box appears automatically if any vendor meets these risk criteria:
1.  **Dispute Rate > 10%:** They have too many complaints relative to their trek volume.
2.  **Score < 2.5:** Their performance is critical/failing.

### 1.4 Filters & Search
*   **Search:** Types to match *Company Name*, *Vendor ID*, or *Owner Name*.
*   **Business Entity:** Filter by legal structure (e.g., Private Limited vs LLP).
*   **Credibility Score:** Filter by performance tier (Excellent / Medium / Low).
*   **Premium Toggle:** Show only high-value partners.

---

## 2. Vendor Profile (Detailed View)
Access this by clicking "View Details" on any vendor row.

| Tab Name | Functionality |
| :--- | :--- |
| **1. Profile** | Edit contact info, view documents, see Login History (Audit), and perform Suspend/Ban actions. Shows the **Credibility Score Breakdown**. |
| **2. Trek Routes** | Analytics per destination (e.g., "Which route makes the most money?"). |
| **3. Trek Management** | List of specific batches. **Download Manifests** here (Guest lists). |
| **4. Cancellations** | Pie chart of reasons (Weather vs Admin vs Customer). |
| **5. Disputes** | Complaint tracker with **SLA Timers** (Green = Safe, Red = Overdue). |
| **6. Wallet** | Financial hub. View Balances, Earnings, and **Download Statements**. |
| **7. Support Ticket** | General help requests from the vendor to the platform. |
| **8. Coupons** | Monitor usage of discount codes and approve/reject new code requests. |
| **9. Notifications** | History of system alerts sent to this vendor. |
| **10. Audit Trail** | Security log showing who changed what (e.g., "Admin changed Status from Active to Suspended"). |

---

# PART II: CASE STUDY (Vendor Walkthrough)

To understand the system, let's look at **Himalayan Adventures (ID: VEN001)**.

### Scenario A: Analyzing Their Health Score
When you open VEN001's profile, you see a **Credibility Score** (e.g., **4.32**). How is this calculated?

The system runs this formula automatically based on their data:

1.  **Rating (40% Weight):**
    *   Their Average Rating is **4.8**.
    *   *Math:* `4.8 * 0.4` = **1.92** points.

2.  **Revenue (30% Weight):**
    *   Their Total Revenue is **₹18.4 Lakhs**.
    *   *Rule:* Revenue > ₹8L gets a perfect 5.0 score.
    *   *Math:* `5.0 * 0.3` = **1.50** points.

3.  **Cancellations (10% Weight):**
    *   They have **5 Cancellations**.
    *   *Rule:* 5-6 cancellations results in a score of 3.0.
    *   *Math:* `3.0 * 0.1` = **0.30** points.

4.  **Disputes (20% Weight):**
    *   They have **2 Disputes**.
    *   *Rule:* 2 disputes results in a score of 3.0.
    *   *Math:* `3.0 * 0.2` = **0.60** points.

**Total Score:** `1.92 + 1.50 + 0.30 + 0.60` = **4.32 / 5.00** (Excellent).

### Scenario B: Handling a Dispute
1.  Navigate to the **Disputes** tab for VEN001.
2.  You see **Dispute ID: DIS002** (Refund Delay).
3.  **SLA Check:** The SLA is "24 hours". The row text is **Red and Pulsing**. This means the deadline has passed.
4.  **Action:** You investigate, refund the customer via the Wallet tab, and then click **"Mark as Solved"** in the Disputes tab.

### Scenario C: Suspending the Vendor
1.  Suppose VEN001 violates a safety policy.
2.  Go to **Vendor Profile** (Tab 1).
3.  Click the Amber **"Suspend"** button.
4.  **Modal:** Enter Reason ("Safety Audit Pending") and Duration ("15" days).
5.  Click Confirm.
6.  **Result:**
    *   Status changes to **Suspended**.
    *   An entry is added to the **Audit Trail**.
    *   A notification is sent to the vendor.

---

# PART III: INTERACTIVE ELEMENTS REFERENCE

This section details every clickable element in the application and its underlying logic.

## 1. Global Navigation
| Element | Location | Action | Logic |
| :--- | :--- | :--- | :--- |
| **Logo / "Vendors" Tab** | Header | `onNavigate('dashboard')` | Switches view state to `dashboard`, clears any selected vendor. |
| **"Destination Analytics" Tab** | Header | `onNavigate('analytics')` | Switches view state to `analytics`. |

## 2. Dashboard (`VendorsDashboard.tsx`)
| Element | Type | Logic / Behavior |
| :--- | :--- | :--- |
| **Search Input** | Filter | Filters list by checking if `CompanyName`, `VendorID`, or `OwnerName` includes the search string (Case-insensitive). |
| **Status Tabs** | Filter | Options: All, Active, Suspended, Banned. Filters list by `status` exact match. Clears row selection on change. |
| **Business Entity** | Dropdown | Filters list by `businessEntity` (e.g., LLP, Pvt Ltd). |
| **Credibility Score** | Dropdown | Filters by score range: Excellent (4.0+), Medium (2.5-3.9), Low (< 2.5). |
| **Location** | Dropdown | Filters list by `location` string. |
| **Sort By** | Dropdown | Reorders list based on `yoe` (Years of Exp) or `credibilityScore`. |
| **Premium Toggle** | Switch | If ON, only shows vendors where `isPremium === true`. |
| **Reset Filters** | Button | Resets all filter states to default ('All', empty search, false toggle). |
| **Review** | Button (Widget) | Direct navigation to the profile of a vendor flagged for "Action Required" (Low score or High disputes). |
| **View Details** | Button (Row) | Sets global `selectedVendor` state, triggering the Profile View. |
| **Suspend** | Button (Bulk) | Opens Suspension Modal for selected rows. |
| **Ban** | Button (Bulk) | Triggers system confirmation. On 'OK', updates status of selected vendors to 'Banned'. |
| **Reactivate** | Button (Bulk) | Triggers system confirmation. On 'OK', updates status of selected vendors to 'Active'. |

## 3. Profile Actions (`ProfileSection.tsx`)
| Element | Type | Logic / Behavior |
| :--- | :--- | :--- |
| **Edit Profile** | Button | Toggles `isEditing` mode. Replaces static text with Input fields. |
| **Save Changes** | Button | Commits changes to global state. **Triggers Credibility Score Recalculation.** |
| **Suspend/Ban/Reactivate** | Button | Same logic as Dashboard Bulk actions, but applied to the single current vendor. |
| **View History** | Link | Opens a modal displaying the last 10 entries from `auditTrail` where `action === 'Login'`. |
| **Save Notes** | Button | Updates the `adminNotes` field on the vendor object. |

## 4. Section-Specific Actions
| Section | Element | Logic |
| :--- | :--- | :--- |
| **Trek Routes** | **View** | Opens a modal listing all treks specific to that destination. |
| **Trek Mgmt** | **View** | Opens `TrekDetailModal` showing batch specifics. |
| **Trek Mgmt** | **Download Manifest** | Generates a CSV file of `bookedCustomers` for that trek. |
| **Disputes** | **Show Resolved** | Toggles table data between Pending and Resolved disputes. |
| **Disputes** | **Mark as Solved** | Updates dispute status to 'Resolved', updates timestamp, triggers UI refresh. |
| **Wallet** | **Timeframe** | Filters stats (Earnings/Refunds) by date range (Yearly, 30d, 7d, Custom). |
| **Wallet** | **Export Statement** | Downloads CSV of transactions currently visible in the table. |
| **Coupons** | **Approve/Reject** | Updates `couponRequest` status. Sends feedback to vendor (simulated). |
| **Audit Trail** | **View Diff** | Opens a modal showing `Old Value` vs `New Value` for profile update events. |

## 5. Analytics (`SourceCityAnalytics.tsx`)
| Element | Action | Logic |
| :--- | :--- | :--- |
| **Destination (Sidebar)** | Click | Sets `selectedDestination`. Updates the main grid to show sources for this hub. |
| **View Details (Grid)** | Click | Opens `RouteVendorModal`. Filters global vendor list to find those operating on `Source -> Destination`. |
| **View Profile (Modal)** | Click | Navigates from Analytics view to Vendor Profile view for that specific vendor. |

---

# PART IV: TECHNICAL REFERENCE (Developer Guide)

## 1. Project Structure

| File | Role |
| :--- | :--- |
| `App.tsx` | **Global Store.** Holds the `vendors` state array. Handles all CRUD (Update, Suspend, Ban). Recalculates scores on every update. |
| `types.ts` | **Data Schema.** Defines the shape of every object (`Vendor`, `Trek`, `Transaction`). **Strict typing.** |
| `components/utils.ts` | **Logic Engine.** Contains `calculateCredibilityScore` and `downloadCSV`. |
| `components/VendorsDashboard.tsx` | **Home View.** Handles search filtering, bulk actions, and aggregate analytics. |
| `components/VendorProfile.tsx` | **Router.** Manages the active tab view (`activeSection` state). |

## 2. Key Algorithms

### 2.1 Credibility Score (`utils.ts`)
```typescript
export const calculateCredibilityScore = (vendor: Vendor): number => {
    // 1. Rating (40%)
    const ratingContribution = vendor.rating.average * 0.40;

    // 2. Revenue (30%) - Tiered
    let revenueScore = 3.0;
    if (vendor.wallet.totalEarnings > 800000) revenueScore = 5.0;
    else if (vendor.wallet.totalEarnings > 500000) revenueScore = 4.5;
    else if (vendor.wallet.totalEarnings > 200000) revenueScore = 4.0;
    const revenueContribution = revenueScore * 0.30;

    // 3. Cancellations (10%) - Inverse Tiered
    let cancellationScore = 2.0;
    const c = vendor.rating.cancellations;
    if (c <= 2) cancellationScore = 5.0;
    else if (c <= 4) cancellationScore = 4.0;
    else if (c <= 6) cancellationScore = 3.0;
    const cancellationContribution = cancellationScore * 0.10;

    // 4. Disputes (20%) - Inverse Tiered
    let disputeScore = 2.0;
    const d = vendor.rating.disputes;
    if (d === 0) disputeScore = 5.0;
    else if (d === 1) disputeScore = 4.0;
    else if (d === 2) disputeScore = 3.0;
    const disputeContribution = disputeScore * 0.20;

    return parseFloat((ratingContribution + revenueContribution + cancellationContribution + disputeContribution).toFixed(2));
};
```

### 2.2 SLA Calculation (`DisputesSection.tsx`)
The app parses ISO strings to calculate deadlines client-side.
*   `deadline = lastUpdated_timestamp + (sla_hours * 3600000)`
*   Visual feedback (Red/Yellow/Green) is determined by comparing `deadline` to `Date.now()`.

### 2.3 CSV Export (`utils.ts`)
The `downloadCSV` function is generic. It accepts any array of objects, sanitizes strings (handling commas to prevent CSV breakage), creates a Blob URL, and programmatically clicks a hidden link to trigger the browser's download behavior.

## 3. State Management (Lifted State)
The app uses a "Lifted State" pattern.
1.  **Source:** `App.tsx` holds the `vendors` array.
2.  **Mutation:** When you edit a vendor in `ProfileSection`, it calls `onUpdate(newVendorObject)`.
3.  **Reaction:** `App.tsx` receives the object -> **Recalculates Score** -> Updates State -> Re-renders UI.

## 4. Styling (Tailwind CSS)
*   **Colors:**
    *   Success/Good: `emerald` (Score > 4.0, Active)
    *   Warning/Avg: `amber` (Score 2.5-3.9, Suspended)
    *   Danger/Bad: `rose` (Score < 2.5, Banned)
    *   Primary: `indigo`
*   **Components:** Reusable UI elements (`Card`, `Badge`, `Toast`) are found in `components/ui`.

---
**End of Manual**
