-- FLEX SHOP — RLS policies and helper functions

-- RLS helper functions

create or replace function is_admin()
returns boolean
language sql
stable
security definer as $$
  select exists (
    select 1 from user_roles
    where user_id = auth.uid() and role = 'admin'
  );
$$;

create or replace function is_support()
returns boolean
language sql
stable
security definer as $$
  select exists (
    select 1 from user_roles
    where user_id = auth.uid() and role in ('admin', 'support')
  );
$$;

-- Enable RLS on tables

alter table profiles enable row level security;
alter table orders enable row level security;
alter table order_items enable row level security;
alter table order_inputs enable row level security;
alter table payments enable row level security;
alter table support_tickets enable row level security;
alter table ticket_messages enable row level security;
alter table player_lookups enable row level security;

-- Policies: profiles

create policy "profiles own or staff" on profiles
  for select using (id = auth.uid() or is_support());

create policy "profiles own update" on profiles
  for update using (id = auth.uid());

-- Policies: orders

create policy "orders own or staff" on orders
  for select using (customer_id = auth.uid() or is_support());

create policy "orders own insert" on orders
  for insert with check (customer_id = auth.uid());

create policy "orders own update" on orders
  for update using (customer_id = auth.uid());

-- Policies: order items

create policy "order items own or staff" on order_items
  for select using (
    exists (
      select 1 from orders o
      where o.id = order_items.order_id
        and (o.customer_id = auth.uid() or is_support())
    )
  );

-- Policies: order inputs

create policy "order inputs own or staff" on order_inputs
  for select using (
    exists (
      select 1 from orders o
      where o.id = order_inputs.order_id
        and (o.customer_id = auth.uid() or is_support())
    )
  );

-- Policies: payments

create policy "payments own or staff" on payments
  for select using (
    exists (
      select 1 from orders o
      where o.id = payments.order_id
        and (o.customer_id = auth.uid() or is_support())
    )
  );

-- Policies: support tickets

create policy "tickets own or staff" on support_tickets
  for select using (customer_id = auth.uid() or is_support());

create policy "tickets own insert" on support_tickets
  for insert with check (customer_id = auth.uid());

create policy "ticket messages own or staff" on ticket_messages
  for select using (
    exists (
      select 1 from support_tickets t
      where t.id = ticket_messages.ticket_id
        and (t.customer_id = auth.uid() or is_support())
    )
  );

create policy "ticket messages own insert" on ticket_messages
  for insert with check (
    exists (
      select 1 from support_tickets t
      where t.id = ticket_messages.ticket_id
        and t.customer_id = auth.uid()
    )
  );

-- Policies: player lookups

create policy "lookups own or staff" on player_lookups
  for select using (customer_id = auth.uid() or is_support());

create policy "lookups own insert" on player_lookups
  for insert with check (customer_id = auth.uid());
