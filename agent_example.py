
# This is an example Python agent script.
# It is intended to be run on the database server to collect metrics and
# send them to the ProactiveDB dashboard.
#
# Prerequisites:
# pip install requests oracledb
#
# You will need to replace placeholder SQL queries with actual queries
# that work for your Oracle database version and configuration
# (Standard Edition vs. Enterprise Edition).

import requests
import oracledb
import json
import os
import platform
from datetime import datetime

# --- Configuration ---
# URL of your ProactiveDB dashboard application
DASHBOARD_URL = "http://localhost:9002" 
# The ID of the database as configured in the dashboard's mock data (e.g., 'prod_erp')
DB_ID = "prod_erp"
# Oracle Database Connection String
DB_CONNECTION_STRING = "user/password@your_db_host:1521/your_service_name"

# --- Helper Functions ---

def get_db_connection():
    """Establishes and returns a database connection."""
    try:
        connection = oracledb.connect(DB_CONNECTION_STRING)
        return connection
    except Exception as e:
        print(f"Error connecting to database: {e}")
        return None

def execute_query(connection, query):
    """Executes a query and returns all rows."""
    if not connection:
        return []
    cursor = connection.cursor()
    try:
        cursor.execute(query)
        return cursor.fetchall()
    except Exception as e:
        print(f"Error executing query '{query[:30]}...': {e}")
        return []
    finally:
        cursor.close()

def post_data(payload):
    """Sends the collected data to the dashboard API."""
    api_url = f"{DASHBOARD_URL}/api/db-metrics?dbId={DB_ID}"
    headers = {"Content-Type": "application/json"}
    try:
        response = requests.post(api_url, data=json.dumps(payload), headers=headers)
        response.raise_for_status()
        print(f"Successfully sent data to dashboard. Status: {response.status_code}")
    except requests.exceptions.RequestException as e:
        print(f"Error sending data to dashboard: {e}")

# --- Metric Collection Functions (Replace with your actual SQL) ---

def get_top_wait_events(conn):
    """Placeholder for collecting top wait events."""
    # Example for Enterprise Edition using gv$active_session_history
    # For Standard Edition, you might need to sample v$session_wait
    query = """
    SELECT event, COUNT(*) as waits, SUM(time_waited)/100 as time_waited
    FROM v$session_wait -- Replace with appropriate view
    WHERE wait_class != 'Idle'
    GROUP BY event
    ORDER BY time_waited DESC
    FETCH FIRST 5 ROWS ONLY
    """
    # This is a placeholder. You'll need to adapt this query.
    print("Collecting top wait events...")
    # return execute_query(conn, query) 
    return [
        {"event": "db file sequential read", "waits": 5000, "timeWaited": 120.5},
        {"event": "log file sync", "waits": 1200, "timeWaited": 95.2},
    ]

def get_active_sessions(conn):
    """Placeholder for collecting active sessions."""
    query = """
    SELECT sid, username, status, program, logon_time
    FROM v$session
    WHERE status = 'ACTIVE' AND type != 'BACKGROUND'
    """
    print("Collecting active sessions...")
    # This is a placeholder.
    return [
        {"sid": 123, "username": "SYS", "status": "ACTIVE", "program": "sqlplus.exe", "logonTime": "2023-01-01 10:00:00"}
    ]
    
def get_tablespace_usage(conn):
    """Placeholder for tablespace usage."""
    query = """
    -- This query is complex and highly dependent on your setup.
    -- You need to join dba_data_files with dba_free_space.
    -- The key is to correctly calculate used vs. total space.
    SELECT 'USERS' as name, 10240 as totalSizeMB, 8192 as usedSizeMB, 80.0 as usedPercent FROM dual
    """
    print("Collecting tablespace usage...")
    return [
      {"name": "USERS", "totalSizeMB": 10240, "usedSizeMB": 9216, "usedPercent": 90.0}
    ]

# ... add more functions for RMAN, Alert Log, OS stats, etc.

# --- Main Agent Logic ---

def main():
    """Main function to collect and send metrics."""
    print("--- Running ProactiveDB Agent ---")
    connection = get_db_connection()

    # In a real script, you'd call all your collection functions here.
    payload = {
        "topWaitEvents": get_top_wait_events(connection),
        "activeSessionsList": get_active_sessions(connection),
        "tablespaces": get_tablespace_usage(connection),
        # Example of static/simple metric
        "cpuUsage": int(os.cpu_count() * 7.5), # Very basic simulation
        "memoryUsage": 75, # Simulated
    }

    if connection:
        connection.close()

    print("\nCollected Payload:")
    print(json.dumps(payload, indent=2))

    print("\nSending data to dashboard...")
    post_data(payload)

    print("\n--- Agent run finished ---")


if __name__ == "__main__":
    main()
