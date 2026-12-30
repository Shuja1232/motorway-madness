# M-2 DRIVE BY SADOGAR — Agent Instructions

## Feature development rule: porting from the reference game

**Objective:** Continuously port new features from the original reference game
into our active project, one requested feature at a time.

- Reference game: <https://phone-test.m2-motorway.pages.dev/play/?phone=1>
- Active project: `Shuja1232/motorway-madness`
- Active branch: `feature/m2-drive-branding`
- Workspace: `C:\m2game`

### Rules

1. Port only the specific features I request from the reference game.
2. Preserve our complete redesigned M-2 DRIVE BY SADOGAR UI. Never replace it
   with the reference game's UI.
3. Adapt any new feature interface to our existing M-2 DRIVE design.
4. Inspect both implementations and their dependencies before porting.
5. Integrate features with our existing gameplay, vehicles and save systems
   where appropriate.
6. Protect existing functionality and user changes. Create backups before
   modifications.
7. Test every feature on desktop and phone layouts.
8. Keep feature development separate from GitHub deployment.
9. Never deploy without my approval.

### Example

If I request a Car Repair System, investigate and port the actual working
mechanics, including broken windows and vehicle damage if supported by the
reference source. Build its interface in our existing M-2 DRIVE style.
