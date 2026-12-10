# Starcat Changelog

All notable changes to Starcat are summarized here for release notes.

## 2.0.0-待发布

### New

- Main-window workspace: Open Knowledge Base, Agent, and local Skills from the main window; sessions and drafts remain available when switching, and closing the workspace restores your repository and scroll position.
- Category history range: Choose a time range and which of seven categories it applies to, including starred repositories, Daily Picks, and Weekly. It filters category lists, counts, and searches while preserving full history and the global search scope. The CLI and MCP can read the setting.
- GitHub account switching: Keep multiple accounts and switch directly from Settings or the main-window avatar menu. Local data stays separate for each account, and the account page shows counts for starred repositories, notes, tags, and more.
- Appearance settings: Preview themes, text sizes, and Dock icons on a dedicated page. Glass and Enamel follow the light or dark appearance, and Direct also offers the App Store icon.
- iCloud sync: Continue organizing repositories across two Macs with the same iCloud and GitHub accounts. Off by default, it covers tag links, notes, read status, Knowledge Base state, and Release subscriptions; search history must be enabled separately.
- Awesome AI catalogs: Choose four actively maintained catalogs covering agent skills, agent engineering, open-source AI, and AI security tools.
- Profile language mix: The sidebar shows a language distribution bar with names and percentages on hover, sharing statistics with profile share cards.
- Contribution graph: Click the sidebar graph to switch effects or turn it off. View the full year or the past 30, 60, or 90 days, and hover over a day for commit, pull request, review, and issue counts.

  ![20261118030356_NpdNjvvb](https://cdn.dong4j.site/source/image/20261118030356_NpdNjvvb.webp)

- Public organizations: The sidebar shows circular organization avatars, with extra organizations in a More menu and names and descriptions on hover.
- Repository Skills: Discover single Skills, collections, and embedded Skills, with filtering and batch selection; install or safely uninstall complete directories through agent chips.
- Diagnostic reports: Add a description, feature category, and occurrence time in a dedicated window, review available evidence, and export the report locally.
- Runtime downloads: Download and configure Codex, DeepSeek Harness, and CodebaseMemory from Settings, with mirror downloads, update badges, and progress; installation continues after leaving Settings, with progress and stop controls in the status panel.
- Issue AI summaries: Open the summary panel in an issue to read a streaming Markdown summary; generation continues when hidden or you switch Issues, and reopening restores progress or results.
- Free source tools: Repository context packing, CodeFlow, and CodebaseMemory code graphs no longer require Pro, with existing repository and runtime limits retained.
- Linux.do discovery: Browse verified open-source projects by page, identify their source in other repository lists, and open the original Linux.do discussion from repository details.
- Quick search across lists: Expand the middle-column search field to find repositories and activity across Manage, Explore, notifications, and more.
- Repository license filters: Combine multiple licenses with other filters in the main window. Open a license from repository details or search results to see its rights and obligations.
- Unstar data cleanup: Clicking Unstar immediately shows which notes, tags, and other data will be deleted. If the repository is in the Knowledge Base, you can also choose to remove it there.
- Daily Radar: Browse current and past reports by topic and switch dates with the edition calendar. Turn topics on or off in Settings. Each report has a locally generated cover.
- Daily Radar report sharing: Create a public link to a report and cover, with copy and system sharing built in; existing links are restored after restarting and reused across users.

  ![20261118030628_up6kgpH0](https://cdn.dong4j.site/source/image/20261118030628_up6kgpH0.webp)

- Weekly AI Highlights: Browse the latest six weekly reports and fact-check specials, with summary playback, on-demand article images, source and repository details, and offline reading.
- Follow Graph: Explore followers and following in a full-window graph, with profile cards, follow actions, and highlighted paths; expansion has no count limits, and rate limits show a local reset time.
- Summary replay: Successful issue summaries are saved locally, so reopening the same issue after relaunch replays the summary and shows when it was generated.
- Explore & Weekly source filters: Select several sources for Explore categories and Weekly, with existing preferences carried over and remembered across restarts.
- Issues workspace: A list-detail workspace with search, filtering, and pagination; create issues with templates, AI drafting, and per-repository drafts, with details sharing comments, AI summaries, and translation.
- Smart Find: Describe what you need in natural language to find GitHub repositories you have not starred, with match reasons and evidence, progressive results, and follow-up searches.

  ![Starcat 2026-11-18 03.13.22](https://cdn.dong4j.site/source/image/20261118031321_iJ3oJm0s.webp)

- Result source filters: Filter search results by keyword, semantic, GitHub, web, or Smart Find, with independent counts per source and cross-source deduplication.
- Search content filtering: Hides inappropriate results by built-in rules, consistently across regular search, Smart Find, and cached results.
- Repository Skill reading and translation: Read and translate SKILL.md at full width and switch smoothly between tabs. Download a file or the entire directory and reveal it in Finder, or copy an AI installation prompt from the reader. Installation uses original files.

  ![20261117204850_c3Oragn0](https://cdn.dong4j.site/source/image/20261117204850_c3Oragn0.webp)

- Daily Picks: Browse personalized cards based on public Stars, with links to sources and evidence. Star a pick from its card or with the S key, and retry from the card if needed. Request fresh batches, control automatic display, or generate recommendation reasons with Pro.

  ![20261118031554_UOoX90r3](https://cdn.dong4j.site/source/image/20261118031554_UOoX90r3.webp)

- Recommendation history: Browse projects by their first recommendation date, with search and feedback filters; Not Interested feedback clears once you star the project.

  ![20261118031739_nuC69K4T](https://cdn.dong4j.site/source/image/20261118031739_nuC69K4T.webp)

- Browser pairing: Confirm a six-digit code to connect without entering a Key; each browser has its own authorization you can review or revoke.

  ![20261118032115_sePJ7yIq](https://cdn.dong4j.site/source/image/20261118032115_sePJ7yIq.webp)

- CLI and MCP operations: AI agents can work with repositories, notifications, releases, knowledge bases, and models. Read access is on by default, and write access is opt-in. Update the app and CLI together for v3 compatibility. Cross-device connections use HTTP, so migrate old HTTPS addresses and connect over a trusted network.
- Decision service: With write access enabled, Pro users can request structured decisions from a configured Jev or local Laya engine through the CLI, MCP, or HTTP. The HTTP endpoint is off by default.
- GitHub account details: View achievements, organizations, and sponsorships in both directions, with clear notices for permission-limited information.

  ![20261118030509_9Tm9nFWf](https://cdn.dong4j.site/source/image/20261118030509_9Tm9nFWf.webp)

- File previews: Read Markdown, switch to source, expand the reader, or translate. Same-repository links open in a new window by default, with existing preferences preserved. The download window prefers a root README in the app language and lets you copy full GitHub file links.
- Skill management workspace (Beta): Manage local Skills in a dedicated three-column window with directory scanning, change monitoring, local and GitHub imports, and read-only previews of content and files.

  ![20261129200513_W91C2FE6](https://cdn.dong4j.site/source/image/20261129200513_W91C2FE6.webp)

- Skill updates and maintenance: Batch-check updates and review differences, with retries, version rollback, and safe uninstall.
- Skill evaluation: Use SkillEvaluator to check structure, quality, agent compatibility, and static risks, with optional AI quality reviews, duplicate analysis, batch evaluation, and report export.
- README image viewer: Click content images to browse them in a full-window viewer with zoom and fit controls; your reading position is restored when closed.
- Combined activity filters: Combine multiple activity filters, select several options within a group, and keep the list, counts and detail navigation consistent.
- Menu bar status panel: Left-click the Starcat menu bar icon to check sync, background tasks, and diagnostics, or pause and stop supported tasks. Right-click for the shortcut menu.
- Tag relationship graph: Explore connections between tags and starred repositories in a full-window graph with search, related-node highlighting, and incremental loading. Open a separate repository detail window from a project card.
- Personal knowledge profile: Explore recent interests and accumulated knowledge in Insights, compare adjacent periods by topic, tag, or language, and inspect the underlying repositories.
- Tag icons: Pick tag icons from the built-in offline icon library when editing a tag.
- Gist management: Browse, edit, and delete multi-file Gists in the main window with source previews and drafts. The three columns share the selected file’s accent color, and the header stays stable. Cards show the title’s first letter or digit in place of a generic file icon.

  ![20261129195707_dAfD38Cl](https://cdn.dong4j.site/source/image/20261129195707_dAfD38Cl.webp)

- X project discovery: Browse a controlled X project directory with cached pages and source filters, where details preserve the complete original-post evidence.

  ![20261129195809_LVpFmCtV](https://cdn.dong4j.site/source/image/20261129195809_LVpFmCtV.webp)

- X personal collection: Connect a personal X account to read public posts, verify linked GitHub repository sources, and exclude reposts and replies.
- Annual report: Generate a chaptered annual report in Insights, review AI interpretation, and export or share a public cover.
- Star history graph: Review starring history as an interactive graph, inspect recently added projects, and open a repository detail drawer from a node.

  ![20261129200432_6CVfoWQ9](https://cdn.dong4j.site/source/image/20261129200432_6CVfoWQ9.webp)

- Agent tools: CLI and MCP add X projects, Gists, and annual-report generation, reading, interpretation, and export. Write access still follows app settings.

### Improvements

- Deep repository lists: Faster scrolling and loading through long lists, with avatars filling in after scrolling stops and quicker selection of repositories on deeper pages.
- Sidebar idle performance: Reduces idle animations and pauses the contribution graph when the main window is fully covered or minimized. Repository selection still triggers a color transition.
- Smart collections: Collection counts are calculated faster, reducing stalls when opening Home.
- Local cache: Rebuildable caches use less disk space, and existing caches are upgraded automatically.
- Release browser: Browse releases in a two-pane window matching the repository Skills workspace, search by repository or version, and read notes with the familiar README reader.
- Release downloads: Filter by filename, platform, and architecture, with matching Mac installers first. Attachments from Release subscriptions and Repository Insights save to Downloads, with numbered duplicates, inline progress, cancellation, retry, and Finder reveal.
- Reading and input text: Markdown, previews, content editors, and placeholders consistently follow text-size preferences across the app; AI chats, notification details, and other edit and read entry points apply compact text sizes consistently.
- Notes and AI panels: Edit or preview notes and review AI drafts in an overlay. Drag to resize the notes pane, expand the reader, or open a separate window.
- Repository watch settings: Clearer subscription options and feedback, reauthorization guidance when permissions are missing, and refreshed counts after successful changes.
- Third-party dependencies: Upgrades database, image, Markdown, and analytics components with pinned versions for better stability and compatibility.
- Workspaces and View menu: Smoother sidebar transitions, Local AI Logs moved to View, and fewer duplicate menu entries.
- DeepSeek execution view: Shows reasoning and tool activity in order with streamed answers; completed runs collapse the process and show elapsed time.
- Sidebar daily Star count: Shows a green `+N` badge next to the Starred label when repositories were starred today, counting only ones still starred and updating after in-app actions or synchronization.
- Similar-repository recommendations: Detail-page suggestions now use Starcat's own recommendation model on both distribution channels, without third-party recommendation services.
- Recommendation model updates: New candidates are evaluated weekly and published after quality and availability checks; the current model stays in use when checks fail.
- Recommendation details: Adjusts reason text sizing and makes the interest-feedback entry easier to reach.
- Knowledge Base model selection: Groups available chat models by provider in the workspace menu.
- Provider connection checks: Configurations are checked in the background when opening model settings; failures preserve your settings, and manual tests run immediately.
- README image loading: Shows a theme-aware placeholder while large images and GIFs load, then displays the image when ready to avoid long blank areas.
- GitHub attachment caching: Saves loaded README images and GIFs locally for faster repeat viewing, with storage included in image-cache statistics and cleanup.
- Settings redesign: Reorganizes navigation, unifies layouts, and groups account, privacy, and Pro benefits. The sidebar, search results, page introductions, and in-settings links use matching category icons. Direct also streamlines screensaver and update-channel controls.
- Background organization entry: After closing repository grouping or tag organization, the more compact middle-column banner shows the current phase and processed counts and lets you return to the task or open the results.
- AI organization workspaces: Uses more compact windows for repository grouping and tag organization, lets long content scroll within each panel, and restores session options to their values when the window opened.
- Narrow middle column: Hides auxiliary text such as the last sync time when space runs out, keeping search, filter, and refresh controls visible while the full text remains available on hover.
- Awesome source manager: Sources open from the list toolbar, with more compact cards. The panel keeps a fixed size as you work.
- Beta updates: Direct prereleases are now called Beta versions, with one "Include Beta updates" switch in Settings; existing preferences carry over, and turning it off never downgrades the installed build.
- Language support: Removes the Arabic interface language; the other 17 languages remain fully localized.
- Global search indexing: Semantic search no longer waits for index maintenance, reducing search latency.
- Account menu: Removes duplicate entries and places profile refresh beside its relative timestamp in a more compact account panel.
- List and detail transitions: Lists share alternating rows and hover feedback; details use loading skeletons and smooth transitions.
- Repository action feedback: Colored dot animations confirm that you followed an author, starred a repository, or added it to the Knowledge Base. The stats row stays steady when the starred state changes.
- Explore performance: Cached catalogs restore at launch, loaded pages survive category switches, and details appear before remaining metadata loads.
- External Star alerts: Clicking the alert to sync immediately scrolls All Repositories to the top.
- Account popover: Improve popover positioning and window adaptation.
- GitHub groups: Refine the layout and interaction of the group editing form.
- Repository access protection: Preserve notes, tags, conversations, and generated results when a repository becomes unavailable or is replaced by a same-named repository, with manual recheck available.
- Smart collection editor: Keep common filters always visible and add language, tag, and other conditions on demand for a clearer editing path.
- Escape handling: Close the topmost popup first, making cancellation consistent across organization, evaluation, settings, auth, and detail panels.
- Skill update previews: Show only linked installations affected by an update, reducing the risk of changing unrelated Skills.

### Fixes

- Keychain cleanup: Automatically removes legacy TLS certificates and private keys left by older MCP remote connections, preventing certificate buildup from affecting system performance.
- Middle-column stability: Reduces card and scrollbar jumps when loading more repositories, preserves the loaded range and scroll position on refresh, discards stale pages after filter changes, and allows retrying failed pages.
- Explore detail switching: Hand off the hero in place, wait for the current README to become ready, and prevent stale content from remaining visible.
- Repository list motion: Restores card entrance animations when switching categories and smoothly returns to the loaded content and scroll position of previously visited categories.
- Activity avatars: Unstar events show the repository avatar consistently with the detail view.
- Activity timeline transitions: Entering from another category smoothly shows cached content without a skeleton flash.
- Global search navigation: Repository cards fill the space naturally after a temporarily pinned search result is dismissed.
- Settings expansion: Scrolls newly expanded collapsed or advanced sections into view while respecting Reduce Motion.
- Browser companion data: Isolates companion data by repository ID so same-named repositories no longer overwrite each other.
- Share page safety: Verifies that the linked repository is still public in real time, isolates legacy snapshots by repository ID, and stops exposing content after it becomes private.
- Repository list pagination: Starred, Explore, and Activity lists load pages on demand without duplicate requests or appending several pages at once.
- Local repository chat: A larger context window, removal of duplicate README content, and automatic trimming of long repository material and chat history make input length errors less likely.
- Repository watcher counts: Details across categories fetch and cache missing subscriber counts instead of showing unknown values as zero.
- Note edit timestamps: Update only when note content changes; reading, status changes, and adding a repository to the knowledge base no longer count as edits.
- Awesome repository coverage: Projects linked through source-code icons in catalogs such as awesome-mac are now included, so refreshing reveals previously missing repositories.
- Direct startup permissions: Avoids requesting App Store data access again after an import decision or once Direct has data, and fixes repeated container permission prompts on macOS 15.
- Direct activation feedback: Shows a cooldown countdown and blocks duplicate submissions after rate limits, with clear messages for activation failures and failures to save credentials locally.
- App version display: The status panel and About page show the actual build version instead of incorrectly displaying 1.0.0.
- Workspace windows: Repeated panel toggles keep window dimensions stable, and long content stays within its panels.
- Activity category counts: Restores cached counts when opening Activity and keeps them visible during background refreshes.
- Global search pagination: New queries start on the first page, scope changes preserve loaded results, and failed page loads can be retried without skipping results.
- Search loading states: GitHub and Web searches show loading indicators until completion, with errors limited to the current search scope.
- Search library status: Adding or removing a repository from the knowledge base stays reflected in search results after late responses, pagination, or scope changes.
- Search result opening: Return and pointer clicks use the same opening behavior, including previews for remote repositories.
- Standalone README windows: Fixes a crash when opening a README in a separate window.
- Standalone AI assistant: Restores window dragging.
- Agent model changes: Refreshes the built-in runtime's model selection after provider configuration changes.
- Undo Star cleanup: Immediate deletion now clears the entire Unstar history and refreshes related views.
- Embedding error guidance: Connection and configuration issues show numbered recovery steps and open embedding settings directly, without email feedback.
- Activity timeline: Reduces repeated processing of loaded comments while scrolling the middle column, improving responsiveness with longer notification lists.
- Unstarred repositories: Repositories no longer reappear in lists because of stale sync results or cached data after you unstar them.
- Stars sync: Prevents background grouping work from keeping refresh active; pending organization authorization writes are retried only after a manual refresh.
- Unstarring deleted repositories: Unstarring no longer stops on a 404 when the repository has been removed from GitHub, and local state updates as expected.
- Self-hosted service connections: Saves addresses and keys only after a successful manual test; automatic checks only verify connections, and failures preserve the saved configuration.
- External index connections: Saves Meilisearch and Qdrant connection drafts only after successful tests, preserving the saved connection if key storage fails.
- External search credentials: After you edit a key or leave Settings, stale test results no longer overwrite saved credentials or enablement.
- Knowledge Base indexing failures: Ends the building state and pauses automatic retries for the same embedding configuration after a failed request, keeping text search available until a manual retry or configuration change.
- Stopping Knowledge Base indexing: Ignores late embedding responses after stopping and releases in-progress chunks so indexing can resume later.
- Update window readability: Release notes now follow the system appearance, keeping headings, body text, links, code, and separators readable in dark mode.
- Update window language: Framework controls use Sparkle's native translations; reopen the window after changing the language.
- README images: Fixes missing images and GIFs in some light/dark theme picture sources.
- README attachment images: Fixes images disappearing after temporary links expire, with existing cached pages repaired automatically.
- Profile refresh: Fixes manual refreshes still showing cached profile data.
- Insights navigation titles: Fixes navigation titles falling back to the system language.
- Error recovery contact: Fixes the recovery contact not being shown in error messages.
- OpenSSF scores: Checks, radar charts, and known findings follow the app language, with concise messages when data cannot be read.
- Explore details: Late Star responses no longer overwrite the current details after switching repositories.
- README text loading: Cached text becomes readable as soon as it is ready, without waiting for external images or videos, reducing blank loading time.
- AI repository share links: Existing share links and shared status are restored after restarting, avoiding duplicate link creation.
- Undo Star history: Initial loading shows skeleton placeholders, refresh or sort failures preserve the existing list, and background refreshes no longer replay entrance animations.
- Repository detail language: Statistics labels and dates consistently follow the app language, avoiding mixed-language presentation.
- License validation: Accepts fractional-second timestamps from the licensing service, preventing valid licenses from failing validation because of date parsing.

## 1.9.9

### New

- Main-window workspace: Open Knowledge Base, Agent, and local Skills from the main window. Sessions and drafts stay in place when you switch, and closing the workspace restores your repository and scroll position.
- Category history range: Choose a time range and where it applies: All Starred Repositories, Daily Picks, Weekly, Linux.do, X Projects, Awesome, and Daily Radar. The range filters lists, counts, and searches within those categories without deleting history or changing global search. The CLI and MCP can read this setting.
- GitHub account switching: Keep multiple accounts and switch directly from Settings or the main-window avatar menu. Local data stays separate for each account, and the account page shows counts for starred repositories, notes, tags, and more.
- Appearance settings: Preview themes, text sizes, and Dock icons on a dedicated page. Glass and Enamel follow the light or dark appearance, and Direct also offers the App Store icon.
- iCloud sync: Sync custom tags and their assignments, repository notes, read status, Knowledge Base membership, and release subscription settings between two Macs using the same iCloud and GitHub accounts. Both Macs need Direct Pro. Sync is off by default. When enabled, it also syncs search history. Open Settings to check sync status, retry, or compare and resolve conflicting note versions.

### Improvements

- Deep repository lists: Long lists load more smoothly as you scroll. Avatars fill in when scrolling stops, and repository details open faster even on later pages.
- Sidebar idle performance: Unnecessary sidebar animations are reduced. The contribution animation pauses when the main window is fully covered or minimized, while the color transition still plays when you select a repository.
- Settings navigation: Matching category icons make the sidebar, search results, page introductions, and in-settings links easier to scan in light and dark appearances.
- Release attachment downloads: Attachments from Release subscriptions and Repository Insights save directly to Downloads, with numbered duplicates. Each row shows progress and lets you cancel, and saved files can be revealed in Finder.
- Starring in Daily Picks: Click the star on a recommendation card or press S to star it. The card shows the result and lets you retry if it fails.
- Repository action feedback: Colored dot animations confirm that you followed an author, starred a repository, or added it to the Knowledge Base.
- Repository Skill reading and downloads: Switch smoothly between the document, files, and directory tabs. Completed downloads show the save location and can be revealed in Finder.
- Gist card icons: Cards with a generic file icon now show the first letter or digit from the title, making them easier to identify.
- AI organization progress: More compact text in the middle-column banner shows the current task and its progress.

### Fixes

- Activity avatars: Unstar events now show the same repository avatar as the detail view.
- Activity timeline transitions: Switching from another category shows cached content smoothly without flashing a skeleton placeholder.
- Global search navigation: When a temporarily pinned search result is dismissed, regular cards fill the top of the list without leaving a gap or jumping to the previously pinned repository.
- Repository category transitions: Returning to a previously visited category preserves loaded content and its original scroll position, with a smooth transition.
- Gist file colors: Switching files in the detail pane now updates the sidebar and middle column to match the selected file.
- Stars in repository details: The stats row stays in place when the starred state changes, and clicking Unstar opens the confirmation immediately.

## 1.9.8-待发布

### New

- Gist management: Browse Gists for the current account in a main-window workspace, edit multiple files, preview source, and refresh, draft, or delete with clear feedback.

  ![20261129195707_dAfD38Cl](https://cdn.dong4j.site/source/image/20261129195707_dAfD38Cl.webp)

- X project discovery: Browse a controlled X project directory with cached pages and source filters, where details preserve the complete original-post evidence.

  ![20261129195809_LVpFmCtV](https://cdn.dong4j.site/source/image/20261129195809_LVpFmCtV.webp)

- X personal collection: Connect a personal X account to read public posts, verify linked GitHub repository sources, and exclude reposts and replies.
- Annual report: Generate a chaptered annual report in Insights, review AI interpretation, and export or share a public cover.
- Star history graph: Review starring history as an interactive graph, inspect recently added projects, and open a repository detail drawer from a node.

  ![20261129200432_6CVfoWQ9](https://cdn.dong4j.site/source/image/20261129200432_6CVfoWQ9.webp)

- Agent tools: CLI and MCP add X projects, Gists, and annual-report generation, reading, interpretation, and export. Write access still follows app settings.
- Skill management workspace: Manage local Skills in a dedicated three-column window with directory scanning, change monitoring, local and GitHub imports, and read-only previews.

  ![20261129200513_W91C2FE6](https://cdn.dong4j.site/source/image/20261129200513_W91C2FE6.webp)
- Skill updates and maintenance: Batch-check updates, review differences, retry failures, roll back versions, and safely uninstall; previews list only affected linked installations.

### Improvements

- Gist details: Language colors and consistent icons make files easier to identify, the header stays stable when switching, and the editor no longer shows a formatting action.
- Repository access protection: Preserve notes, tags, conversations, and generated results when a repository becomes unavailable or is replaced by a same-named repository, with manual recheck available.
- Smart collection editor: Keep common filters always visible and add language, tag, and other conditions on demand for a clearer editing path.
- Escape handling: Close the topmost popup first, making cancellation consistent across organization, evaluation, settings, auth, and detail panels.
- Explore & Weekly source filters: Select several sources for Explore categories and Weekly, with existing preferences carried over and remembered across restarts.
- Recommendation details: Adjusts reason text sizing and makes the interest-feedback entry easier to reach.

### Fixes

- Keychain cleanup: Automatically removes legacy TLS certificates and private keys left by older MCP remote connections, preventing certificate buildup from affecting system performance.
- Middle-column stability: Pagination and refreshes preserve the loaded range and scroll position, drop stale pages after filter changes, and retry the original page after failure.
- Explore detail switching: Hand off the hero in place, wait for the current README to become ready, and prevent stale content from remaining visible.
- Main list motion: Restores repository card entrance animations after switching categories.
- Settings expansion: Scrolls newly expanded collapsed or advanced sections into view while respecting Reduce Motion.
- Browser companion data: Isolates companion data by repository ID so same-named repositories no longer overwrite each other.
- Share page safety: Verifies that the linked repository is still public in real time, isolates legacy snapshots by repository ID, and stops exposing content after it becomes private.

## 1.9.7

### New

- Tag relationship graph: Explore connections between tags and starred repositories in a full-window graph with search, related-node highlighting, and incremental loading. Open a separate repository detail window from a project card.
- Personal knowledge profile: Explore recent interests and accumulated knowledge in Insights, compare adjacent periods by topic, tag, or language, and inspect the underlying repositories.
- Skill evaluation: Use SkillEvaluator to check structure, quality, agent compatibility, and static risks, with optional AI quality reviews, duplicate analysis, batch evaluation, and report export.
- Contribution breakdown: Hover over a day in the contribution graph for commit, pull request, review, and issue counts.
- Decision service: With write access enabled, Pro users can request structured decisions from a configured Jev or local Laya engine through the CLI, MCP, or HTTP. The HTTP endpoint is off by default.
- Tag icons: Pick tag icons from the built-in offline icon library when editing a tag.

### Improvements

- Cross-device connections: CLI and MCP connections now use HTTP. Migrate old HTTPS addresses, update the app and CLI together, and connect over a trusted network.
- Linux.do lists: Load projects on demand for smoother browsing and filtering in large catalogs.
- Smart collections: Collection counts are calculated faster, reducing stalls when opening Home.
- Local cache: Rebuildable caches use less disk space, and existing caches are upgraded automatically.
- File download preview: Automatically opens the root README for the app language, falling back to README.md; when no README is available, prompts you to select a file to preview or download.
- Release browser: Browse releases in a two-pane window matching the repository Skills workspace, search by repository or version, and read notes with the familiar README reader.
- Release downloads: Filter files by name, platform, and processor architecture, with matching Mac installers shown first; track or stop downloads, retry failures, and reveal saved files in Finder.
- Reading and input text: Markdown, previews, content editors, and placeholders consistently follow text-size preferences; AI chats, notification details, and other edit and read entry points apply compact text sizes consistently, and the Skill management overview also offers text-size controls and a Back to Top button.
- Notes and AI panels: Edit or preview notes and review AI drafts in an overlay. Drag to resize the notes pane, expand the reader, or open a separate window.
- Diagnostic reports: Add a description, feature category, and occurrence time in a dedicated window, review available evidence, and export the report locally.
- Daily Radar scrolling: Smoother scrolling through cards, past reports, and articles, with images still loaded on demand.
- Repository workspace controls: Consistent search and header actions across Issues, Skills, and file downloads, with keyboard search focus and improved Escape behavior.
- Repository watch settings: Clearer subscription options and feedback, reauthorization guidance when permissions are missing, and refreshed counts after successful changes.
- Account popover: Improve popover positioning and window adaptation.
- GitHub groups: Refine the layout and interaction of the group editing form.

### Fixes

- Repository list pagination: Starred, Explore, and Activity lists load pages on demand without duplicate requests or appending several pages at once.
- Local repository chat: A larger context window, removal of duplicate README content, and automatic trimming of long repository material and chat history make input length errors less likely.
- Repository watcher counts: Details across categories fetch and cache missing subscriber counts instead of showing unknown values as zero.
- Note edit timestamps: Update only when note content changes; reading, status changes, and adding a repository to the knowledge base no longer count as edits.
- File link copying: Copy the complete GitHub file-page URL from the preview for opening or sharing.

## 1.9.6

### New

- Awesome AI catalogs: Choose four actively maintained catalogs covering agent skills, agent engineering, open-source AI, and AI security tools.
- Profile language mix: The sidebar shows a language distribution bar with names and percentages on hover, sharing statistics with profile share cards.
- Contribution lawn styles: Click the sidebar lawn to cycle through effects or off, across the full year and the last 30, 60 or 90 days, with daily hover details.

  ![20261118030356_NpdNjvvb](https://cdn.dong4j.site/source/image/20261118030356_NpdNjvvb.webp)

- Public organizations: The sidebar shows circular organization avatars, with extra organizations in a More menu and names and descriptions on hover.
- Daily Radar report sharing: Create a public link to a report and cover, with copy and system sharing built in; existing links are restored after restarting and reused across users.

  ![20261118030628_up6kgpH0](https://cdn.dong4j.site/source/image/20261118030628_up6kgpH0.webp)

- Smart Find: Describe what you need in natural language to find GitHub repositories you have not starred, with match reasons and evidence, progressive results, and follow-up searches.

  ![Starcat 2026-11-18 03.13.22](https://cdn.dong4j.site/source/image/20261118031321_iJ3oJm0s.webp)

- Result source filters: Filter search results by keyword, semantic, GitHub, web, or Smart Find, with independent counts per source and cross-source deduplication.
- Search content filtering: Hides inappropriate results by built-in rules, consistently across regular search, Smart Find, and cached results.
- Repository Skill reading and translation: Read SKILL.md at full width with translation, save individual files, or download the full directory; copy an AI installation prompt from the rendered view. Installation always uses original files.

  ![20261117204850_c3Oragn0](https://cdn.dong4j.site/source/image/20261117204850_c3Oragn0.webp)

- Daily Picks: Personalized cards based on public Stars, with clickable sources and evidence; request new batches and control automatic display, with Pro-generated reasons.

  ![20261118031554_UOoX90r3](https://cdn.dong4j.site/source/image/20261118031554_UOoX90r3.webp)

- Recommendation history: Browse projects by their first recommendation date, with search and feedback filters; Not Interested feedback clears once you star the project.

  ![20261118031739_nuC69K4T](https://cdn.dong4j.site/source/image/20261118031739_nuC69K4T.webp)

- Browser pairing: Confirm a six-digit code to connect without entering a Key; each browser has its own authorization you can review or revoke.

  ![20261118032115_sePJ7yIq](https://cdn.dong4j.site/source/image/20261118032115_sePJ7yIq.webp)

- CLI and MCP operations: AI agents can work with repositories, notifications, releases, knowledge bases, and models; reading is on by default and writing is opt-in. The contract moves to v3, so update the CLI and app together.
- GitHub account details: View achievements, organizations, and sponsorships in both directions, with clear notices for permission-limited information.

  ![20261118030509_9Tm9nFWf](https://cdn.dong4j.site/source/image/20261118030509_9Tm9nFWf.webp)

- Markdown file previews: Read rendered Markdown, switch to source, expand the reader, or translate from the toolbar; same-repo links open in a new window by default, preserving existing preferences.
- Saved-note indicators: Repository lists show a note icon and badge for saved notes.
- Agent installation controls: Install or safely uninstall Skills through agent chips, with batch selection and protection for conflicts and local changes.
- Skill management workspace (Beta): Manage local Skills in a dedicated three-column window, with scanning, imports, and read-only previews.
- Skill updates and maintenance: Batch-check updates and review differences, with retries, version rollback, and safe uninstall.
- README image viewer: Click content images to browse them in a full-window viewer with zoom and fit controls; your reading position is restored when closed.
- Combined activity filters: Combine multiple activity filters, select several options within a group, and keep the list, counts and detail navigation consistent.
- Menu bar status panel: Left-click the Starcat menu bar icon to see sync, background tasks, and diagnostics. Right-click for the shortcut menu.

### Improvements

- Global filter layout: Filters use compact single-row segments, with language multi-select chips that wrap and scroll.
- Weekly filter layout: Colored chips for sources and thresholds, with filter counts moved into the panel to keep the toolbar stable.
- Detail badges: Linux.do gains its brand icon, and all three entries share consistent capsule heights and hover feedback.
- Linux.do branding: The sidebar and repository lists use the official mark, adapted to light and dark themes.
- Global search indexing: Semantic search no longer waits for index maintenance, reducing search latency.
- Search index status: The status label now says Index instead of Vector, with a clearer icon.
- Repository Skill performance: Scanning and parsing for large collections no longer block the interface, keeping scrolling and detail switching responsive.
- Repository Skill interface: Click anywhere on a row to open its preview, with compact tabs and clearer statuses; invalid Skills retain previews and scan diagnostics.
- Account menu: Removes duplicate entries and places profile refresh beside its relative timestamp in a more compact account panel.
- Daily Radar visuals: More cover styles and motion, cover-derived history colors, and carousel browsing for weekly cards.
- Daily Radar reading: Article images no longer respond to context menus or dragging, so they do not interrupt reading.
- Repository workspaces: Issues, repository Skills, and file downloads share consistent repository headers and window layouts for more predictable reading and actions.
- List and detail transitions: Lists share alternating rows and hover feedback; details use loading skeletons and smooth transitions.
- Diagnostics panel: Records serious failures with concise summaries; clearing large histories stays responsive.
- Explore performance: Cached catalogs restore at launch, loaded pages survive category switches, and details appear before remaining metadata loads.
- Awesome source manager: Sources open from the list toolbar, with more compact cards.
- Activity and notification presentation: Filters use consistent colored chips, and personal repository actions show the target repository avatar.
- External Star alerts: Clicking the alert to sync immediately scrolls All Repositories to the top.
- General preferences: Clearer descriptions with tooltips for key preferences, and Daily Picks settings grouped under detail behavior.

### Fixes

- Notification loading: Cached notifications fade in right away; otherwise a skeleton appears before the final result.
- Awesome repository coverage: Projects linked through source-code icons in catalogs such as awesome-mac are now included, so refreshing reveals previously missing repositories.
- Update window language: Framework controls use Sparkle's native translations; reopen the window after changing the language.
- Profile refresh: Fixes manual refreshes still showing cached profile data.
- Insights navigation titles: Fixes navigation titles falling back to the system language.
- Error recovery contact: Fixes the recovery contact not being shown in error messages.
- Search Star feedback: Fixes missing loading feedback for Star actions in global search.
- Daily Radar body: Fixes duplicated headings in report bodies.
- Daily Radar badges: Fixes weekly topic timeline dates overlapping badges.
- OpenSSF scores: Checks, radar charts, and known findings follow the app language, with concise messages when data cannot be read.
- Global search window: Preserves the system window outline and correctly adapts between windowed and full-screen states.
- Explore details: Late Star responses no longer overwrite the current details after switching repositories.
- Issues detail selection: Details stay aligned with the visible list after switching or filtering.
- README text loading: Cached text becomes readable as soon as it is ready, without waiting for external images or videos, reducing blank loading time.
- AI share link recovery: Existing share links and shared indicators are restored after restarting, avoiding duplicate link creation.
- Undo Star history: Initial loading shows skeleton placeholders, refresh or sort failures preserve the existing list, and background refreshes no longer replay entrance animations.
- Weekly report display: Prevents the bottom of report content from being clipped so the ending remains fully readable.
- Repository detail language: Statistics labels and dates consistently follow the app language, avoiding mixed-language presentation.
- Daily Radar loading: Sidebar count refreshes and failures no longer interfere with report loading states or error messages.
- License validation: Accepts fractional-second timestamps from the licensing service, preventing valid licenses from failing validation because of date parsing.

## 1.9.5

### New

- Repository Skills: Discover single Skills, collections, and Skills embedded in projects, with filtering, previews, and batch selection; install complete directories to Codex or Claude Code user-level locations, with confirmation for name conflicts.
  ![20261111011236_l9FhLLlj](https://cdn.dong4j.site/source/image/20261111011236_l9FhLLlj.webp)

- Enhanced diagnostics: Add a problem description, module, and occurrence time, record up to 15 minutes of enhanced diagnostics, and export a troubleshooting report; exporting and acknowledging alerts are separate actions, and diagnostic logs stay on your Mac.

### Improvements

- New-feature indicators: Followers, Following, Daily Radar, and Linux.do show a blue dot until first used.

- Background task overview: Track repository search indexing, model and Laya downloads, chat history migration, My Projects sync, GitHub notification sync, and screensaver avatar prefetch progress in the status panel, with individual model pause controls and links back to their pages.

- Background Runtime installation: Codex, DeepSeek Harness, and CodebaseMemory keep installing after you leave Settings, with progress and stage-appropriate stop controls in the status panel.

- Follow graph expansion: Manual expansion no longer has fixed node, relationship, or request limits; actual GitHub rate limits show the reset time in your local time zone.

- Status panel polish: Dark cards share a thicker frosted background, with shorter explanations of Local AI memory and automatic unloading.

- Auxiliary window menus: Workspaces and Settings have fewer duplicate menu entries while preserving system commands such as Services, Hide, and Quit.

### Fixes

- Follow graph counts: Fixes pagination controls disappearing before the user count finishes loading; refresh and retry when the loaded count differs from the total.

- Direct startup permissions: Avoids requesting App Store data access again after an import decision or once Direct has data, and fixes repeated container permission prompts on macOS 15.

- Direct activation feedback: Shows a cooldown countdown and blocks duplicate submissions after rate limits, with clear messages for activation failures and failures to save credentials locally.

- App version display: The status panel and About page show the actual build version instead of incorrectly displaying 1.0.0.

## 1.9.4

### New

- Runtime downloads: Download and configure Codex, DeepSeek Harness, and CodebaseMemory from Direct Settings, with automatic verification, green version badges when updates are available, and confirmation before reinstalling or downgrading. DeepSeek supports mirror downloads with fallback to the official source and percentage progress. Rechecking shows configuration and version feedback beside the button while preserving the displayed version and path to keep the layout stable

### Improvements

- Workspaces and View menu: Sidebar toggles in Agent and RAG workspaces fade smoothly; Local AI Logs moves to View and the RAG Workspace name is consistent. Only duplicate window entries are removed, preserving system commands such as Services, Hide, and Quit.

- DeepSeek execution view: Shows reasoning and tool activity in execution order with streamed answer blocks; completed runs collapse the process and show elapsed time, while tool details remain available in the inspector.

- Third-party dependencies: Upgrades database, image, Markdown, analytics, and update components with pinned versions for better stability and compatibility

- Release icon: The sidebar entry and timeline window title now share a wireframe package icon, matching the visual weight of neighboring navigation icons.

### Fixes

- Workspace windows: Repeated panel toggles keep window dimensions and the opposite panel stable in Agent and RAG workspaces, while long content stays within the conversation and inspector areas.

- Follow Graph: Selecting a node only shows its profile; use Load More to expand relationships, and finished avatars give a light bounce.
- README Issues window: Issue details fade when switching, and the comment input area matches the window background.

## 1.9.3

### New

- Daily Radar workspace: Read current and past reports by topic with edition calendars, category counts, source identities, individual covers, loading placeholders, offline caching, and continuous reading in the app's language.
  ![alt text](https://cdn.dong4j.site/source/image/20261109195629_uVwabGzs.webp)
- Weekly AI Highlights: Browse the latest six weekly reports and fact-check specials, with summary playback, on-demand article images, source and repository details, and offline reading.
  ![alt text](https://cdn.dong4j.site/source/image/20261109195732_Oyf73Bk9.webp)
- Follow Graph: Explore followers and following in a full-window two-dimensional graph, with three-level follower views, incremental expansion, avatar profile cards, follow actions, complete highlighted paths, loading feedback, and confirmed graph initialization.
  ![alt text](https://cdn.dong4j.site/source/image/20261109200034_trO6Ii8l.webp)
- Issues workspace: Search, filter, and page through repository Issues alongside conversations and comments; create Issues with templates, AI drafting, pasted images, and per-repository drafts, with the interface available in 17 languages.
  ![alt text](https://cdn.dong4j.site/source/image/20261109200120_KFgBJk3x.webp)
- Issue summary replay: Successful summaries are saved locally, so reopening the same Issue after relaunch replays the summary and shows when it was generated.
- Explore and Weekly source filters: Filter categories and Weekly by source preference, with existing choices preserved across upgrades and restarts.
  ![alt text](https://cdn.dong4j.site/source/image/20261109200420_IqnqkWd8.webp)
- Group icon choice: Create repository groups without a color dot by default, remove an existing group's dot while keeping its emoji, and switch back to a color at any time.

### Improvements

- Icon system: Uses Lucide icons consistently across the sidebar, Weekly, sort menus, and secondary views, with clearer release subscription icons.
- AI and RAG: Checks provider connections asynchronously with short-term reuse and groups RAG workspace models by provider.
- Sidebar daily Star count: Shows a green +N badge next to Starred for repositories starred today, counting only ones still starred.
- README images: Shows theme-aware placeholders while large images and GIFs load, with local attachment caching for faster repeat viewing.
- Beta updates: Uses the Beta name consistently in Direct releases and Settings; enable “Include Beta updates” to receive them while retaining existing preferences.
- License badges: Uses category colors and opens explanations of license rights, obligations, and terms.
  ![alt text](https://cdn.dong4j.site/source/image/20261109202435_TAhmnsMN.webp)
- File download window: Uses the repository owner's avatar and type-specific file icons in the toolbar.
- Insights header layout: Reduces empty space above both columns and keeps card heights aligned with their content.
- Similar recommendations: Uses Starcat's own recommendation model instead of third-party recommendation services.
  ![alt text](https://cdn.dong4j.site/source/image/20261109202406_inmxM0PV.webp)

### Fixes

- Global search: Keeps pagination, state handling, and result opening behavior consistent.
- Standalone windows: Restores AI assistant window dragging and prevents crashes when opening a README in a separate window.
- README images: Reloads expired signed attachments and correctly displays theme-specific images and slow-image placeholders.
- AI Agent: Refreshes the built-in Runtime's model selection after provider configuration changes.
- RAG embedding failures: Classifies embedding errors and offers a direct route to the relevant settings.
- Release notes: Adapts Direct release notes to dark mode.
- Label events: Removes duplicated label wording across 10 languages.
- Insights charts: Prevents overlapping dates on the commit activity axis.

## 1.9.2

### New

- Issue AI summaries: Open a glass panel from the floating button above the input area's divider, drag its top edge to adjust height, and read a streaming Markdown summary; generation continues when hidden or you switch Issues, and reopening restores progress or results.
- Free source tools: Repository context packing, CodeFlow, and CodebaseMemory code graphs no longer require Pro, with existing repository and runtime limits retained.
- Summary replay: Successful issue summaries are saved locally, so reopening the same issue after relaunch replays the summary and shows when it was generated.
- Explore & Weekly source filters: Filter explore categories and Weekly by source preference, remembered across restarts.

### Improvements

- Settings redesign: Reorganizes configuration groups and navigation, unifies page headers, separators, and action layouts, removes repetitive descriptions, and brings account, privacy, and Pro benefits into a clearer structure. The Direct edition also streamlines screensaver, license, and update-channel controls.
- Insights header layout: Reduces empty space above both columns and keeps card heights aligned with their content.
- AI organization workspaces: Uses more compact windows for repository grouping and tag organization, lets long content scroll within each panel, and restores session options to their values when the window opened.
- Background organization banner: Uses consistent icon actions in wide and narrow middle columns, keeps status on one line, and shows full action names on hover.
- Summary panel polish: The launcher button highlights existing summaries in blue, the panel closes with Esc, and body scrolling no longer collides with the scrollbar.
- GitHub attachment caching: Saves loaded README images and GIFs locally for faster repeat viewing, with storage included in image-cache statistics and cleanup.
- README image loading: Shows a theme-aware placeholder while large images and GIFs load, then displays the image when ready to avoid long blank areas.
- File download window: The toolbar uses the repository owner's avatar with type-specific file icons.
- Awesome source manager: The canvas keeps a fixed size, so operations no longer shift the layout.
- Awesome sort menu: Shares the unified menu styling with other middle-column lists.

### Fixes

- Activity timeline: Reduces repeated processing of loaded comments while scrolling the middle column, improving responsiveness with longer notification lists.
- Unstarred repositories: Repositories no longer reappear in lists because of stale sync results or cached data after you unstar them.
- Unstar confirmation: The single-card dialog uses a narrower width to avoid excessive empty space.
- Self-hosted service connections: Saves addresses and keys only after a successful manual test; automatic checks only verify connections, and failures preserve the saved configuration.
- External index connections: Saves Meilisearch and Qdrant connection drafts only after successful tests, preserving the saved connection if key storage fails.
- External search credentials: After you edit a key or leave Settings, stale test results no longer overwrite saved credentials or enablement.
- Knowledge Base indexing failures: Ends the building state and pauses automatic retries for the same embedding configuration after a failed request, keeping text search available until a manual retry or configuration change.
- Stopping Knowledge Base indexing: Ignores late embedding responses after stopping and releases in-progress chunks so indexing can resume later.
- Update window readability: Release notes now follow the system appearance, keeping headings, body text, links, code, and separators readable in dark mode.
- README images: Fixes missing images and GIFs in some light/dark theme picture sources.
- README attachment images: Fixes images disappearing after temporary links expire, with existing cached pages repaired automatically.
- AI reply panel: The AI reply panel no longer leaves a gap between its bottom edge and the status bar.
- Awesome filter bar: The filter bar is realigned to the left-search, right-actions layout.

## 1.9.1

### New

- Development update channel: Direct users can opt into signed and notarized preview releases in Settings, while Stable remains the default.
- Linux.do discovery: Browse verified open-source projects promoted on Linux.do with language subcategories, see provenance badges across repository lists, and open the original discussion directly from the source badge in repository details.
- Quick search across lists: Expand the middle-column search field to quickly find repositories and activity items across Manage, Explore, Trending, Weekly, Awesome, Linux.do, notifications, and Undo Star.
- Repository license filters: Select multiple licenses in the main window and combine them with other filters, with consistent pagination, project counts, and cached results.
- Unstar data cleanup: Before unstarring, see which notes, tags, AI content, and analysis caches will be deleted; repositories in your library can optionally be removed from the knowledge base, with a clear warning that deletion cannot be undone.

### Improvements

- Business icons: Unified icons across the sidebar, Settings, repository details, and the AI/RAG workspaces, with distinct marks for forked origin and fork counts; Insights icons now match the main window, while similar-repository recommendations, embedding models, and CodeFlow are easier to distinguish.
- Background task overview: Expand the status panel's task list to see each task's state and available workspace links or stop controls; idle cards are disabled and no longer open tag organization.
- Background organization entry: After closing repository grouping or tag organization, the middle column keeps showing the current phase and processed counts, with direct access to the task or results.
- Localized organization status: Task states and actions cover all 18 interface languages, stay on one line in narrow columns, and show their full text on hover.
- License filter chips: Match sidebar tags with wrapping, content-sized height, and bounded scrolling; colors distinguish license obligation types, with full names and category notes on hover.
- Narrow middle column: Hides auxiliary text such as the last sync time when space runs out, keeping search, filter, and refresh controls visible while the full text remains available on hover.

### Fixes

- Stars sync: Prevents background grouping work from keeping refresh active; pending organization authorization writes are retried only after a manual refresh.
- Unstarring deleted repositories: Unstarring no longer stops on a 404 when the repository has been removed from GitHub, and local state updates as expected.
- AI organization tabs: Repository grouping and tag organization tabs keep a stable size as counts change, without shifting when switching states.
- License filter popover: Keeps its size and options stable during repeated selections and clearing, while results and counts continue to update.
- Middle-column menus: Sort, trending period, and notification filters now show a single dropdown arrow.
- Weekly filter controls: The filter and sort dropdowns now share the same size instead of mismatched heights.

## 1.9.0

### New

- Initial tag taxonomy: When the tag library is empty, analyzes all starred repositories locally with visible phase and progress feedback, then lets you confirm a controlled vocabulary before reviewing repository assignments—no AI provider required.
- Labs decision engines: Choose Jev or the on-device Laya model for repository grouping and tag reuse. Laya runs inside Starcat without Python, with model downloads, runtime testing, residency and memory status, queue details, manual load and unload, and runtime logs.
- MCP repository management: AI agents can query repositories by tag, Star or Unstar them, and batch-edit tags and notes behind write confirmation and audit protections.

### Improvements

- Expanded interface languages: Adds Arabic, Brazilian Portuguese, Dutch, French, German, Indonesian, Italian, Japanese, Korean, Polish, Russian, Spanish, Traditional Chinese, Turkish, Ukrainian, and Vietnamese, with placeholders and technical literals validated across all 18 localizations.
- Repository header actions: Click the logo to view the owner card, or click the owner or project name to open its GitHub page in your default browser; project-name clicks no longer copy the full repository name.
- Shared local AI models: App Store and Direct now use one protected model store on this Mac; existing verified downloads migrate automatically, avoiding duplicate multi-gigabyte copies.
- Batch tag vocabulary control: Jev first reuses existing tags; uncovered repositories are pooled into one AI request with at most five shared candidates, then reclassified after confirmation. Large reviewed batches now apply through chunked transactions with live progress, while Auto Tidy never expands the vocabulary.
- AI tag review: Shows whether each suggestion came from Jev, LLM, or local analysis, and explains skipped repositories with specific reasons such as taxonomy coverage, vocabulary misses, or confidence thresholds.
- Labs Jev OpenRouter fallback: Uses a verified OpenRouter configuration for Jev when no TypeSafe key is set; the native key remains preferred, and the LLM still fills gaps when no existing tag fits.
- MCP paired devices: Shows each device's pairing date and time, making recent pairings easier to distinguish from older records.
- MCP setup workflow: Settings provides a complete prompt that can be copied directly to an AI agent, with CLI version checks and updates before installation.

### Fixes

- Tag organization window: Opening Background Tasks from the status panel now closes the popover first, and both entry points use the originating main window to avoid attaching to the wrong window.
- CLI pairing: With the updated CLI, fixes pairing failures on some networks and provides a re-pairing hint when the certificate changes.
- GitHub Lists sync: Splits deeply nested GraphQL requests to prevent server-side 502 responses from interrupting synchronization.
- Sidebar edit controls: Keeps a stable button placeholder so list titles no longer shift when hovering.
- Direct license errors: Distinguishes missing licenses, activation limits, and temporary service or network failures so recoverable errors do not clear local entitlement, with redacted diagnostics for troubleshooting.

## 1.8.0

### New

- Repository file download: Browse the file tree from repository details, preview source and images, then download selected files including Git LFS.
- System screensaver: Direct can install the Owner avatar wall as a macOS screensaver, then install, update, or remove it in Settings. Cells show artwork only.
- App Store data import: On first launch, Direct can copy the official App Store library, notes, and caches on this Mac, or skip and start fresh. Apple subscriptions are not copied.
- External Star alerts: While Starcat is active, detects Stars added through GitHub, a browser, or other tools, surfaces them as an avatar alert in All Repositories, and syncs them with one click.
- Labs decision engine: Adds an optional, off-by-default TypeSafe Jev experiment. Manual GitHub Lists grouping and tag generation can reuse existing categories first; when new tags are allowed and needed, the configured LLM fills the gap. Includes separate setup and connection testing.

### Improvements

- GitHub Lists grouping: When OAuth restrictions block remote writes for organization repositories, keeps their grouping locally with a clear status and supports retrying after authorization; batch updates now run concurrently for shorter waits.
- Star history motion: Animates Insight charts and README Star-history cards the first time they enter view, with the total Star count updating in sync; Reduce Motion and image exports remain static.

### Fixes

- README image loading: Works around intermittent GitHub camo proxy failures, falls back to Starcat's native Star-history card when an embedded card cannot load, and keeps a visible fallback for other failed README images.

## 1.7.0

### New

- Local AI: Built-in on-device models power summarization, tagging, and chat without an API key, free to use and enabled by default on first launch. Manage local models by category with Hugging Face and ModelScope downloads, enable a local reranker for Knowledge Base retrieval, and check model status and memory in the toolbar status panel. Real-time run logs can be viewed and cleared.
- Anthropic and CC Switch: Anthropic joins the AI provider list through the Messages API, and existing provider configurations can be imported from CC Switch in one click.
- Settings reorganization: Notifications and Keyboard Shortcuts become separate pages, the general page groups are reorganized, and the legacy search shortcut is removed.
- README translation services: Adds System Translation and Google Translation, per-notification engine selection, and centralized translation settings with system language pack management.
- Contributors row: Repository details gain a contributors row with three overlapping avatars and an overflow count; click to view the full list.
- Insight redesign: My Insights and activity overview cards follow the new prototype, and insights now open from Explore, Trending, Weekly, and Activity details.
- Own forks: Forks are grouped by ownership, your fork shows its upstream, and ahead/behind decides Contribute and one-click sync.
- Private group badge: Private groups keep a green shield after their name in the sidebar, independent of hover.

### Improvements

- Star status badge: Lists use filled and outlined star badges to show Star state instead of the green checkmark.
- Language menu: Now shows each language in its native name only.
- Semantic search feedback: The search footer shows retrieval progress, semantic match scores, and vector coverage, and semantic recall now includes README content.

### Fixes

- AI panel cursor isolation: Fixes the AI summary and global search panels inheriting cursor behavior from main-window content underneath.
- Interface rendering: Fixes low-contrast yellow tag dots in light mode and metadata pills clipped in narrow columns.
- Star history cards: Fixes card detection behind GitHub camo image proxying and duplicate injection when a README already embeds a history card.

## 1.6.1

Starcat 1.6.1 focuses on issues found after the 1.6.0 release across interface layout, filtering, search, and authorization, while refining macOS 26 Liquid Glass, Star history, and AI organization.

### Improvements

- Native macOS 26 appearance: The main window, search, repository details, and AI and Knowledge Base workspaces now apply system Liquid Glass to toolbars, controls, and floating surfaces.
- Star history data: Uses GitHub's official history as the sole data source, removing mixed legacy estimates and local snapshots for consistent charts and metrics.
- Unified Search Center: Combines keyword and semantic retrieval in one entry, adopts the new search field, and keeps index status and refresh feedback visible.
- Local search coverage: Search Center's local results include every repository already cached in the database, including unstarred My Projects and private repos.
- Sidebar terminology: Clearly distinguishes Recently Starred from Recently Added to Knowledge Base and hides empty tags in the current category.

### Fixes

- Main window and workspace layout: Fixes broken top gradients, leftover borders around repository AI controls, and misaligned or overflowing RAG and Agent toolbars and inspectors across window sizes.
- Private repository access: Fixes concurrent GitHub App credential refresh and retry after 401 responses; private README and related files no longer fall back to anonymous access.
- README Star history: Zero-star repositories no longer show stale summaries; history begins loading when README opens, with a stable skeleton even for short README content.
- AI organization results: Empty tag output and invalid grouping results are no longer recorded as successful; unconfirmed tagging and grouping results survive relaunch for later review.
- Multi-selection state: Entering multi-select no longer loses the currently selected repository.
- Filter counts: Fixes flashing language counts and inconsistent tag totals in the Untagged scope.
- Semantic search feedback: Restores search status and the index refresh action.
- Agent sidebar performance: Fixes sustained lag after expanding the left sidebar.
- AI model list freeze: Configuring large provider catalogs no longer freezes the main thread when toggling or expanding models; the list scrolls and loads in pages.
- Empty README refresh: The footer refresh control stays available with no README, and reopening the repository queries GitHub again so a newly added README can appear.
- Batch tag organization: Fixes empty tags returned for many untagged repositories during large batch runs.
- Batch organization preflight: Starting with tags only no longer wrongly requires summary configuration; config errors name the affected task.

## 1.6.0

Starcat 1.6.0 focuses on performance and detail polish: lower background load at launch, smoother scrolling and long lists, and lighter rendering in high-frequency views. It also adds a privacy settings page and an Owner profile card, brings OrcaRouter models and Firecrawl search, and continues refining Settings, Knowledge Base, and sharing.

### New

- README Star history: Public repository details show a full-history Star chart starting at creation, with total stars, compact axis labels, light and dark themes, and reuse of cached history and repository icons.
- Star Journey: A timeline shows repository creation, the first recorded observation, milestones, and growth events from available history, adjusting visible nodes to the window width.
- OrcaRouter provider: Add OrcaRouter as an AI provider for summaries, tagging, and knowledge base Q&A.
- Firecrawl web search: Add Firecrawl as a web search provider with domain filtering and full-page fetching; some providers can now be enabled without an API key.
- Owner profile card: Click an owner name in the repository detail header to view their avatar, bio, social links, and stats, and follow or unfollow them.
- Language distribution bar: Repository detail gains a language usage bar; hover to see each language's share and click to filter repositories by language.
- Missing tag auto-creation: AI tag auto-apply can now create missing tags and apply them immediately; the option is off by default.
- Cache usage overview: Settings now groups cache usage into Content, Discover, AI, and Code categories.
- Privacy settings: A new dedicated privacy page centralizes sign-in scope and public data contribution controls.
- Sign-in scope disclosure: The privacy settings page shows the GitHub OAuth scopes requested at sign-in and notes organization authorization limits.

### Improvements

- Star history metrics: Average daily growth, repository age, period growth, and growth rate stay in one row of four cards, retaining icons with tighter spacing at small sizes and adding mini charts at larger sizes.
- Star history tooltips: Hover details use structured fields that fit narrow views, keep a stable layout at the same point, and display star counts directly.
- Star history layout: Descriptions and topics stay on single lines in narrow views, and symmetric card margins leave room for floating controls; timeline labels sit close below and to the right of their nodes, with only a hollow ring at the current endpoint.
- Native Settings experience: Uses a macOS-style sidebar, search, and back/forward navigation in a fixed-size Settings window.
- Unified RAG configuration: Inference, prompt, and retrieval controls now live in the main Settings window, save automatically, and present prompt helpers and retrieval options without extra nested navigation.
- Language categories: Star and Explore language lists now follow your interested languages and add "Other" and "Uncategorized" groups to reduce clutter.
- AI organization review: Batch selection and select-all for repositories, highest-confidence tags and groups preselected by default, suggestions that distinguish existing from new tags, and retry plus per-tab batch actions for paused, failed, or skipped work.
- Smart collections: Create collections directly from the My Collections header; smoother waterfall scrolling and tighter built-in cards.
- Repository detail toolbar: The clone menu merges into the external links menu, and repositories opened externally pin temporarily to the top of the list for quick locating.
- RAG workspace: The conversation header shows the creation time, and new conversations reuse an existing empty one instead of piling up blank sessions.
- Owner profile card: Refined light and dark styling, and the contribution snake animation runs off the main thread so module switching stays smooth.
- List performance: Explore sub-pages lazy-load; pagination appends incrementally and reuses filter results, smart collection stats load concurrently, and avatars reuse the image cache for smoother long lists.
- Interface polish: Explore cards fade in row by row, the library list shows a starred checkmark, and module transitions and empty states read better.
- Startup and scrolling performance: Unchanged Spotlight indexes are skipped for lower background load at launch, and scrolling no longer triggers unnecessary prefetching and hover refreshes.
- Menus and localization: App menu sections and workspace names are more consistent, while RAG and Agent window titles follow the selected app language.
- Rendering performance: Settings and About menus avoid synchronous first-open layout work; repository transitions, AI grouping reviews, and RAG and Agent context lists perform less repeated computation, while localized strings ship as binary resources instead of being parsed repeatedly from XML.
- Conversation sidebar: RAG conversations sort by recent activity, groups expand to show more history, and the brand icon adapts to light and dark themes.
- Share entry: A unified repository share entry with slimmer list-row actions and a more compact share card.
- Visual polish: Multi-select toggles move into each list's header bar, repository and RAG empty states use dedicated transparent artwork, License badges open the repository's GitHub Overview, and action icon backgrounds are unified, with Release timeline assets matching the insights page style.

### Fixes

- Library smart collection paging: Continues loading repositories in full-screen layouts and after fast scrolling to the bottom instead of getting stuck on the current page.
- Trending scrolling: Fixes laggy scrolling for a smoother browse.
- AI workspace windows: Fixes split-layout freeze loops, oversized width with the inspector open, content clipping when dragging the sidebar at minimal window sizes, and main-window reopen issues.
- Search input: Fixes pressing Return while a Chinese input method is composing, and keys being swallowed during global search composition; after a search, the current repository row is located automatically.
- Awesome explore: Fixes source status display and card language-bar anomalies.
- Activity replies: Sent replies now appear immediately in the timeline instead of being delayed or overwritten by stale content.
- Release assets: "Open" after a completed download now reveals the file in Finder.
- Skeleton colors: Fixes overly bright skeletons in light mode, with softer contrast in both themes.
- Settings sidebar: Limits the settings sidebar drag range.
- Owner heatmap: Fixes the contribution lawn not refreshing after a theme switch.
- Discover paging: Fixes pagination not triggering while fast-scrolling Discover categories.
- Service settings: Fixes action icons being squeezed out of service settings fields at narrow window widths.
- RAG project panel: Fixes Return accidentally switching the active context.
- Combined sidebar filters: Keeps counts aligned with the active filter scope and prevents tag capsules from shifting while results update.

## 1.5.0

Starcat 1.5.0 expands how you discover, organize, and revisit GitHub repositories with Awesome discovery, Spotlight search, GitHub Lists and batch AI organization, GitHub contribution widgets, and richer Activity conversations, README reading, and repository insights.

### New

- Agent multi-runtime: Switch the Agent workspace between the built-in runtime, Codex App Server, and DeepSeek Harness while reusing Starcat repository context, knowledge retrieval, and product tools, with provider, model, configuration checks, execution traces, and run metrics.
  ![20260829183930_jfAvsBjW](https://cdn.dong4j.site/source/image/20260829183930_jfAvsBjW.webp)
- Awesome discovery: Find projects through Starcat Picks or custom Awesome sources, browse by source and section, search, filter, select repositories in bulk, and review repository files and external resources.
  ![20260829182340_PnJngNwc](https://cdn.dong4j.site/source/image/20260829182340_PnJngNwc.webp)
- Awesome source management: Add public GitHub Awesome repositories as sources, follow background parsing progress, refresh them manually, and keep using local results when the network is unavailable.
- Spotlight repository search: Search starred repositories and local notes from macOS Spotlight, then open Starcat directly at the matching detail. The repository header can also copy the full name.
  ![20260829182425_jmMVz8Xz](https://cdn.dong4j.site/source/image/20260829182425_jmMVz8Xz.webp)
- GitHub Lists organization: Add repositories to multiple GitHub Lists and generate AI grouping suggestions. Preview, filter, and adjust results before applying them, create groups, discard suggestions, or regroup repositories.
  ![20260829182513_ys1fvp7q](https://cdn.dong4j.site/source/image/20260829182513_ys1fvp7q.webp)
- Batch AI workspace: Select repositories to generate summaries, tags, and grouping suggestions through one task queue and review them in the same window. Code context and external search can be chosen for each task.
- Automatic AI organization: Configure the GitHub Lists scope and schedule. Human review remains the default, with an optional user-enabled automatic confirmation setting.
- GitHub contribution widgets: Add Contribution Overview, Contribution Summary, yearly heatmap, and contribution radar widgets for today’s activity, best day, totals, commits, issues, pull requests, reviews, and repositories.
- GitHub service status: The main-window status panel now shows the official GitHub service status.
- README in-page search: Press Command-F in a README to open the find bar and step through matches. List search defaults to Shift-Command-F, and both shortcuts can be changed in Settings.
- Repository documents and videos: Open same-repository Markdown documents in a separate Starcat window and play supported GitHub README videos with native controls.
  ![20260829182717_qiV7h8Uy](https://cdn.dong4j.site/source/image/20260829182717_qiV7h8Uy.webp)
- Security advisories and release assets: Review recent advisories, severity, and GHSA / CVE details in Insights, then browse, copy, or download the latest release attachments.
  ![20260823013144_YdoureTM](https://cdn.dong4j.site/source/image/20260823013144_YdoureTM.png)
- Background Activity notifications: While Starcat is running, receive Issue, pull request, and Discussion updates without opening Activity, with distinct closed, reopened, and merged state changes.
- Activity status and filters: Issues and pull requests show Open, Closed, or Merged, while Star, Unstar, and Fork events show whether the repository is in your library and support combined status filters.
- Issue conversation actions: See opening titles, labels, and event history; paste images, preview Markdown, copy links or content, quote replies, and edit your own opening posts and comments.
  ![20260829182919_ACzqn6YW](https://cdn.dong4j.site/source/image/20260829182919_ACzqn6YW.webp)
- Public Star contribution: An optional, off-by-default privacy setting can anonymously contribute public repository IDs and available Star dates to improve recommendations without blocking normal sync.
- Sharing and open-source links: Copy share text from repository health, repository insights, and library statistics. Share cards and exports identify Starcat, while Help and About link to the source repository.
- Star trend image sharing: Copy the Star trend card from Repository Insights as an image, preserving repository identity and avatar for saving or sharing.
- Trained repository recommendations: The Direct edition uses offline-trained results in Similar Repositories, displays model-calibrated match scores, and refreshes caches when the model version changes.

### Improvements

- Awesome browsing: Sources, sections, and repositories now load incrementally with stable pagination, improved source search, real descriptions, repository metadata, refresh progress, and a three-column layout.
- AI organization workflow: Ungrouped organization starts from a middle-column banner and can create groups before processing. The task queue shows avatars, descriptions, status totals, and review results, and unfinished sessions can be discarded or continued.
- AI processing performance: Batch summaries, tags, and grouping tasks use bounded parallel processing, publish each repository’s result as it finishes, and keep large review lists and windows responsive.
- Long-list loading: Activity, Explore, Awesome, Releases, Knowledge Base, and AI review lists now prefetch consistently so fast scrolling is less likely to miss the next page.
- AI usage statistics: The usage dashboard adds estimated cost, pricing coverage, and persisted snapshots for comparing model and task consumption.
- Desktop widgets: Focus, Repository Rediscovery, Collection Trend, and Release Watch have clearer hierarchy and heatmap layouts. Sparse large-size variants have been removed.
- Local Issue state: Comments, event history, and unsent drafts are cached per thread and survive thread changes or app restarts; each cache can be cleared in Settings.
- Release asset downloads: See live progress in each download row, then use the completion toast to find or open the saved file.
- Tag and list editing: Choose tag-merge targets in a sheet with predictable ordering and default selection, with consistent headers across tag and GitHub List editors.
- Interface details: Shortcut modifiers and primary keys use separate keycaps, the empty Activity detail guides selection, and suggested tags use clearer rows and hover feedback.
- Agent Runtime diagnostics: Automatic Runtime discovery, configuration documentation, optional capabilities, and failure guidance are clearer, while the execution timeline exposes reasoning summaries, tool calls, errors, artifacts, and cost estimates; a Beta badge makes the workspace preview status explicit.

### Fixes

- Account data isolation: Restoring a cached session switches to the matching account database before publishing the signed-in state, avoiding temporary reads or writes against another account.
- Release notes images: Screenshots in the Activity timeline now scale to the window width instead of being clipped.
- README and comment translation: Switching repositories or conversations no longer mixes translation state, and opening posts plus every comment can show the correct side-by-side translation.
- Comment box on thread change: Switching Issues immediately stops AI generation and collapses the composer so drafts do not carry into another thread.
- Activity library state: Adding a repository from the timeline updates only its library badge without closing the current detail or resetting the selection.
- Star count synchronization: After starring or unstarring in Manage, Explore, or Activity, list and detail counts update immediately and remain consistent.
- Repository community signals: Directory-based GitHub Issue Forms are recognized correctly instead of appearing missing.
- AI summary overlay: The expanded panel stays below the README / Insights tabs instead of covering page navigation.

## 1.4.0

Starcat 1.4.0 brings GitHub Notifications into Activity so you can handle mentions, review requests, and Issue / PR threads without leaving the app, while continuing to refine knowledge-base indexing and Explore.

Important update: Starcat's online services have been upgraded. Please update to 1.4.0 as soon as possible. Older versions can still display existing local cache, but online refresh, recommendations, Discovery, Wiki, and sharing will no longer be available.

### New

- GitHub notification inbox: Review mentions, review requests, assignments, discussions, releases, and security alerts in Activity. Filter by Unread, Mentions, Reviews, Issues, PRs, and more; group by Today, Yesterday, This week, and Earlier. All also interleaves your own Stars, Unstars, and Forks. The timeline distinguishes Issues from PRs; avatars and usernames open GitHub profiles, and Dependabot uses its official circular mark. Viewed items stay read, and the sync control spins while refreshing. Starcat asks to re-authorize if notification access is missing, and can post reminders in Notification Center.
  ![20260820212317_QsP1FsMm](https://cdn.dong4j.site/source/image/20260820212317_QsP1FsMm.png)
- Issue / PR threads: Open a notification to read the opening post and comments, write or preview a reply, and move to the previous or next item. Done matches GitHub Inbox Done and does not close the issue. Confirmed-open issues can be closed; closed issues can be reopened. Open the thread on GitHub, or the repository in Starcat.
- AI comment drafts: Generate a reply from the current thread, or polish text you already typed. The reply follows the thread language, not your draft or the app UI language.
- Thread translation: Translate the opening post and comments in segmented or full mode; titles, repository names, and the composer stay original. Target language can follow the app UI, paragraphs already in that language are skipped, and new translations fade in briefly.
- Local CLI inference: Direct builds can run Knowledge Base RAG through Codex CLI or Claude Code CLI; Settings detects installation, version, and path, with setup guidance when a CLI is missing.

### Improvements

- External CodebaseMemory runtime: Direct builds no longer bundle the large executable; Starcat can detect a current official installation or use one selected in Settings.
- Long thinking smoothness: Knowledge Q&A and repository AI chat stay responsive during long reasoning, and you can still expand to read the full text when it finishes.
- Last AI-index prefetch: Opening Settings shows when the last prefetch finished, with counts and green, orange, or red status icons.
- External index test status: Meilisearch and Qdrant each show their own result next to Test and Save, with green success, orange rebuild-needed, and red failure icons.
- Semantic search progress: Index refresh shows a busy ring immediately, then a determinate ring as up-to-date repos are skipped; only missing or stale vectors are rebuilt.
- Semantic relevance badge: Percent size matches Language, Stars, and Forks on the same row.
- Knowledge-base chunk status: Details distinguish whether a shard is still in the library from current-model embedding status.
- Knowledge-base embedding progress: Shows current-model coverage, no longer marks a previous run as finished, and can be viewed or paused from the toolbar status panel.
- Index issue shards: Open the knowledge base from pending, failed, or expired cards and jump to the matching chunk.
- Meilisearch keyword index: Text is synced at the start of a knowledge-base rebuild so keyword search works before embeddings finish.
- Knowledge-base Chinese search: Chinese infix matching, and named repositories more reliably land on indexed README content.
- Shortcut recorder: Expands the key display area and shows an inline reset-to-default control only after a shortcut is changed.
- README translation: Target language can be Auto (follows the app UI), same-language paragraphs are skipped, and new translations fade in briefly.
- Translation and AI-draft errors: Failures show as a bottom-right toast; incomplete AI setup can open Settings.
- First-run coaching: Replaces overlapping system tips with a single yellow capsule.
- Activity counts and help: List counts move to the system title-bar subtitle, and category help opens from the middle column.
- Notification timeline pagination: Preloads the next page around eight items before the end, keeping long timelines moving without waiting at the bottom.

### Fixes

- 3D code graph startup: Reuses the account-wide graph service and repository route, fixing valid installations being reported missing and shared-daemon cache conflicts causing port timeouts.
- Query planning timeline: Thinking is nested under Query planning, and the plan plus Context Plan panel appear only after planning actually finishes.
- Embedding cancel: Pausing vectorization no longer reports a network error or bounce the progress back.
- Global filter panel: Removes the noticeable delay when opening repository filters for faster access.
- Explore offline cache: Shows cached Discovery, Popular, and New Releases data immediately when the service is unavailable instead of leaving skeleton rows visible.
- Explore category counts: Restores cached Discovery, Popular, New Releases, and Weekly totals on first launch without opening each category.

## 1.3.0

Starcat 1.3.0 adds My Projects, library-wide and repository-level insights, macOS desktop widgets, reusable insight context for AI and RAG, and external search integrations for Alfred, uTools, and Raycast—helping you manage, understand, and rediscover repositories faster.

### New

- My Projects: Browse personal, organization, and external collaboration repositories; use GitHub App permissions for authorized public, private, and internal projects, with existing filters, details, and Star trends.
- My Insights: Review organization progress, technology distribution, project status, and items needing attention across all saved repositories or your Knowledge Base, then drill down to the matching repository list.
  ![20260730232032_p1AUnCiu](https://cdn.dong4j.site/source/image/20260730232032_p1AUnCiu.webp)
- Repository Insights: View Star growth, collaboration activity, commit trends, contributors, release cadence, project health, community standards, and security signals, with stable content while switching repositories or refreshing.
  ![20260730224524_01AnNgnJ](https://cdn.dong4j.site/source/image/20260730224524_01AnNgnJ.webp)
- Repository Insights Context: Reuse generated insights in AI summaries, repository conversations, and RAG answers through a removable read-only XML context, with distinct status for unavailable data, custom prompts that omit insights, and actual fallback.
- macOS desktop widgets: Starcat Focus, Rediscovery, Release Watch, and Star Trend show frequently used repositories, a daily rediscovery, unread releases, and recent starring growth with deep links to the corresponding content.
  ![20260730231856_O82ii1o3](https://cdn.dong4j.site/source/image/20260730231856_O82ii1o3.webp)
- Alfred Workflow: Search Starcat local repositories and GitHub directly from Alfred. [View project](https://github.com/starcat-app/starcat-alfred-workflow)
- uTools Plugin: Search Starcat local repositories and GitHub directly from uTools. [View project](https://github.com/starcat-app/starcat-utools-plugin)
- Raycast Extension: Search Starcat local repositories and GitHub directly from Raycast. [View project](https://github.com/starcat-app/starcat-raycast-extension)

### Improvements

- Shared insight aggregates: My Insights and repository insights data are used as context for RAG knowledge base Q&A.
- RAG Prompt Settings: Compare and copy read-only default prompts, with clearer Markdown formatting for Q&A and conversation compression templates.
- Custom Prompt Diagnostics: See which context capabilities and placeholders a custom template supports without Starcat automatically rewriting user content.
- First-run onboarding: Feature screenshots, refined welcome audio timing, clearer card hierarchy, and more stable window sizing.

### Fixes

- Share card theme controls: Uses full, contiguous click targets for style and color controls, eliminating missed clicks near edges and between buttons.
- RAG evidence citations: Metadata found through keyword search and Knowledge Base statistics now appear as actual cited snippets, so sources remain verifiable in answers and conversation history without vector indexing.

## 1.2.0

Starcat 1.2.0 focuses on stability, usability, and visual polish—adding an 18-language interface, pinning, share links, shortcuts, and README capabilities, while refining navigation, tags, notes, translation, and knowledge-base flows.

### New

- 18-language interface: Use Starcat in English, Simplified Chinese, Traditional Chinese, Japanese, Korean, German, French, Spanish, Brazilian Portuguese, Italian, Russian, Dutch, Polish, Ukrainian, Turkish, Vietnamese, Indonesian, or Arabic.
- Repository pinning in Manage: Pin / Unpin, most-recently-pinned ordering, and a card-corner indicator.
- Repository share links: Open Starcat and locate the shared repository.
- Customizable app shortcuts: Search, refresh, open Knowledge RAG workspace and current-repo AI, with global and per-shortcut switches.
- README Mermaid diagrams: Local rendering with responsive sizing in narrow detail panes, and source fallback when rendering fails.
- README segmented and full translation: Segmented bilingual reading by default; full mode replaces visible text while keeping README structure.

### Improvements

- Add-tag popover: Clearer colored-icon rows and selection, with a solid window-matched background.
- Pro sidebar username gradient: Better light/dark adaptation, smoother first-letter color, and stronger light-mode contrast.
- Starred and Explore navigation: Clearer three-level hierarchy and filter context.
- README translation speed: Smaller first batch, incremental results, up to four concurrent requests, per-segment caching, and resume for unfinished segments.
- Personal notes: README-based AI generate/refine, visible progress, Markdown edit/preview, draft copy, and clearer save status.
- AI sharing: Reuse existing AI summaries; cancel creation and regenerate share links.
- Knowledge-base chunk management: Shard counts match language/stars sizing on cards; edit and detail views show last-updated time and approximate token counts.

### Fixes

- Knowledge Base entry: Fixes occasional no-response, minimized-window restore failure, and opening empty-library setup before index status finishes loading.

## 1.1.0

Starcat 1.1.0 turns saved repositories into a local-first, explainable RAG knowledge base, with broad performance, reliability, and macOS interface improvements.

### New

- Added a full knowledge-base RAG workspace with multi-repository context, streaming answers, citations, conversation groups, pinning, history, and draft recovery.
- Added hybrid retrieval across vector and bilingual keyword search, repository metadata, Wiki, RepoContext, optional reranking, live GitHub context, and external search.
- Added knowledge-base browsing and index management with batch Star imports, README completion, chunk editing and exclusion, targeted rebuilds, and index health checks.
- Added explainable RAG controls for query plans, execution timelines, retrieval funnels, context budgets, historical replay, retrieval settings, and debug export.
- Added a local AI usage dashboard for requests, tokens, latency, and failures without storing prompts or response content.
- Added global Star-status filters and AI-summary indicators for faster repository triage.

### Improvements

- Improved large-library and long-conversation performance with bounded indexing, batched vector work, incremental persistence, limited prefetching, and caching.
- Improved the RAG workspace with resizable columns, loading skeletons, richer citation panels, code and table copying, stable scrolling, and responsive typography.
- Improved AI settings and background jobs with clearer model capabilities, safer tag suggestions, actionable diagnostics, progress reporting, and cancel or skip controls.
- Improved Explore, Trending, and Weekly with shared snapshots, session caches, cancellation-safe switching, source filters, timelines, and stable loading states.
- Improved native macOS consistency across settings, pickers, segmented controls, sidebar icons, semantic colors, and compact window layouts.
- Improved browser Companion workflows with configurable local ports, recommendation pagination, Star-state synchronization, and clearer availability feedback.
- Improved Direct Pro Pass activation, device management, seat-limit feedback, subscription cancellation, and channel-specific update controls.

### Fixes

- Fixed RAG scope isolation across repository or account switches, concurrent tasks, cancellations, and stale callbacks.
- Fixed retrieval and citation correctness for explicit repository scopes, private notes, bilingual keywords, Wiki content, excluded chunks, false citation markers, and no-evidence refusal.
- Fixed conversation stability for title generation, pin ordering, draft and history restoration, long-session compression, streaming timers, and scroll-to-bottom behavior.
- Fixed knowledge-base refresh and indexing issues, including unnecessary reloads, stale vectors overwriting new chunks, inaccurate source updates, and background Wiki refresh failures.
- Fixed browser-based GitHub sign-in, localized AI and RAG error feedback, and several settings, layout, and accessibility issues.

## 1.0.0

Initial Starcat public release.

### Highlights

- Manage GitHub stars in a native macOS three-column app.
- Sign in with GitHub and sync starred repositories with progress, refresh, and rate-limit handling.
- Browse repositories by all stars, tags, languages, smart collections, status, archived state, forks, and search.
- Read repository details with metadata, README rendering, GitHub shortcuts, clone links, and unstar actions.
- Organize repositories with tags, batch tagging, private notes, and reading or usage status.
- Search locally across repository names, owners, descriptions, notes, and related metadata.
- Explore GitHub Trending, weekly sources, recommendations, and repository activity.
- Track releases, subscribe to repositories, review assets, and mark updates as read.
- Use AI features with your own provider settings, including repository summaries, tag suggestions, chat, semantic search, README translation, and sharing support.
- Review repository health signals, OpenSSF Scorecard information, Wiki context, and related insights.
- Create and export share cards and repository collections for external sharing.
- Manage app settings, storage, diagnostics, open-source credits, themes, language, and interface preferences.
- Use English and Simplified Chinese throughout the app.
- Run as a native macOS app with sandboxing, hardened runtime, window management, and App Store readiness work in place.

### New

- Added Getting Started onboarding system covering sync, RAG/Agent trials, project homepage, and knowledge base setup, with back navigation and debug-mode toggle.
- Added overlay state protection to prevent onboarding lockout after unexpected exits, unified manual replay guard, and share guidance bubble positioning.
- Added Agent and RAG workbenches as independent system windows with floating pin control, collapsible sidebars, and inherited interface scale.
- Added Agent plan and tool output display, expanded event model, and completed runtime event feedback loop.
- Added landing page hero loading animation with multi-stage transitions, macOS-native download modal with refreshed pricing grid, and a download version section.
- Added similar repository recommendations, with saved results, clearer recommendation cards, starred-repo indicators, and the option to open recommended repositories in a separate Starcat window.
- Added more GitHub sign-in choices, including browser-based sign-in, token sign-in, a clearer login chooser, and a visible authorization countdown.
- Added repository code intelligence as a Pro feature, giving each repository its own analysis workspace, cached results, and a dedicated settings entry.
- Added an in-detail AI assistant entry, README AI summaries, summary caching, and smoother summary generation from both Starcat and browser-based entry points.
- Added a Browser Plugin workflow for GitHub pages, including local pairing, repository context, notes, tags, health data, Wiki context, recommendations, and Safari WebExtension support.
- Added a getting started checklist to guide first-time setup and key actions.
- Added Explore and discovery surfaces for trending, discovery, GitHub search, and ranked repository lists.
- Added README background fetching and health score prefetching so repository details can feel ready sooner.
- Added health score sorting, health color states, and OpenSSF Scorecard warmup for easier repository evaluation.
- Added menu bar and macOS menu controls for quicker access to common actions.
- Added Direct distribution support alongside the App Store channel, including a separate Direct build target, channel-aware configuration, and Direct-only Sparkle update integration.
- Added Sparkle update support for Direct builds, including an appcast feed, EdDSA key configuration, update menu integration, and documentation for key backup and multi-Mac signing workflows.
- Added Direct license infrastructure with a License API service, local license storage, and a channel-neutral entitlement layer for App Store and Direct builds.
- Added a provider-neutral direct payment abstraction so future payment gateways such as Creem can be integrated without binding the app to one vendor.
- Added service status badges, service health checks, and local operations tools for easier setup and troubleshooting.
- Added interface size controls, release timeline paging, and release subscription counts in the sidebar.

- Includes an Agent workbench with audit trail visibility, refined reply styling, recognizable toolbar entry points, and title bar controls.
- Includes a polished DMG background, clear app-drop-link placement, and readable Direct distribution file names.
- Includes a refined landing page presentation, macOS-native download flow, pricing layout, and product texture.
- Includes first-sync and weekly page loading states with shared loading indicators.
- Includes recommendation cards, recommendation caching, clear placement, starred-repository indicators, and Pro gating.
- Includes README rendering with GitHub image handling, system-style scrollbars, and clear loading states.
- Includes global search with keyboard shortcut, history, reliable focus behavior, and GitHub result pagination.
- Includes GitHub Stars list handling, sidebar counts, language icons, and empty states.
- Includes Activity and Weekly browsing with filters, fast counts, and detail loading states.
- Includes sharing cards with multiple layouts, color options, profile details, and Pro-aware availability.
- Includes Settings copy, storage actions, service configuration, and diagnostic log feedback.
- Includes dark mode support across AI, health, search, sharing, and plugin-related screens.
- Includes release readiness materials, open-source credits, distribution planning, and in-app release notes loading.
- Includes Direct release tooling with separate App Store and Direct packaging scripts, Direct run targets, Sparkle appcast generation, and release orchestration for appcast and DMG upload.
- Includes Starcat website nginx rules for Sparkle appcast freshness and Direct download paths.
- Includes shared action icon patterns across toolbars, dangerous actions, common actions, tags, sidebars, and batch operations.
- Includes internal diagnostics, telemetry safety, and developer-only controls without exposing unfinished features as product features.
- Includes stable Agent default artifact selection on load.
- Includes stable RAG and workbench input handling for first-keystroke text entry.
- Includes RAG middle column message alignment and workbench title bar icon visibility.
- Includes correct landing page macOS version labeling.
- Includes Dock and menu bar reopening behavior after the main window is closed.
- Includes correct cursor behavior when overlays sit above README content or other interactive views.
- Includes AI summary generation for repositories whose GitHub names differ only by letter case.
- Includes browser plugin handling for unavailable or Pro-only actions.
- Includes automatic visible-content refresh after notes or tags are changed from external entry points.
- Includes stable recommended repository windows and README loading behavior.
- Includes CodebaseMemory launch, storage, cache, and repository-switching support.
- Includes README image support for subdirectories and GitHub raw image paths.
- Includes global search focus timing and refined search result interactions.
- Includes storage reset completion states, unsigned-in storage scrolling, and settings layout edge cases.
- Includes language aggregation sorting for repositories with missing language data.
- Includes release-build-safe debug-only menu controls.
- Includes Direct build signing and entitlement checks so non-App Store builds run without the App Sandbox entitlement while App Store builds keep their sandbox configuration.
- Includes Direct update test packaging with temporary marketing/build version overrides and appcast generation that only uses the intended DMG files.
