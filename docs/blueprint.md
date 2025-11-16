# **App Name**: ProactiveDB

## Core Features:

- Centralized Dashboard: Provides a single pane of glass for monitoring all Oracle database servers, showing status, CPU, memory usage with progress bars, and DB/OS uptime.
- Real-time Performance Monitoring: Monitors key database performance metrics (Top Wait Events, Active Sessions) using v$session (Standard Edition) or gv$active_session_history (Enterprise Edition).
- Alert Log Analysis: Analyzes DB alert logs using V$DIAG_ALERT_EXT for critical errors from the last 2 days and sends email alerts
- RMAN Backup Status: Tracks RMAN backup status for the last 7 days with visual indicators, displayed on dashboard, and sends email alerts.
- Tablespace Monitoring: Provides tablespace details, calculates maxbytes for percentage usage, ordered by usage, with visual indicators, and sends email alerts.
- OS Resource Monitoring: Monitors CPU, memory, I/O, and network usage on Windows, Linux, and Solaris servers with 24-hour charts. Highlights when reaching certain thresholds for utilization.
- Standby Database Monitoring: Displays standby database status (Physical standby, open mode), sync or lag, sequence applying, transport lag, apply lag, and alerts if apply lag exceeds 15 minutes.

## Style Guidelines:

- Primary color: Dark Blue (#1E3A8A) for a professional and calm feel in a dark theme.
- Background color: Very dark gray (#121212), near black, to emphasize the data and reduce eye strain.
- Accent color: Cyan (#06B6D4), providing contrast and highlighting critical information and interactive elements.
- Body font: 'Inter', sans-serif, for a modern, readable UI.
- Headline font: 'Space Grotesk', sans-serif, to provide a computerized, techy, scientific feel. Use 'Inter' for any longer blocks of text.
- Use clean, simple, and consistent icons to represent database status, resource usage, and alert types. Favor icons with clear metaphors.
- Responsive layout with a left-side navigation panel for database selection. Top section displays key metrics (CPU, Memory, Sessions, OS Platform, DB Uptime). Use scrollbars for mobile view. Each component updates live in the background, without full page refreshes.
- Subtle animations for data updates and transitions to provide a smooth user experience without being distracting. Consider loading bars and spinners to keep user informed during data updates.