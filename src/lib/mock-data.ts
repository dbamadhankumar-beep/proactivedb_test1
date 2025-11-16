import { type FullDatabaseDetails, type Database, type OS, type DatabaseStatus, type RmanBackupStatus, type WaitEvent, type ActiveSession, type RmanBackup, type AlertLogError, type Tablespace, type OsDrive, type StandbyInfo, type TimeSeriesDataPoint } from './types';
import { subHours, subDays, format } from 'date-fns';

const DB_NAMES = ['PROD_ERP', 'CRM_DB', 'DATA_WH', 'HR_PAYROLL', 'TEST_FIN', 'DEV_WEB', 'STG_ANALYTICS', 'BILLING_SYS'];
const OS_TYPES: OS[] = ['Linux', 'Windows', 'AIX', 'Solaris'];
const DB_VERSIONS = ['11g', '12c', '18c', '19c'];
const USERNAMES = ['SYS', 'SYSTEM', 'ERP_USER', 'APP_USER', 'SCOTT', 'WEB_USER'];
const PROGRAMS = ['sqlplus.exe', 'JDBC Thin Client', 'Toad.exe', 'SQL Developer', 'python.exe'];
const WAIT_EVENTS = ['db file sequential read', 'log file sync', 'db file scattered read', 'CPU time', 'latch free', 'library cache lock'];

const getRandom = <T>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];
const getRandomInt = (min: number, max: number): number => Math.floor(Math.random() * (max - min + 1)) + min;
const getRandomFloat = (min: number, max: number, decimals: number = 2): number => parseFloat((Math.random() * (max - min) + min).toFixed(decimals));

const generateUptime = (): string => `${getRandomInt(1, 45)}d ${getRandomInt(0, 23)}h ${getRandomInt(0, 59)}m`;

const generateTimeSeries = (points: number, min: number, max: number): TimeSeriesDataPoint[] => {
  return Array.from({ length: points }, (_, i) => ({
    time: format(subHours(new Date(), points - i - 1), 'HH:mm'),
    value: getRandomInt(min, max),
  }));
};

const createMockDatabase = (id: string, name: string): Database => ({
  id,
  name,
  os: getRandom(OS_TYPES),
  osStatus: Math.random() > 0.1 ? 'UP' : 'DOWN',
  dbStatus: Math.random() > 0.05 ? 'UP' : 'DOWN',
  cpuUsage: getRandomInt(5, 95),
  memoryUsage: getRandomInt(10, 98),
  activeSessions: getRandomInt(2, 150),
  dbUptime: generateUptime(),
  isEnterprise: Math.random() > 0.5,
  isStandby: Math.random() > 0.7,
  version: getRandom(DB_VERSIONS),
});

const allDatabases: Database[] = DB_NAMES.map((name, index) => createMockDatabase(name.toLowerCase(), name));

export const getDatabases = (): Database[] => {
    // Simulate some status fluctuation
    return allDatabases.map(db => ({
        ...db,
        cpuUsage: Math.min(100, Math.max(0, db.cpuUsage + getRandomInt(-5, 5))),
        memoryUsage: Math.min(100, Math.max(0, db.memoryUsage + getRandomInt(-3, 3))),
        activeSessions: Math.max(0, db.activeSessions + getRandomInt(-10, 10)),
        dbStatus: (db.dbStatus === 'UP' && Math.random() < 0.01) ? 'DOWN' : (db.dbStatus === 'DOWN' && Math.random() < 0.2) ? 'UP' : db.dbStatus,
    }));
};

