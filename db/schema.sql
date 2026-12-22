-- Store ops review requests from the landing page form. Safe to run more than once.
create table if not exists review_requests (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  name text not null,
  store text not null,
  locations text not null,
  phone text not null,
  email text not null
);

create index if not exists review_requests_created_at_idx on review_requests (created_at desc);
