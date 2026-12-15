import { DatabaseSync } from 'node:sqlite';
export class LedgerError extends Error {
  constructor(status, message) { super(message); this.status = status; }
}
export function createLedger(path = ':memory:') {
  const db = new DatabaseSync(path);
  db.exec(`PRAGMA foreign_keys=ON; PRAGMA busy_timeout=5000;
    CREATE TABLE IF NOT EXISTS accounts (
      id TEXT PRIMARY KEY, name TEXT NOT NULL,
      balance_cents INTEGER NOT NULL CHECK(balance_cents BETWEEN 0 AND 1000000000000)
    );
    CREATE TABLE IF NOT EXISTS transfers (
      id INTEGER PRIMARY KEY, request_key TEXT NOT NULL UNIQUE,
      sender TEXT NOT NULL REFERENCES accounts(id), recipient TEXT NOT NULL REFERENCES accounts(id),
      cents INTEGER NOT NULL CHECK(cents > 0), created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      CHECK(sender <> recipient)
    );
    INSERT OR IGNORE INTO accounts VALUES ('A100','Demo savings',250000),('A200','Demo everyday',150000),('A300','Demo expenses',50000);
  `);
  const account = db.prepare('SELECT * FROM accounts WHERE id=?');
  const prior = db.prepare('SELECT * FROM transfers WHERE request_key=?');
  const getTransfer = db.prepare('SELECT * FROM transfers WHERE id=?');
  const debit = db.prepare('UPDATE accounts SET balance_cents=balance_cents-? WHERE id=? AND balance_cents>=?');
  const credit = db.prepare('UPDATE accounts SET balance_cents=balance_cents+? WHERE id=?');
  const insert = db.prepare('INSERT INTO transfers(request_key,sender,recipient,cents) VALUES(?,?,?,?)');
  function transfer(input) {
    if (!input || typeof input !== 'object' || Array.isArray(input)) throw new LedgerError(400,'Expected a JSON object');
    const {sender, recipient, cents, requestKey} = input;
    if (typeof sender !== 'string' || typeof recipient !== 'string' || sender===recipient ||
      !Number.isSafeInteger(cents) || cents<=0 || cents>100000000 ||
      typeof requestKey!=='string' || !/^[A-Za-z0-9_-]{8,80}$/.test(requestKey)) {
      throw new LedgerError(400,'Distinct account IDs, positive integer cents and a valid request key are required');
    }
    db.exec('BEGIN IMMEDIATE');
    try {
      const old=prior.get(requestKey);
      if(old) {
        if(old.sender!==sender || old.recipient!==recipient || old.cents!==cents) throw new LedgerError(409,'Request key already used with different details');
        db.exec('COMMIT'); return {transfer:old,replayed:true};
      }
      const a=account.get(sender), b=account.get(recipient);
      if(!a || !b) throw new LedgerError(404,'Account not found');
      if(a.balance_cents<cents) throw new LedgerError(409,'Insufficient funds');
      if(b.balance_cents+cents>1000000000000) throw new LedgerError(409,'Recipient balance limit');
      if(debit.run(cents,sender,cents).changes!==1) throw new LedgerError(409,'Insufficient funds');
      credit.run(cents,recipient);
      const id=insert.run(requestKey,sender,recipient,cents).lastInsertRowid;
      const result=getTransfer.get(id);
      db.exec('COMMIT'); return {transfer:result,replayed:false};
    } catch(err) { db.exec('ROLLBACK'); throw err; }
  }
  return {
    accounts:()=>db.prepare('SELECT * FROM accounts ORDER BY id').all(),
    history:()=>db.prepare('SELECT * FROM transfers ORDER BY id DESC LIMIT 100').all(),
    transfer, close:()=>db.close()
  };
}
