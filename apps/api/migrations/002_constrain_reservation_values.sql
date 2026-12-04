-- The API validates these values, but the database is the last line of defence
-- against a bad write from anywhere else (a script, a future endpoint).
ALTER TABLE reservations
  ADD CONSTRAINT reservations_cabin_check CHECK (cabin IN ('aurora', 'meridian', 'zenith')),
  ADD CONSTRAINT reservations_tier_check CHECK (tier IN ('voyager', 'resident', 'sovereign')),
  ADD CONSTRAINT reservations_mission_year_check
    CHECK (mission_date BETWEEN DATE '2031-01-01' AND DATE '2031-12-31');
