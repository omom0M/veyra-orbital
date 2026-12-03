CREATE TABLE reservations (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  reference    TEXT NOT NULL UNIQUE,
  mission_date DATE NOT NULL,
  cabin        TEXT NOT NULL,
  tier         TEXT NOT NULL,
  full_name    TEXT NOT NULL CHECK (char_length(full_name) BETWEEN 2 AND 80),
  email        TEXT NOT NULL CHECK (char_length(email) BETWEEN 3 AND 254),
  guests       SMALLINT NOT NULL CHECK (guests BETWEEN 1 AND 4),
  notes        TEXT CHECK (char_length(notes) <= 500),
  created_at   TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX reservations_email_idx ON reservations (email);
CREATE INDEX reservations_created_at_idx ON reservations (created_at DESC);
