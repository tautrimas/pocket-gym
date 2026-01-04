## Goals

App is a gym training tracker first and has AI features to help generate and modify training programmes both later and and during the session.

Similar to "Strong" app but with added AI features.

The goals are:
* Allow user to select training session from a template and show both exercises and sets/reps/weights for each exercise.
* Allow user to record completed sets including weights used, reps completed, RPE, notes immediately after each set.
* Track rest time and notify user when rest time is over.
* Allow user to modify session on the fly using AI chat - e.g. "replace wheel rollout with alternative core exercise", "reorganize session without supersets (busy gym)", etc.
* Using AI chat tab, allow user to modify templates or generate new training programmes and modify based on AI chat.
* Allow user to track progress over time.

## Features

### 1. Session Management

#### 1.1 Template Selection
- Display list of available training templates by usage recency or modified time
- Show template details: name, duration estimate, exercise count, target muscle groups
- Allow user to start a new session from selected template
- Support quick start from recent/favorite templates

#### 1.2 Active Session View
- Display current exercise list with prescribed reps/weights for each set
- reps/weight are editable even during session. Clicking on number opens input dialog for convenient +/- adjustment and numpad. It's not a free text input but a modal to target mobile accessibility.
- Optional notes field for each set
- Display checkbox on the right to mark sets as completed and resets rest timer.
- Support for bodyweight exercises (reps only)
- Support for timed exercises (duration instead of reps)
- Show total session time elapsed

#### 1.3 Session History
- View list of completed sessions with date, template name, duration
- Access detailed session logs showing all completed exercises and sets

### 3. Rest Timer

#### 3.1 Timer Controls
- Automatic rest timer start after set completion checkbox
- Configurable default rest periods per exercise type
- Manual timer start/stop/reset controls at top left icon
- Quick add/subtract time buttons (e.g., +30s, -30s)

#### 3.2 Timer Display
- Visual countdown display as a thin progress bar below the most recent completed set
- Audio/Vibration notification when rest period ends

### 4. In-Session AI Modifications

#### 4.1 AI Chat Interface
- AI chat is accessible as a tab at the bottom of the screen during at any time
- Context-aware AI that knows current session (if in-session), user historical sessions, and templates.
- AI used is OpenAI ChatGPT. Add system and user prompts so that AI knows how to respond appropriately (i.e. form diffs for modifications, understand gym context, etc).
- Quick action buttons for common requests
- Drop down at the top for going back to previous sessions.
- Ability to regenerate response if unsatisfied
- Ability to edit user prompt and resend (clears response past the point of edit).

#### 4.2 Exercise modifications
- Natural language requests (e.g., "replace barbell row with dumbbell alternative")
- Preview substitution before confirming (in chat response as "Accept" button so that user can review additional information if any)
- Implement session as normalized JSON structure so that AI can provide diffs for modifications that are easy to inspect. Assume technical audience for AI prompts.
- Any diff should be supported as it's straightforward to apply the diff.

#### 4.3 Program creation and modification
- User can request to create or modify templates via chat. Resulting diffs should be parsed from the response and applied to relevant templates if user confirms (right after the diff).


### 6. Progress Tracking

#### 6.1 Exercise Analytics
- View performance history per exercise
- Charts showing weight/volume progression over time
- Personal records (1RM, max reps, total volume, etc.)
- Performance trends and plateaus identification
- Comparison between training blocks

#### 6.2 Overall Progress
- Total training volume per week/month
- Frequency of training sessions
- Muscle group balance analysis
- Recovery patterns and session intensity trends
- Achievement milestones and badges

#### 6.3 Body Metrics (Optional)
- Log bodyweight, measurements
- Progress photos
- Correlation with training performance

### 7. User Settings & Preferences

#### 7.1 General Settings
- Weight units (kg/lbs)
- Default rest timer durations
- Notification preferences
- Theme (light/dark mode)
- Auto-backup settings

#### 7.2 Exercise Database
- Comprehensive exercise library
- Custom exercise creation
- Exercise categories and muscle group tags
- Equipment requirements per exercise
- Exercise instructions and media

#### 7.3 Profile & Data
- User profile (experience level, goals)
- Export training data (CSV, JSON)
- Data backup and restore
- Account management
- Privacy settings for AI interactions

#### 7.4 AI Settings
- API key management for AI service
- Default model selection

### 8. Technical Features

#### 8.1 Data Persistence
- Local storage of all training data
- Cloud sync across devices (optional)
- Offline-first architecture
- Data integrity and validation

#### 8.2 Performance
- Fast app startup and navigation
- Smooth animations and transitions
- Minimal battery drain during sessions
- Efficient background timer operation

#### 8.3 AI Integration
- Secure API communication with AI service
- Context management for conversations
- Inject instructions to AI for correct session format (normalized exercise name, reps, weights).
- Use exercise display name for user. I.e. "Barbell Back Squat" but use "barbell_back_squat" for AI prompts and diffs.
