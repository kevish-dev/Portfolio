-- Applied inside the setup transaction. A pre-existing schema is never adopted.
CREATE SCHEMA portfolio;
REVOKE ALL ON SCHEMA portfolio FROM PUBLIC;
COMMENT ON SCHEMA portfolio IS 'kevishdotdev guestbook v1';

CREATE TABLE portfolio.guestbook_entries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  author text NOT NULL CHECK (char_length(btrim(author)) BETWEEN 1 AND 48),
  message text NOT NULL CHECK (char_length(btrim(message)) BETWEEN 1 AND 500),
  approved boolean NOT NULL DEFAULT false,
  created timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX guestbook_moderation ON portfolio.guestbook_entries (approved, created DESC);

CREATE TABLE portfolio.rate_limits (
  visitor_hash text PRIMARY KEY,
  expires_at timestamptz NOT NULL
);
CREATE INDEX guestbook_expiry ON portfolio.rate_limits (expires_at);

REVOKE ALL ON ALL TABLES IN SCHEMA portfolio FROM PUBLIC;
ALTER TABLE portfolio.guestbook_entries ENABLE ROW LEVEL SECURITY;
ALTER TABLE portfolio.rate_limits ENABLE ROW LEVEL SECURITY;

-- Supabase can grant default privileges to Data API roles. This schema is server-only.
DO $$
DECLARE
  api_role text;
BEGIN
  FOR api_role IN SELECT rolname FROM pg_roles WHERE rolname IN ('anon','authenticated','service_role')
  LOOP
    EXECUTE format('REVOKE ALL ON SCHEMA portfolio FROM %I', api_role);
    EXECUTE format('REVOKE ALL ON ALL TABLES IN SCHEMA portfolio FROM %I', api_role);
  END LOOP;
END $$;
