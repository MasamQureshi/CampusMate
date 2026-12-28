begin;
create table public.profiles (
 id uuid primary key references auth.users on delete cascade,
 full_name text not null,
 created_at timestamptz not null default now()
);
create function public.new_profile() returns trigger language plpgsql security definer set search_path = '' as $$
begin
 insert into public.profiles(id,full_name) values(new.id,coalesce(new.raw_user_meta_data->>'full_name',''));
 return new;
end $$;
revoke execute on function public.new_profile() from public, anon, authenticated;
create trigger create_profile after insert on auth.users for each row execute function public.new_profile();

create table public.tasks (
 id uuid primary key default gen_random_uuid(),
 user_id uuid not null default auth.uid() references auth.users on delete cascade,
 title text not null check(trim(title)<>''),
 subject text not null check(trim(subject)<>''),
 description text default '',
 type text default 'Assignment',
 minutes integer check(minutes>0),
 due_at timestamptz not null,
 priority text not null check(priority in ('High','Medium','Low')),
 status text not null default 'pending' check(status in ('completed','pending')),
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now()
);
create function public.touch_task() returns trigger language plpgsql set search_path = '' as $$
begin
 new.updated_at := now();
 return new;
end $$;
create trigger update_time before update on public.tasks for each row execute function public.touch_task();

create table public.study_sessions (
 id uuid primary key default gen_random_uuid(),
 user_id uuid not null default auth.uid() references auth.users on delete cascade,
 subject text not null check(trim(subject)<>''),
 session_date date not null,
 start_time time not null,
 end_time time not null check(end_time>start_time),
 notes text default '',
 is_done boolean not null default false,
 created_at timestamptz not null default now()
);
create index on public.tasks(user_id,due_at);
create index on public.study_sessions(user_id,session_date);
revoke all on public.tasks, public.study_sessions, public.profiles from anon, authenticated;
grant select,insert,update,delete on public.tasks, public.study_sessions, public.profiles to authenticated;
alter table public.profiles enable row level security;
create policy own_profiles on public.profiles for all to authenticated
 using (id = (select auth.uid()))
 with check (id = (select auth.uid()));
alter table public.tasks enable row level security;
create policy own_tasks on public.tasks for all to authenticated
 using (user_id = (select auth.uid()))
 with check (user_id = (select auth.uid()));
alter table public.study_sessions enable row level security;
create policy own_study_sessions on public.study_sessions for all to authenticated
 using (user_id = (select auth.uid()))
 with check (user_id = (select auth.uid()));
commit;
