CREATE TABLE race_link (
  code TEXT NOT NULL,
  seat TEXT NOT NULL,
  secret TEXT NOT NULL,
  stamp INTEGER NOT NULL,
  payload TEXT NOT NULL,
  PRIMARY KEY (code, seat)
);
--> statement-breakpoint
CREATE INDEX race_link_stamp ON race_link (stamp);
