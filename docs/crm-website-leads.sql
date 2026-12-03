-- IWB CRM: accept enquiries from the IWB website form as new pipeline leads.
-- Run once in Supabase (project etzrayljcykobbksjapx): SQL Editor > New query > paste > Run.
-- Safe to run again; it replaces the function.

create or replace function public.submit_website_lead(lead jsonb)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_name   text := left(btrim(coalesce(lead->>'name', '')), 150);
  v_email  text := left(btrim(coalesce(lead->>'email', '')), 191);
  v_phone  text := left(btrim(coalesce(lead->>'phone', '')), 50);
  v_type   text := left(btrim(coalesce(lead->>'websiteType', '')), 40);
  v_budget text := left(btrim(coalesce(lead->>'budget', '')), 60);
  v_brief  text := left(btrim(coalesce(lead->>'brief', '')), 4000);
  v_label  text;
  v_id     text;
  v_now    text := to_char(now() at time zone 'utc', 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"');
begin
  -- spam trap: the website's hidden honeypot field must be empty
  if coalesce(lead->>'_honey', '') <> '' then
    return jsonb_build_object('ok', true);
  end if;
  if v_name = '' or v_phone = '' then
    raise exception 'Name and phone are required';
  end if;
  if v_email !~* '^[^@\s]+@[^@\s]+\.[^@\s]+$' then
    v_email := '';
  end if;

  -- ignore repeat submissions of the same phone within 10 minutes
  if exists (
    select 1 from crm_records
    where collection = 'clients'
      and data->>'source' = 'Website'
      and data->>'phone' = v_phone
      and data->>'createdAt' > to_char((now() - interval '10 minutes') at time zone 'utc', 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"')
  ) then
    return jsonb_build_object('ok', true);
  end if;

  v_label := case v_type
    when 'informative' then 'Informative Website'
    when 'ecommerce'   then 'E-commerce Website'
    when 'portfolio'   then 'Portfolio Website'
    when 'redesign'    then 'Website Redesign'
    when 'maintenance' then 'Maintenance'
    else 'Website enquiry'
  end;

  v_id := 'cl_web' || substr(md5(random()::text || clock_timestamp()::text), 1, 10);

  insert into crm_records (id, collection, data, updated_at)
  values (
    'clients:' || v_id,
    'clients',
    jsonb_build_object(
      'id', v_id,
      'name', v_name,
      'company', '',
      'email', v_email,
      'phone', v_phone,
      'country', '',
      'source', 'Website',
      'stage', 'lead',
      'services', jsonb_build_array(jsonb_build_object('type', v_label)),
      'notes', 'Website enquiry form' || chr(10)
               || 'Budget: ' || coalesce(nullif(v_budget, ''), 'Not given') || chr(10) || chr(10)
               || v_brief,
      'createdAt', v_now,
      'updatedAt', v_now
    ),
    now()
  );

  return jsonb_build_object('ok', true, 'id', v_id);
end;
$$;

-- Only this function is opened to the public website; the crm_records table itself stays private.
revoke all on function public.submit_website_lead(jsonb) from public;
grant execute on function public.submit_website_lead(jsonb) to anon, authenticated;