const generateFullDetails = (db: Database): FullDatabaseDetails => {
  const waitEvents: WaitEvent[] = WAIT_EVENTS.map(event => ({
    event,
    waits: getRandomInt(100, 10000),
    timeWaited: getRandomFloat(10, 500),
  })).sort((a, b) => b.timeWaited - a.timeWaited);

  const activeSessions: ActiveSession[] = Array.from({ length: db.activeSessions }, (_, i) => ({
    sid: getRandomInt(100, 999),
    username: getRandom(USERNAMES),
    status: 'ACTIVE',
    program: getRandom(PROGRAMS),
    logonTime: format(subHours(new Date(), getRandomInt(0, 24)), 'yyyy-MM-dd HH:mm:ss'),
  }));

  const rmanBackups: RmanBackup[] = Array.from({ length: 7 }, (_, i) => {
    const status: RmanBackupStatus = Math.random() > 0.15 ? 'COMPLETED' : (Math.random() > 0.5 ? 'FAILED' : 'COMPLETED WITH WARNINGS');
    const startTime = subDays(new Date(), i + 1);
    return {
      id: `backup_${i}`,
      startTime: format(startTime, 'yyyy-MM-dd HH:mm:ss'),
      endTime: format(new Date(startTime.getTime() + getRandomInt(30, 120) * 60000), 'yyyy-MM-dd HH:mm:ss'),
      status,
      backupType: getRandom(['FULL', 'INCREMENTAL']),
      output: `RMAN backup ${status.toLowerCase()}. Log file: /backup/logs/rman_log_${i}.log`,
    };
  });

  const alertLogErrors: AlertLogError[] = Array.from({ length: getRandomInt(0, 5) }, (_, i) => ({
    id: `error_${i}`,
    timestamp: format(subHours(new Date(), getRandomInt(1, 48)), 'yyyy-MM-dd HH:mm:ss'),
    message: `ORA-00600: internal error code, arguments: [${getRandomInt(1000, 9999)}], [], [], [], [], [], [], []`,
  }));

  const tablespaces: Tablespace[] = ['SYSTEM', 'SYSAUX', 'USERS', 'TEMP', 'DATA_TS', 'INDEX_TS'].map(name => {
    const totalSizeMB = getRandomInt(1024, 20480);
    const usedSizeMB = getRandomFloat(100, totalSizeMB * 0.98);
    return {
      name,
      totalSizeMB,
      usedSizeMB,
      usedPercent: parseFloat(((usedSizeMB / totalSizeMB) * 100).toFixed(2)),
    };
  }).sort((a,b) => b.usedPercent - a.usedPercent);

  const osDrives: OsDrive[] = (db.os === 'Windows' ? ['C:', 'D:', 'E:'] : ['/', '/u01', '/var', '/home']).map(mountPoint => {
    const totalSizeGB = getRandomInt(50, 1000);
    const usedSizeGB = getRandomFloat(10, totalSizeGB * 0.99);
    return {
      mountPoint,
      totalSizeGB,
      usedSizeGB,
      usedPercent: parseFloat(((usedSizeGB / totalSizeGB) * 100).toFixed(2)),
    };
  });

  let standbyInfo: StandbyInfo | undefined;
  if (db.isStandby) {
    const applyLagMinutes = getRandomInt(0, 25);
    standbyInfo = {
      status: 'PHYSICAL STANDBY',
      openMode: Math.random() > 0.5 ? 'READ ONLY' : 'MOUNTED',
      syncStatus: applyLagMinutes > 15 ? 'LAGGING' : 'IN SYNC',
      sequenceApplying: getRandomInt(50000, 55000),
      transportLag: `00:0${getRandomInt(0,9)}:${getRandomInt(10,59)}`,
      applyLag: `00:${applyLagMinutes.toString().padStart(2, '0')}:${getRandomInt(10,59)}`,
      applyRateKBs: getRandomFloat(500, 5000),
    };
  }
  
  const performanceHistory = {
      cpu: generateTimeSeries(24, 5, 95),
      memory: generateTimeSeries(24, 10, 98),
      io: generateTimeSeries(24, 100, 5000),
      activeSessions: generateTimeSeries(24, 2, 150),
      waitEvents: generateTimeSeries(24, 50, 1000),
  };

  return {
    ...db,
    topWaitEvents: waitEvents,
    activeSessionsList: activeSessions,
    rmanBackups,
    alertLogErrors,
    tablespaces,
    osDrives,
    standbyInfo,
    performanceHistory,
  };
};

// Cache generated details to maintain consistency between updates
const detailsCache = new Map<string, FullDatabaseDetails>();

export const getDatabaseDetails = (id: string): FullDatabaseDetails | undefined => {
  const baseDb = allDatabases.find(db => db.id === id);
  if (!baseDb) return undefined;

  if (detailsCache.has(id)) {
    const cached = detailsCache.get(id)!;
    // Simulate live updates
    const updatedDetails: FullDatabaseDetails = {
        ...cached,
        cpuUsage: Math.min(100, Math.max(0, cached.cpuUsage + getRandomInt(-5, 5))),
        memoryUsage: Math.min(100, Math.max(0, cached.memoryUsage + getRandomInt(-3, 3))),
        activeSessions: Math.max(0, cached.activeSessions + getRandomInt(-10, 10)),
        performanceHistory: {
            cpu: [...cached.performanceHistory.cpu.slice(1), { time: format(new Date(), 'HH:mm'), value: getRandomInt(5, 95) }],
            memory: [...cached.performanceHistory.memory.slice(1), { time: format(new Date(), 'HH:mm'), value: getRandomInt(10, 98) }],
            io: [...cached.performanceHistory.io.slice(1), { time: format(new Date(), 'HH:mm'), value: getRandomInt(100, 5000) }],
            activeSessions: [...cached.performanceHistory.activeSessions.slice(1), { time: format(new Date(), 'HH:mm'), value: getRandomInt(2, 150) }],
            waitEvents: [...cached.performanceHistory.waitEvents.slice(1), { time: format(new Date(), 'HH:mm'), value: getRandomInt(50, 1000) }],
        },
        tablespaces: cached.tablespaces.map(ts => {
            const usedSizeMB = Math.min(ts.totalSizeMB, ts.usedSizeMB + getRandomFloat(0, ts.totalSizeMB * 0.001));
            return {
                ...ts,
                usedSizeMB,
                usedPercent: parseFloat(((usedSizeMB / ts.totalSizeMB) * 100).toFixed(2))
            }
        }).sort((a,b) => b.usedPercent - a.usedPercent),
    }
    detailsCache.set(id, updatedDetails);
    return updatedDetails;
  }

  const newDetails = generateFullDetails(baseDb);
  detailsCache.set(id, newDetails);
  return newDetails;
};
