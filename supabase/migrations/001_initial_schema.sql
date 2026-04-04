-- Enable UUID generation
create extension if not exists "pgcrypto";

-- Jobs table
create table jobs (
  id uuid primary key default gen_random_uuid(),
  video_id text not null,
  video_url text not null,
  status text not null default 'pending'
    check (status in ('pending', 'fetching_metadata', 'fetching_transcript', 'generating_summary', 'completed', 'failed')),
  status_message text,
  error_message text,
  title text,
  channel_name text,
  thumbnail_url text,
  duration integer,
  published_at timestamptz,
  view_count integer,
  transcript jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Summaries table
create table summaries (
  id uuid primary key default gen_random_uuid(),
  job_id uuid not null references jobs(id) on delete cascade,
  vibe text not null check (vibe in ('concise', 'deep_dive')),
  summary text,
  thoughts jsonb,
  key_moments jsonb,
  key_quotes jsonb,
  themes jsonb,
  created_at timestamptz not null default now(),
  unique (job_id, vibe)
);

-- Indexes
create index idx_jobs_video_id on jobs(video_id);
create index idx_jobs_status on jobs(status);
create index idx_summaries_job_id on summaries(job_id);

-- Updated_at trigger function
create or replace function update_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

-- Attach trigger to jobs table
create trigger jobs_updated_at
  before update on jobs
  for each row
  execute function update_updated_at();
