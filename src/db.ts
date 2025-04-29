import sqlite3 from 'sqlite3';

export function getDb() {
  const db = new sqlite3.Database('./db.sqlite');
  return db;
}

export function resourceTable(db: sqlite3.Database, resourceType: string) {
  const tableName = resourceType.toLowerCase();
  return new Promise<void>((resolve, reject) => {
    db.run(`
      CREATE TABLE IF NOT EXISTS ${tableName} (
        id TEXT PRIMARY KEY,
        resource jsonb NOT NULL
      )
    `, (err) => {
      if (err) {
        reject(err);
      } else {
        resolve();
      }
    });
  });
}

export function insertResource(db: sqlite3.Database, resourceType: string, resource: any) {
  const tableName = resourceType.toLowerCase();
  return new Promise<void>((resolve, reject) => {
    const resourceJson = JSON.stringify(resource);
    db.run(
      `INSERT OR REPLACE INTO ${tableName} (id, resource) VALUES (?, ?)`,
      [resource.id, resourceJson],
      (err) => {
        if (err) {
          reject(err);
        } else {
          resolve();
        }
      }
    );
  });
}


export async function select(db: sqlite3.Database, query: string) {
  return new Promise((resolve, reject) => {
    db.all(query, (err, rows) => {
      if (err) {
        reject(err);
      } else {
        resolve(rows);
      }
    });
  });
}

export async function search(db: sqlite3.Database, resourceType: string, limit = 100) {
  return new Promise((resolve, reject) => {
    const query = `SELECT * FROM ${resourceType.toLowerCase()} LIMIT ${limit}`;
    db.all(query, (err, rows) => {
      if (err) {
        reject(err);
      } else {
        resolve(rows.map((row: any) => JSON.parse(row.resource)));
      }
    });
  });
}

export async function tableExists(db: sqlite3.Database, resourceType: string) {
  return new Promise((resolve, reject) => {
    const query = `SELECT name FROM sqlite_master WHERE type='table' AND name='${resourceType.toLowerCase()}'`;
    db.get(query, (err, row) => {
      if (err) {
        reject(err);
      } else {
        resolve(row !== undefined);
      }
    });
  });
}   

export async function read(db: sqlite3.Database , resourceType: string, id: string) {
  return new Promise((resolve, reject) => {
    const query = `SELECT * FROM ${resourceType.toLowerCase()} WHERE id = ?`;
    db.get(query, [id], (err, row: any  ) => {
      if (err) {
        reject(err);
      } else {
        if(row?.resource) {
          resolve(JSON.parse(row.resource));
        } else {
          resolve(null);
        }
      }
    });
  });
}