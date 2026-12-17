DROP TABLE IF EXISTS tempi_attesa, attrazioni;

CREATE TABLE attrazioni (
  id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  nome text NOT NULL UNIQUE,
  stato text NOT NULL CHECK (stato IN ('aperta', 'chiusa'))
);

CREATE TABLE tempi_attesa (
    id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    attrazione_id integer NOT NULL REFERENCES attrazioni(id),
    minuti integer NOT NULL CHECK(minuti>=0),
    rilevato_alle timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX idx_tempi_attrazione_data
  ON tempi_attesa (attrazione_id, rilevato_alle DESC);