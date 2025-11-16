export type DatabaseStatus = 'UP' | 'DOWN' | 'UNKNOWN';

export type OS = 'Linux' | 'Windows' | 'Solaris' | 'AIX';

export type Database = {
  id: string;
  name: string;
  os: OS;
  osStatus: DatabaseStatus;
  dbStatus: DatabaseStatus;
  cpuUsage: number; // percentage
  memoryUsage: number; // percentage
  activeSessions: number;
  dbUptime: string; // e.g., "15d 4h 32m"
  isEnterprise: boolean;
  isStandby: boolean;
  version: string;
};

export type WaitEvent = {
  event: string;
  waits: number;
  timeWaited: number; // in seconds
};

export type ActiveSession = {
  sid: number;
  username: string;
  status: string;
  program: string;
  logonTime: string;
};

export type RmanBackupStatus = 'COMPLETED' | 'COMPLETED WITH WARNINGS' | 'FAILED' | 'RUNNING';

export type RmanBackup = {
  id: string;
  startTime: string;
  endTime: string;
  status: RmanBackupStatus;
  backupType: 'FULL' | 'INCREMENTAL';
  output: string;
};

export type AlertLogError = {
  id: string;
  timestamp: string;
  message: string;
};

export type Tablespace = {
  name: string;
  totalSizeMB: number;
  usedSizeMB: number;
  usedPercent: number;
};

export type OsDrive = {
  mountPoint: string;
  totalSizeGB: number;
  usedSizeGB: number;
  usedPercent: number;
};

export type StandbyInfo = {
    status: 'PHYSICAL STANDBY';
    openMode: 'READ ONLY' | 'MOUNTED';
    syncStatus: 'IN SYNC' | 'LAGGING';
    sequenceApplying: number;
    transportLag: string; // e.g., "00:05:10"
    applyLag: string; // e.g., "00:16:30"
    applyRateKBs: number;
};

export type TimeSeriesDataPoint = {
    time: string;
    value: number;
};

export type FullDatabaseDetails = Database & {
  topWaitEvents: WaitEvent[];
  activeSessionsList: ActiveSession[];
  rmanBackups: RmanBackup[];
  alertLogErrors: AlertLogError[];
  tablespaces: Tablespace[];
  osDrives: OsDrive[];
  standbyInfo?: StandbyInfo;
  performanceHistory: {
    cpu: TimeSeriesDataPoint[];
    memory: TimeSeriesDataPoint[];
    io: TimeSeriesDataPoint[];
    activeSessions: TimeSeriesDataPoint[];
    waitEvents: TimeSeriesDataPoint[];
  };
};
